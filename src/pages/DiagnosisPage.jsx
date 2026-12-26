import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowRight, CheckCircle2, Info, XCircle } from 'lucide-react';
import AppShell from '../components/AppShell.jsx';
import ThreeCanvas from '../components/ThreeCanvas.jsx';
import { usePrajna } from '../context/PrajnaContext.jsx';

const STATUS_META = {
  mastered: { label: 'Mastered', color: 'text-emerald-700', bar: 'bg-emerald-500', icon: CheckCircle2 },
  developing: { label: 'Developing', color: 'text-sky-700', bar: 'bg-sky-500', icon: Info },
  weak: { label: 'Weak Area', color: 'text-amber-700', bar: 'bg-amber-500', icon: AlertTriangle },
  misunderstood: { label: 'Misunderstood', color: 'text-red-700', bar: 'bg-red-500', icon: XCircle },
};

export default function DiagnosisPage() {
  const { topicId } = useParams();
  const { topics, diagnoses } = usePrajna();

  const topic = topics[topicId] || topics['topic-python-loops'];
  const diagnosis = diagnoses[topic.id] || diagnoses['topic-python-loops'];
  const concepts = diagnosis?.concepts || [];

  return (
    <AppShell
      title={`Misunderstanding Detection: ${topic.title}`}
      subtitle="Rule-based concept map identifying mastered, weak, and misunderstood areas"
      action={
        <Link
          to={`/reteach/${topic.id}`}
          className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] whitespace-nowrap shrink-0 sm:text-sm"
        >
          <span>Start Adaptive Re-teaching</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      }
    >
      {/* 3D Concept Mapping Stage + Diagnostic Summary */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 rounded-2xl bg-[#0B1426] border border-slate-800/80 p-5 text-white flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-sky-300">3D Diagnostic Concept Graph</p>
            <h2 className="mt-1 font-display text-xl font-bold">Spatial Concept Relationships</h2>
          </div>
          <ThreeCanvas
            variant="diagnosis"
            options={{ concepts }}
            className="my-4 h-[260px] w-full rounded-xl lg:h-[300px]"
            ariaLabel="Interactive 3D concept graph showing mastered, developing, weak, and misunderstood sub-concepts"
          />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> Mastered (Sphere)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 bg-sky-400" /> Developing (Cube)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 bg-amber-400" /> Weak (Cube)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rotate-45 bg-red-400" /> Misunderstood (Prism)
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-slate-200/90 bg-white p-7 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8]">
              Diagnostic Summary · Source score {diagnosis?.sourceScore ?? 50}%
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1426]">
              {diagnosis?.overallStatus === 'strong'
                ? 'Strong conceptual mastery detected'
                : 'Targeted misconceptions identified'}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {diagnosis?.summary}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-100 pt-5">
              <div>
                <p className="text-xs text-slate-500">Mastered</p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums text-emerald-700">
                  {concepts.filter((c) => c.status === 'mastered').length}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Weak</p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums text-amber-700">
                  {concepts.filter((c) => c.status === 'weak').length}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Misunderstood</p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums text-red-700">
                  {concepts.filter((c) => c.status === 'misunderstood').length}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 pt-5 border-t border-slate-100">
            <Link
              to={`/reteach/${topic.id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] whitespace-nowrap"
            >
              <span>Launch Adaptive Re-teaching</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to={`/quiz/${topic.id}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#0B1426] hover:bg-slate-50 whitespace-nowrap"
            >
              <span>Retake Quiz</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Concept Breakdown List */}
      <section className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6">
        <h3 className="font-display text-lg font-bold text-[#0B1426] mb-4">
          Detected Sub-Concept Patterns
        </h3>
        <div className="divide-y divide-slate-100">
          {concepts.map((concept) => {
            const meta = STATUS_META[concept.status] || STATUS_META.developing;
            const Icon = meta.icon;
            return (
              <div key={concept.conceptId} className="py-4 first:pt-1 last:pb-1 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-4">
                  <div className="flex items-center gap-2">
                    <Icon className={`h-4 w-4 shrink-0 ${meta.color}`} />
                    <span className="text-sm font-semibold text-[#0B1426]">{concept.name}</span>
                  </div>
                  <p className={`mt-1 ml-6 text-xs font-medium ${meta.color}`}>
                    {meta.label} · {concept.accuracy}% accuracy
                  </p>
                </div>

                <div className="md:col-span-3">
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${meta.bar}`}
                      style={{ width: `${Math.max(6, concept.accuracy)}%` }}
                    />
                  </div>
                </div>

                <div className="md:col-span-5 text-xs leading-relaxed text-slate-600">
                  {concept.misconception}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </AppShell>
  );
}
