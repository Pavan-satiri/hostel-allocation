# Hostel Inventory & Allocation System — Next.js API Backend

Modern REST API backend built entirely with **Next.js (JavaScript)**, API Routes, and JWT Authentication.

## Features
- **Next.js 14 API Routes**: High performance, zero config, standard JSON responses.
- **Digitized Hostel Inventory**: Complete CRUD for hostels, blocks, floors, and rooms with live capacity & availability tracking.
- **Application & Policy Validation**: Captures applications & student preferences; validates eligibility (CGPA, disciplinary flags, dues) against customizable policies.
- **Automated Draft Allocation Engine**: Generates allocations under capacity constraints, reservation quotas, and accessibility priority (ground floor medical/PWD allocation).
- **Consent-based Roommate Matching**: 35-question compatibility test scoring, deal-breaker detection, and mutual roommate consent pairing.
- **Warden Review & Publication**: Routes draft allocations to wardens for review, manual override, and official publication.
- **Auditable Allocation Decisions**: Full audit trails of every login, policy change, draft run, and warden publication.

---

## 🚀 How to Run

```bash
cd backend
npm run dev
```

Server will run at **http://localhost:5000**.

### Interactive Next.js Dashboard:
Open [http://localhost:5000](http://localhost:5000) in your browser.

### Health Check:
```
GET http://localhost:5000/api/health
```

---

## 🔑 Demo Login Accounts

| Role | Email / Identifier | Password |
|------|-------------------|----------|
| **Student** | `jithesh.l@university.edu` or `12400002` | `password123` |
| **Student** | `aryan.sharma@lpu.in` or `2022CSE042` | `password123` |
| **Warden** | `warden.bs13@lpu.in` | `password123` |
| **Admin** | `admin.hostels@lpu.in` | `password123` |

---

## 📡 API Endpoints

### Authentication (`/api/auth`)
- `POST /api/auth/login` - Login (returns JWT token & user object)
- `GET /api/auth/me` - Get current authenticated user profile

### Hostel & Inventory (`/api/hostels`, `/api/rooms`)
- `GET /api/hostels` - List all hostels
- `GET /api/hostels/[id]` - Get hostel with rooms
- `POST /api/hostels` - Create new hostel (Admin)
- `GET /api/rooms` - Filter rooms by hostel, block, floor, availability
- `POST /api/rooms` - Add room (Warden/Admin)

### Applications (`/api/applications`)
- `GET /api/applications` - List applications
- `POST /api/applications` - Submit hostel application with preferences & accessibility flags
- `PUT /api/applications/[id]/review` - Review/Approve/Reject application (Warden/Admin)

### Allocations (`/api/allocations`)
- `GET /api/allocations` - List draft & published allocations
- `POST /api/allocations/generate-draft` - Run automated allocation engine with constraints
- `POST /api/allocations/publish` - Warden review & official publication

### Roommates (`/api/roommates`)
- `GET /api/roommates/questions` - 35-question compatibility test
- `POST /api/roommates/assess` - Submit test answers
- `GET /api/roommates/matches` - Get compatible roommate recommendations
- `POST /api/roommates/consent` - Submit mutual pairing consent

### Other Services
- `GET /api/leaves`, `POST /api/leaves`, `PUT /api/leaves/[id]/status` - Leave passes
- `GET /api/complaints`, `POST /api/complaints`, `PUT /api/complaints/[id]/status` - Maintenance tickets
- `GET /api/announcements`, `POST /api/announcements` - Notice board
- `GET /api/policies`, `PUT /api/policies/[id]` - Allocation policies
- `GET /api/audit` - Auditable event logs
