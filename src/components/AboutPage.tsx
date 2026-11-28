import { ArrowRight, Cpu, Database, FileText, Layers, ScanLine } from 'lucide-react';
import { PROJECT_TITLE } from '../data/mockDataset';

interface AboutPageProps {
  onStartNewReport: () => void;
}

const ARCHITECTURE_STAGES = [
  {
    step: '01',
    title: 'Input Chest X-Ray',
    detail: 'PA radiograph normalized to 224×224 tensor representation.',
    icon: ScanLine,
  },
  {
    step: '02',
    title: 'BiomedCLIP Encoder',
    detail: 'Generates 512-d biomedical vision-language image embeddings.',
    icon: Cpu,
  },
  {
    step: '03',
    title: 'FAISS Vector Index',
    detail: 'Performs fast cosine similarity search across historical cases.',
    icon: Database,
  },
  {
    step: '04',
    title: 'Top-3 Case Retrieval',
    detail: 'Extracts nearest radiographs and verified historical findings.',
    icon: Layers,
  },
  {
    step: '05',
    title: 'LLaVA-Med + RAG',
    detail: 'Synthesizes structured Findings and Impression grounded in evidence.',
    icon: FileText,
  },
];

const TECH_STACK = [
  {
    name: 'Python',
    role: 'Core Pipeline & Orchestration',
    description:
      'Primary research programming environment coordinating preprocessing, embedding extraction, index queries, and evaluation scripts.',
  },
  {
    name: 'PyTorch',
    role: 'Deep Learning Tensor Runtime',
    description:
      'Provides tensor operations, vision transforms, GPU inference acceleration, and model weight loading for multimodal encoders.',
  },
  {
    name: 'BiomedCLIP',
    role: 'Domain-Specific Image Embeddings',
    description:
      'Vision-language encoder pre-trained on biomedical image-text pairs (PMC-15M) to produce semantically aligned chest X-ray feature vectors.',
  },
  {
    name: 'FAISS',
    role: 'Similarity Search & Vector Indexing',
    description:
      'Facebook AI Similarity Search library enabling sub-millisecond k-nearest-neighbor retrieval across large chest radiograph embedding corpora.',
  },
  {
    name: 'LLaVA-Med',
    role: 'Biomedical Vision-Language Generation',
    description:
      'Multimodal large language model adapted for biomedical visual instruction tuning to compose coherent anatomical descriptions.',
  },
  {
    name: 'Gradio / React',
    role: 'Interactive Research Interface',
    description:
      'Frontend demonstration layer (React + Tailwind CSS in this prototype; Gradio in rapid Python notebooks) for inspecting retrieval provenance.',
  },
];

export function AboutPage({ onStartNewReport }: AboutPageProps) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
          Academic Project Documentation
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">
          {PROJECT_TITLE}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 max-w-4xl">
          This university research prototype investigates how non-parametric retrieval from a
          curated chest radiograph corpus can anchor vision-language generation, reducing spurious
          hallucinations while preserving structured clinical reporting conventions.
        </p>
      </section>

      {/* Problem Statement & Objectives */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h3 className="text-base font-bold text-slate-900">
            01. Problem Statement
          </h3>
          <p className="text-sm leading-relaxed text-slate-600">
            Standard end-to-end medical image captioning models often suffer from factual
            hallucinations—such as fabricating nonexistent support devices, misidentifying laterality,
            or omitting negative observations—because they rely purely on parametric weights memorized
            during training.
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            Without explicit reference to verified historical cases, clinicians cannot easily verify
            why a vision-language model produced a given diagnostic phrase, limiting interpretability
            and trust in academic research evaluations.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h3 className="text-base font-bold text-slate-900">
            02. Research Objectives
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-600">
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs font-semibold text-sky-700 mt-0.5">01</span>
              <span>
                Encode chest radiographs into a biomedical visual-semantic space using BiomedCLIP
                embeddings rather than general-domain natural image encoders.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs font-semibold text-sky-700 mt-0.5">02</span>
              <span>
                Retrieve the top-k morphologically and clinically similar reference studies via FAISS
                nearest-neighbor indexing.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs font-semibold text-sky-700 mt-0.5">03</span>
              <span>
                Condition LLaVA-Med report synthesis on retrieved reports to improve clinical
                faithfulness, terminology consistency, and anatomical completeness.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs font-semibold text-sky-700 mt-0.5">04</span>
              <span>
                Present explicit supporting evidence citations alongside structured Findings and
                Impression sections.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Proposed Architecture Flow */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            03. Proposed System Architecture
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            End-to-end data flow from query radiograph ingestion to evidence-grounded report output
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
          {ARCHITECTURE_STAGES.map((stage) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.step}
                className="p-4 bg-sky-50/50 border border-sky-200/80 rounded-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-sky-700">
                      {stage.step}
                    </span>
                    <Icon className="w-4 h-4 text-sky-600" aria-hidden="true" />
                  </div>
                  <h4 className="mt-3 text-sm font-semibold text-slate-900">
                    {stage.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {stage.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Retrieval-Augmented Generation Explanation */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h3 className="text-base font-bold text-slate-900">
          04. Retrieval-Augmented Generation (RAG) Mechanism
        </h3>
        <p className="text-sm leading-relaxed text-slate-600">
          In the proposed RAG framework, the query chest X-ray is never interpreted in isolation.
          Instead, its BiomedCLIP embedding vector queries a FAISS index of previously curated
          radiology studies. The top 3 retrieved cases supply concrete contextual evidence—including
          established terminology for pleural, parenchymal, and cardiomediastinal appearances.
        </p>
        <p className="text-sm leading-relaxed text-slate-600">
          When this retrieved context is injected into the LLaVA-Med multimodal prompt alongside the
          query image, the generator aligns its structured output (Lungs, Pleura, Heart and
          Mediastinum, Bones and Devices) with observable patterns, enabling human reviewers to
          audit every statement against retrieved case IDs and similarity scores.
        </p>
      </section>

      {/* Technology Stack */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              05. Research Technologies & Prototype Stack
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Core machine learning stack proposed for the full architecture and frontend demonstration
            </p>
          </div>
          <button
            type="button"
            onClick={onStartNewReport}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            <span>Try Interactive Demo</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TECH_STACK.map((tech) => (
            <div
              key={tech.name}
              className="p-4 bg-slate-50/70 border border-slate-200 rounded-xl space-y-1.5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-900">{tech.name}</h4>
                <span className="text-[11px] font-medium text-sky-700">{tech.role}</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600">
                {tech.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
