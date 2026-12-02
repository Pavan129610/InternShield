import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

export interface StatCardProps {
  label: string;
  value: string | number;
  helperText?: string;
  trend?: {
    value: string;
    direction: 'up' | 'down' | 'neutral';
    positive?: boolean;
  };
  icon?: React.ReactNode;
  className?: string;
}

export function StatCard({
  label,
  value,
  helperText,
  trend,
  icon,
  className = '',
}: StatCardProps) {
  const trendColor =
    trend?.direction === 'neutral'
      ? 'text-[#64748B]'
      : trend?.positive
        ? 'text-[#047857]'
        : 'text-[#B91C1C]';

  return (
    <div
      className={`bg-white border border-[#E2E8F0] rounded-lg p-5 shadow-[0_1px_2px_0_rgba(20,42,79,0.03)] ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-[13px] font-medium text-[#64748B] leading-snug">{label}</p>
        {icon && (
          <span className="h-8 w-8 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[#142A4F] inline-flex items-center justify-center shrink-0">
            {icon}
          </span>
        )}
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-2">
        <p className="font-mono-tabular text-[26px] font-semibold text-[#142A4F] leading-none tracking-[-0.02em]">
          {value}
        </p>

        {trend && (
          <span
            className={`inline-flex items-center gap-0.5 text-[12px] font-medium font-mono-tabular ${trendColor}`}
          >
            {trend.direction === 'up' && <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
            {trend.direction === 'down' && (
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{trend.value}</span>
          </span>
        )}
      </div>

      {helperText && <p className="text-[12px] text-[#64748B] mt-2 leading-snug">{helperText}</p>}
    </div>
  );
}
