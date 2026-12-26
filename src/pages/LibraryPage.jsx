import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Search, Trash2, Upload } from 'lucide-react';
import AppShell from '../components/AppShell.jsx';
import { usePrajna } from '../context/PrajnaContext.jsx';

export default function LibraryPage() {
  const { documents, deleteDocument } = usePrajna();
  const [query, setQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('All');

  const subjects = useMemo(() => {
    const list = new Set(documents.map((d) => d.subject));
    return ['All', ...Array.from(list)];
  }, [documents]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return documents.filter((doc) => {
      const matchesSubject = subjectFilter === 'All' || doc.subject === subjectFilter;
      const matchesQuery =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.fileName.toLowerCase().includes(q) ||
        doc.description.toLowerCase().includes(q);
      return matchesSubject && matchesQuery;
    });
  }, [documents, query, subjectFilter]);

  return (
    <AppShell
      title="My Library"
      subtitle={`${documents.length} analyzed study document(s) saved in browser storage`}
    >
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search study PDFs..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/70 p-1">
          {subjects.map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setSubjectFilter(sub)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subjectFilter === sub
                  ? 'bg-white text-[#0B1426] shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1426]'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
          <FileText className="mx-auto h-10 w-10 text-slate-300" />
          <h3 className="mt-4 font-display text-lg font-bold text-[#0B1426]">
            No matching study documents
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Upload a new PDF or clear your search filter to view all materials.
          </p>
          <Link
            to="/upload"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF]"
          >
            <Upload className="h-4 w-4" />
            <span>Upload PDF</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((doc) => (
            <article
              key={doc.id}
              className="tilt-surface flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B1426] text-sky-300">
                    <FileText className="h-5 w-5" />
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteDocument(doc.id)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                    title="Remove document"
                    aria-label={`Remove ${doc.title}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <h2 className="mt-4 font-display text-lg font-bold text-[#0B1426] leading-snug">
                  {doc.title}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {doc.subject} · {doc.pages} pages · {doc.sizeMB} MB
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-3">
                  {doc.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                  <span>{doc.chapters.length} chapters extracted</span>
                  <span className="font-mono font-semibold tabular-nums text-[#0B1426]">
                    {doc.progress}%
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden mb-4">
                  <div
                    className="h-full rounded-full bg-[#1D4ED8]"
                    style={{ width: `${doc.progress}%` }}
                  />
                </div>
                <Link
                  to={`/document/${doc.id}`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1426] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                >
                  <span>Open Analysis</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </AppShell>
  );
}
