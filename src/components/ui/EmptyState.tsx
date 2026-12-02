import React from 'react';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className = '',
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center text-center px-6 py-12 ${className}`}
    >
      <div className="h-11 w-11 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#142A4F] flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="font-display text-[15px] font-semibold text-[#172033]">{title}</h3>
      <p className="text-[13px] text-[#64748B] max-w-sm mt-1.5 leading-relaxed">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
