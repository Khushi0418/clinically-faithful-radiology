import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { RadiologyReport, UploadedStudy } from '../types';
import { PERSISTENT_NOTICE, PROJECT_TITLE } from '../data/mockDataset';

interface LoadedImageResult {
  dataUrl: string;
  width: number;
  height: number;
}

function renderImageElementToJpeg(img: HTMLImageElement): LoadedImageResult | null {
  try {
    const w = img.naturalWidth || 512;
    const h = img.naturalHeight || 512;
    const maxDim = 720;
    const scale = Math.min(1, maxDim / Math.max(w, h));
    const targetW = Math.max(1, Math.round(w * scale));
    const targetH = Math.max(1, Math.round(h * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
    return { dataUrl, width: targetW, height: targetH };
  } catch {
    return null;
  }
}

async function loadImageAsJpegDataUrl(src: string): Promise<LoadedImageResult | null> {
  if (!src) return null;

  // Resolve non-data URLs via fetch -> Blob -> DataURL to avoid cross-origin canvas tainting
  let resolvedDataUrl = src;
  if (!src.startsWith('data:')) {
    try {
      const response = await fetch(src);
      if (!response.ok) return null;
      const blob = await response.blob();
      resolvedDataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read image blob'));
        reader.readAsDataURL(blob);
      });
    } catch {
      resolvedDataUrl = src;
    }
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const converted = renderImageElementToJpeg(img);
      if (converted) {
        resolve(converted);
        return;
      }
      if (
        resolvedDataUrl.startsWith('data:image/jpeg') ||
        resolvedDataUrl.startsWith('data:image/png')
      ) {
        resolve({
          dataUrl: resolvedDataUrl,
          width: img.naturalWidth || 512,
          height: img.naturalHeight || 512,
        });
        return;
      }
      resolve(null);
    };
    img.onerror = () => resolve(null);
    img.src = resolvedDataUrl;
  });
}

export function downloadTxtReport(report: RadiologyReport): void {
  const lines = [
    '========================================================================',
    PROJECT_TITLE.toUpperCase(),
    'ILLUSTRATIVE DEMONSTRATION REPORT (SIMULATED OUTPUT)',
    '========================================================================',
    '',
    `NOTICE: ${PERSISTENT_NOTICE}`,
    'STATUS: Sample illustrative text only; not a real medical interpretation.',
    '',
    `Report ID:      ${report.reportId}`,
    `Generated At:   ${report.generatedAt}`,
    `Study Filename: ${report.studyFilename}`,
    '',
    '------------------------------------------------------------------------',
    'A. FINDINGS',
    '------------------------------------------------------------------------',
    `1. Lungs:\n   ${report.findings.lungs}`,
    '',
    `2. Pleura:\n   ${report.findings.pleura}`,
    '',
    `3. Heart and Mediastinum:\n   ${report.findings.heartAndMediastinum}`,
    '',
    `4. Bones and Devices:\n   ${report.findings.bonesAndDevices}`,
    '',
    '------------------------------------------------------------------------',
    'B. IMPRESSION',
    '------------------------------------------------------------------------',
    report.impression,
    '',
    '------------------------------------------------------------------------',
    'C. SUPPORTING EVIDENCE (SYNTHETIC RETRIEVED CASES)',
    '------------------------------------------------------------------------',
    ...report.supportingEvidence.map(
      (ev) =>
        `- Case ${ev.caseId} | Illustrative Similarity: ${ev.similarityScore.toFixed(
          3
        )}\n  Findings: ${ev.associatedFindings.join('; ')}`
    ),
    '',
    '========================================================================',
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${report.reportId.toLowerCase()}_illustrative_report.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function downloadPdfReport(
  report: RadiologyReport,
  study: UploadedStudy | null
): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 14;
  const contentWidth = pageWidth - marginX * 2;
  const bottomMarginLimit = pageHeight - 19;

  let cursorY = 12;

  const ensureSpace = (neededMm: number) => {
    if (cursorY + neededMm > bottomMarginLimit) {
      doc.addPage();
      cursorY = 14;
    }
  };

  // 1. Academic Header Band
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  const titleLines = doc.splitTextToSize(PROJECT_TITLE, contentWidth - 10);
  const headerHeight = 11 + titleLines.length * 5 + 3;

  doc.setFillColor(239, 246, 255); // #EFF6FF
  doc.setDrawColor(186, 230, 253); // #BAE6FD
  doc.setLineWidth(0.3);
  doc.roundedRect(marginX, cursorY, contentWidth, headerHeight, 1.8, 1.8, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(3, 105, 161);
  doc.text(
    'ACADEMIC RESEARCH PROTOTYPE  ·  ILLUSTRATIVE DEMONSTRATION REPORT',
    marginX + 5,
    cursorY + 5.8
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text(titleLines, marginX + 5, cursorY + 11.5);

  cursorY += headerHeight + 3.5;

  // 2. Persistent Academic Disclaimer Strip
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  const disclaimerText = `${PERSISTENT_NOTICE} All findings, similarity scores, and retrieved evidence below are simulated illustrative demonstration outputs—not a real medical interpretation.`;
  const disclaimerLines = doc.splitTextToSize(disclaimerText, contentWidth - 8);
  const disclaimerBoxH = disclaimerLines.length * 3.8 + 4.5;

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(marginX, cursorY, contentWidth, disclaimerBoxH, 1.5, 1.5, 'FD');
  doc.setTextColor(51, 65, 85);
  doc.text(disclaimerLines, marginX + 4, cursorY + 4.5);

  cursorY += disclaimerBoxH + 4;

  // 3. Full-Width Study Metadata Block
  const metaHeight = 22;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(marginX, cursorY, contentWidth, metaHeight, 1.5, 1.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(3, 105, 161);
  doc.text('STUDY & REPORT METADATA', marginX + 4, cursorY + 5.2);

  const col1X = marginX + 4;
  const col1ValX = marginX + 30;
  const col2X = marginX + contentWidth * 0.52;
  const col2ValX = col2X + 31;

  const drawMetaPair = (
    xLabel: number,
    xVal: number,
    y: number,
    label: string,
    value: string,
    maxW: number
  ) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(71, 85, 105);
    doc.text(label, xLabel, y);

    doc.setFont('courier', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(15, 23, 42);
    const clipped = doc.splitTextToSize(value, maxW)[0] ?? value;
    doc.text(clipped, xVal, y);
  };

  drawMetaPair(col1X, col1ValX, cursorY + 11.2, 'Report ID:', report.reportId, 56);
  drawMetaPair(col1X, col1ValX, cursorY + 17.2, 'Image File:', report.studyFilename, 58);

  drawMetaPair(col2X, col2ValX, cursorY + 11.2, 'Date Generated:', report.generatedAt, 52);
  drawMetaPair(
    col2X,
    col2ValX,
    cursorY + 17.2,
    'Output Status:',
    'Illustrative Demonstration',
    52
  );

  cursorY += metaHeight + 4;

  // 4. Embedded Uploaded Chest X-Ray Preview directly BELOW Study Metadata on Page 1
  const loadedImg = study ? await loadImageAsJpegDataUrl(study.previewUrl) : null;
  if (loadedImg) {
    const previewPanelH = 38;
    const frameW = 34;
    const frameH = 34;
    const frameX = marginX + 2.5;
    const frameY = cursorY + 2;

    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(marginX, cursorY, contentWidth, previewPanelH, 1.5, 1.5, 'FD');

    doc.setFillColor(2, 6, 23);
    doc.setDrawColor(148, 163, 184);
    doc.roundedRect(frameX, frameY, frameW, frameH, 1, 1, 'FD');

    const pad = 1;
    const availW = frameW - pad * 2;
    const availH = frameH - pad * 2;
    const ratio = Math.min(availW / loadedImg.width, availH / loadedImg.height);
    const drawW = loadedImg.width * ratio;
    const drawH = loadedImg.height * ratio;
    const drawX = frameX + (frameW - drawW) / 2;
    const drawY = frameY + (frameH - drawH) / 2;

    const imgFormat = loadedImg.dataUrl.startsWith('data:image/png') ? 'PNG' : 'JPEG';
    doc.addImage(loadedImg.dataUrl, imgFormat, drawX, drawY, drawW, drawH);

    const captionX = frameX + frameW + 5;
    const captionMaxW = contentWidth - frameW - 12;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(15, 23, 42);
    doc.text('Uploaded Chest X-Ray Preview', captionX, cursorY + 8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(71, 85, 105);
    const dimText = study
      ? `Dimensions: ${study.width} × ${study.height} px  ·  Format: ${study.format}`
      : 'Preview embedded from current demonstration study';
    doc.text(doc.splitTextToSize(dimText, captionMaxW), captionX, cursorY + 14);

    doc.setFont('courier', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(3, 105, 161);
    doc.text(
      `Source Study: ${report.studyFilename}`,
      captionX,
      cursorY + 20.5
    );

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    const noteLines = doc.splitTextToSize(
      'Simulated RAG conditioning: visual representation paired with top-3 retrieved synthetic reference studies.',
      captionMaxW
    );
    doc.text(noteLines, captionX, cursorY + 26.5);

    cursorY += previewPanelH + 5;
  }

  // Section Header Helper
  const drawSectionHeading = (title: string, subtitle?: string) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(3, 105, 161);
    doc.text(title, marginX, cursorY);

    if (subtitle) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(100, 116, 139);
      doc.text(subtitle, pageWidth - marginX, cursorY, { align: 'right' });
    }

    cursorY += 2;
    doc.setDrawColor(14, 165, 233);
    doc.setLineWidth(0.35);
    doc.line(marginX, cursorY, pageWidth - marginX, cursorY);
    cursorY += 4.5;
  };

  // 5. A. FINDINGS
  ensureSpace(16);
  drawSectionHeading('A. FINDINGS', 'Illustrative Anatomical Subsections');

  const findingItems: Array<{ label: string; text: string }> = [
    { label: 'Lungs', text: report.findings.lungs },
    { label: 'Pleura', text: report.findings.pleura },
    { label: 'Heart and Mediastinum', text: report.findings.heartAndMediastinum },
    { label: 'Bones and Devices', text: report.findings.bonesAndDevices },
  ];

  for (const item of findingItems) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    const wrapped = doc.splitTextToSize(item.text, contentWidth);
    const blockHeight = 4 + wrapped.length * 3.9 + 2.5;
    ensureSpace(blockHeight);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(15, 23, 42);
    doc.text(item.label.toUpperCase(), marginX, cursorY);
    cursorY += 3.9;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(51, 65, 85);
    doc.text(wrapped, marginX, cursorY);
    cursorY += wrapped.length * 3.9 + 2.6;
  }

  cursorY += 1.5;

  // Estimate B. Impression + C. Supporting Evidence heights so neither splits awkwardly
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  const impressionLines = doc.splitTextToSize(report.impression, contentWidth - 8);
  const impressionBoxH = impressionLines.length * 4 + 5.5;
  const impressionTotalH = 8 + impressionBoxH + 5;

  // Estimate Supporting Evidence height (heading + header row + 3 data rows)
  let estimatedTableRowsH = 8; // table header
  const findingsColW = contentWidth - 30 - 38;
  for (const ev of report.supportingEvidence) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    const lines = doc.splitTextToSize(ev.associatedFindings.join(' · '), findingsColW - 6);
    estimatedTableRowsH += Math.max(8.5, lines.length * 3.6 + 4.5);
  }
  const evidenceTotalH = 8 + estimatedTableRowsH;

  // If Impression + Supporting Evidence fit together on current page, keep going;
  // otherwise if Impression fits but Evidence doesn't, keep Impression + Evidence together on Page 2
  // ONLY if moving Impression avoids a sparse Page 2; otherwise keep Evidence atomic on Page 2.
  if (cursorY + impressionTotalH > bottomMarginLimit) {
    doc.addPage();
    cursorY = 14;
  } else if (
    cursorY + impressionTotalH + evidenceTotalH > bottomMarginLimit &&
    cursorY + impressionTotalH > pageHeight * 0.72
  ) {
    // Move B + C together so Page 2 feels balanced rather than having a lonely table
    doc.addPage();
    cursorY = 14;
  }

  // 6. B. IMPRESSION
  drawSectionHeading('B. IMPRESSION', 'Illustrative Concise Summary');

  doc.setFillColor(240, 249, 255);
  doc.setDrawColor(186, 230, 253);
  doc.setLineWidth(0.3);
  doc.roundedRect(marginX, cursorY, contentWidth, impressionBoxH, 1.5, 1.5, 'FD');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(15, 23, 42);
  doc.text(impressionLines, marginX + 4, cursorY + 4.5);
  cursorY += impressionBoxH + 5;

  // 7. C. SUPPORTING EVIDENCE — keep entire table together on one page if possible
  if (cursorY + evidenceTotalH > bottomMarginLimit) {
    doc.addPage();
    cursorY = 14;
  }

  drawSectionHeading('C. SUPPORTING EVIDENCE', 'Synthetic Retrieved Cases (Illustrative)');

  autoTable(doc, {
    startY: cursorY,
    margin: { left: marginX, right: marginX, bottom: 18 },
    rowPageBreak: 'avoid',
    head: [['Case ID', 'Similarity Score', 'Associated Findings (Synthetic)']],
    body: report.supportingEvidence.map((ev) => [
      ev.caseId,
      `${ev.similarityScore.toFixed(3)} (Illustrative)`,
      ev.associatedFindings.join(' · '),
    ]),
    styles: {
      font: 'helvetica',
      fontSize: 8,
      cellPadding: { top: 2.5, right: 3, bottom: 2.5, left: 3 },
      textColor: [30, 41, 59],
      lineColor: [226, 232, 240],
      lineWidth: 0.25,
      valign: 'middle',
      overflow: 'linebreak',
    },
    headStyles: {
      fillColor: [239, 246, 255],
      textColor: [3, 105, 161],
      fontStyle: 'bold',
      fontSize: 8,
      halign: 'left',
    },
    columnStyles: {
      0: { cellWidth: 28, font: 'courier', fontStyle: 'bold', halign: 'left' },
      1: { cellWidth: 39, font: 'courier', halign: 'left' },
      2: { cellWidth: 'auto', halign: 'left' },
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252],
    },
  });

  // 8. Persistent Footer & Page Numbers on every page
  const totalPages = doc.getNumberOfPages();
  for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
    doc.setPage(pageNum);
    const footerY = pageHeight - 10;

    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.line(marginX, footerY - 3.8, pageWidth - marginX, footerY - 3.8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(PERSISTENT_NOTICE, marginX, footerY);

    doc.setFont('courier', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(71, 85, 105);
    doc.text(`Page ${pageNum} of ${totalPages}`, pageWidth - marginX, footerY, {
      align: 'right',
    });
  }

  const pdfBlob = doc.output('blob');
  const url = URL.createObjectURL(pdfBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${report.reportId.toLowerCase()}_illustrative_report.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
