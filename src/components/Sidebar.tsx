import {
  Activity,
  BookOpen,
  Cpu,
  FileText,
  Layers,
  ShieldAlert,
  Upload,
  X,
} from 'lucide-react';
import { PageId } from '../types';
import { PERSISTENT_NOTICE } from '../data/mockDataset';

interface SidebarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  hasStudy: boolean;
  pipelineCompleted: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavItem {
  id: PageId;
  label: string;
  stepNumber: string;
  icon: React.ComponentType<{ className?: string }>;
  stateHint?: string;
}

export function Sidebar({
  activePage,
  onNavigate,
  hasStudy,
  pipelineCompleted,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const navItems: NavItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      stepNumber: '01',
      icon: Activity,
    },
    {
      id: 'upload',
      label: 'Upload Chest X-Ray',
      stepNumber: '02',
      icon: Upload,
      stateHint: hasStudy ? 'Ready' : undefined,
    },
    {
      id: 'processing',
      label: 'Image Processing',
      stepNumber: '03',
      icon: Cpu,
      stateHint: pipelineCompleted ? 'Done' : undefined,
    },
    {
      id: 'retrieval',
      label: 'Similar Case Retrieval',
      stepNumber: '04',
      icon: Layers,
      stateHint: pipelineCompleted ? '3 Cases' : undefined,
    },
    {
      id: 'report',
      label: 'Generated Report',
      stepNumber: '05',
      icon: FileText,
      stateHint: pipelineCompleted ? 'Available' : undefined,
    },
    {
      id: 'about',
      label: 'About the Project',
      stepNumber: '06',
      icon: BookOpen,
    },
  ];

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200 w-[272px]">
      <div className="px-5 py-5 border-b border-slate-200">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-sky-700 uppercase">
              MedRAG Research
            </p>
            <h1 className="mt-1 text-sm font-semibold leading-snug text-slate-900">
              Clinically Faithful Medical Image Report Generation
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Retrieval-Augmented VLM Prototype
            </p>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-2 -mr-2 text-slate-500 hover:text-slate-900 rounded-md focus-visible:outline-2 focus-visible:outline-sky-600"
            aria-label="Close navigation menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Main navigation">
        <p className="px-3 pb-2 text-[11px] font-medium text-slate-400 tracking-wide uppercase">
          Research Workflow
        </p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-left text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-sky-600 whitespace-nowrap ${
                isActive
                  ? 'bg-sky-50 text-sky-900 border border-sky-200'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-sky-600' : 'text-slate-400'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </span>
              <span
                className={`text-[11px] font-mono tabular-nums shrink-0 ${
                  isActive ? 'text-sky-700' : 'text-slate-400'
                }`}
              >
                {item.stateHint ? item.stateHint : item.stepNumber}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200 bg-sky-50/60">
        <div className="p-3 bg-white border border-sky-200 rounded-lg">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-900">
            <ShieldAlert className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
            <span>Research Notice</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            {PERSISTENT_NOTICE}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block shrink-0">{sidebarContent}</aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
