import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, FileText, Search, TrendingUp } from 'lucide-react';
import AppShell from '../components/AppShell.jsx';
import { usePrajna } from '../context/PrajnaContext.jsx';

const FILTERS = ['all', 'upload', 'explanation', 'quiz', 'reteach', 'verification'];

function getTypeIcon(type) {
  switch (type) {
    case 'upload':
      return FileText;
    case 'explanation':
      return BookOpen;
    case 'verification':
    case 'reteach':
      return TrendingUp;
    default:
      return CheckCircle2;
  }
}

export default function HistoryPage() {
  const { history } = usePrajna();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return history.filter((item) => {
      const matchType = filter === 'all' || item.type === filter;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q);
      return matchType && matchQuery;
    });
  }, [history, filter, query]);

  return (
    <AppShell
      title="Learning History"
      subtitle={`${history.length} recorded study milestone(s)`}
    >
      <div className="mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative w-full lg:max-w-sm">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter activity log..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/70 p-1">
          {FILTERS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === key
                  ? 'bg-white text-[#0B1426] shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1426]'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <section className="rounded-2xl border border-slate-200/90 bg-white p-6">
        {filtered.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">
            No history entries match your current filter.
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {filtered.map((item) => {
              const Icon = getTypeIcon(item.type);
              const linkTo = item.resultId
                ? `/results/${item.resultId}`
                : item.documentId
                  ? `/document/${item.documentId}`
                  : item.topicId
                    ? `/explanation/${item.topicId}`
                    : null;

              return (
                <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 first:pt-1 last:pb-1">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1D4ED8]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0B1426]">{item.title}</p>
                      <p className="mt-0.5 text-xs text-slate-600">{item.detail}</p>
                      <p className="mt-1 text-[11px] font-mono tabular-nums text-slate-400">
                        {new Date(item.timestamp).toLocaleString()} · {item.type}
                      </p>
                    </div>
                  </div>
                  {linkTo && (
                    <Link
                      to={linkTo}
                      className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] hover:bg-blue-50 whitespace-nowrap shrink-0 self-start sm:self-center"
                    >
                      Open
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </AppShell>
  );
}
