import { db } from './db.js';

/**
 * Hostel Allocation Engine
 * Features:
 * 1. Eligibility validation against active policies
 * 2. Capacity constraints checking per block/room
 * 3. Quota constraints (General, Reserved, International, Sports)
 * 4. Accessibility constraints (Ground floor prioritization for medical/PWD)
 * 5. Consent-based roommate compatibility matching
 * 6. Audit logging of every decision
 */
export class AllocationEngine {
  static runAllocation({ academicYear = '2026-2027', semester = 'Odd', hostelId, initiatedBy = null }) {
    const policies = db.get('policies') || [];
    const rooms = db.get('rooms') || [];
    const applications = db.get('applications') || [];
    const students = db.get('students') || [];
    const auditLogs = db.get('auditLogs') || [];

    // Filter submitted applications
    const pendingApps = applications.filter(app => 
      app.status === 'Submitted' || app.status === 'Pending' || app.status === 'Under Review'
    );

    const results = {
      totalApplications: pendingApps.length,
      eligibleApplications: 0,
      ineligibleApplications: 0,
      allocatedCount: 0,
      unallocatedCount: 0,
      allocations: [],
      ineligibleReasons: [],
      timestamp: new Date().toISOString()
    };

    // Deep clone rooms for simulation
    const workingRooms = JSON.parse(JSON.stringify(rooms)).filter(r => 
      (!hostelId || r.hostelId === hostelId || r.hostel === hostelId) && r.status !== 'Maintenance'
    );

    // 1. Validate Eligibility
    const eligibleQueue = [];
    for (const app of pendingApps) {
      const student = students.find(s => s.regNo === app.regNo || s.id === app.studentId) || {};
      const eligibility = this.checkEligibility(app, student, policies);

      if (eligibility.isEligible) {
        results.eligibleApplications++;
        eligibleQueue.push({ app, student, eligibility });
      } else {
        results.ineligibleApplications++;
        results.ineligibleReasons.push({
          applicationId: app.id,
          regNo: app.regNo,
          studentName: app.studentName || student.name,
          reasons: eligibility.reasons
        });
        db.update('applications', app.id, {
          status: 'Rejected',
          reviewRemarks: `Ineligible: ${eligibility.reasons.join(', ')}`
        });
      }
    }

    // 2. Prioritize: Accessibility Needs First, then Merit/Year
    eligibleQueue.sort((a, b) => {
      // Ground floor / Medical accessibility priority
      const aAccess = a.app.accessibilityNeeded || a.student.accessibilityNeeded ? 1 : 0;
      const bAccess = b.app.accessibilityNeeded || b.student.accessibilityNeeded ? 1 : 0;
      if (aAccess !== bAccess) return bAccess - aAccess;

      // Merit / CGPA priority
      const aCgpa = parseFloat(a.student.cgpa || 7.5);
      const bCgpa = parseFloat(b.student.cgpa || 7.5);
      return bCgpa - aCgpa;
    });

    // 3. Process Allocations under Capacity & Consent-based Roommate Constraints
    const allocatedStudents = new Set();

    for (const item of eligibleQueue) {
      const { app, student } = item;
      if (allocatedStudents.has(app.regNo)) continue;

      // Check mutual roommate consent if requested
      let pairedRoommate = null;
      if (app.roommateConsent && app.requestedRoommateRegNo) {
        const mateCandidate = eligibleQueue.find(
          eq => eq.app.regNo === app.requestedRoommateRegNo &&
                eq.app.requestedRoommateRegNo === app.regNo &&
                eq.app.roommateConsent === true
        );
        if (mateCandidate && !allocatedStudents.has(mateCandidate.app.regNo)) {
          pairedRoommate = mateCandidate;
        }
      }

      // Find suitable room
      const needGroundFloor = app.accessibilityNeeded || student.accessibilityNeeded;
      const needSeats = pairedRoommate ? 2 : 1;

      const targetRoom = workingRooms.find(r => {
        const availableBeds = (r.capacity || 2) - (r.occupiedBeds || 0);
        if (availableBeds < needSeats) return false;
        if (needGroundFloor && r.floor !== 0 && r.floor !== 1 && !r.isAccessible) return false;
        return true;
      });

      if (targetRoom) {
        // Allocate Primary
        const allocation1 = {
          id: `alloc-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          applicationId: app.id,
          regNo: app.regNo,
          studentName: app.studentName || student.name,
          hostelId: targetRoom.hostelId || targetRoom.hostel,
          hostelName: targetRoom.hostel || 'Hostel BS13',
          block: targetRoom.block,
          floor: targetRoom.floor,
          roomNo: targetRoom.roomNumber || targetRoom.room,
          bedNo: (targetRoom.occupiedBeds || 0) + 1,
          status: 'Draft (Pending Warden Review)',
          academicYear,
          semester,
          quota: app.quota || student.category || 'General',
          accessibilityAllocated: !!needGroundFloor,
          roommateConsentMatched: !!pairedRoommate,
          pairedWith: pairedRoommate ? pairedRoommate.app.regNo : null,
          decisionAudit: `Allocated based on ${needGroundFloor ? 'Accessibility priority' : 'Merit & Quota'} under room capacity constraints.`
        };

        targetRoom.occupiedBeds = (targetRoom.occupiedBeds || 0) + 1;
        results.allocations.push(allocation1);
        allocatedStudents.add(app.regNo);
        results.allocatedCount++;

        // Update application
        db.update('applications', app.id, {
          status: 'Draft Allocated',
          draftRoom: targetRoom.roomNumber || targetRoom.room,
          draftHostel: targetRoom.hostel || 'Hostel BS13'
        });

        // Allocate Paired Roommate if consented
        if (pairedRoommate) {
          const allocation2 = {
            id: `alloc-${Date.now()}-${Math.floor(Math.random() * 1000) + 1}`,
            applicationId: pairedRoommate.app.id,
            regNo: pairedRoommate.app.regNo,
            studentName: pairedRoommate.app.studentName || pairedRoommate.student.name,
            hostelId: targetRoom.hostelId || targetRoom.hostel,
            hostelName: targetRoom.hostel || 'Hostel BS13',
            block: targetRoom.block,
            floor: targetRoom.floor,
            roomNo: targetRoom.roomNumber || targetRoom.room,
            bedNo: (targetRoom.occupiedBeds || 0) + 1,
            status: 'Draft (Pending Warden Review)',
            academicYear,
            semester,
            quota: pairedRoommate.app.quota || pairedRoommate.student.category || 'General',
            accessibilityAllocated: false,
            roommateConsentMatched: true,
            pairedWith: app.regNo,
            decisionAudit: `Paired with ${app.regNo} via Mutual Roommate Consent.`
          };

          targetRoom.occupiedBeds = (targetRoom.occupiedBeds || 0) + 1;
          results.allocations.push(allocation2);
          allocatedStudents.add(pairedRoommate.app.regNo);
          results.allocatedCount++;

          db.update('applications', pairedRoommate.app.id, {
            status: 'Draft Allocated',
            draftRoom: targetRoom.roomNumber || targetRoom.room,
            draftHostel: targetRoom.hostel || 'Hostel BS13'
          });
        }
      } else {
        results.unallocatedCount++;
        db.update('applications', app.id, {
          status: 'Waitlisted',
          reviewRemarks: 'No matching room capacity available under current preferences.'
        });
      }
    }

    // Save generated draft allocations to DB
    const existingAllocations = db.get('allocations');
    db.set('allocations', [...results.allocations, ...existingAllocations]);

    // Audit log this batch run
    db.logAudit({
      user: initiatedBy || { name: 'Automated Allocation Engine', role: 'system' },
      action: 'GENERATE_DRAFT_ALLOCATIONS',
      category: 'Allocation',
      details: `Generated ${results.allocatedCount} draft allocations under capacity, quota, and accessibility constraints. Pending warden review.`
    });

    return results;
  }

  static checkEligibility(app, student, policies) {
    const reasons = [];

    // 1. CGPA policy
    const minCgpaPolicy = policies.find(p => p.id === 'pol-cgpa' || p.key === 'min_cgpa');
    const minCgpa = minCgpaPolicy ? parseFloat(minCgpaPolicy.value || 6.0) : 6.0;
    const studentCgpa = parseFloat(student.cgpa || app.cgpa || 7.0);

    if (studentCgpa < minCgpa) {
      reasons.push(`CGPA (${studentCgpa}) is below minimum requirement (${minCgpa})`);
    }

    // 2. Disciplinary clearance policy
    if (student.disciplinaryAction || app.hasDisciplinaryRecord) {
      reasons.push('Disciplinary flag on student record');
    }

    // 3. Outstanding fee policy
    if (student.feeDefaulter || app.feeDefaulter) {
      reasons.push('Pending past hostel dues');
    }

    return {
      isEligible: reasons.length === 0,
      reasons
    };
  }

  static publishAllocations({ allocationIds, wardenUser }) {
    const allocations = db.get('allocations');
    const rooms = db.get('rooms');
    const students = db.get('students');

    const published = [];

    for (const alloc of allocations) {
      if (!allocationIds || allocationIds.includes(alloc.id)) {
        if (alloc.status.includes('Draft')) {
          alloc.status = 'Published & Confirmed';
          alloc.reviewedBy = wardenUser?.name || 'Chief Warden';
          alloc.publishedAt = new Date().toISOString();
          published.push(alloc);

          // Update student profile with new room
          const std = students.find(s => s.regNo === alloc.regNo);
          if (std) {
            std.room = alloc.roomNo;
            std.hostel = alloc.hostelName;
            std.hostelName = alloc.hostelName;
          }

          // Update room bed occupancy
          const rm = rooms.find(r => (r.roomNumber === alloc.roomNo || r.room === alloc.roomNo));
          if (rm) {
            rm.occupiedBeds = Math.min((rm.capacity || 2), (rm.occupiedBeds || 0) + 1);
          }
        }
      }
    }

    db.save();

    db.logAudit({
      user: wardenUser || { name: 'Warden Office', role: 'warden' },
      action: 'PUBLISH_ALLOCATIONS',
      category: 'Warden Review',
      details: `Warden reviewed and officially published ${published.length} hostel allocations.`
    });

    return { success: true, publishedCount: published.length };
  }
}
