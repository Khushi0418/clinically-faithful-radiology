export type PageId =
  | 'dashboard'
  | 'upload'
  | 'processing'
  | 'retrieval'
  | 'report'
  | 'about';

export type ArchetypeKey =
  | 'effusion'
  | 'cardiomegaly'
  | 'infiltrate'
  | 'normal';

export interface UploadedStudy {
  id: string;
  filename: string;
  format: string;
  sizeBytes: number;
  width: number;
  height: number;
  previewUrl: string;
  uploadedAt: string;
  archetype: ArchetypeKey;
  sourceType: 'uploaded' | 'sample';
}

export interface PipelineStepInfo {
  id: number;
  title: string;
  componentLabel: string;
  description: string;
  simulatedDurationMs: number;
  simulatedOutput: string;
}

export interface RetrievedCase {
  rank: 1 | 2 | 3;
  caseId: string;
  thumbnailUrl: string;
  similarityScore: number;
  viewPosition: string;
  syntheticDemographics: string;
  primaryFinding: string;
  associatedFindings: string[];
  referenceReportSummary: string;
  ragContributionNote: string;
  vectorDistanceL2: number;
}

export interface RadiologyReport {
  reportId: string;
  generatedAt: string;
  studyFilename: string;
  archetype: ArchetypeKey;
  findings: {
    lungs: string;
    pleura: string;
    heartAndMediastinum: string;
    bonesAndDevices: string;
  };
  impression: string;
  supportingEvidence: RetrievedCase[];
}

export interface ActivityRecord {
  id: string;
  timestamp: string;
  filename: string;
  archetype: ArchetypeKey;
  topMatchId: string;
  similarityScore: number;
  findingLabel: string;
  status: 'Simulated Complete';
}

export interface CorpusDistributionItem {
  category: string;
  caseCount: number;
  meanSimilarity: number;
  sharePercent: number;
}

export interface SamplePreset {
  id: string;
  label: string;
  filename: string;
  archetype: ArchetypeKey;
  thumbnailUrl: string;
  shortNote: string;
}
