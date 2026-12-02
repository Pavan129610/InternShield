import React from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  BadgeCheck,
  CheckCircle2,
  Clock,
  HelpCircle,
  Loader2,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import type { CompanyVerificationStatus, RequestStatus, RiskCategory } from '../../types/domain';
import { useI18n } from '../../i18n/I18nContext';

export type StatusBadgeVariant =
  | RiskCategory
  | CompanyVerificationStatus
  | RequestStatus
  | 'info';

interface StatusBadgeProps {
  status: StatusBadgeVariant;
  label?: string;
  size?: 'sm' | 'md';
  className?: string;
}

interface StatusConfig {
  defaultLabel: string;
  classes: string;
  icon: React.ComponentType<{ className?: string }>;
  spin?: boolean;
}

const STATUS_CONFIG: Record<StatusBadgeVariant, StatusConfig> = {
  low: {
    defaultLabel: 'Low Risk',
    classes: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]',
    icon: ShieldCheck,
  },
  medium: {
    defaultLabel: 'Medium Risk',
    classes: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
    icon: AlertTriangle,
  },
  high: {
    defaultLabel: 'High Risk',
    classes: 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]',
    icon: ShieldAlert,
  },
  critical: {
    defaultLabel: 'Critical Risk',
    classes: 'bg-[#7F1D1D] text-white border-[#7F1D1D]',
    icon: AlertOctagon,
  },
  unable_to_determine: {
    defaultLabel: 'Unable to Determine',
    classes: 'bg-[#F1F5F9] text-[#475569] border-[#CBD5E1]',
    icon: HelpCircle,
  },
  verified: {
    defaultLabel: 'Verified Recruiter',
    classes: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
    icon: BadgeCheck,
  },
  unverified: {
    defaultLabel: 'Unverified',
    classes: 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1]',
    icon: HelpCircle,
  },
  flagged: {
    defaultLabel: 'Watchlist Flagged',
    classes: 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]',
    icon: ShieldAlert,
  },
  pending: {
    defaultLabel: 'Pending Verification',
    classes: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
    icon: Clock,
  },
  received: {
    defaultLabel: 'Received',
    classes: 'bg-[#F1F5F9] text-[#475569] border-[#CBD5E1]',
    icon: Clock,
  },
  analyzing: {
    defaultLabel: 'Analyzing',
    classes: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
    icon: Loader2,
    spin: true,
  },
  completed: {
    defaultLabel: 'Completed',
    classes: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]',
    icon: CheckCircle2,
  },
  failed: {
    defaultLabel: 'Failed',
    classes: 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]',
    icon: XCircle,
  },
  info: {
    defaultLabel: 'Advisory',
    classes: 'bg-[#F1F5F9] text-[#142A4F] border-[#CBD5E1]',
    icon: HelpCircle,
  },
};

/**
 * SRS Section 5.1 & WCAG AA compliant status/risk indicator:
 * Always combines semantic color + explicit icon + readable text label.
 */
export function StatusBadge({
  status,
  label,
  size = 'sm',
  className = '',
}: StatusBadgeProps) {
  const { tr } = useI18n();
  const cfg = STATUS_CONFIG[status];
  const Icon = cfg.icon;
  const sizeClasses =
    size === 'md'
      ? 'px-2.5 py-1 text-[13px] gap-1.5'
      : 'px-2 py-0.5 text-[12px] gap-1.5';

  return (
    <span
      className={[
        'inline-flex items-center font-medium border rounded-md whitespace-nowrap shrink-0 leading-tight',
        cfg.classes,
        sizeClasses,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <Icon
        className={`h-3.5 w-3.5 shrink-0 ${cfg.spin ? 'animate-spin' : ''}`}
        aria-hidden="true"
      />
      <span>{label ?? tr(cfg.defaultLabel)}</span>
    </span>
  );
}
