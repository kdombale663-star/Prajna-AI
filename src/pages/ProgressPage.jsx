import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import AppShell from '../components/AppShell.jsx';
import ThreeCanvas from '../components/ThreeCanvas.jsx';
import { usePrajna } from '../context/PrajnaContext.jsx';

export default function ProgressPage() {
  const { topics, topicMastery, quizResults, weeklyProgress, stats } = usePrajna();

  const topicChartData = Object.values(topics).map((t) => ({
    id: t.id,
    name: t.title.replace(' & Half-Open Bounds', '').replace(' & Termination', ''),
    mastery: topicMastery[t.id] ?? t.mastery,
  }));

  const barValues = topicChartData.map((d) => d.mastery);

  return (
    <AppShell
      title="Progress Tracking"
      subtitle={`Overall mastery ${stats.overallMastery}% · ${stats.quizzesCompleted} quiz attempt(s) logged`}
    >
      {/* Top 3D Architectural Mastery Monument */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-2xl bg-[#0B1426] border border-slate-800/80 p-5 text-white">
          <div className="flex items-center justify-between mb-3 px-1">
            <div>
              <p className="text-xs font-medium text-sky-300">3D Mastery Sculpture</p>
              <h2 className="font-display text-lg font-bold">Live Topic Mastery Pillars</h2>
            </div>
            <span className="font-mono text-sm font-semibold tabular-nums text-sky-300">
              {stats.overallMastery}% avg
            </span>
          </div>
          <ThreeCanvas
            variant="progress"
            options={{ values: barValues }}
            className="h-[260px] w-full rounded-xl lg:h-[290px]"
            ariaLabel="3D bar pillars representing live mastery percentages across study topics"
          />
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200/90 bg-white p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-lg font-bold text-[#0B1426]">Summary Metrics</h3>
            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#F4F7FB] p-4">
                <p className="text-xs text-slate-500">Overall Mastery</p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums text-[#1D4ED8]">
                  {stats.overallMastery}%
                </p>
              </div>
              <div className="rounded-xl bg-[#F4F7FB] p-4">
                <p className="text-xs text-slate-500">Average Quiz</p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums text-[#0B1426]">
                  {stats.averageScore}%
                </p>
              </div>
              <div className="rounded-xl bg-[#F4F7FB] p-4">
                <p className="text-xs text-slate-500">PDFs Analyzed</p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums text-[#0B1426]">
                  {stats.totalPdfs}
                </p>
              </div>
              <div className="rounded-xl bg-[#F4F7FB] p-4">
                <p className="text-xs text-slate-500">Weak Topics</p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums text-amber-700">
                  {stats.weakTopics.length}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 text-xs leading-relaxed text-slate-500">
            Completing quizzes, adaptive re-teaching lessons, and verification checks immediately updates these visualizations and persists them to LocalStorage.
          </p>
        </div>
      </section>

      {/* Interactive Recharts Analytics */}
      <section className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-2xl border border-slate-200/90 bg-white p-6">
          <h3 className="font-display text-base font-bold text-[#0B1426] mb-1">
            Mastery by Topic (%)
          </h3>
          <p className="text-xs text-slate-500 mb-4">Updated after every quiz and re-teach check</p>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topicChartData} margin={{ top: 8, right: 12, left: -16, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #E2E8F0', fontSize: '12px' }} />
                <Bar dataKey="mastery" name="Mastery (%)" fill="#1D4ED8" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-slate-200/90 bg-white p-6">
          <h3 className="font-display text-base font-bold text-[#0B1426] mb-1">
            Weekly Study Minutes & Score
          </h3>
          <p className="text-xs text-slate-500 mb-4">Recent 7-day consistency snapshot</p>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyProgress} margin={{ top: 8, right: 12, left: -16, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #E2E8F0', fontSize: '12px' }} />
                <Line type="monotone" dataKey="score" name="Quiz Score (%)" stroke="#1D4ED8" strokeWidth={2.5} dot={{ r: 3.5 }} />
                <Line type="monotone" dataKey="minutes" name="Study Minutes" stroke="#6366F1" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Quiz Attempts Table */}
      <section className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6">
        <h3 className="font-display text-base font-bold text-[#0B1426] mb-4">
          Quiz & Verification Attempts
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="py-2.5 pr-4 font-semibold">Topic</th>
                <th className="py-2.5 px-4 font-semibold">Mode</th>
                <th className="py-2.5 px-4 font-semibold text-right">Score</th>
                <th className="py-2.5 px-4 font-semibold text-right">Result</th>
                <th className="py-2.5 pl-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {quizResults.map((res) => (
                <tr key={res.id} className="hover:bg-[#F4F7FB]">
                  <td className="py-3 pr-4 font-medium text-[#0B1426]">{res.topicTitle}</td>
                  <td className="py-3 px-4 text-xs text-slate-600 capitalize">{res.mode}</td>
                  <td className="py-3 px-4 text-right font-mono font-semibold tabular-nums text-[#0B1426]">
                    {res.scorePercent}%
                  </td>
                  <td className={`py-3 px-4 text-right text-xs font-semibold ${res.passed ? 'text-emerald-700' : 'text-amber-700'}`}>
                    {res.passed ? 'Passed' : 'Review'}
                  </td>
                  <td className="py-3 pl-4 text-right">
                    <Link to={`/results/${res.id}`} className="text-xs font-semibold text-[#1D4ED8] hover:underline">
                      Review
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}
