import { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  FileImage,
  RotateCcw,
  UploadCloud,
} from 'lucide-react';
import { SamplePreset, UploadedStudy } from '../types';
import {
  SAMPLE_PRESETS,
  inferArchetypeFromFilename,
} from '../data/mockDataset';
import { RadiographImage } from './RadiographImage';

interface UploadPageProps {
  currentStudy: UploadedStudy | null;
  onSelectStudy: (study: UploadedStudy) => void;
  onReset: () => void;
  onGenerateReport: () => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function UploadPage({
  currentStudy,
  onSelectStudy,
  onReset,
  onGenerateReport,
}: UploadPageProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleFile = (file: File) => {
    setErrorMessage(null);
    const validTypes = ['image/png', 'image/jpeg', 'image/jpg'];
    const lowerName = file.name.toLowerCase();
    const hasValidExt =
      lowerName.endsWith('.png') ||
      lowerName.endsWith('.jpg') ||
      lowerName.endsWith('.jpeg');

    if (!validTypes.includes(file.type) && !hasValidExt) {
      setErrorMessage(
        'Unsupported file format. Please upload a PNG or JPG chest X-ray image.'
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      const img = new Image();
      img.onload = () => {
        const format =
          file.type === 'image/png' || lowerName.endsWith('.png') ? 'PNG' : 'JPEG';
        const now = new Date();
        onSelectStudy({
          id: `STUDY-${Date.now()}`,
          filename: file.name,
          format,
          sizeBytes: file.size,
          width: img.naturalWidth || 1024,
          height: img.naturalHeight || 1024,
          previewUrl: dataUrl,
          uploadedAt: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          archetype: inferArchetypeFromFilename(file.name, file.size),
          sourceType: 'uploaded',
        });
      };
      img.onerror = () => {
        setErrorMessage('Could not read the selected image file. Please try another PNG or JPG.');
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleLoadSample = (preset: SamplePreset) => {
    setErrorMessage(null);
    const now = new Date();
    onSelectStudy({
      id: `STUDY-${Date.now()}`,
      filename: preset.filename,
      format: 'JPEG (Synthetic Sample)',
      sizeBytes: 248320,
      width: 1024,
      height: 1024,
      previewUrl: preset.thumbnailUrl,
      uploadedAt: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      archetype: preset.archetype,
      sourceType: 'sample',
    });
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      handleFile(droppedFile);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-xl font-bold text-slate-900">Upload Chest X-Ray</h2>
        <p className="mt-1 text-sm text-slate-600">
          Upload a posteroanterior (PA) chest radiograph in PNG or JPG format, or load a synthetic
          demonstration study below to execute the retrieval-augmented pipeline.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Drag & Drop + Sample Selector */}
        <div className="lg:col-span-7 space-y-6">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDrop}
            className={`bg-white border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
              isDragging
                ? 'border-sky-500 bg-sky-50/70'
                : 'border-slate-300 hover:border-sky-400'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".png,.jpg,.jpeg,image/png,image/jpeg"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFile(file);
              }}
            />

            <div className="mx-auto w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600">
              <UploadCloud className="w-6 h-6" aria-hidden="true" />
            </div>

            <h3 className="mt-4 text-base font-semibold text-slate-900">
              Drag and drop chest X-ray image here
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Supported formats: PNG, JPG, JPEG · Processed locally in browser for demonstration
            </p>

            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                Browse Image File
              </button>
              {currentStudy && (
                <button
                  type="button"
                  onClick={() => {
                    setErrorMessage(null);
                    if (fileInputRef.current) fileInputRef.current.value = '';
                    onReset();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="mt-4 inline-flex items-center gap-2 px-3 py-2 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            )}
          </div>

          {/* Quick-Load Synthetic Studies */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Synthetic Sample Chest X-Rays
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Select a prepared demonstration radiograph if no local file is available
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SAMPLE_PRESETS.map((preset) => {
                const isSelected = currentStudy?.filename === preset.filename;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleLoadSample(preset)}
                    className={`flex items-center gap-3 p-2.5 rounded-lg border text-left transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 ${
                      isSelected
                        ? 'border-sky-500 bg-sky-50/70'
                        : 'border-slate-200 bg-white hover:border-sky-300 hover:bg-slate-50'
                    }`}
                  >
                    <RadiographImage
                      src={preset.thumbnailUrl}
                      alt={preset.label}
                      className="w-14 h-14 rounded-md shrink-0 border border-slate-800"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-900 truncate">
                        {preset.label}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">
                        {preset.shortNote}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Image Preview & Actions */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <h3 className="text-sm font-semibold text-slate-900">
                Uploaded Image Preview
              </h3>
              <span className="text-xs font-mono text-slate-500">
                {currentStudy ? currentStudy.format : 'No file'}
              </span>
            </div>

            {currentStudy ? (
              <div className="mt-4 space-y-4">
                <RadiographImage
                  src={currentStudy.previewUrl}
                  alt={`Chest X-ray preview: ${currentStudy.filename}`}
                  className="w-full aspect-square rounded-lg border border-slate-800"
                  imgClassName="w-full h-full object-contain"
                />

                <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 pt-2 text-xs">
                  <div className="col-span-2">
                    <dt className="text-slate-500">Image Filename</dt>
                    <dd className="mt-0.5 font-mono font-medium text-slate-900 break-all">
                      {currentStudy.filename}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Dimensions</dt>
                    <dd className="mt-0.5 font-mono tabular-nums text-slate-800">
                      {currentStudy.width} × {currentStudy.height} px
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">File Size</dt>
                    <dd className="mt-0.5 font-mono tabular-nums text-slate-800">
                      {formatBytes(currentStudy.sizeBytes)}
                    </dd>
                  </div>
                </dl>
              </div>
            ) : (
              <div className="mt-4 aspect-square rounded-lg bg-slate-50 border border-slate-200 flex flex-col items-center justify-center p-6 text-center">
                <FileImage className="w-10 h-10 text-slate-300 mb-3" aria-hidden="true" />
                <p className="text-sm font-medium text-slate-700">
                  No radiograph selected
                </p>
                <p className="mt-1 text-xs text-slate-500 max-w-[240px]">
                  Drop a PNG/JPG chest X-ray on the left or pick a synthetic sample study to preview it here.
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
            <button
              type="button"
              disabled={!currentStudy}
              onClick={onGenerateReport}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <span>Generate Report</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              disabled={!currentStudy}
              onClick={() => {
                setErrorMessage(null);
                if (fileInputRef.current) fileInputRef.current.value = '';
                onReset();
              }}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
