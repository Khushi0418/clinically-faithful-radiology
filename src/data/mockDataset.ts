import {
  ActivityRecord,
  ArchetypeKey,
  CorpusDistributionItem,
  PipelineStepInfo,
  RadiologyReport,
  RetrievedCase,
  SamplePreset,
} from '../types';

export const PROJECT_TITLE =
  'Clinically Faithful Medical Image Report Generation using Retrieval-Augmented Vision-Language Models';

export const PERSISTENT_NOTICE =
  'Academic research prototype – not intended for clinical diagnosis or patient-care decisions.';

export const TOTAL_DEMO_DATABASE_CASES = 1248;

export const SAMPLE_XRAY_ASSETS: Record<ArchetypeKey, string> = {
  normal: '/src/assets/images/xray_sample_normal_1795873093119.jpg',
  effusion: '/src/assets/images/xray_sample_effusion_1795873093919.jpg',
  cardiomegaly: '/src/assets/images/xray_sample_cardiomegaly_1795873094263.jpg',
  infiltrate: '/src/assets/images/xray_sample_infiltrate_1795873094239.jpg',
};

export const SAMPLE_PRESETS: SamplePreset[] = [
  {
    id: 'preset-effusion',
    label: 'Right Lower Zone Opacity',
    filename: 'sample_cxr_pa_effusion_01.jpg',
    archetype: 'effusion',
    thumbnailUrl: SAMPLE_XRAY_ASSETS.effusion,
    shortNote: 'Synthetic study illustrating mild right costophrenic blunting',
  },
  {
    id: 'preset-cardiomegaly',
    label: 'Prominent Cardiac Silhouette',
    filename: 'sample_cxr_pa_cardiomegaly_02.jpg',
    archetype: 'cardiomegaly',
    thumbnailUrl: SAMPLE_XRAY_ASSETS.cardiomegaly,
    shortNote: 'Synthetic study illustrating borderline cardiothoracic widening',
  },
  {
    id: 'preset-infiltrate',
    label: 'Bilateral Interstitial Markings',
    filename: 'sample_cxr_pa_infiltrate_03.jpg',
    archetype: 'infiltrate',
    thumbnailUrl: SAMPLE_XRAY_ASSETS.infiltrate,
    shortNote: 'Synthetic study illustrating patchy lower-lobe markings',
  },
  {
    id: 'preset-normal',
    label: 'Unremarkable Chest Radiograph',
    filename: 'sample_cxr_pa_normal_04.jpg',
    archetype: 'normal',
    thumbnailUrl: SAMPLE_XRAY_ASSETS.normal,
    shortNote: 'Synthetic baseline study with clear bilateral lung fields',
  },
];

export const CORPUS_DISTRIBUTION: CorpusDistributionItem[] = [
  {
    category: 'No Acute Finding',
    caseCount: 412,
    meanSimilarity: 0.931,
    sharePercent: 33.0,
  },
  {
    category: 'Pleural Effusion',
    caseCount: 248,
    meanSimilarity: 0.914,
    sharePercent: 19.9,
  },
  {
    category: 'Cardiomegaly',
    caseCount: 204,
    meanSimilarity: 0.902,
    sharePercent: 16.3,
  },
  {
    category: 'Pulmonary Infiltrate',
    caseCount: 176,
    meanSimilarity: 0.889,
    sharePercent: 14.1,
  },
  {
    category: 'Atelectasis',
    caseCount: 124,
    meanSimilarity: 0.874,
    sharePercent: 9.9,
  },
  {
    category: 'Vascular Congestion',
    caseCount: 84,
    meanSimilarity: 0.861,
    sharePercent: 6.8,
  },
];

export const INITIAL_RECENT_ACTIVITIES: ActivityRecord[] = [
  {
    id: 'RUN-2026-014',
    timestamp: '2026-11-28 05:18',
    filename: 'demo_pa_effusion_108.png',
    archetype: 'effusion',
    topMatchId: 'CXR-SIM-0412',
    similarityScore: 0.942,
    findingLabel: 'Right basal opacity / small effusion',
    status: 'Simulated Complete',
  },
  {
    id: 'RUN-2026-013',
    timestamp: '2026-11-28 04:52',
    filename: 'demo_pa_cardio_074.jpg',
    archetype: 'cardiomegaly',
    topMatchId: 'CXR-SIM-0734',
    similarityScore: 0.928,
    findingLabel: 'Mildly enlarged cardiac silhouette',
    status: 'Simulated Complete',
  },
  {
    id: 'RUN-2026-012',
    timestamp: '2026-11-28 04:15',
    filename: 'demo_pa_infiltrate_039.png',
    archetype: 'infiltrate',
    topMatchId: 'CXR-SIM-0915',
    similarityScore: 0.911,
    findingLabel: 'Bilateral lower-zone reticular pattern',
    status: 'Simulated Complete',
  },
  {
    id: 'RUN-2026-011',
    timestamp: '2026-11-28 03:40',
    filename: 'demo_pa_baseline_019.jpg',
    archetype: 'normal',
    topMatchId: 'CXR-SIM-0108',
    similarityScore: 0.956,
    findingLabel: 'Clear lung fields, normal heart size',
    status: 'Simulated Complete',
  },
];

export const PIPELINE_STEPS_TEMPLATE: PipelineStepInfo[] = [
  {
    id: 1,
    title: 'Image Preprocessing',
    componentLabel: 'Transform Pipeline (Simulated)',
    description:
      'Normalizes grayscale pixel intensities, applies 224×224 aspect-preserving crop, and formats tensor input.',
    simulatedDurationMs: 550,
    simulatedOutput: 'Tensor [1, 3, 224, 224] · float32 · mean-std normalized (simulated)',
  },
  {
    id: 2,
    title: 'BiomedCLIP Image Embedding Generation',
    componentLabel: 'BiomedCLIP ViT-B/16 (Simulated)',
    description:
      'Projects the preprocessed chest radiograph into a 512-dimensional biomedical vision-language embedding space.',
    simulatedDurationMs: 700,
    simulatedOutput: 'L2-normalized embedding vector [512] · norm = 1.0000 (illustrative)',
  },
  {
    id: 3,
    title: 'FAISS Similarity Search',
    componentLabel: 'FAISS IndexFlatIP (Simulated)',
    description:
      'Queries 1,248 pre-indexed synthetic reference chest X-ray vectors using maximum inner-product cosine similarity.',
    simulatedDurationMs: 600,
    simulatedOutput: 'Scanned 1,248 synthetic vectors · cosine metric (simulated index)',
  },
  {
    id: 4,
    title: 'Retrieval of Top 3 Similar X-Ray Cases',
    componentLabel: 'Evidence Selector (Simulated)',
    description:
      'Extracts the top 3 nearest historical studies along with their validated synthetic structured findings.',
    simulatedDurationMs: 550,
    simulatedOutput: 'Top-3 matches selected · similarity range 0.86–0.96 (illustrative)',
  },
  {
    id: 5,
    title: 'LLaVA-Med Report Generation',
    componentLabel: 'LLaVA-Med 7B VLM (Simulated)',
    description:
      'Conditions multimodal generation on the query radiograph and retrieved case summaries to reduce hallucination.',
    simulatedDurationMs: 850,
    simulatedOutput: 'Context tokens: 384 retrieved evidence + visual patches (simulated)',
  },
  {
    id: 6,
    title: 'Structured Report Generation',
    componentLabel: 'Clinical Formatter (Simulated)',
    description:
      'Organizes synthesized observations into anatomical Findings, concise Impression, and Supporting Evidence citations.',
    simulatedDurationMs: 500,
    simulatedOutput: 'Structured sections assembled: Findings, Impression, Evidence',
  },
];

const RETRIEVED_CASES_BY_ARCHETYPE: Record<ArchetypeKey, RetrievedCase[]> = {
  effusion: [
    {
      rank: 1,
      caseId: 'CXR-SIM-0412',
      thumbnailUrl: SAMPLE_XRAY_ASSETS.effusion,
      similarityScore: 0.942,
      vectorDistanceL2: 0.116,
      viewPosition: 'PA Upright',
      syntheticDemographics: 'Synthetic Reference · Adult 64Y',
      primaryFinding: 'Right basal opacity with blunted costophrenic angle',
      associatedFindings: [
        'Small right-sided pleural effusion',
        'Subtle right basilar airspace haziness',
        'Normal cardiomediastinal contour',
      ],
      referenceReportSummary:
        'Illustrative reference record: Mild blunting of the right costophrenic sulcus with adjacent lower-zone hazy attenuation. Left lung remains clear. No pneumothorax.',
      ragContributionNote:
        'Anchored anatomical localization to the right lower hemithorax and pleural sulcus terminology.',
    },
    {
      rank: 2,
      caseId: 'CXR-SIM-0891',
      thumbnailUrl: SAMPLE_XRAY_ASSETS.infiltrate,
      similarityScore: 0.897,
      vectorDistanceL2: 0.206,
      viewPosition: 'PA Upright',
      syntheticDemographics: 'Synthetic Reference · Adult 58Y',
      primaryFinding: 'Mild lower-zone bibasilar linear markings',
      associatedFindings: [
        'Minimal bibasilar subsegmental atelectasis',
        'No focal lobar consolidation',
        'Intact osseous thoracic cage',
      ],
      referenceReportSummary:
        'Illustrative reference record: Subtle streaky linear opacities at the lung bases consistent with mild dependent atelectasis. Cardiomediastinal silhouette within normal limits.',
      ragContributionNote:
        'Provided differential phrasing distinguishing mild dependent linear opacity from dense consolidation.',
    },
    {
      rank: 3,
      caseId: 'CXR-SIM-1104',
      thumbnailUrl: SAMPLE_XRAY_ASSETS.normal,
      similarityScore: 0.864,
      vectorDistanceL2: 0.272,
      viewPosition: 'PA Upright',
      syntheticDemographics: 'Synthetic Reference · Adult 47Y',
      primaryFinding: 'Unremarkable left hemithorax and mediastinum',
      associatedFindings: [
        'Clear left lung parenchyma',
        'Normal pulmonary vascularity',
        'No acute osseous abnormality',
      ],
      referenceReportSummary:
        'Illustrative reference record: Symmetrical thoracic expansion with clear upper lung zones and normal mediastinal contour. No acute cardiopulmonary findings.',
      ragContributionNote:
        'Reinforced negative-finding verification for unaffected left lung, heart, and osseous structures.',
    },
  ],
  cardiomegaly: [
    {
      rank: 1,
      caseId: 'CXR-SIM-0734',
      thumbnailUrl: SAMPLE_XRAY_ASSETS.cardiomegaly,
      similarityScore: 0.928,
      vectorDistanceL2: 0.144,
      viewPosition: 'PA Upright',
      syntheticDemographics: 'Synthetic Reference · Adult 71Y',
      primaryFinding: 'Mildly enlarged cardiac silhouette',
      associatedFindings: [
        'Cardiothoracic ratio mildly increased (>0.52)',
        'Prominent left ventricular contour',
        'Clear costophrenic angles bilaterally',
      ],
      referenceReportSummary:
        'Illustrative reference record: Mild enlargement of the cardiac silhouette without overt pulmonary venous congestion or pleural effusion. Lungs are otherwise clear.',
      ragContributionNote:
        'Provided calibrated cardiothoracic silhouette wording and excluded unsupported edema claims.',
    },
    {
      rank: 2,
      caseId: 'CXR-SIM-0529',
      thumbnailUrl: SAMPLE_XRAY_ASSETS.normal,
      similarityScore: 0.885,
      vectorDistanceL2: 0.230,
      viewPosition: 'PA Upright',
      syntheticDemographics: 'Synthetic Reference · Adult 62Y',
      primaryFinding: 'Borderline mediastinal prominence, clear lungs',
      associatedFindings: [
        'Mild aortic arch tortuosity',
        'No focal parenchymal infiltrate',
        'Intact clavicles and ribs',
      ],
      referenceReportSummary:
        'Illustrative reference record: Unfolded thoracic aorta with clear bilateral lung fields and sharp diaphragmatic domes.',
      ragContributionNote:
        'Grounded mediastinal and great-vessel description for age-consistent vascular contour.',
    },
    {
      rank: 3,
      caseId: 'CXR-SIM-0982',
      thumbnailUrl: SAMPLE_XRAY_ASSETS.infiltrate,
      similarityScore: 0.851,
      vectorDistanceL2: 0.298,
      viewPosition: 'PA Upright',
      syntheticDemographics: 'Synthetic Reference · Adult 68Y',
      primaryFinding: 'Mild perihilar vascular prominence',
      associatedFindings: [
        'Mildly accentuated central pulmonary markings',
        'No frank alveolar edema',
        'No pleural effusion',
      ],
      referenceReportSummary:
        'Illustrative reference record: Subtle central vascular prominence without definite consolidation or large pleural fluid collection.',
      ragContributionNote:
        'Supplied conservative phrasing for pulmonary vasculature without over-diagnosing acute edema.',
    },
  ],
  infiltrate: [
    {
      rank: 1,
      caseId: 'CXR-SIM-0915',
      thumbnailUrl: SAMPLE_XRAY_ASSETS.infiltrate,
      similarityScore: 0.911,
      vectorDistanceL2: 0.178,
      viewPosition: 'PA Upright',
      syntheticDemographics: 'Synthetic Reference · Adult 55Y',
      primaryFinding: 'Mild bilateral lower-zone interstitial markings',
      associatedFindings: [
        'Patchy reticular basilar markings',
        'Preserved upper lobe aeration',
        'Normal cardiac silhouette size',
      ],
      referenceReportSummary:
        'Illustrative reference record: Mild bilateral lower lung zone reticular interstitial opacities without lobar consolidation or sizable pleural effusion.',
      ragContributionNote:
        'Aligned distribution terminology to bilateral lower lung zones and reticular interstitial pattern.',
    },
    {
      rank: 2,
      caseId: 'CXR-SIM-0412',
      thumbnailUrl: SAMPLE_XRAY_ASSETS.effusion,
      similarityScore: 0.876,
      vectorDistanceL2: 0.248,
      viewPosition: 'PA Upright',
      syntheticDemographics: 'Synthetic Reference · Adult 64Y',
      primaryFinding: 'Lower lung zone hazy parenchymal attenuation',
      associatedFindings: [
        'Mild basilar parenchymal opacity',
        'No pneumothorax identified',
        'Midline trachea',
      ],
      referenceReportSummary:
        'Illustrative reference record: Mild patchy basilar opacity with preserved upper zone clarity and midline mediastinal structures.',
      ragContributionNote:
        'Contributed midline tracheal and absence-of-pneumothorax baseline statements.',
    },
    {
      rank: 3,
      caseId: 'CXR-SIM-0267',
      thumbnailUrl: SAMPLE_XRAY_ASSETS.normal,
      similarityScore: 0.843,
      vectorDistanceL2: 0.314,
      viewPosition: 'PA Upright',
      syntheticDemographics: 'Synthetic Reference · Adult 49Y',
      primaryFinding: 'Normal thoracic skeleton and pleural spaces',
      associatedFindings: [
        'Sharp bilateral costophrenic angles',
        'No acute rib fracture',
        'No indwelling thoracic devices',
      ],
      referenceReportSummary:
        'Illustrative reference record: Clear pleural recesses, normal cardiothoracic ratio, and unremarkable bony thorax.',
      ragContributionNote:
        'Supported negative confirmation for pleural effusion and osseous abnormalities.',
    },
  ],
  normal: [
    {
      rank: 1,
      caseId: 'CXR-SIM-0108',
      thumbnailUrl: SAMPLE_XRAY_ASSETS.normal,
      similarityScore: 0.956,
      vectorDistanceL2: 0.088,
      viewPosition: 'PA Upright',
      syntheticDemographics: 'Synthetic Reference · Adult 39Y',
      primaryFinding: 'Clear bilateral lung fields without focal opacity',
      associatedFindings: [
        'Normal lung inflation and aeration',
        'Sharp costophrenic angles bilaterally',
        'Normal cardiothoracic ratio',
      ],
      referenceReportSummary:
        'Illustrative reference record: Lungs are well-expanded and clear. No focal consolidation, pleural effusion, or pneumothorax. Heart size is normal.',
      ragContributionNote:
        'Provided primary normal baseline template preventing spurious pathology hallucination.',
    },
    {
      rank: 2,
      caseId: 'CXR-SIM-0341',
      thumbnailUrl: SAMPLE_XRAY_ASSETS.normal,
      similarityScore: 0.921,
      vectorDistanceL2: 0.158,
      viewPosition: 'PA Upright',
      syntheticDemographics: 'Synthetic Reference · Adult 44Y',
      primaryFinding: 'Unremarkable cardiomediastinal and hilar contours',
      associatedFindings: [
        'Midline trachea and carina',
        'Normal pulmonary vascularity',
        'Intact thoracic cage',
      ],
      referenceReportSummary:
        'Illustrative reference record: Mediastinal and hilar silhouettes are normal in contour and width. Visualized osseous structures are intact.',
      ragContributionNote:
        'Grounded mediastinal, hilar, and bony thorax structural observations.',
    },
    {
      rank: 3,
      caseId: 'CXR-SIM-0619',
      thumbnailUrl: SAMPLE_XRAY_ASSETS.infiltrate,
      similarityScore: 0.872,
      vectorDistanceL2: 0.256,
      viewPosition: 'PA Upright',
      syntheticDemographics: 'Synthetic Reference · Adult 51Y',
      primaryFinding: 'Minimal bronchovascular prominence, no infiltrate',
      associatedFindings: [
        'No acute airspace disease',
        'No pleural thickening or fluid',
        'No support devices present',
      ],
      referenceReportSummary:
        'Illustrative reference record: Mild central bronchovascular markings within physiologic variation. No focal consolidation or effusion.',
      ragContributionNote:
        'Reinforced conservative interpretation of normal central hilar markings.',
    },
  ],
};

const REPORT_CONTENT_BY_ARCHETYPE: Record<
  ArchetypeKey,
  {
    findings: RadiologyReport['findings'];
    impression: string;
  }
> = {
  effusion: {
    findings: {
      lungs:
        'Illustrative sample finding: Mild hazy opacity is demonstrated in the right lower lung zone. The upper right lung and entire left lung field remain clear without focal lobar consolidation or mass.',
      pleura:
        'Illustrative sample finding: Blunting of the right costophrenic angle is observed, consistent with a small right-sided pleural effusion in this synthetic demonstration case. The left costophrenic sulcus is sharp. No pneumothorax.',
      heartAndMediastinum:
        'Illustrative sample finding: The cardiac silhouette and mediastinal contours are within normal limits in size and alignment. Trachea is midline.',
      bonesAndDevices:
        'Illustrative sample finding: Visualized ribs, clavicles, and thoracic spine appear intact without acute osseous lesion. No indwelling tubes, lines, or cardiac devices are present.',
    },
    impression:
      'Illustrative demonstration summary: Mild right lower-zone opacity with blunting of the right costophrenic angle, suggesting a small right pleural effusion and adjacent subsegmental atelectasis. Grounded on top-3 retrieved synthetic reference cases (CXR-SIM-0412, CXR-SIM-0891, CXR-SIM-1104).',
  },
  cardiomegaly: {
    findings: {
      lungs:
        'Illustrative sample finding: The bilateral lung fields are well-expanded with mild central pulmonary vascular prominence. No focal airspace consolidation or lobar infiltrate is identified.',
      pleura:
        'Illustrative sample finding: Bilateral costophrenic angles are sharp and clear. No pleural effusion or pneumothorax is demonstrated.',
      heartAndMediastinum:
        'Illustrative sample finding: Mild enlargement of the cardiac silhouette with a borderline widened cardiothoracic ratio, consistent with synthetic reference case CXR-SIM-0734. The aortic arch is mildly prominent; trachea remains midline.',
      bonesAndDevices:
        'Illustrative sample finding: Thoracic osseous structures are unremarkable for age without acute fracture. No pacemaker, sternotomy wires, or support lines are seen.',
    },
    impression:
      'Illustrative demonstration summary: Mildly enlarged cardiac silhouette with clear peripheral lung fields and no pleural effusion. Grounded on retrieved synthetic reference cases (CXR-SIM-0734, CXR-SIM-0529, CXR-SIM-0982).',
  },
  infiltrate: {
    findings: {
      lungs:
        'Illustrative sample finding: Mild patchy reticular and interstitial markings are present in the bilateral lower lung zones, greatest peripherally. Upper lung apices remain well-aerated without cavitation.',
      pleura:
        'Illustrative sample finding: No large pleural effusion or pneumothorax is identified. Bilateral costophrenic angles remain relatively preserved.',
      heartAndMediastinum:
        'Illustrative sample finding: Cardiomediastinal silhouette is normal in size and contour. Hilar structures are symmetric without gross widening.',
      bonesAndDevices:
        'Illustrative sample finding: Visualized clavicles, scapulae, and rib cage show no acute bony abnormality. No thoracic catheters or monitoring leads are present.',
    },
    impression:
      'Illustrative demonstration summary: Mild bilateral lower-zone reticular interstitial markings without focal lobar consolidation or pleural effusion. Grounded on top-3 retrieved synthetic reference cases (CXR-SIM-0915, CXR-SIM-0412, CXR-SIM-0267).',
  },
  normal: {
    findings: {
      lungs:
        'Illustrative sample finding: Both lungs are symmetrically expanded and clear. No focal consolidation, interstitial infiltrate, mass, or nodular opacity is identified.',
      pleura:
        'Illustrative sample finding: The costophrenic angles are sharp bilaterally. There is no evidence of pleural effusion, pleural thickening, or pneumothorax.',
      heartAndMediastinum:
        'Illustrative sample finding: The cardiac silhouette is normal in size and configuration. Mediastinal and hilar contours are unremarkable, and the trachea is midline.',
      bonesAndDevices:
        'Illustrative sample finding: The visualized thoracic spine, ribs, and clavicles are intact. No indwelling tubes, catheters, or implantable devices are identified.',
    },
    impression:
      'Illustrative demonstration summary: Unremarkable synthetic posteroanterior chest radiograph with clear lung fields and normal cardiomediastinal silhouette. Grounded on retrieved baseline cases (CXR-SIM-0108, CXR-SIM-0341, CXR-SIM-0619).',
  },
};

export function inferArchetypeFromFilename(filename: string, sizeBytes: number): ArchetypeKey {
  const lower = filename.toLowerCase();
  if (lower.includes('effusion') || lower.includes('fluid') || lower.includes('pleural')) {
    return 'effusion';
  }
  if (lower.includes('cardio') || lower.includes('heart') || lower.includes('enlarged')) {
    return 'cardiomegaly';
  }
  if (
    lower.includes('infiltrate') ||
    lower.includes('pneumonia') ||
    lower.includes('interstitial') ||
    lower.includes('opacity')
  ) {
    return 'infiltrate';
  }
  if (lower.includes('normal') || lower.includes('clear') || lower.includes('baseline')) {
    return 'normal';
  }

  // Deterministic mapping for arbitrary uploaded PNG/JPG filenames so results remain consistent
  const archetypes: ArchetypeKey[] = ['effusion', 'cardiomegaly', 'infiltrate', 'normal'];
  const hash =
    Array.from(lower).reduce((acc, ch) => acc + ch.charCodeAt(0), 0) + (sizeBytes % 97);
  return archetypes[hash % archetypes.length];
}

export function getRetrievedCasesForArchetype(archetype: ArchetypeKey): RetrievedCase[] {
  return RETRIEVED_CASES_BY_ARCHETYPE[archetype];
}

export function buildSimulatedReport(
  studyFilename: string,
  archetype: ArchetypeKey,
  reportCounter: number
): RadiologyReport {
  const template = REPORT_CONTENT_BY_ARCHETYPE[archetype];
  const supportingEvidence = getRetrievedCasesForArchetype(archetype);
  const now = new Date();
  const formattedTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(
    now.getMinutes()
  ).padStart(2, '0')}`;

  return {
    reportId: `RPT-DEMO-${String(reportCounter).padStart(4, '0')}`,
    generatedAt: formattedTime,
    studyFilename,
    archetype,
    findings: template.findings,
    impression: template.impression,
    supportingEvidence,
  };
}
