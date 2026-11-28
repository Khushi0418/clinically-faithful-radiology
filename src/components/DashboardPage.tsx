import { useState } from 'react';
import { ArrowRight, Database, FileCheck2, Layers, Plus, SearchCheck } from 'lucide-react';
import {
  ActivityRecord,
  CorpusDistributionItem,
} from '../types';
import {
  CORPUS_DISTRIBUTION,
  PROJECT_TITLE,
  TOTAL_DEMO_DATABASE_CASES,
} from '../data/mockDataset';

interface DashboardPageProps {
  reportsGeneratedCount: number;
  recentActivities: ActivityRecord[];
  onStartNewReport: () => void;
  onInspectActivity: (activity: ActivityRecord) => void;
  onNavigateAbout: () => void;
}

export function DashboardPage({
  reportsGeneratedCount,
  recentActivities,
  onStartNewReport,
  onInspectActivity,
  onNavigateAbout,
}: DashboardPageProps) {
  const [hoveredCategory, setHoveredCategory] = useState<CorpusDistributionItem | null>(
    CORPUS_DISTRIBUTION[0]
  );

  const maxCaseCount = Math.max(...CORPUS_DISTRIBUTION.map((item) => item.caseCount));

  // Illustrative top-K cosine similarity decay data points for SVG chart
  const rankDecayPoints = [
    { rank: 'Top 1', similarity: 0.942 },
    { rank: 'Top 2', similarity: 0.897 },
    { rank: 'Top 3', similarity: 0.864 },
    { rank: 'Top 4', similarity: 0.821 },
    { rank: 'Top 5', similarity: 0.785 },
  ];

  const chartW = 360;
  const chartH = 160;
  const padX = 36;
  const padY = 22;
  const innerW = chartW - padX * 2;
  const innerH = chartH - padY * 2;

  const polylinePoints = rankDecayPoints
    .map((pt, idx) => {
      const x = padX + (idx / (rankDecayPoints.length - 1)) * innerW;
      const y = padY + ((1.0 - pt.similarity) / 0.3) * innerH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="space-y-8">
      {/* Project Header Banner */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
              Academic Research Demonstration
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              {PROJECT_TITLE}
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-600">
              An interactive research prototype demonstrating how retrieval-augmented generation
              grounds automated chest X-ray reporting. By pairing simulated BiomedCLIP visual
              embeddings and FAISS nearest-neighbor retrieval with structured LLaVA-Med synthesis,
              generated findings remain anchored to verifiable reference cases.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onStartNewReport}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Start New Report</span>
            </button>
            <button
              type="button"
              onClick={onNavigateAbout}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <span>Architecture Overview</span>
              <ArrowRight className="w-4 h-4 text-slate-500" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 4 Key Metrics Grid */}
      <section aria-label="Demonstration metrics" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Total X-Ray Cases (Demo DB)
            </span>
            <Database className="w-4 h-4 text-sky-600" aria-hidden="true" />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900 font-mono tabular-nums">
            {TOTAL_DEMO_DATABASE_CASES.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Synthetic PA chest radiograph records
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Reports Generated
            </span>
            <FileCheck2 className="w-4 h-4 text-sky-600" aria-hidden="true" />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900 font-mono tabular-nums">
            {reportsGeneratedCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Illustrative structured demonstration runs
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Retrieval Status
            </span>
            <SearchCheck className="w-4 h-4 text-sky-600" aria-hidden="true" />
          </div>
          <p className="mt-3 text-lg font-semibold text-slate-900">
            Simulated Index Ready
          </p>
          <p className="mt-1 text-xs text-slate-500 font-mono tabular-nums">
            512-d BiomedCLIP · FAISS FlatIP
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Evidence Grounding
            </span>
            <Layers className="w-4 h-4 text-sky-600" aria-hidden="true" />
          </div>
          <p className="mt-3 text-lg font-semibold text-slate-900 font-mono tabular-nums">
            Top-3 Context Cases
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Conditioned LLaVA-Med synthesis (simulated)
          </p>
        </div>
      </section>

      {/* Interactive Corpus & Similarity Visualizations */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Demonstration Index Distribution
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Synthetic reference cases by thoracic finding category (hover to inspect)
              </p>
            </div>
            {hoveredCategory && (
              <div className="text-xs text-slate-600 font-mono tabular-nums">
                {hoveredCategory.category}: {hoveredCategory.caseCount} cases · Mean sim{' '}
                {hoveredCategory.meanSimilarity.toFixed(3)}
              </div>
            )}
          </div>

          <div className="mt-5 space-y-3.5">
            {CORPUS_DISTRIBUTION.map((item) => {
              const widthPercent = (item.caseCount / maxCaseCount) * 100;
              const isSelected = hoveredCategory?.category === item.category;
              return (
                <button
                  key={item.category}
                  type="button"
                  onMouseEnter={() => setHoveredCategory(item)}
                  onFocus={() => setHoveredCategory(item)}
                  onClick={() => setHoveredCategory(item)}
                  className="w-full text-left group focus-visible:outline-2 focus-visible:outline-sky-600 rounded"
                >
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span
                      className={`font-medium ${
                        isSelected ? 'text-sky-800' : 'text-slate-700'
                      }`}
                    >
                      {item.category}
                    </span>
                    <span className="font-mono tabular-nums text-slate-500">
                      {item.caseCount} cases ({item.sharePercent.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full bg-slate-100 rounded-sm overflow-hidden">
                    <div
                      className={`h-full transition-colors duration-150 ${
                        isSelected ? 'bg-sky-600' : 'bg-sky-400/80 group-hover:bg-sky-500'
                      }`}
                      style={{ width: `${widthPercent}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Top-K Retrieval Similarity Profile
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Illustrative cosine similarity across nearest FAISS candidates
            </p>
          </div>

          <div className="mt-4 bg-slate-50 border border-slate-100 rounded-lg p-3">
            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="w-full h-44"
              role="img"
              aria-label="Illustrative cosine similarity decay chart across top 5 retrieved cases"
            >
              {/* Horizontal reference gridlines */}
              {[0.75, 0.85, 0.95].map((val) => {
                const y = padY + ((1.0 - val) / 0.3) * innerH;
                return (
                  <g key={val}>
                    <line
                      x1={padX}
                      y1={y}
                      x2={chartW - padX}
                      y2={y}
                      stroke="#CBD5E1"
                      strokeDasharray="3 3"
                      strokeWidth="1"
                    />
                    <text
                      x={padX - 6}
                      y={y + 3}
                      textAnchor="end"
                      className="fill-slate-400 text-[10px] font-mono"
                    >
                      {val.toFixed(2)}
                    </text>
                  </g>
                );
              })}

              {/* Top-3 cutoff shading */}
              <rect
                x={padX}
                y={padY}
                width={innerW * 0.5}
                height={innerH}
                fill="#E0F2FE"
                opacity="0.55"
              />

              {/* Similarity polyline */}
              <polyline
                fill="none"
                stroke="#0284C7"
                strokeWidth="2.5"
                points={polylinePoints}
              />

              {/* Data points */}
              {rankDecayPoints.map((pt, idx) => {
                const x = padX + (idx / (rankDecayPoints.length - 1)) * innerW;
                const y = padY + ((1.0 - pt.similarity) / 0.3) * innerH;
                const inTop3 = idx < 3;
                return (
                  <g key={pt.rank}>
                    <circle
                      cx={x}
                      cy={y}
                      r={inTop3 ? 4.5 : 3.5}
                      fill={inTop3 ? '#0284C7' : '#94A3B8'}
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                    <text
                      x={x}
                      y={y - 9}
                      textAnchor="middle"
                      className="fill-slate-700 text-[10px] font-mono"
                    >
                      {pt.similarity.toFixed(3)}
                    </text>
                    <text
                      x={x}
                      y={chartH - 5}
                      textAnchor="middle"
                      className="fill-slate-500 text-[10px]"
                    >
                      {pt.rank}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
            <span>Highlighted zone: Top-3 Evidence Window</span>
            <span className="font-mono tabular-nums text-sky-700 font-medium">
              k = 3 selected
            </span>
          </div>
        </div>
      </section>

      {/* Recent Demonstration Activity Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Recent Demonstration Activity
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Simulated evaluation runs with top-matched synthetic reference records
            </p>
          </div>
          <button
            type="button"
            onClick={onStartNewReport}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            <span>Run New Chest X-Ray</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-6">Run ID</th>
                <th className="py-3 px-4">Study Filename</th>
                <th className="py-3 px-4">Top Retrieved Case</th>
                <th className="py-3 px-4 text-right">Similarity</th>
                <th className="py-3 px-4">Illustrative Finding</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {recentActivities.map((activity) => (
                <tr
                  key={activity.id}
                  className="hover:bg-sky-50/40 transition-colors"
                >
                  <td className="py-3 px-6 font-mono tabular-nums font-medium text-slate-900 whitespace-nowrap">
                    {activity.id}
                  </td>
                  <td className="py-3 px-4 text-slate-700 font-mono truncate max-w-[180px]">
                    {activity.filename}
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-sky-800 whitespace-nowrap">
                    {activity.topMatchId}
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-900">
                    {activity.similarityScore.toFixed(3)}
                  </td>
                  <td className="py-3 px-4 text-slate-600 max-w-[240px] truncate">
                    {activity.findingLabel}
                  </td>
                  <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                    {activity.status}
                  </td>
                  <td className="py-3 px-6 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onInspectActivity(activity)}
                      className="text-sky-700 hover:text-sky-900 font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-sky-600"
                    >
                      Inspect Report
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
