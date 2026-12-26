import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, FileText, ListChecks } from 'lucide-react';
import AppShell from '../components/AppShell.jsx';
import ThreeCanvas from '../components/ThreeCanvas.jsx';
import { usePrajna } from '../context/PrajnaContext.jsx';

export default function DocumentAnalysisPage() {
  const { id } = useParams();
  const { documents } = usePrajna();

  const document = documents.find((d) => d.id === id) || documents[0];
  const [activeChapterId, setActiveChapterId] = useState(document?.chapters[0]?.id);

  if (!document) {
    return (
      <AppShell title="Document Analysis">
        <div className="rounded-2xl bg-white p-10 text-center border border-slate-200">
          <p className="text-slate-600">Document not found.</p>
          <Link to="/library" className="mt-4 inline-block text-sm font-semibold text-[#1D4ED8]">
            Return to Library
          </Link>
        </div>
      </AppShell>
    );
  }

  const activeChapter =
    document.chapters.find((c) => c.id === activeChapterId) || document.chapters[0];

  return (
    <AppShell
      title={document.title}
      subtitle={`${document.subject} · ${document.pages} pages · ${document.chapters.length} chapters mapped`}
      action={
        <Link
          to={`/explanation/${activeChapter.topicId}`}
          className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] whitespace-nowrap shrink-0 sm:text-sm"
        >
          <span>Open AI Explanation</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      }
    >
      {/* Top 3D Exploded Document Analysis Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 rounded-2xl bg-[#0B1426] border border-slate-800/80 p-4">
          <ThreeCanvas
            variant="analysis"
            className="h-[260px] w-full rounded-xl lg:h-[290px]"
            ariaLabel="3D exploded document layers linked to floating concept topic nodes"
          />
        </div>
        <div className="lg:col-span-6 rounded-2xl border border-slate-200/90 bg-white p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-[#1D4ED8]">Document Intelligence Summary</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1426]">
              Extracted Structure & Key Topics
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {document.extractedSummary}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-100 pt-5">
            <div>
              <p className="text-xs text-slate-500">Pages</p>
              <p className="mt-1 font-display text-xl font-bold tabular-nums text-[#0B1426]">
                {document.pages}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Chapters</p>
              <p className="mt-1 font-display text-xl font-bold tabular-nums text-[#0B1426]">
                {document.chapters.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Progress</p>
              <p className="mt-1 font-display text-xl font-bold tabular-nums text-[#1D4ED8]">
                {document.progress}%
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Split Reader: Chapter Selector + Extracted Content */}
      <section className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <aside className="lg:col-span-4 rounded-2xl border border-slate-200/90 bg-white p-4">
          <h3 className="px-2 pb-3 font-display text-base font-bold text-[#0B1426]">
            Extracted Chapters
          </h3>
          <div className="space-y-2">
            {document.chapters.map((chapter) => {
              const selected = chapter.id === activeChapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveChapterId(chapter.id)}
                  className={`w-full rounded-xl p-3.5 text-left transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#0B1426] text-white'
                      : 'bg-[#F4F7FB] text-[#0B1426] hover:bg-blue-50'
                  }`}
                >
                  <p className={`text-xs font-medium ${selected ? 'text-sky-300' : 'text-slate-500'}`}>
                    Chapter {chapter.number} · Pages {chapter.pageRange}
                  </p>
                  <p className="mt-1 text-sm font-semibold leading-snug">{chapter.title}</p>
                </button>
              );
            })}
          </div>
        </aside>

        <article className="lg:col-span-8 rounded-2xl border border-slate-200/90 bg-white p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <FileText className="h-4 w-4 text-[#1D4ED8]" />
              <span>Chapter {activeChapter.number}</span>
              <span aria-hidden="true">·</span>
              <span>Pages {activeChapter.pageRange}</span>
              <span aria-hidden="true">·</span>
              <span>{document.fileName}</span>
            </div>
          </div>

          <h3 className="mt-5 font-display text-2xl font-bold text-[#0B1426]">
            {activeChapter.title}
          </h3>
          <p className="mt-2 text-sm text-slate-600">{activeChapter.summary}</p>

          <div className="mt-6 rounded-xl bg-[#F4F7FB] border border-slate-200/80 p-5">
            <p className="text-xs font-semibold text-slate-500 mb-2">Extracted reading excerpt</p>
            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#0B1426]">
              {activeChapter.excerpt}
            </pre>
          </div>

          <div className="mt-5 text-xs text-slate-500">
            Key concepts: {activeChapter.keywords.join(' · ')}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 pt-5 border-t border-slate-100">
            <Link
              to={`/explanation/${activeChapter.topicId}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] whitespace-nowrap"
            >
              <BookOpen className="h-4 w-4" />
              <span>Explain This Topic</span>
            </Link>
            <Link
              to={`/quiz/${activeChapter.topicId}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1426] hover:bg-slate-50 whitespace-nowrap"
            >
              <ListChecks className="h-4 w-4" />
              <span>Take Topic Quiz</span>
            </Link>
          </div>
        </article>
      </section>
    </AppShell>
  );
}
