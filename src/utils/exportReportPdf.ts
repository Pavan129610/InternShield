import { jsPDF } from 'jspdf';
import type { StudentVerificationItem } from '../context/StudentDataContext';
import {
  ADVISORY_DISCLAIMER,
  buildStructuredFindings,
  getConfidenceSummary,
  SUBMISSION_TYPE_LABELS,
} from './riskReportUtils';
import { formatFileSize } from './verificationValidation';

const RISK_CATEGORY_TEXT: Record<string, string> = {
  low: 'Low Risk',
  medium: 'Medium Risk',
  high: 'High Risk',
  critical: 'Critical Risk',
  unable_to_determine: 'Unable to Determine',
};

const STATUS_TEXT: Record<string, string> = {
  received: 'Received',
  analyzing: 'Analyzing',
  completed: 'Completed',
  failed: 'Failed',
};

/**
 * Generates and downloads a structured cybersecurity-style PDF assessment report using jsPDF.
 */
export function exportRiskReportToPdf(item: StudentVerificationItem): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const contentWidth = pageWidth - margin * 2;
  let y = 0;

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - 60) {
      doc.addPage();
      y = margin;
    }
  };

  // Top Header Band (Deep Navy #142A4F)
  doc.setFillColor(20, 42, 79);
  doc.rect(0, 0, pageWidth, 84, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.text('InternShield', margin, 36);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(203, 213, 225);
  doc.text('Fraud Protection & Verification Assessment Report', margin, 54);

  doc.setFont('courier', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(255, 255, 255);
  doc.text(`ID: ${item.id}`, pageWidth - margin, 36, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(203, 213, 225);
  doc.text(`Report Ref: ${item.report.id}`, pageWidth - margin, 52, { align: 'right' });
  doc.text(`Date: ${item.submittedDate}`, pageWidth - margin, 66, { align: 'right' });

  y = 104;

  // Simulated Prototype Notice Box
  doc.setFillColor(239, 246, 255);
  doc.setDrawColor(191, 219, 254);
  doc.roundedRect(margin, y, contentWidth, 40, 4, 4, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(30, 58, 138);
  doc.text('SIMULATED PROTOTYPE ASSESSMENT', margin + 12, y + 16);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(
    'This report contains simulated demonstration results. Real external WHOIS, MCA registry, live OCR, and app-store checks are not connected.',
    margin + 12,
    y + 30
  );
  y += 56;

  // Submission Metadata Block
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(20, 42, 79);
  doc.text('Submission Overview', margin, y);
  y += 14;

  const metaRows: [string, string][] = [
    ['Submitted Item', item.title],
    ['Organization / Entity', item.entityName],
    ['Submission Type', SUBMISSION_TYPE_LABELS[item.type]],
    ['Verification ID', item.id],
    ['Submission Date', item.submittedDate],
    ['Analysis Status', STATUS_TEXT[item.status] ?? item.status],
  ];

  if (item.uploadedFileName) {
    metaRows.push([
      'Attached File',
      `${item.uploadedFileName}${item.uploadedFileSizeBytes ? ` (${formatFileSize(item.uploadedFileSizeBytes)})` : ''}`,
    ]);
  }
  if (item.postingUrl) metaRows.push(['Posting URL', item.postingUrl]);
  if (item.senderDetails) metaRows.push(['Sender Details', item.senderDetails]);
  if (item.appStoreUrlOrPackage) metaRows.push(['App Store / Package', item.appStoreUrlOrPackage]);

  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(248, 250, 252);
  const metaBoxHeight = metaRows.length * 18 + 16;
  ensureSpace(metaBoxHeight + 10);
  doc.roundedRect(margin, y, contentWidth, metaBoxHeight, 4, 4, 'FD');

  let metaY = y + 18;
  for (const [label, value] of metaRows) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text(`${label}:`, margin + 12, metaY);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(23, 32, 51);
    const truncated = value.length > 78 ? `${value.slice(0, 75)}...` : value;
    doc.text(truncated, margin + 135, metaY);
    metaY += 18;
  }
  y += metaBoxHeight + 20;

  // Risk Summary Section
  const confidence = getConfidenceSummary(
    item.report.confidence,
    item.status,
    item.riskCategory
  );
  const categoryLabel =
    item.status === 'failed'
      ? 'Analysis Failed'
      : item.riskCategory
        ? RISK_CATEGORY_TEXT[item.riskCategory] ?? item.riskCategory
        : 'Pending';
  const scoreDisplay = item.report.riskScore !== null ? `${item.report.riskScore} / 100` : 'Not Scored';

  const summaryLines = doc.splitTextToSize(item.report.summary, contentWidth - 24) as string[];
  const riskBoxHeight = 68 + summaryLines.length * 13;
  ensureSpace(riskBoxHeight + 24);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(20, 42, 79);
  doc.text('Risk Assessment Summary', margin, y);
  y += 12;

  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(margin, y, contentWidth, riskBoxHeight, 4, 4, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(20, 42, 79);
  doc.text(scoreDisplay, margin + 14, y + 28);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(53, 106, 230);
  doc.text(`Category: ${categoryLabel}`, margin + 145, y + 24);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(100, 116, 139);
  doc.text(
    `Confidence: ${confidence.level}${confidence.percent > 0 ? ` (${confidence.percent}%)` : ''}  |  Model: ${item.report.modelVersion}`,
    margin + 145,
    y + 40
  );

  doc.setDrawColor(226, 232, 240);
  doc.line(margin + 12, y + 50, margin + contentWidth - 12, y + 50);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(23, 32, 51);
  doc.text(summaryLines, margin + 12, y + 66);

  y += riskBoxHeight + 22;

  // Detailed Findings Section
  const findings = buildStructuredFindings(item);
  ensureSpace(40);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(20, 42, 79);
  doc.text(`Detailed Findings (${findings.length})`, margin, y);
  y += 16;

  for (const finding of findings) {
    const expLines = doc.splitTextToSize(finding.explanation, contentWidth - 24) as string[];
    const whyLines = doc.splitTextToSize(
      `Why it matters: ${finding.whyItMatters}`,
      contentWidth - 24
    ) as string[];
    const evLines = finding.evidence
      ? (doc.splitTextToSize(`Evidence: ${finding.evidence}`, contentWidth - 24) as string[])
      : [];

    const cardHeight =
      32 + expLines.length * 12 + whyLines.length * 12 + (evLines.length > 0 ? evLines.length * 11 + 8 : 0) + 12;
    ensureSpace(cardHeight + 10);

    doc.setDrawColor(226, 232, 240);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(margin, y, contentWidth, cardHeight, 4, 4, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(23, 32, 51);
    doc.text(finding.title, margin + 12, y + 18);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    if (finding.polarity === 'negative') doc.setTextColor(185, 28, 28);
    else if (finding.polarity === 'positive') doc.setTextColor(4, 120, 87);
    else if (finding.polarity === 'caution') doc.setTextColor(180, 83, 9);
    else doc.setTextColor(100, 116, 139);
    doc.text(`[${finding.statusLabel.toUpperCase()}]`, pageWidth - margin - 12, y + 18, {
      align: 'right',
    });

    let innerY = y + 34;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(23, 32, 51);
    doc.text(expLines, margin + 12, innerY);
    innerY += expLines.length * 12 + 4;

    if (evLines.length > 0) {
      doc.setFont('courier', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(71, 85, 105);
      doc.text(evLines, margin + 12, innerY);
      innerY += evLines.length * 11 + 4;
    }

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text(whyLines, margin + 12, innerY);

    y += cardHeight + 10;
  }

  y += 8;

  // Recommended Next Steps
  ensureSpace(60);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(20, 42, 79);
  doc.text('Recommended Next Steps', margin, y);
  y += 16;

  item.report.recommendedActions.forEach((action, index) => {
    const lines = doc.splitTextToSize(`${index + 1}. ${action}`, contentWidth - 16) as string[];
    ensureSpace(lines.length * 13 + 8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(23, 32, 51);
    doc.text(lines, margin + 8, y);
    y += lines.length * 13 + 5;
  });

  y += 12;

  // Advisory Disclaimer Box
  const disclaimerLines = doc.splitTextToSize(ADVISORY_DISCLAIMER, contentWidth - 24) as string[];
  const discHeight = 28 + disclaimerLines.length * 12;
  ensureSpace(discHeight + 20);

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, discHeight, 4, 4, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text('ADVISORY DISCLAIMER', margin + 12, y + 15);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(disclaimerLines, margin + 12, y + 28);

  // Page Footers
  const pageCount = doc.getNumberOfPages();
  for (let p = 1; p <= pageCount; p += 1) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `InternShield Advisory Assessment · ${item.id} · Simulated Prototype Output`,
      margin,
      pageHeight - 24
    );
    doc.text(`Page ${p} of ${pageCount}`, pageWidth - margin, pageHeight - 24, {
      align: 'right',
    });
  }

  doc.save(`InternShield-Report-${item.id}.pdf`);
}
