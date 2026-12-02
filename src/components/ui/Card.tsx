import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const PADDING_MAP = {
  none: '',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
};

export function Card({
  elevated = false,
  padding = 'none',
  className = '',
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={[
        'bg-white border border-[#E2E8F0] rounded-xl transition-[border-color,box-shadow] duration-150',
        elevated
          ? 'shadow-[0_14px_34px_-14px_rgba(20,42,79,0.14),0_2px_6px_-2px_rgba(20,42,79,0.05)]'
          : 'shadow-[0_1px_2px_0_rgba(20,42,79,0.03)]',
        PADDING_MAP[padding],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className = '',
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`px-5 py-4 sm:px-6 border-b border-[#E2E8F0] flex items-start justify-between gap-4 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardTitle({
  className = '',
  children,
  ...rest
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={`font-display text-[15px] font-semibold text-[#172033] tracking-[-0.01em] ${className}`}
      {...rest}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  className = '',
  children,
  ...rest
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={`text-[13px] text-[#64748B] mt-0.5 leading-relaxed ${className}`} {...rest}>
      {children}
    </p>
  );
}

export function CardContent({
  className = '',
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`px-5 py-5 sm:px-6 ${className}`} {...rest}>
      {children}
    </div>
  );
}

export function CardFooter({
  className = '',
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`px-5 py-3.5 sm:px-6 border-t border-[#E2E8F0] bg-[#F8FAFC]/70 rounded-b-xl flex items-center justify-between gap-3 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
