import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, Play, RotateCcw } from 'lucide-react';
import AppShell from '../components/AppShell.jsx';
import ThreeCanvas from '../components/ThreeCanvas.jsx';
import { usePrajna } from '../context/PrajnaContext.jsx';

const LEVEL_KEYS = [
  { id: 'beginner', label: 'Simple' },
  { id: 'standard', label: 'Standard' },
  { id: 'advanced', label: 'Advanced' },
];

export default function ExplanationPage() {
  const { topicId } = useParams();
  const { topics, settings, topicMastery, appendHistory } = usePrajna();

  const topic = topics[topicId] || topics['topic-python-loops'];
  const [level, setLevel] = useState(settings.defaultExplanationLevel || 'beginner');
  const [activeStep, setActiveStep] = useState(0);

  const explanation = topic.explanations[level] || topic.explanations.beginner;
  const mastery = topicMastery[topic.id] ?? topic.mastery;

  useEffect(() => {
    setActiveStep(0);
  }, [level, topic.id]);

  const handleLevelChange = (nextLevel) => {
    setLevel(nextLevel);
    appendHistory({
      type: 'explanation',
      title: `Explored ${topic.title} (${nextLevel})`,
      detail: `Switched explanation depth to ${nextLevel} mode`,
      topicId: topic.id,
    });
  };

  return (
    <AppShell
      title={`AI Explanation: ${topic.title}`}
      subtitle={`${topic.chapterLabel} · ${topic.estimatedMinutes} min study · Current mastery ${mastery}%`}
      action={
        <Link
          to={`/quiz/${topic.id}`}
          className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] whitespace-nowrap shrink-0 sm:text-sm"
        >
          <span>Take Quiz</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      }
    >
      {/* Interactive Level Switcher + Topic Picker */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1 rounded-xl bg-slate-200/70 p-1">
          {LEVEL_KEYS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLevelChange(item.id)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                level === item.id
                  ? 'bg-white text-[#0B1426] shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1426]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          {Object.values(topics).slice(0, 4).map((t) => (
            <Link
              key={t.id}
              to={`/explanation/${t.id}`}
              className={`rounded-lg px-3 py-1.5 font-medium transition-colors whitespace-nowrap ${
                t.id === topic.id
                  ? 'bg-[#0B1426] text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {t.title}
            </Link>
          ))}
        </div>
      </div>

      {/* 2-Zone Educational Layout: 3D Concept Visual + Analogy & Key Points */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 rounded-2xl bg-[#0B1426] border border-slate-800/80 p-5 text-white flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-sky-300">
              Interactive 3D Concept Model · {explanation.label}
            </p>
            <h2 className="mt-1 font-display text-xl font-bold">{topic.title}</h2>
            <p className="mt-1 text-xs text-slate-300">{topic.subtitle}</p>
          </div>
          <ThreeCanvas
            variant="concept"
            options={{ mode: topic.visualMode || 'loops' }}
            className="my-4 h-[260px] w-full rounded-xl lg:h-[300px]"
            ariaLabel={`3D concept visualizer for ${topic.title}`}
          />
          <p className="text-xs text-slate-400">
            The orbiting iterator bead highlights each indexed cycle around the execution ring.
          </p>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-slate-200/90 bg-white p-7 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8]">{explanation.label}</p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1426]">
              {explanation.analogyTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              {explanation.analogyBody}
            </p>

            <h4 className="mt-6 font-display text-sm font-bold text-[#0B1426]">
              Key takeaways
            </h4>
            <ul className="mt-3 space-y-2.5">
              {explanation.keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap gap-3">
            <Link
              to={`/quiz/${topic.id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] whitespace-nowrap"
            >
              <span>Check Understanding with Quiz</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to={`/diagnosis/${topic.id}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#0B1426] hover:bg-slate-50 whitespace-nowrap"
            >
              <span>View Concept Map</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Code Walkthrough & Interactive Step Tracer */}
      <section className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl bg-[#0B1426] border border-slate-800/80 p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-base font-bold">Worked Python Example</h3>
            <span className="font-mono text-xs text-sky-300">python3</span>
          </div>
          <pre className="overflow-x-auto rounded-xl bg-[#060B16] p-4 font-mono text-xs leading-relaxed text-sky-100 sm:text-sm">
            <code>{explanation.code}</code>
          </pre>
          <div className="mt-4">
            <p className="text-xs font-medium text-slate-400 mb-1.5">Console output</p>
            <pre className="overflow-x-auto rounded-xl bg-slate-900/90 border border-white/10 p-3.5 font-mono text-xs text-emerald-300">
              {explanation.output}
            </pre>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200/90 bg-white p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-base font-bold text-[#0B1426]">
                Interactive Step Trace
              </h3>
              <span className="font-mono text-xs tabular-nums text-slate-500">
                Step {activeStep + 1} / {explanation.steps.length}
              </span>
            </div>

            <div className="space-y-2.5">
              {explanation.steps.map((st, idx) => {
                const active = idx === activeStep;
                return (
                  <button
                    key={`${st.line}-${idx}`}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`w-full rounded-xl p-3.5 text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-blue-50 border border-[#1D4ED8]/30'
                        : 'bg-[#F4F7FB] border border-transparent hover:bg-slate-100'
                    }`}
                  >
                    <p className="font-mono text-xs font-semibold text-[#1D4ED8]">{st.line}</p>
                    <p className="mt-1 text-xs font-semibold text-[#0B1426]">{st.state}</p>
                    <p className="mt-0.5 text-xs text-slate-600">{st.note}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveStep((prev) => (prev + 1) % explanation.steps.length)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0B1426] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
            >
              <Play className="h-3.5 w-3.5" />
              <span>Next Step</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveStep(0)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
