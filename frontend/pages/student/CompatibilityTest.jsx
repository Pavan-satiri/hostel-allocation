// src/pages/student/CompatibilityTest.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Clock,
  ShieldCheck,
  Save,
  HelpCircle,
  FileCheck
} from 'lucide-react';
import { COMPATIBILITY_QUESTIONS, CATEGORIES } from '../../data/compatibilityQuestions';
import CompatibilityProgress from '../../components/CompatibilityProgress';
import QuestionCard from '../../components/QuestionCard';
import Modal from '../../components/Modal';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export default function CompatibilityTest() {
  const { currentUser } = useAuth();
  const { saveStudentAssessment, getStudentAnswers, showToast } = useApp();
  const navigate = useNavigate();

  const regNo = currentUser?.regNo || '12400002';

  // Has the test started?
  const [hasStarted, setHasStarted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);

  // Load existing draft or baseline answers
  useEffect(() => {
    const existing = getStudentAnswers(regNo);
    if (existing && Object.keys(existing).length > 0) {
      setAnswers(existing);
    }
  }, [regNo]);

  const currentQ = COMPATIBILITY_QUESTIONS[currentIdx];
  const currentCategory = CATEGORIES.find((c) => c.id === currentQ.categoryId) || {
    id: 'cat_dealbreakers',
    name: 'Important Roommate Preferences & Deal-Breakers'
  };

  const handleSelectAnswer = (ans) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQ.id]: ans
    }));
  };

  const answeredCount = Object.keys(answers).filter(
    (k) => answers[k] && String(answers[k]).trim().length > 0
  ).length;

  const isCurrentAnswered =
    answers[currentQ.id] !== undefined &&
    String(answers[currentQ.id]).trim().length > 0;

  const handleNext = () => {
    if (!isCurrentAnswered) {
      showToast('Please answer the current question to proceed.', 'warning');
      return;
    }
    if (currentIdx < COMPATIBILITY_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      // Reached the end -> open confirmation
      setIsSubmitModalOpen(true);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx((prev) => prev - 1);
    }
  };

  const handleSaveProgress = () => {
    saveStudentAssessment(regNo, answers, false); // save draft
    showToast('Progress saved locally! You can resume anytime.', 'info');
  };

  const handleSubmitFinal = () => {
    if (answeredCount < COMPATIBILITY_QUESTIONS.length) {
      showToast('Please answer all 35 questions before final submission.', 'warning');
      return;
    }
    saveStudentAssessment(regNo, answers, true); // final submit
    setIsSubmitModalOpen(false);
    showToast('Assessment submitted successfully! Generating compatibility report...', 'success');
    navigate('/student/compatibility-result');
  };

  // --- INTRO SCREEN ---
  if (!hasStarted) {
    return (
      <div className="max-w-4xl mx-auto space-y-4 animate-fade-in py-2">
        {/* Re-designed Medium Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-teal-200/90 bg-gradient-to-r from-teal-50/70 via-white to-emerald-50/70 p-5 sm:p-6 shadow-sm">
          {/* Subtle background decoration accent */}
          <div className="absolute -top-12 -right-12 h-36 w-36 rounded-full bg-teal-400/10 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-emerald-400/10 blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
            {/* Left Content Area */}
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-100/80 px-2.5 py-1 text-xs font-semibold text-teal-800 border border-teal-200/80 shadow-2xs">
                <Sparkles className="h-3.5 w-3.5 text-teal-600" />
                <span>Roommate Compatibility</span>
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 leading-tight">
                  Find Your Ideal Roommate
                </h1>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  Answer 35 structured questions across daily habits, sleep schedule, and study preferences to discover your best matches.
                </p>
              </div>
            </div>

            {/* Right Action Area */}
            <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2.5 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-teal-100">
              <button
                onClick={() => setHasStarted(true)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 active:scale-98 transition-all shadow-sm hover:shadow"
              >
                <span>Start Assessment</span>
                <ChevronRight className="h-4 w-4" />
              </button>
              {answeredCount > 0 ? (
                <span className="text-xs font-medium text-teal-700 bg-teal-100/70 px-2.5 py-0.5 rounded-full border border-teal-200">
                  {answeredCount}/35 answered
                </span>
              ) : (
                <span className="text-xs text-slate-500 font-medium">
                  ~6-8 mins to complete
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Feature Highlights — uniform card sizes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs hover:shadow-xs transition-shadow space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                <Sparkles className="h-4 w-4" />
              </div>
              <h3 className="font-semibold text-slate-900 text-sm">6 Habit Categories</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Covers personality, sleep routines, cleanliness, social preferences, conflict style &amp; study rhythm.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs hover:shadow-xs transition-shadow space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <h3 className="font-semibold text-slate-900 text-sm">5 Key Deal-Breakers</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Flags mutual boundaries like guest policies, noise curfews, and lights-out times without auto-rejection.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs hover:shadow-xs transition-shadow space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Clock className="h-4 w-4" />
              </div>
              <h3 className="font-semibold text-slate-900 text-sm">Private &amp; Secure</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Calculates objective compatibility scores. Individual responses remain confidential until requests connect.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // --- QUESTIONNAIRE INTERFACE ---
  return (
    <div className="max-w-3xl mx-auto space-y-5 animate-fade-in py-3">
      {/* Top Progress Header */}
      <CompatibilityProgress
        currentQuestionIndex={currentIdx}
        totalQuestions={COMPATIBILITY_QUESTIONS.length}
        currentCategory={currentCategory}
      />

      {/* Main Question Card */}
      <QuestionCard
        question={currentQ}
        selectedAnswer={answers[currentQ.id]}
        onSelectAnswer={handleSelectAnswer}
        questionNumber={currentIdx + 1}
      />

      {/* Bottom Action Navigation */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentIdx === 0}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-2xs"
          >
            <ChevronLeft className="h-4 w-4" /> Previous
          </button>

          <button
            type="button"
            onClick={handleSaveProgress}
            className="flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors shadow-2xs"
            title="Save draft"
          >
            <Save className="h-4 w-4" />
            <span className="hidden sm:inline">Save Progress</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleNext}
          disabled={!isCurrentAnswered}
          className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-teal-600 px-6 py-2.5 text-xs font-bold text-white hover:bg-teal-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
        >
          {currentIdx === COMPATIBILITY_QUESTIONS.length - 1 ? (
            <>
              <span>Review & Submit</span>
              <FileCheck className="h-4 w-4" />
            </>
          ) : (
            <>
              <span>Next Question</span>
              <ChevronRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>

      {/* Final Submission Modal */}
      <Modal
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
        title="Confirm Assessment Submission"
        subtitle="Review completion status before generating compatibility profile"
        footer={
          <>
            <button
              onClick={() => setIsSubmitModalOpen(false)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Review Answers
            </button>
            <button
              onClick={handleSubmitFinal}
              className="rounded-xl bg-teal-600 px-5 py-2 text-xs font-bold text-white hover:bg-teal-700 shadow-sm"
            >
              Submit & View Results
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="flex items-center gap-3 rounded-xl bg-teal-50 p-4 border border-teal-100 text-teal-900">
            <CheckCircle className="h-6 w-6 text-teal-600 shrink-0" />
            <div className="text-xs">
              <p className="font-bold">All 35 Questions Completed</p>
              <p className="text-teal-700 mt-0.5">
                Your responses have been validated across all 6 lifestyle categories and the 5 deal-breaker preferences.
              </p>
            </div>
          </div>

          <div className="text-xs text-slate-600 space-y-2">
            <p>
              • <strong>Student Name:</strong> {currentUser?.name} ({regNo})
            </p>
            <p>
              • <strong>Scoring:</strong> Numerical compatibility will be calculated using the 6 category weights (Q1–Q30).
            </p>
            <p>
              • <strong>Privacy:</strong> Responses are private and shared only for mutual roommate evaluation.
            </p>
            <p>
              • <strong>Retakes:</strong> You can retake the assessment at any time from your profile.
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
}
