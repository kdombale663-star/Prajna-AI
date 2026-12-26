import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Eye } from 'lucide-react';
import AppShell from '../components/AppShell.jsx';
import ThreeCanvas from '../components/ThreeCanvas.jsx';
import { usePrajna } from '../context/PrajnaContext.jsx';
import { getAdaptiveReteachPlan } from '../utils/aiEngine.js';

export default function ReteachPage() {
  const { topicId } = useParams();
  const { topics, diagnoses, reteachCompleted, markReteachConceptComplete } = usePrajna();

  const topic = topics[topicId] || topics['topic-python-loops'];
  const diagnosis = diagnoses[topic.id] || diagnoses['topic-python-loops'];
  const plan = useMemo(() => getAdaptiveReteachPlan(topic, diagnosis), [topic, diagnosis]);
  const completedIds = reteachCompleted[topic.id] || [];

  // Interactive Python range() visual simulator
  const [rangeStart, setRangeStart] = useState(1);
  const [rangeStop, setRangeStop] = useState(6);
  const [rangeStep, setRangeStep] = useState(1);
  const [revealedChecks, setRevealedChecks] = useState({});

  const rangeValues = useMemo(() => {
    const out = [];
    const safeStep = rangeStep === 0 ? 1 : rangeStep;
    if (safeStep > 0) {
      for (let i = rangeStart; i < rangeStop && out.length < 18; i += safeStep) {
        out.push(i);
      }
    } else {
      for (let i = rangeStart; i > rangeStop && out.length < 18; i += safeStep) {
        out.push(i);
      }
    }
    return out;
  }, [rangeStart, rangeStop, rangeStep]);

  return (
    <AppShell
      title={`Adaptive Re-teaching: ${topic.title}`}
      subtitle={`${completedIds.length} of ${Math.max(1, plan.length)} targeted concept(s) cleared`}
      action={
        <Link
          to={`/quiz/${topic.id}?mode=verification`}
          className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] whitespace-nowrap shrink-0 sm:text-sm"
        >
          <span>Verification Quiz</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      }
    >
      {/* 3D Ascending Pathway + Interactive range() Lab */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 rounded-2xl bg-[#0B1426] border border-slate-800/80 p-5 text-white flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-sky-300">3D Knowledge Pathway</p>
            <h2 className="mt-1 font-display text-xl font-bold">From Confusion to Mastery</h2>
          </div>
          <ThreeCanvas
            variant="pathway"
            className="my-4 h-[250px] w-full rounded-xl lg:h-[280px]"
            ariaLabel="Ascending 3D staircase pathway showing progression from confusion to mastery"
          />
          <p className="text-xs text-slate-400">
            Clear each targeted micro-lesson below, then take the Verification Quiz to update your mastery score.
          </p>
        </div>

        {/* Interactive Python range() Bound Simulator */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200/90 bg-white p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8]">Interactive Practice Lab</p>
            <h3 className="mt-1 font-display text-xl font-bold text-[#0B1426]">
              Explore range(start, stop, step) Live
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              Slide the bounds and watch why Python always stops strictly before the stop value.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <label htmlFor="sim-start">Start (included)</label>
                  <span className="font-mono font-semibold tabular-nums">{rangeStart}</span>
                </div>
                <input
                  id="sim-start"
                  type="range"
                  min={0}
                  max={10}
                  value={rangeStart}
                  onChange={(e) => setRangeStart(Number(e.target.value))}
                  className="prajna-slider w-full"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <label htmlFor="sim-stop">Stop (excluded barrier)</label>
                  <span className="font-mono font-semibold tabular-nums">{rangeStop}</span>
                </div>
                <input
                  id="sim-stop"
                  type="range"
                  min={1}
                  max={14}
                  value={rangeStop}
                  onChange={(e) => setRangeStop(Number(e.target.value))}
                  className="prajna-slider w-full"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <label htmlFor="sim-step">Step increment</label>
                  <span className="font-mono font-semibold tabular-nums">{rangeStep}</span>
                </div>
                <input
                  id="sim-step"
                  type="range"
                  min={1}
                  max={4}
                  value={rangeStep}
                  onChange={(e) => setRangeStep(Number(e.target.value))}
                  className="prajna-slider w-full"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-[#0B1426] p-4 text-white">
            <p className="font-mono text-xs text-sky-300">
              list(range({rangeStart}, {rangeStop}, {rangeStep}))
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {rangeValues.length > 0 ? (
                rangeValues.map((val) => (
                  <span
                    key={val}
                    className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg bg-[#2563EB] px-2 font-mono text-xs font-semibold tabular-nums"
                  >
                    {val}
                  </span>
                ))
              ) : (
                <span className="font-mono text-xs text-amber-300">[] (empty range — stop ≤ start)</span>
              )}
              <span className="inline-flex h-8 items-center justify-center rounded-lg border border-dashed border-red-400/70 px-2.5 font-mono text-[11px] text-red-300">
                stop {rangeStop} excluded
              </span>
            </div>
            <p className="mt-2.5 text-[11px] text-slate-400 tabular-nums">
              Total iterations: {rangeValues.length}
            </p>
          </div>
        </div>
      </section>

      {/* Personalized Micro-Lessons */}
      <section className="mt-6 space-y-5">
        {plan.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
            <h3 className="mt-3 font-display text-lg font-bold text-[#0B1426]">
              No weak areas flagged for this topic
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Proceed directly to the Verification Quiz or explore Python Loops for the full adaptive walkthrough.
            </p>
            <Link
              to={`/quiz/${topic.id}?mode=verification`}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF]"
            >
              <span>Take Verification Quiz</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          plan.map((mod, idx) => {
            const done = completedIds.includes(mod.conceptId);
            const revealed = Boolean(revealedChecks[mod.conceptId]);
            return (
              <article
                key={mod.conceptId}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <p className="text-xs font-medium text-[#1D4ED8]">
                      Lesson {idx + 1} · {mod.conceptName} · Current accuracy {mod.accuracy}%
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#0B1426]">
                      {mod.diagnosisTitle}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      markReteachConceptComplete(topic.id, mod.conceptId, mod.conceptName)
                    }
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      done
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-[#0B1426] text-white hover:bg-[#1D4ED8]'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{done ? 'Completed' : 'Mark Understood'}</span>
                  </button>
                </div>

                <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7 space-y-3 text-sm leading-relaxed text-slate-700">
                    <p>
                      <strong className="text-[#0B1426]">Why confusion happens:</strong> {mod.whyItHappens}
                    </p>
                    <p>{mod.miniLesson}</p>
                    <p className="rounded-xl bg-blue-50 border border-blue-200/70 px-4 py-2.5 font-mono text-xs font-semibold text-[#1D4ED8]">
                      {mod.visualRule}
                    </p>
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                    <pre className="overflow-x-auto rounded-xl bg-[#0B1426] p-4 font-mono text-xs leading-relaxed text-sky-100">
                      <code>{mod.workedExample}</code>
                    </pre>

                    <div className="rounded-xl bg-[#F4F7FB] border border-slate-200/80 p-4">
                      <p className="text-xs font-semibold text-[#0B1426]">Quick check</p>
                      <p className="mt-1 text-xs text-slate-700">{mod.quickCheck}</p>
                      {revealed ? (
                        <p className="mt-2 text-xs font-medium text-emerald-700">
                          {mod.quickAnswer}
                        </p>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedChecks((prev) => ({ ...prev, [mod.conceptId]: true }))
                          }
                          className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Reveal answer</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </section>

      <div className="mt-8 rounded-2xl bg-[#0B1426] p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-bold">Ready to confirm your improvement?</h3>
          <p className="mt-1 text-xs text-slate-300">
            Take the short Verification Quiz to recalculate your mastery score and update your dashboard analytics.
          </p>
        </div>
        <Link
          to={`/quiz/${topic.id}?mode=verification`}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
        >
          <span>Start Verification Quiz</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </AppShell>
  );
}
