import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, FileText, Upload } from 'lucide-react';
import AppShell from '../components/AppShell.jsx';
import ThreeCanvas from '../components/ThreeCanvas.jsx';
import { usePrajna } from '../context/PrajnaContext.jsx';
import { analyzePdfFile, validatePdfFile } from '../utils/pdfAnalyzer.js';

export default function UploadPage() {
  const { addDocument } = usePrajna();
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const [dragging, setDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);
  const [stageText, setStageText] = useState('');

  const handleFilePicked = (file) => {
    setError('');
    const result = validatePdfFile(file);
    if (!result.valid) {
      setSelectedFile(null);
      setError(result.error);
      return;
    }
    setSelectedFile(file);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setError('Choose a valid PDF file before starting analysis.');
      return;
    }
    setError('');
    setProcessing(true);
    setStageText('Reading PDF structure with PDF.js...');

    try {
      await new Promise((r) => setTimeout(r, 380));
      setStageText('Segmenting chapters and extracting keywords...');
      const doc = await analyzePdfFile(selectedFile);
      await new Promise((r) => setTimeout(r, 420));
      setStageText('Mapping concepts to adaptive study graph...');
      addDocument(doc);
      await new Promise((r) => setTimeout(r, 320));
      navigate(`/document/${doc.id}`);
    } catch (err) {
      setError(err.message || 'Unable to process this PDF file.');
      setProcessing(false);
      setStageText('');
    }
  };

  const handleLoadSample = () => {
    navigate('/document/doc-python-loops');
  };

  return (
    <AppShell
      title="Upload Study PDF"
      subtitle="Client-side PDF validation, text extraction, and chapter segmentation"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: 3D Floating PDF above glowing platform */}
        <section className="lg:col-span-5 rounded-2xl bg-[#0B1426] border border-slate-800/80 p-5 flex flex-col justify-between text-white">
          <div>
            <p className="text-xs font-medium text-sky-300">3D Document Stage</p>
            <h2 className="mt-1 font-display text-xl font-bold">
              Instant Structural Analysis
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Your PDF is processed directly in the browser using PDF.js. Nothing leaves your device and no server keys are required.
            </p>
          </div>
          <ThreeCanvas
            variant="upload"
            className="my-5 h-[280px] w-full rounded-xl lg:h-[320px]"
            ariaLabel="3D PDF document floating above a glowing upload platform"
          />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
            <span>Max size: 25 MB</span>
            <span aria-hidden="true">·</span>
            <span>Format: .pdf</span>
            <span aria-hidden="true">·</span>
            <span>LocalStorage saved</span>
          </div>
        </section>

        {/* Right: Real File Dropzone & Validation */}
        <section className="lg:col-span-7 rounded-2xl border border-slate-200/90 bg-white p-7 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-xl font-bold text-[#0B1426]">
              Select a document to analyze
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Drag and drop your PDF file below, or browse from your computer.
            </p>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                handleFilePicked(e.dataTransfer.files?.[0]);
              }}
              onClick={() => inputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
              }}
              className={`mt-6 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-colors cursor-pointer ${
                dragging
                  ? 'border-[#1D4ED8] bg-blue-50'
                  : selectedFile
                    ? 'border-emerald-300 bg-emerald-50/40'
                    : 'border-slate-300 bg-[#F4F7FB] hover:border-[#1D4ED8]/60 hover:bg-blue-50/40'
              }`}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".pdf,application/pdf"
                className="hidden"
                onChange={(e) => handleFilePicked(e.target.files?.[0])}
              />
              {selectedFile ? (
                <>
                  <CheckCircle2 className="h-11 w-11 text-emerald-600" />
                  <p className="mt-3 font-display text-base font-bold text-[#0B1426]">
                    {selectedFile.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 tabular-nums">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB · Valid PDF selected · Click to replace
                  </p>
                </>
              ) : (
                <>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm text-[#1D4ED8]">
                    <Upload className="h-6 w-6" />
                  </div>
                  <p className="mt-4 font-display text-base font-semibold text-[#0B1426]">
                    Drop your PDF here, or click to browse
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Lecture notes, textbook chapters, or Python study guides (.pdf)
                  </p>
                </>
              )}
            </div>

            {error && (
              <div role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            {processing && (
              <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3.5">
                <div className="flex items-center justify-between text-xs font-semibold text-[#1D4ED8] mb-2">
                  <span>{stageText}</span>
                  <span>Analyzing</span>
                </div>
                <div className="h-2 w-full rounded-full bg-blue-100 overflow-hidden">
                  <div className="h-full w-2/3 rounded-full bg-[#1D4ED8] transition-all duration-500" />
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={handleLoadSample}
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#1D4ED8] cursor-pointer"
            >
              <FileText className="h-4 w-4" />
              <span>Open Python Loops demo PDF</span>
            </button>

            <button
              type="button"
              disabled={!selectedFile || processing}
              onClick={handleAnalyze}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              <span>{processing ? 'Analyzing...' : 'Analyze PDF'}</span>
            </button>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
