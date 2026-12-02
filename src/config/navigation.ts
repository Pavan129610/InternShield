import React from 'react';
import {
  AlertTriangle,
  BadgeCheck,
  Bell,
  Briefcase,
  Building2,
  ClipboardCheck,
  Database,
  FileCheck2,
  FileSearch,
  Flag,
  FolderClock,
  History,
  LayoutDashboard,
  Megaphone,
  Scale,
  Settings,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react';
import type { UserRole } from '../types/domain';

export interface NavItemConfig {
  id: string;
  label: string;
  path: string;
  description: string;
  srsReference: string;
  icon: React.ComponentType<{ className?: string }>;
  showSearch?: boolean;
  primaryActionLabel?: string;
}

export const ROLE_SIDEBAR_ITEMS: Record<UserRole, NavItemConfig[]> = {
  student: [
    {
      id: 'student-overview',
      label: 'Overview',
      path: '/app',
      description: 'Summary of your recent verifications, risk reports, and campus safety alerts.',
      srsReference: 'Student Workspace · Section 2.3',
      icon: LayoutDashboard,
      showSearch: true,
      primaryActionLabel: 'Verify Opportunity',
    },
    {
      id: 'student-verify',
      label: 'Verify Opportunity',
      path: '/app/verify',
      description: 'Submit offer letters, job postings, or recruiter messages for AI verification.',
      srsReference: 'FR-SUB-01 to FR-SUB-03 · FR-SUB-05 to FR-SUB-07',
      icon: FileSearch,
    },
    {
      id: 'student-loan',
      label: 'Loan App Check',
      path: '/app/loan-app-check',
      description: 'Evaluate lending apps by store link or package name using static permission and RBI checks.',
      srsReference: 'FR-SUB-04 · FR-DET-06',
      icon: Smartphone,
    },
    {
      id: 'student-history',
      label: 'Verification History',
      path: '/app/history',
      description: 'Review past risk reports, export PDF summaries, provide feedback, or share with consent.',
      srsReference: 'FR-RPT-01 to FR-RPT-06',
      icon: History,
      showSearch: true,
    },
    {
      id: 'student-recruiters',
      label: 'Verified Recruiters',
      path: '/app/verified-recruiters',
      description: 'Browse verified organizations and openings displaying the InternShield Verified Recruiter badge.',
      srsReference: 'FR-CMP-02 · FR-CMP-03',
      icon: BadgeCheck,
      showSearch: true,
    },
    {
      id: 'student-community',
      label: 'Community Reports',
      path: '/app/community-reports',
      description: 'Report suspected scams with optional anonymity and access guided 1930 cybercrime reporting.',
      srsReference: 'FR-COM-01 · FR-COM-04 · FR-COM-05',
      icon: Flag,
      showSearch: true,
    },
    {
      id: 'student-alerts',
      label: 'Campus Alerts',
      path: '/app/campus-alerts',
      description: 'Stay informed about confirmed campus scam patterns and institutional advisories.',
      srsReference: 'FR-COM-03 · FR-NOT-02',
      icon: Bell,
      showSearch: true,
    },
    {
      id: 'student-settings',
      label: 'Settings',
      path: '/app/settings',
      description: 'Manage profile details, English/Hindi language preference, notifications, and data deletion.',
      srsReference: 'FR-UAM-05 · FR-NOT-04 · FR-ADM-06',
      icon: Settings,
    },
  ],

  recruiter: [
    {
      id: 'recruiter-overview',
      label: 'Overview',
      path: '/app',
      description: 'Monitor organization verification status, active verified openings, and recent notifications.',
      srsReference: 'Recruiter Portal · Section 2.3',
      icon: LayoutDashboard,
      showSearch: true,
      primaryActionLabel: 'Publish Opening',
    },
    {
      id: 'recruiter-company',
      label: 'Company Profile',
      path: '/app/company-profile',
      description: 'Maintain corporate identity details, CIN registration, official domain, and authorized contacts.',
      srsReference: 'FR-UAM-02 · FR-UAM-05',
      icon: Building2,
    },
    {
      id: 'recruiter-verification',
      label: 'Verification Application',
      path: '/app/verification-application',
      description: 'Submit corporate registration proof to obtain and renew your Verified Recruiter badge.',
      srsReference: 'FR-CMP-01 · FR-CMP-02',
      icon: ShieldCheck,
    },
    {
      id: 'recruiter-openings',
      label: 'Published Openings',
      path: '/app/published-openings',
      description: 'Create and manage verified internship and entry-level job openings visible to students.',
      srsReference: 'FR-CMP-03',
      icon: Briefcase,
      showSearch: true,
    },
    {
      id: 'recruiter-appeals',
      label: 'Appeals',
      path: '/app/appeals',
      description: 'Submit supporting documentation to appeal a watchlist listing and track administrator decisions.',
      srsReference: 'FR-CMP-05',
      icon: Scale,
    },
    {
      id: 'recruiter-settings',
      label: 'Settings',
      path: '/app/settings',
      description: 'Update account credentials, language preference, and recruiter status notification channels.',
      srsReference: 'FR-UAM-05 · FR-NOT-03 · FR-NOT-04',
      icon: Settings,
    },
  ],

  placement_officer: [
    {
      id: 'placement-overview',
      label: 'Overview',
      path: '/app',
      description: 'Institutional summary of anonymized scam trends, recruiter checks, and escalated student cases.',
      srsReference: 'Placement Cell Dashboard · Section 4.7',
      icon: LayoutDashboard,
      showSearch: true,
      primaryActionLabel: 'Create Advisory',
    },
    {
      id: 'placement-insights',
      label: 'Campus Insights',
      path: '/app/campus-insights',
      description: 'Anonymized, aggregated institutional statistics across verification requests and scam categories.',
      srsReference: 'FR-PLC-01',
      icon: TrendingUp,
    },
    {
      id: 'placement-vetting',
      label: 'Recruiter Verification',
      path: '/app/recruiter-verification',
      description: 'Vet incoming campus recruiters and inspect verification status, domain age, and risk indicators.',
      srsReference: 'FR-PLC-03',
      icon: UserCheck,
      showSearch: true,
    },
    {
      id: 'placement-cases',
      label: 'Shared Cases',
      path: '/app/shared-cases',
      description: 'Review individual cases explicitly shared by students and record Placement Cell follow-up actions.',
      srsReference: 'FR-PLC-04 · FR-RPT-06',
      icon: FileCheck2,
      showSearch: true,
    },
    {
      id: 'placement-alerts',
      label: 'Campus Alerts',
      path: '/app/campus-alerts',
      description: 'Monitor active campus-wide and national scam alerts affecting students.',
      srsReference: 'FR-COM-03',
      icon: Bell,
      showSearch: true,
    },
    {
      id: 'placement-advisories',
      label: 'Advisories',
      path: '/app/advisories',
      description: 'Draft and broadcast verified campus safety advisories to students at your institution.',
      srsReference: 'FR-PLC-02 · FR-NOT-02',
      icon: Megaphone,
      showSearch: true,
    },
    {
      id: 'placement-settings',
      label: 'Settings',
      path: '/app/settings',
      description: 'Manage Placement Cell Officer profile details and interface language preferences.',
      srsReference: 'FR-UAM-05',
      icon: Settings,
    },
  ],

  administrator: [
    {
      id: 'admin-overview',
      label: 'Overview',
      path: '/app',
      description: 'Platform-wide operational overview covering queues, analytics, model health, and recent audit activity.',
      srsReference: 'Administrator Console · Section 4.8',
      icon: LayoutDashboard,
      showSearch: true,
      primaryActionLabel: 'Review Approvals',
    },
    {
      id: 'admin-users',
      label: 'User Management',
      path: '/app/user-management',
      description: 'Onboard institutions, create Placement Cell Officers, and manage user accounts and roles.',
      srsReference: 'FR-UAM-06 · FR-ADM-01',
      icon: Users,
      showSearch: true,
    },
    {
      id: 'admin-approvals',
      label: 'Recruiter Approvals',
      path: '/app/recruiter-approvals',
      description: 'Approve, reject, or request additional proof for pending recruiter verification applications.',
      srsReference: 'FR-CMP-01',
      icon: ClipboardCheck,
      showSearch: true,
    },
    {
      id: 'admin-moderation',
      label: 'Report Moderation',
      path: '/app/report-moderation',
      description: 'Confirm, reject, or merge queued community scam reports before watchlist publication.',
      srsReference: 'FR-COM-02 · NFR-AI-05',
      icon: Flag,
      showSearch: true,
    },
    {
      id: 'admin-watchlist',
      label: 'Watchlist',
      path: '/app/watchlist',
      description: 'Manage flagged organizations, look-alike domains, phone numbers, and organization appeals.',
      srsReference: 'FR-CMP-04 · FR-CMP-05',
      icon: ShieldAlert,
      showSearch: true,
    },
    {
      id: 'admin-governance',
      label: 'AI Governance',
      path: '/app/ai-governance',
      description: 'Configure risk thresholds, indicator weights, model cards, evaluation metrics, and version rollbacks.',
      srsReference: 'FR-ADM-02 · FR-ADM-03 · NFR-AI-01 to NFR-AI-06',
      icon: SlidersHorizontal,
    },
    {
      id: 'admin-audit',
      label: 'Audit Logs',
      path: '/app/audit-logs',
      description: 'Inspect tamper-evident logs of administrative actions, watchlist edits, and model deployments.',
      srsReference: 'FR-ADM-05 · NFR-SEC-09',
      icon: FolderClock,
      showSearch: true,
    },
    {
      id: 'admin-retention',
      label: 'Data Retention',
      path: '/app/data-retention',
      description: 'Configure automated artifact deletion policies (default 30 days) and process DPDP erasure requests.',
      srsReference: 'FR-ADM-06 · NFR-LEG-03',
      icon: Database,
    },
    {
      id: 'admin-settings',
      label: 'Settings',
      path: '/app/settings',
      description: 'Configure administrator security preferences, MFA session rules, and language settings.',
      srsReference: 'FR-UAM-05 · NFR-SEC-07',
      icon: Settings,
    },
  ],
};

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
  targetPath: string;
  roles: UserRole[];
}

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'ntf-1',
    title: 'Verification report ready',
    detail: 'Offer letter check for ApexGlobal Cloud Solutions completed.',
    time: '12m ago',
    read: false,
    targetPath: '/app/history',
    roles: ['student'],
  },
  {
    id: 'ntf-2',
    title: 'Campus scam advisory issued',
    detail: 'Placement Cell warned about look-alike "-careers-india.com" domains.',
    time: '2h ago',
    read: false,
    targetPath: '/app/campus-alerts',
    roles: ['student', 'placement_officer'],
  },
  {
    id: 'ntf-3',
    title: 'Verified Recruiter badge active',
    detail: 'Kinetix Systems Pvt. Ltd. verification is active through Dec 2026.',
    time: '1d ago',
    read: false,
    targetPath: '/app/verification-application',
    roles: ['recruiter'],
  },
  {
    id: 'ntf-4',
    title: 'New student-shared case',
    detail: 'A student explicitly shared a High Risk offer report for review.',
    time: '35m ago',
    read: false,
    targetPath: '/app/shared-cases',
    roles: ['placement_officer'],
  },
  {
    id: 'ntf-5',
    title: 'Pending recruiter application',
    detail: 'NovaGrid Robotics India submitted CIN & domain proof for review.',
    time: '18m ago',
    read: false,
    targetPath: '/app/recruiter-approvals',
    roles: ['administrator'],
  },
  {
    id: 'ntf-6',
    title: 'Community report queued',
    detail: '3 related reports flagged a side-loaded lending APK for moderation.',
    time: '1h ago',
    read: false,
    targetPath: '/app/report-moderation',
    roles: ['administrator'],
  },
];

export function findNavItemForRole(role: UserRole, pathname: string): NavItemConfig | undefined {
  const normalized = pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
  return ROLE_SIDEBAR_ITEMS[role].find((item) => item.path === normalized);
}

export function getAllValidAppPathsForRole(role: UserRole): string[] {
  return [...ROLE_SIDEBAR_ITEMS[role].map((i) => i.path), '/app/components'];
}

export const ALERT_ICON = AlertTriangle;
