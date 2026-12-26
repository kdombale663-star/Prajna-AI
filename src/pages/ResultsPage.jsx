import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, RotateCcw, XCircle } from 'lucide-react';
import AppShell from '../components/AppShell.jsx';
import { usePrajna } from '../context/PrajnaContext.jsx';

export default function ResultsPage() {
  const { quizId } = useParams();
  const { quizResults, topicMastery } = usePrajna();

  const result = quizResults.find((r) => r.id === quizId) || quizResults[0];

  if (!result) {
    return (
      <AppShell title="Quiz Results">
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-slate-600">No quiz attempt found yet.</p>
          <Link to="/quiz/topic-python-loops" className="mt-4 inline-block text-sm font-semibold text-[#1D4ED8]">
            Start Python Loops Quiz
          </Link>
        </div>
      </AppShell>
    );
  }

  const isVerification = result.mode === 'verification';
  const currentMastery = topicMastery[result.topicId] ?? result.scorePercent;

  return (
    <AppShell
      title={`${isVerification ? 'Verification Results' : 'Quiz Results'}: ${result.topicTitle}`}
      subtitle={`Completed ${new Date(result.completedAt).toLocaleString()} · ${result.durationSeconds}s elapsed`}
      action={
        <Link
          to={`/diagnosis/${result.topicId}`}
          className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] whitespace-nowrap shrink-0 sm:text-sm"
        >
          <Compass className="h-4 w-4" />
          <span>Run Diagnosis</span>
        </Link>
      }
    >
      {/* Score Summary Hero */}
      <section className="rounded-2xl bg-[#0B1426] p-7 text-white border border-slate-800/80 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-8">
          <p className="text-xs font-medium text-sky-300">
            {isVerification ? 'Verification Outcome' : 'Assessment Summary'} · {result.passed ? 'Passed threshold' : 'Needs adaptive review'}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
            You scored <span className="font-mono tabular-nums text-sky-300">{result.scorePercent}%</span> ({result.correctCount} of {result.totalCount} correct)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300 max-w-xl">
            {result.passed
              ? 'Strong performance! Your topic mastery score has been updated in your learning dashboard.'
              : 'Prajna AI detected specific conceptual gaps. Inspect the 3D misunderstanding map and complete adaptive re-teaching before re-verifying.'}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to={`/diagnosis/${result.topicId}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] whitespace-nowrap"
            >
              <Compass className="h-4 w-4" />
              <span>Misunderstanding Detection</span>
            </Link>
            <Link
              to={`/reteach/${result.topicId}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10 whitespace-nowrap"
            >
              <span>Adaptive Re-teaching</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/progress"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10 whitespace-nowrap"
            >
              <span>View Updated Progress</span>
            </Link>
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col items-center justify-center rounded-2xl bg-white/5 border border-white/10 p-6 text-center">
          <div
            className="flex h-28 w-28 items-center justify-center rounded-full border-4"
            style={{ borderColor: result.passed ? '#34D399' : '#F59E0B' }}
          >
            <div>
              <p className="font-mono text-3xl font-bold tabular-nums text-white">
                {result.scorePercent}%
              </p>
              <p className="text-[11px] text-slate-300">{result.passed ? 'Passed' : 'Review'}</p>
            </div>
          </div>
          <p className="mt-4 text-xs text-slate-300">
            Updated topic mastery: <span className="font-mono font-semibold text-sky-300">{currentMastery}%</span>
          </p>
        </div>
      </section>

      {/* Question-by-Question Review */}
      <section className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <h3 className="font-display text-lg font-bold text-[#0B1426]">
            Question-by-Question Review
          </h3>
          <Link
            to={`/quiz/${result.topicId}${isVerification ? '?mode=verification' : ''}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Retake quiz</span>
          </Link>
        </div>

        {!result.answers || result.answers.length === 0 ? (
          <p className="py-8 text-sm text-slate-500">
            This seeded historical record stores summary scoring. Take a fresh attempt to inspect detailed per-question rationales.
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {result.answers.map((item) => (
              <div key={item.questionId} className="py-5 first:pt-4 last:pb-1">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    {item.isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                    )}
                    <div>
                      <p className="text-xs text-slate-500">
                        Q{item.order} · {item.conceptName} · {item.isCorrect ? 'Correct' : 'Needs Review'}
                      </p>
                      <h4 className="mt-1 text-sm font-semibold text-[#0B1426]">{item.prompt}</h4>
                    </div>
                  </div>
                </div>

                <div className="mt-3 ml-8 space-y-1.5 text-xs">
                  <p className="text-slate-600">
                    Your answer:{' '}
                    <span className={`font-semibold ${item.isCorrect ? 'text-emerald-700' : 'text-red-700'}`}>
                      {item.selectedIndex !== null ? item.options[item.selectedIndex] : 'Unanswered'}
                    </span>
                  </p>
                  {!item.isCorrect && (
                    <p className="text-slate-600">
                      Correct answer:{' '}
                      <span className="font-semibold text-emerald-700">
                        {item.options[item.correctIndex]}
                      </span>
                    </p>
                  )}
                  <p className="mt-2 rounded-lg bg-[#F4F7FB] px-3.5 py-2.5 text-slate-700 leading-relaxed">
                    {item.explanation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </AppShell>
  );
}
