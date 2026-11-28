import { useState } from 'react';
import {
  AlertTriangle,
  Contrast,
  Download,
  FileText,
  Layers,
  Loader2,
  RotateCcw,
  Sun,
  Upload,
} from 'lucide-react';
import { RadiologyReport, UploadedStudy } from '../types';
import { RadiographImage } from './RadiographImage';
import { downloadPdfReport, downloadTxtReport } from '../utils/exportReport';

interface ReportPageProps {
  currentStudy: UploadedStudy | null;
  report: RadiologyReport | null;
  onViewSupportingCases: () => void;
  onGenerateAnother: () => void;
  onGoToUpload: () => void;
}

export function ReportPage({
  currentStudy,
  report,
  onViewSupportingCases,
  onGenerateAnother,
  onGoToUpload,
}: ReportPageProps) {
  const [contrastBoost, setContrastBoost] = useState(false);
  const [inverted, setInverted] = useState(false);
  const [brightnessBoost, setBrightnessBoost] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  if (!currentStudy || !report) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center max-w-2xl mx-auto">
        <div className="mx-auto w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600">
          <Upload className="w-6 h-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-lg font-semibold text-slate-900">
          No Generated Report Available
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Upload a chest X-ray image and complete the simulated processing workflow to inspect
          and download a structured demonstration report.
        </p>
        <button
          type="button"
          onClick={onGoToUpload}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors focus-visible:outline-2 focus-visible:outline-sky-600"
        >
          <span>Upload Chest X-Ray</span>
        </button>
      </div>
    );
  }

  const handleDownloadTxt = () => {
    setExportError(null);
    downloadTxtReport(report);
  };

  const handleDownloadPdf = async () => {
    setExportError(null);
    setIsExportingPdf(true);
    try {
      await downloadPdfReport(report, currentStudy);
    } catch {
      setExportError('Unable to generate the PDF report in this browser session. Please try TXT download.');
    } finally {
      setIsExportingPdf(false);
    }
  };

  const filterValue = [
    contrastBoost ? 'contrast(1.3)' : 'contrast(1)',
    brightnessBoost ? 'brightness(1.18)' : 'brightness(1)',
    inverted ? 'invert(1)' : 'invert(0)',
  ].join(' ');

  return (
    <div className="space-y-6">
      {/* Top Action & Disclaimer Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono">
            <span className="font-semibold text-sky-700">{report.reportId}</span>
            <span aria-hidden="true">·</span>
            <span>{report.generatedAt}</span>
            <span aria-hidden="true">·</span>
            <span>Illustrative Sample Output</span>
          </div>
          <h2 className="mt-1 text-xl font-bold text-slate-900">
            Generated Radiology Report
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            disabled={isExportingPdf}
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 disabled:opacity-60 disabled:cursor-wait transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            {isExportingPdf ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{isExportingPdf ? 'Generating PDF...' : 'Download PDF'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadTxt}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download TXT</span>
          </button>

          <button
            type="button"
            onClick={onViewSupportingCases}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            <span>View Supporting Cases</span>
          </button>

          <button
            type="button"
            onClick={onGenerateAnother}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-sky-800 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Generate Another Report</span>
          </button>
        </div>
      </div>

      {exportError && (
        <div
          role="alert"
          className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 text-xs text-rose-800"
        >
          {exportError}
        </div>
      )}

      {/* Prominent Non-Clinical Disclaimer */}
      <div className="bg-sky-50 border border-sky-200 rounded-xl px-4 py-3 flex items-start gap-3 text-xs text-sky-950">
        <AlertTriangle className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong>Illustrative Sample Output Only:</strong> The structured sections below contain
          simulated demonstration text grounded in synthetic reference records. This output is not
          a real medical interpretation and must not be used for clinical diagnosis.
        </p>
      </div>

      {/* Two-Column Radiograph + Structured Report Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Radiograph Viewer with Lightbox Controls */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900">Query Radiograph</h3>
            <span className="text-[11px] font-mono text-slate-500">Lightbox</span>
          </div>

          <RadiographImage
            src={currentStudy.previewUrl}
            alt={`Query radiograph ${currentStudy.filename}`}
            className="w-full aspect-square rounded-lg border border-slate-800"
            imgClassName="w-full h-full object-contain transition-all duration-150"
            style={{ filter: filterValue }}
          />

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setContrastBoost((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                contrastBoost
                  ? 'bg-sky-50 border-sky-300 text-sky-800'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Contrast className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Contrast</span>
            </button>
            <button
              type="button"
              onClick={() => setBrightnessBoost((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                brightnessBoost
                  ? 'bg-sky-50 border-sky-300 text-sky-800'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Brightness</span>
            </button>
            <button
              type="button"
              onClick={() => setInverted((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                inverted
                  ? 'bg-sky-50 border-sky-300 text-sky-800'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>Invert</span>
            </button>
          </div>

          <dl className="pt-3 border-t border-slate-100 space-y-2 text-xs">
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Filename</dt>
              <dd className="font-mono text-slate-800 truncate max-w-[190px]">
                {report.studyFilename}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Dimensions</dt>
              <dd className="font-mono tabular-nums text-slate-800">
                {currentStudy.width} × {currentStudy.height}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Evidence Window</dt>
              <dd className="font-mono tabular-nums text-sky-700 font-medium">
                Top 3 FAISS Cases
              </dd>
            </div>
          </dl>
        </aside>

        {/* Right: Structured Report */}
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {/* A. FINDINGS */}
          <div className="p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold tracking-wide text-sky-800 uppercase">
                A. Findings
              </h3>
              <span className="text-xs text-slate-400">Anatomical Subsections</span>
            </div>

            <div className="grid grid-cols-1 gap-4 text-sm">
              <div className="pb-4 border-b border-slate-100">
                <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wide">
                  Lungs
                </h4>
                <p className="mt-1.5 text-slate-700 leading-relaxed">
                  {report.findings.lungs}
                </p>
              </div>

              <div className="pb-4 border-b border-slate-100">
                <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wide">
                  Pleura
                </h4>
                <p className="mt-1.5 text-slate-700 leading-relaxed">
                  {report.findings.pleura}
                </p>
              </div>

              <div className="pb-4 border-b border-slate-100">
                <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wide">
                  Heart and Mediastinum
                </h4>
                <p className="mt-1.5 text-slate-700 leading-relaxed">
                  {report.findings.heartAndMediastinum}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wide">
                  Bones and Devices
                </h4>
                <p className="mt-1.5 text-slate-700 leading-relaxed">
                  {report.findings.bonesAndDevices}
                </p>
              </div>
            </div>
          </div>

          {/* B. IMPRESSION */}
          <div className="p-6 bg-sky-50/40 space-y-2">
            <h3 className="text-sm font-bold tracking-wide text-sky-800 uppercase">
              B. Impression
            </h3>
            <p className="text-sm font-medium leading-relaxed text-slate-900">
              {report.impression}
            </p>
          </div>

          {/* C. SUPPORTING EVIDENCE */}
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold tracking-wide text-sky-800 uppercase">
                C. Supporting Evidence
              </h3>
              <button
                type="button"
                onClick={onViewSupportingCases}
                className="text-xs font-semibold text-sky-700 hover:underline focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                Open Retrieval Comparison
              </button>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    <th className="py-2.5 px-4">Retrieved Case ID</th>
                    <th className="py-2.5 px-4 text-right">Similarity Score</th>
                    <th className="py-2.5 px-4">Associated Findings (Synthetic)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {report.supportingEvidence.map((ev) => (
                    <tr key={ev.caseId} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-mono font-semibold text-slate-900 whitespace-nowrap">
                        {ev.caseId}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-sky-700 whitespace-nowrap">
                        {ev.similarityScore.toFixed(3)}
                      </td>
                      <td className="py-3 px-4 text-slate-700">
                        {ev.associatedFindings.join(' · ')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
