/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityRecord,
  PageId,
  RadiologyReport,
  RetrievedCase,
  UploadedStudy,
} from './types';
import {
  INITIAL_RECENT_ACTIVITIES,
  PERSISTENT_NOTICE,
  PIPELINE_STEPS_TEMPLATE,
  SAMPLE_XRAY_ASSETS,
  buildSimulatedReport,
  getRetrievedCasesForArchetype,
} from './data/mockDataset';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { DashboardPage } from './components/DashboardPage';
import { UploadPage } from './components/UploadPage';
import { ProcessingPage } from './components/ProcessingPage';
import { RetrievalPage } from './components/RetrievalPage';
import { ReportPage } from './components/ReportPage';
import { AboutPage } from './components/AboutPage';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [currentStudy, setCurrentStudy] = useState<UploadedStudy | null>(null);
  const [completedStepCount, setCompletedStepCount] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [retrievedCases, setRetrievedCases] = useState<RetrievedCase[]>([]);
  const [generatedReport, setGeneratedReport] = useState<RadiologyReport | null>(null);

  const [reportsGeneratedCount, setReportsGeneratedCount] = useState(14);
  const [recentActivities, setRecentActivities] = useState<ActivityRecord[]>(
    INITIAL_RECENT_ACTIVITIES
  );

  const pipelineRunIdRef = useRef(0);
  const activeTimerRef = useRef<number | null>(null);

  const clearActiveTimer = useCallback(() => {
    if (activeTimerRef.current !== null) {
      window.clearTimeout(activeTimerRef.current);
      activeTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearActiveTimer();
  }, [clearActiveTimer]);

  const startSimulatedPipeline = useCallback(
    (study: UploadedStudy) => {
      clearActiveTimer();
      const runId = ++pipelineRunIdRef.current;

      setCompletedStepCount(0);
      setIsProcessing(true);
      setRetrievedCases([]);
      setGeneratedReport(null);
      setActivePage('processing');

      const advanceStep = (stepIndex: number) => {
        if (pipelineRunIdRef.current !== runId) return;

        if (stepIndex >= PIPELINE_STEPS_TEMPLATE.length) {
          const cases = getRetrievedCasesForArchetype(study.archetype);
          setReportsGeneratedCount((prevCount) => {
            const nextCount = prevCount + 1;
            const report = buildSimulatedReport(study.filename, study.archetype, nextCount);
            setRetrievedCases(cases);
            setGeneratedReport(report);

            const newActivity: ActivityRecord = {
              id: `RUN-2026-${String(nextCount).padStart(3, '0')}`,
              timestamp: report.generatedAt,
              filename: study.filename,
              archetype: study.archetype,
              topMatchId: cases[0].caseId,
              similarityScore: cases[0].similarityScore,
              findingLabel: cases[0].primaryFinding,
              status: 'Simulated Complete',
            };
            setRecentActivities((prev) => [newActivity, ...prev.slice(0, 7)]);
            return nextCount;
          });

          setIsProcessing(false);
          return;
        }

        const stepDuration = PIPELINE_STEPS_TEMPLATE[stepIndex].simulatedDurationMs;
        activeTimerRef.current = window.setTimeout(() => {
          if (pipelineRunIdRef.current !== runId) return;
          setCompletedStepCount(stepIndex + 1);
          advanceStep(stepIndex + 1);
        }, stepDuration);
      };

      advanceStep(0);
    },
    [clearActiveTimer]
  );

  const handleResetWorkflow = useCallback(
    (navigateTo?: PageId) => {
      pipelineRunIdRef.current += 1;
      clearActiveTimer();
      setCurrentStudy(null);
      setCompletedStepCount(0);
      setIsProcessing(false);
      setRetrievedCases([]);
      setGeneratedReport(null);
      if (navigateTo) {
        setActivePage(navigateTo);
      }
    },
    [clearActiveTimer]
  );

  const handleSelectStudy = useCallback(
    (study: UploadedStudy) => {
      pipelineRunIdRef.current += 1;
      clearActiveTimer();
      setCurrentStudy(study);
      setCompletedStepCount(0);
      setIsProcessing(false);
      setRetrievedCases([]);
      setGeneratedReport(null);
    },
    [clearActiveTimer]
  );

  const handleInspectActivity = useCallback(
    (activity: ActivityRecord) => {
      pipelineRunIdRef.current += 1;
      clearActiveTimer();

      const study: UploadedStudy = {
        id: activity.id,
        filename: activity.filename,
        format: 'Synthetic Demonstration Study',
        sizeBytes: 245760,
        width: 1024,
        height: 1024,
        previewUrl: SAMPLE_XRAY_ASSETS[activity.archetype],
        uploadedAt: activity.timestamp,
        archetype: activity.archetype,
        sourceType: 'sample',
      };

      const cases = getRetrievedCasesForArchetype(activity.archetype);
      const numericSuffix = Number.parseInt(activity.id.replace(/\D/g, '').slice(-3), 10) || 14;
      const report = buildSimulatedReport(activity.filename, activity.archetype, numericSuffix);

      setCurrentStudy(study);
      setCompletedStepCount(PIPELINE_STEPS_TEMPLATE.length);
      setIsProcessing(false);
      setRetrievedCases(cases);
      setGeneratedReport(report);
      setActivePage('report');
    },
    [clearActiveTimer]
  );

  const hasPipelineCompleted =
    completedStepCount >= PIPELINE_STEPS_TEMPLATE.length && generatedReport !== null;

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        hasStudy={currentStudy !== null}
        pipelineCompleted={hasPipelineCompleted}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          activePage={activePage}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onStartNewReport={() => handleResetWorkflow('upload')}
          onResetWorkflow={() => handleResetWorkflow('upload')}
          hasActiveWorkflow={currentStudy !== null || isProcessing}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-[1280px] w-full mx-auto">
          {activePage === 'dashboard' && (
            <DashboardPage
              reportsGeneratedCount={reportsGeneratedCount}
              recentActivities={recentActivities}
              onStartNewReport={() => handleResetWorkflow('upload')}
              onInspectActivity={handleInspectActivity}
              onNavigateAbout={() => setActivePage('about')}
            />
          )}

          {activePage === 'upload' && (
            <UploadPage
              currentStudy={currentStudy}
              onSelectStudy={handleSelectStudy}
              onReset={() => handleResetWorkflow()}
              onGenerateReport={() => {
                if (currentStudy) {
                  startSimulatedPipeline(currentStudy);
                }
              }}
            />
          )}

          {activePage === 'processing' && (
            <ProcessingPage
              currentStudy={currentStudy}
              completedStepCount={completedStepCount}
              isProcessing={isProcessing}
              onReplayPipeline={() => {
                if (currentStudy) {
                  startSimulatedPipeline(currentStudy);
                }
              }}
              onGoToUpload={() => setActivePage('upload')}
              onGoToRetrieval={() => setActivePage('retrieval')}
              onGoToReport={() => setActivePage('report')}
            />
          )}

          {activePage === 'retrieval' && (
            <RetrievalPage
              currentStudy={currentStudy}
              retrievedCases={retrievedCases}
              onGoToUpload={() => setActivePage('upload')}
              onGoToReport={() => setActivePage('report')}
            />
          )}

          {activePage === 'report' && (
            <ReportPage
              currentStudy={currentStudy}
              report={generatedReport}
              onViewSupportingCases={() => setActivePage('retrieval')}
              onGenerateAnother={() => handleResetWorkflow('upload')}
              onGoToUpload={() => setActivePage('upload')}
            />
          )}

          {activePage === 'about' && (
            <AboutPage onStartNewReport={() => handleResetWorkflow('upload')} />
          )}
        </main>

        <footer className="px-4 sm:px-6 lg:px-8 py-4 border-t border-slate-200 bg-white text-xs text-slate-500">
          <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <p>{PERSISTENT_NOTICE}</p>
            <p className="text-slate-400">
              Simulated Demonstration Prototype · BiomedCLIP · FAISS · LLaVA-Med
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
