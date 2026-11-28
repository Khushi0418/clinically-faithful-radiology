import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Circle,
  Loader2,
  Play,
  Upload,
} from 'lucide-react';
import { UploadedStudy } from '../types';
import { PIPELINE_STEPS_TEMPLATE } from '../data/mockDataset';
import { RadiographImage } from './RadiographImage';

interface ProcessingPageProps {
  currentStudy: UploadedStudy | null;
  completedStepCount: number;
  isProcessing: boolean;
  onReplayPipeline: () => void;
  onGoToUpload: () => void;
  onGoToRetrieval: () => void;
  onGoToReport: () => void;
}

export function ProcessingPage({
  currentStudy,
  completedStepCount,
  isProcessing,
  onReplayPipeline,
  onGoToUpload,
  onGoToRetrieval,
  onGoToReport,
}: ProcessingPageProps) {
  if (!currentStudy) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center max-w-2xl mx-auto">
        <div className="mx-auto w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600">
          <Upload className="w-6 h-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-lg font-semibold text-slate-900">
          No Chest X-Ray Loaded for Processing
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Upload a PNG/JPG radiograph or choose a synthetic sample study first to trigger the
          6-stage retrieval-augmented pipeline demonstration.
        </p>
        <button
          type="button"
          onClick={onGoToUpload}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors focus-visible:outline-2 focus-visible:outline-sky-600"
        >
          <span>Go to Upload Chest X-Ray</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    );
  }

  const totalSteps = PIPELINE_STEPS_TEMPLATE.length;
  const progressPercent = Math.round((completedStepCount / totalSteps) * 100);
  const isComplete = completedStepCount >= totalSteps && !isProcessing;

  return (
    <div className="space-y-6">
      {/* Explicit Simulation Notice */}
      <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs sm:text-sm text-sky-950">
          <p className="font-semibold">
            Simulated Pipeline Demonstration — Not Live Model Execution
          </p>
          <p className="mt-0.5 text-sky-800">
            This stage illustrates the proposed BiomedCLIP, FAISS, and LLaVA-Med workflow using
            simulated timing states and pre-authored synthetic outputs. No neural model inference
            is actively running.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Summary Card */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div>
            <p className="text-xs font-medium text-slate-500">Input Study</p>
            <p className="mt-1 text-sm font-mono font-semibold text-slate-900 break-all">
              {currentStudy.filename}
            </p>
          </div>

          <RadiographImage
            src={currentStudy.previewUrl}
            alt={`Processing radiograph ${currentStudy.filename}`}
            className="w-full aspect-square rounded-lg border border-slate-800"
            imgClassName="w-full h-full object-contain"
          />

          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-medium text-slate-700">
                {isComplete
                  ? 'Simulated Pipeline Complete'
                  : isProcessing
                  ? 'Simulating Stage Execution...'
                  : 'Ready to Run'}
              </span>
              <span className="font-mono tabular-nums font-semibold text-sky-700">
                {progressPercent}%
              </span>
            </div>
            <div className="h-2.5 w-full bg-slate-100 rounded-sm overflow-hidden">
              <div
                className="h-full bg-sky-600 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="pt-2 space-y-2.5">
            {isComplete ? (
              <>
                <button
                  type="button"
                  onClick={onGoToReport}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-600"
                >
                  <span>View Generated Report</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onGoToRetrieval}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-600"
                >
                  <span>Inspect Top 3 Similar Cases</span>
                </button>
              </>
            ) : null}

            <button
              type="button"
              disabled={isProcessing}
              onClick={onReplayPipeline}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isComplete ? 'Replay Simulation' : 'Start Simulation'}</span>
            </button>
          </div>
        </div>

        {/* Right 6-Step Pipeline */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6">
          <div className="pb-4 border-b border-slate-100 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Image Processing & RAG Pipeline
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Step-by-step demonstration of visual encoding, vector search, and report synthesis
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums text-slate-500 shrink-0">
              {completedStepCount} / {totalSteps} stages
            </span>
          </div>

          <ol className="mt-5 space-y-4">
            {PIPELINE_STEPS_TEMPLATE.map((step, index) => {
              const stepNumber = index + 1;
              const isDone = completedStepCount >= stepNumber;
              const isCurrent = isProcessing && completedStepCount + 1 === stepNumber;

              return (
                <li
                  key={step.id}
                  className={`p-4 rounded-xl border transition-colors ${
                    isCurrent
                      ? 'bg-sky-50/70 border-sky-300'
                      : isDone
                      ? 'bg-white border-slate-200'
                      : 'bg-slate-50/60 border-slate-200/80 opacity-75'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 shrink-0">
                      {isDone ? (
                        <CheckCircle2
                          className="w-5 h-5 text-sky-600"
                          aria-label="Step completed"
                        />
                      ) : isCurrent ? (
                        <Loader2
                          className="w-5 h-5 text-sky-600 animate-spin"
                          aria-label="Step running"
                        />
                      ) : (
                        <Circle
                          className="w-5 h-5 text-slate-300"
                          aria-label="Step pending"
                        />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-slate-900">
                          0{step.id}. {step.title}
                        </h3>
                        <span className="text-xs font-mono text-slate-500">
                          {step.componentLabel}
                        </span>
                      </div>

                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {step.description}
                      </p>

                      {isDone && (
                        <p className="mt-2 pt-2 border-t border-slate-100 text-[11px] font-mono text-sky-800">
                          {step.simulatedOutput}
                        </p>
                      )}
                      {isCurrent && (
                        <p className="mt-2 pt-2 border-t border-sky-200/70 text-[11px] font-mono text-sky-700">
                          Simulating stage computation...
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
