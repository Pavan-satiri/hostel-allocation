// src/pages/student/CompatibilityProfile.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  UserCheck,
  RotateCcw,
  History,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  ChevronRight,
  BookOpen
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { COMPATIBILITY_QUESTIONS, CATEGORIES } from '../../data/compatibilityQuestions';
import { detectPersonalityTendency } from '../../utils/compatibilityEngine';
import Modal from '../../components/Modal';

export default function CompatibilityProfile() {
  const { currentUser } = useAuth();
  const { getStudentAnswers, getStudentHistory, resetAssessmentForStudent, showToast } = useApp();
  const navigate = useNavigate();

  const regNo = currentUser?.regNo || '12400002';
  const answers = getStudentAnswers(regNo);
  const history = getStudentHistory(regNo);

  const [isRetakeModalOpen, setIsRetakeModalOpen] = useState(false);
  const personalityTendency = detectPersonalityTendency(answers);

  const handleConfirmRetake = () => {
    setIsRetakeModalOpen(false);
    showToast('Starting a fresh compatibility assessment...', 'info');
    navigate('/student/compatibility-test');
  };

  const answeredCount = Object.keys(answers || {}).length;

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in py-2">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
              <UserCheck className="h-5 w-5" />
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              My Compatibility Profile
            </h1>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Personal lifestyle baseline, habit parameters, and historical assessment records.
          </p>
        </div>

        <button
          onClick={() => setIsRetakeModalOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-colors shadow-2xs"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Retake Assessment</span>
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Personality Tendency
          </span>
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-teal-600" />
            {personalityTendency}
          </h3>
          <p className="text-xs text-slate-500">
            Based on personal disposition, stress response, and sharing comfort answers (Q1–Q5).
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Assessment Status
          </span>
          <h3 className="text-lg font-bold text-emerald-700 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            {answeredCount >= 35 ? 'Completed & Active' : `${answeredCount}/35 Incomplete`}
          </h3>
          <p className="text-xs text-slate-500">
            Registered under ID <strong>{regNo}</strong>. Used for policy roommate suggestions.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Actions
          </span>
          <div className="flex flex-col gap-2 pt-1">
            <Link
              to="/student/compatibility-result"
              className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center justify-between"
            >
              <span>View Latest Compatibility Report</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
            <Link
              to="/student/find-roommate"
              className="text-xs font-bold text-slate-700 hover:text-slate-900 flex items-center justify-between"
            >
              <span>Browse Top 3 Matches</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Answers by Category Grid */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-sm font-bold text-slate-900">
            Your Recorded Responses (All 35 Questions)
          </h3>
          <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-100">
            Private Profile
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {COMPATIBILITY_QUESTIONS.map((q) => (
            <div
              key={q.id}
              className="rounded-xl border border-slate-100 bg-slate-50/60 p-4 space-y-1.5"
            >
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span className="font-bold">Q{q.id} • {q.categoryName}</span>
                {q.isDealBreaker && (
                  <span className="text-purple-600 font-semibold">Deal-Breaker</span>
                )}
              </div>
              <p className="font-semibold text-xs text-slate-800 leading-snug">{q.question}</p>
              <p className="text-xs font-bold text-teal-800 bg-white p-2 rounded-lg border border-slate-100 mt-1">
                {answers[q.id] || 'Not answered'}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Assessment History */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <History className="h-4 w-4 text-slate-500" />
          <h3 className="text-sm font-bold text-slate-900">
            Assessment Attempt History
          </h3>
        </div>

        {history && history.length > 0 ? (
          <div className="divide-y divide-slate-100 text-xs">
            {history.map((att, idx) => (
              <div key={idx} className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-800">
                    Attempt #{history.length - idx} • {att.personalityTendency}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Completed on {att.timestamp}
                  </p>
                </div>
                <span className="rounded bg-teal-50 px-2 py-1 text-xs font-bold text-teal-700 border border-teal-100">
                  Archived Attempt
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-400 py-2">
            No previous retake attempts logged. Current attempt is active.
          </p>
        )}
      </div>

      {/* Retake Confirmation Modal */}
      <Modal
        isOpen={isRetakeModalOpen}
        onClose={() => setIsRetakeModalOpen(false)}
        title="Retake Roommate Compatibility Assessment?"
        subtitle="Your current answers will be archived into test history"
        footer={
          <>
            <button
              onClick={() => setIsRetakeModalOpen(false)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmRetake}
              className="rounded-xl bg-teal-600 px-5 py-2 text-xs font-bold text-white hover:bg-teal-700 shadow-sm"
            >
              Start Fresh Assessment
            </button>
          </>
        }
      >
        <div className="space-y-3 text-xs text-slate-600">
          <p>
            Retaking the assessment allows you to answer all 35 questions again with your updated preferences.
          </p>
          <div className="rounded-xl bg-slate-50 p-3 border border-slate-100 text-[11px] space-y-1">
            <p>• Your previous responses will be saved in your test history.</p>
            <p>• Retaking does NOT automatically change your currently assigned room.</p>
            <p>• Your top roommate suggestions will be dynamically recomputed.</p>
          </div>
        </div>
      </Modal>
    </div>
  );
}
