import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  FileText,
  PlayCircle,
  TrendingUp,
  Upload,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import AppShell from '../components/AppShell.jsx';
import ThreeCanvas from '../components/ThreeCanvas.jsx';
import { usePrajna } from '../context/PrajnaContext.jsx';

export default function DashboardPage() {
  const { user, documents, topics, topicMastery, stats, weeklyProgress, history } = usePrajna();

  const firstName = (user.name || 'Student').split(' ')[0];
  const recommendedTopics = Object.values(topics)
    .sort((a, b) => (topicMastery[a.id] ?? a.mastery) - (topicMastery[b.id] ?? b.mastery))
    .slice(0, 4);

  const statItems = [
    { label: 'Total PDFs', value: stats.totalPdfs, detail: 'Analyzed locally' },
    { label: 'Topics Studied', value: stats.topicsStudied, detail: 'Mapped in library' },
    { label: 'Quizzes Completed', value: stats.quizzesCompleted, detail: 'Initial & verification' },
    { label: 'Average Score', value: `${stats.averageScore}%`, detail: 'Across attempts' },
  ];

  return (
    <AppShell
      title={`Welcome back, ${firstName}`}
      subtitle={`${user.role} · ${user.streakDays}-day study streak`}
    >
      {/* Hero Split: Continue Learning + 3D Mastery Gyroscope */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-[#0B1426] p-7 text-white border border-slate-800/80 shadow-[0_24px_48px_-28px_rgba(11,20,38,0.45)]">
          <div>
            <p className="text-xs font-medium text-sky-300">
              Continue Learning · Primary Demonstration Track
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white text-balance sm:text-3xl">
              Python Loops & Iteration Mastery
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
              Move smoothly through document analysis, adaptive 3D explanations, diagnostic quizzing, misunderstanding detection, and targeted re-teaching.
            </p>

            <div className="mt-6 max-w-md">
              <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
                <span>Current topic mastery</span>
                <span className="font-mono font-semibold tabular-nums text-sky-300">
                  {topicMastery['topic-python-loops'] ?? 52}%
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8] transition-all duration-500"
                  style={{ width: `${topicMastery['topic-python-loops'] ?? 52}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/document/doc-python-loops"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              <PlayCircle className="h-4 w-4" />
              <span>Analyze Document</span>
            </Link>
            <Link
              to="/explanation/topic-python-loops"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-4 w-4" />
              <span>AI Explanation</span>
            </Link>
            <Link
              to="/quiz/topic-python-loops"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
            >
              <span>Start Quiz</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-800/80 bg-[#0B1426] p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between px-2 pt-1 pb-2">
            <span className="text-xs font-medium text-slate-300">Overall Mastery Model</span>
            <span className="font-mono text-sm font-semibold tabular-nums text-sky-300">
              {stats.overallMastery}%
            </span>
          </div>
          <ThreeCanvas
            variant="dashboard"
            options={{ mastery: stats.overallMastery }}
            className="h-[240px] w-full rounded-xl lg:h-[260px]"
            ariaLabel="Interactive 3D gyroscope showing overall learning mastery"
          />
          <p className="px-2 pt-2 text-xs text-slate-400">
            Move your pointer across the stage to inspect the 3D mastery core.
          </p>
        </div>
      </section>

      {/* Full-width 4-Column Statistics Row */}
      <section className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statItems.map((item) => (
          <div
            key={item.label}
            className="tilt-surface rounded-2xl border border-slate-200/90 bg-white p-5"
          >
            <p className="text-xs font-medium text-slate-500">{item.label}</p>
            <p className="mt-2 font-display text-3xl font-bold tracking-tight tabular-nums text-[#0B1426]">
              {item.value}
            </p>
            <p className="mt-1 text-xs text-slate-500">{item.detail}</p>
          </div>
        ))}
      </section>

      {/* Middle Row: Learning Trajectory Chart + Weak Topics */}
      <section className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 rounded-2xl border border-slate-200/90 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <h3 className="font-display text-lg font-bold text-[#0B1426]">
                Learning Progress Trend
              </h3>
              <p className="text-xs text-slate-500">Weekly assessment score progression</p>
            </div>
            <Link
              to="/progress"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline whitespace-nowrap"
            >
              <TrendingUp className="h-3.5 w-3.5" />
              <span>Full analytics</span>
            </Link>
          </div>

          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyProgress} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="prajnaScoreFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 8px 24px -12px rgba(15,23,42,0.18)',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  name="Score (%)"
                  stroke="#1D4ED8"
                  strokeWidth={2.5}
                  fill="url(#prajnaScoreFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-2xl border border-slate-200/90 bg-white p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-bold text-[#0B1426]">Weak Topics</h3>
            <Compass className="h-4 w-4 text-slate-400" />
          </div>

          <div className="flex-1 divide-y divide-slate-100">
            {recommendedTopics.map((topic) => {
              const score = topicMastery[topic.id] ?? topic.mastery;
              const isWeak = score < 65;
              return (
                <div key={topic.id} className="py-3.5 first:pt-1 last:pb-1">
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      to={isWeak ? `/diagnosis/${topic.id}` : `/explanation/${topic.id}`}
                      className="text-sm font-semibold text-[#0B1426] hover:text-[#1D4ED8] truncate"
                    >
                      {topic.title}
                    </Link>
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isWeak ? 'text-amber-700' : 'text-emerald-700'
                      }`}
                    >
                      {score}%
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
                    <span>{topic.chapterLabel} · {isWeak ? 'Needs review' : 'On track'}</span>
                    <Link
                      to={isWeak ? `/reteach/${topic.id}` : `/quiz/${topic.id}`}
                      className="font-medium text-[#1D4ED8] hover:underline whitespace-nowrap"
                    >
                      {isWeak ? 'Re-teach' : 'Practice'}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Row: Recent Study Materials + Recent Activities */}
      <section className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200/90 bg-white p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-bold text-[#0B1426]">Recent Study Materials</h3>
            <Link to="/library" className="text-xs font-semibold text-[#1D4ED8] hover:underline">
              View library
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {documents.slice(0, 4).map((doc) => (
              <div key={doc.id} className="flex items-center justify-between gap-4 py-3.5 first:pt-1 last:pb-1">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1D4ED8]">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <Link
                      to={`/document/${doc.id}`}
                      className="block truncate text-sm font-semibold text-[#0B1426] hover:text-[#1D4ED8]"
                    >
                      {doc.title}
                    </Link>
                    <p className="mt-0.5 text-xs text-slate-500 truncate">
                      {doc.subject} · {doc.pages} pages · {doc.chapters.length} chapters
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="font-mono text-xs font-semibold tabular-nums text-slate-700">
                    {doc.progress}%
                  </span>
                  <Link
                    to={`/document/${doc.id}`}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                  >
                    Open
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200/90 bg-white p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-bold text-[#0B1426]">Recent Activities</h3>
            <Link to="/history" className="text-xs font-semibold text-[#1D4ED8] hover:underline">
              All history
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {history.slice(0, 5).map((item) => (
              <div key={item.id} className="py-3 first:pt-1 last:pb-1">
                <p className="text-sm font-medium text-[#0B1426] truncate">{item.title}</p>
                <p className="mt-0.5 text-xs text-slate-500 truncate">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100">
            <Link
              to="/upload"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F4F7FB] px-4 py-2.5 text-xs font-semibold text-[#1D4ED8] hover:bg-blue-50 transition-colors"
            >
              <Upload className="h-4 w-4" />
              <span>Upload a new PDF to analyze</span>
            </Link>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
