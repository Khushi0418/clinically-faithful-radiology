import { Menu, Plus, RotateCcw } from 'lucide-react';
import { PageId } from '../types';
import { PERSISTENT_NOTICE, PROJECT_TITLE } from '../data/mockDataset';

interface TopBarProps {
  activePage: PageId;
  onOpenMobileMenu: () => void;
  onStartNewReport: () => void;
  onResetWorkflow: () => void;
  hasActiveWorkflow: boolean;
}

const PAGE_LABELS: Record<PageId, string> = {
  dashboard: 'Research Overview',
  upload: 'Upload Chest X-Ray',
  processing: 'Simulated Processing Pipeline',
  retrieval: 'Similar Case Retrieval',
  report: 'Generated Radiology Report',
  about: 'About the Project',
};

export function TopBar({
  activePage,
  onOpenMobileMenu,
  onStartNewReport,
  onResetWorkflow,
  hasActiveWorkflow,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
      <div className="flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-16">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 -ml-2 text-slate-600 hover:text-slate-900 rounded-md focus-visible:outline-2 focus-visible:outline-sky-600"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="hidden sm:inline truncate max-w-[380px] xl:max-w-[540px]">
                {PROJECT_TITLE}
              </span>
              <span className="hidden sm:inline text-slate-300" aria-hidden="true">
                /
              </span>
              <span className="font-medium text-sky-700 whitespace-nowrap">
                {PAGE_LABELS[activePage]}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {hasActiveWorkflow && (
            <button
              type="button"
              onClick={onResetWorkflow}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Demo</span>
            </button>
          )}
          <button
            type="button"
            onClick={onStartNewReport}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>New Report</span>
          </button>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-1.5 bg-sky-50 border-t border-sky-100 flex items-center justify-between gap-4 text-[11px] text-sky-900">
        <p className="font-medium truncate">{PERSISTENT_NOTICE}</p>
        <span className="hidden md:inline text-sky-700 whitespace-nowrap shrink-0">
          Simulated Demonstration Mode
        </span>
      </div>
    </header>
  );
}
