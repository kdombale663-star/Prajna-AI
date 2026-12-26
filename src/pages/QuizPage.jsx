import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import AppShell from '../components/AppShell.jsx';
import { usePrajna } from '../context/PrajnaContext.jsx';
import { QUIZ_BANK } from '../data/seedData.js';

export default function QuizPage() {
  const { topicId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { topics, submitQuiz } = usePrajna();

  const mode = searchParams.get('mode') === 'verification' ? 'verification' : 'initial';
  const topic = topics[topicId] || topics['topic-python-loops'];
  const questions = useMemo(() => {
    const bank = QUIZ_BANK[topic.id] || QUIZ_BANK['topic-python-loops'];
    return mode === 'verification' ? bank.verification : bank.initial;
  }, [topic.id, mode]);

  const draftKey = `prajna_quiz_draft_${topic.id}_${mode}`;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState(() => {
    try {
      const saved = window.localStorage.getItem(draftKey);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const startRef = useRef(Date.now());

  useEffect(() => {
    startRef.current = Date.now();
    setCurrentIdx(0);
    try {
      const saved = window.localStorage.getItem(draftKey);
      setAnswers(saved ? JSON.parse(saved) : {});
    } catch {
      setAnswers({});
    }
  }, [draftKey]);

  useEffect(() => {
    try {
      window.localStorage.setItem(draftKey, JSON.stringify(answers));
    } catch {
      // Ignore storage limits
    }
  }, [answers, draftKey]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - startRef.current) / 1000));
    }, 1000);
    return () => window.clearInterval(id);
  }, [draftKey]);

  const currentQuestion = questions[currentIdx];
  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
  const progressPercent = Math.round(((currentIdx + 1) / questions.length) * 100);

  const handleSelectOption = (optionIndex) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
  };

  const handleSubmit = () => {
    const duration = Math.max(5, Math.floor((Date.now() - startRef.current) / 1000));
    const result = submitQuiz(topic.id, questions, answers, mode, duration);
    try {
      window.localStorage.removeItem(draftKey);
    } catch {
      // Ignore
    }
    navigate(`/results/${result.id}`);
  };

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  return (
    <AppShell
      title={`${mode === 'verification' ? 'Verification Quiz' : 'Interactive Quiz'}: ${topic.title}`}
      subtitle={`Question ${currentIdx + 1} of ${questions.length} · ${answeredCount} answered · Pass target ${mode === 'verification' ? '80%' : '70%'}`}
      action={
        <div className="inline-flex items-center gap-2 rounded-lg bg-[#F4F7FB] border border-slate-200 px-3 py-2 text-xs font-mono font-semibold tabular-nums text-[#0B1426]">
          <Clock className="h-3.5 w-3.5 text-[#1D4ED8]" />
          <span>{formatTimer(elapsedSeconds)}</span>
        </div>
      }
    >
      <div className="mx-auto max-w-3xl">
        {/* Progress Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs font-medium text-slate-600 mb-2">
            <span>
              {mode === 'verification' ? 'Adaptive Verification Check' : 'Diagnostic Assessment'} · {currentQuestion.conceptName}
            </span>
            <span className="font-mono tabular-nums">{progressPercent}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#38BDF8] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Depth-Elevated Question Card */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-[0_24px_48px_-28px_rgba(11,20,38,0.18)]">
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
            <span className="font-mono tabular-nums">Question {currentIdx + 1} of {questions.length}</span>
            <span>{currentQuestion.conceptName}</span>
          </div>

          <h2 className="mt-3 font-display text-xl font-bold leading-snug text-[#0B1426] sm:text-2xl">
            {currentQuestion.prompt}
          </h2>

          {currentQuestion.code && (
            <pre className="mt-5 overflow-x-auto rounded-xl bg-[#0B1426] p-4 font-mono text-xs leading-relaxed text-sky-100 sm:text-sm">
              <code>{currentQuestion.code}</code>
            </pre>
          )}

          <div className="mt-6 space-y-3" role="radiogroup" aria-label="Answer options">
            {currentQuestion.options.map((opt, idx) => {
              const selected = answers[currentQuestion.id] === idx;
              const letter = String.fromCharCode(65 + idx);
              return (
                <button
                  key={`${currentQuestion.id}-${idx}`}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => handleSelectOption(idx)}
                  className={`flex w-full items-center gap-4 rounded-xl border px-4 py-3.5 text-left text-sm transition-all cursor-pointer ${
                    selected
                      ? 'border-[#1D4ED8] bg-blue-50 text-[#0B1426] shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-[#F4F7FB]'
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold ${
                      selected ? 'bg-[#1D4ED8] text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="flex-1 font-medium">{opt}</span>
                  {selected && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1D4ED8]" />}
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-2">
              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B1426] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
                >
                  <span>Next Question</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Submit Quiz</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Question Jump Strip */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white px-5 py-4">
          <div className="flex flex-wrap items-center gap-2">
            {questions.map((q, idx) => {
              const isAnswered = answers[q.id] !== undefined;
              const isCurrent = idx === currentIdx;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-9 w-9 rounded-lg font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#1D4ED8] text-white'
                      : isAnswered
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="text-xs font-semibold text-[#1D4ED8] hover:underline whitespace-nowrap cursor-pointer"
          >
            Finish & score now ({answeredCount}/{questions.length})
          </button>
        </div>
      </div>
    </AppShell>
  );
}
