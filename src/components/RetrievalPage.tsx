import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Eye,
  LayoutGrid,
  Table2,
  Upload,
  X,
} from 'lucide-react';
import { RetrievedCase, UploadedStudy } from '../types';
import { RadiographImage } from './RadiographImage';

interface RetrievalPageProps {
  currentStudy: UploadedStudy | null;
  retrievedCases: RetrievedCase[];
  onGoToUpload: () => void;
  onGoToReport: () => void;
}

export function RetrievalPage({
  currentStudy,
  retrievedCases,
  onGoToUpload,
  onGoToReport,
}: RetrievalPageProps) {
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [selectedCase, setSelectedCase] = useState<RetrievedCase | null>(null);

  if (!currentStudy || retrievedCases.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center max-w-2xl mx-auto">
        <div className="mx-auto w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600">
          <Upload className="w-6 h-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-lg font-semibold text-slate-900">
          No Retrieved Cases Available Yet
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Upload a chest X-ray and run the demonstration workflow to view the top 3 retrieved
          synthetic reference cases and illustrative similarity scores.
        </p>
        <button
          type="button"
          onClick={onGoToUpload}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors focus-visible:outline-2 focus-visible:outline-sky-600"
        >
          <span>Upload Chest X-Ray</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header & View Switcher */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Similar Case Retrieval (Top 3 Matches)
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Query study: <span className="font-mono text-slate-800">{currentStudy.filename}</span>{' '}
            <span aria-hidden="true">·</span> Synthetic reference records with illustrative cosine
            similarity scores.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                viewMode === 'cards'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Cards</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                viewMode === 'table'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Table</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onGoToReport}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            <span>View Generated Report</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Synthetic Data Disclaimer */}
      <div className="bg-sky-50 border border-sky-200 rounded-xl px-4 py-3 flex items-center gap-3 text-xs text-sky-900">
        <AlertTriangle className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
        <span>
          <strong>Synthetic Demonstration Records:</strong> Retrieved cases and cosine similarity
          scores below are illustrative sample data representing simulated FAISS nearest-neighbor
          outputs.
        </span>
      </div>

      {/* Cards or Table View */}
      {viewMode === 'cards' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {retrievedCases.map((item) => (
            <article
              key={item.caseId}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between gap-2 bg-slate-50/70">
                  <div>
                    <p className="text-[11px] font-medium text-slate-500">
                      Rank 0{item.rank} Match
                    </p>
                    <h3 className="text-sm font-mono font-bold text-slate-900">
                      {item.caseId}
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] text-slate-500">Illustrative Score</p>
                    <p className="text-sm font-mono tabular-nums font-bold text-sky-700">
                      {item.similarityScore.toFixed(3)}
                    </p>
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  <RadiographImage
                    src={item.thumbnailUrl}
                    alt={`Synthetic retrieved chest X-ray ${item.caseId}`}
                    className="w-full aspect-4/3 rounded-lg border border-slate-800"
                    imgClassName="w-full h-full object-contain"
                  />

                  <div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                      <span>Cosine Similarity</span>
                      <span className="font-mono tabular-nums">
                        {(item.similarityScore * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-sm overflow-hidden">
                      <div
                        className="h-full bg-sky-600"
                        style={{ width: `${item.similarityScore * 100}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-slate-900">
                      Associated Findings (Synthetic)
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                      {item.associatedFindings.map((finding, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-sky-600 font-bold" aria-hidden="true">
                            ·
                          </span>
                          <span>{finding}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-slate-100 bg-slate-50/50">
                <button
                  type="button"
                  onClick={() => setSelectedCase(item)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-sky-800 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors focus-visible:outline-2 focus-visible:outline-sky-600"
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>View Details</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-5">Rank</th>
                  <th className="py-3 px-4">Thumbnail</th>
                  <th className="py-3 px-4">Case ID</th>
                  <th className="py-3 px-4 text-right">Illustrative Similarity</th>
                  <th className="py-3 px-4">Associated Findings</th>
                  <th className="py-3 px-5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {retrievedCases.map((item) => (
                  <tr key={item.caseId} className="hover:bg-sky-50/30">
                    <td className="py-3 px-5 font-mono tabular-nums text-slate-600">
                      0{item.rank}
                    </td>
                    <td className="py-3 px-4">
                      <RadiographImage
                        src={item.thumbnailUrl}
                        alt={`Thumbnail for ${item.caseId}`}
                        className="w-14 h-14 rounded-md border border-slate-800"
                      />
                    </td>
                    <td className="py-3 px-4 font-mono font-semibold text-slate-900 whitespace-nowrap">
                      {item.caseId}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-sky-700">
                      {item.similarityScore.toFixed(3)}
                    </td>
                    <td className="py-3 px-4 text-slate-700 max-w-md">
                      {item.associatedFindings.join(' · ')}
                    </td>
                    <td className="py-3 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedCase(item)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-800 bg-sky-50 border border-sky-200 rounded-md hover:bg-sky-100 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View Details</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Case Detail Modal */}
      {selectedCase && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 sticky top-0 bg-white">
              <div>
                <p className="text-[11px] font-medium text-sky-700 uppercase tracking-wider">
                  Synthetic Reference Case Detail
                </p>
                <h3 id="case-modal-title" className="text-lg font-mono font-bold text-slate-900">
                  {selectedCase.caseId}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-sky-600"
                aria-label="Close case details"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                <div className="sm:col-span-5">
                  <RadiographImage
                    src={selectedCase.thumbnailUrl}
                    alt={`Reference radiograph ${selectedCase.caseId}`}
                    className="w-full aspect-square rounded-lg border border-slate-800"
                    imgClassName="w-full h-full object-contain"
                  />
                </div>
                <div className="sm:col-span-7 space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-3 pb-3 border-b border-slate-100">
                    <div>
                      <span className="text-slate-500">Illustrative Similarity</span>
                      <p className="mt-0.5 font-mono tabular-nums text-base font-bold text-sky-700">
                        {selectedCase.similarityScore.toFixed(3)}
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-500">L2 Distance (Simulated)</span>
                      <p className="mt-0.5 font-mono tabular-nums text-base font-semibold text-slate-900">
                        {selectedCase.vectorDistanceL2.toFixed(3)}
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-500">Projection</span>
                      <p className="mt-0.5 font-medium text-slate-800">
                        {selectedCase.viewPosition}
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-500">Record Type</span>
                      <p className="mt-0.5 font-medium text-slate-800">
                        {selectedCase.syntheticDemographics}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900">Associated Findings</p>
                    <ul className="mt-1.5 space-y-1 text-slate-600">
                      {selectedCase.associatedFindings.map((f, i) => (
                        <li key={i}>· {f}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2 text-xs">
                <p className="font-semibold text-slate-900">
                  Synthetic Reference Report Excerpt
                </p>
                <p className="leading-relaxed text-slate-700">
                  {selectedCase.referenceReportSummary}
                </p>
              </div>

              <div className="p-4 bg-sky-50/70 border border-sky-200 rounded-lg space-y-1.5 text-xs">
                <p className="font-semibold text-sky-900">
                  RAG Grounding Contribution (Simulated)
                </p>
                <p className="leading-relaxed text-sky-900/90">
                  {selectedCase.ragContributionNote}
                </p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
