import { Loader2 } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded bg-[#E2E8F0]/75 ${className}`}
      aria-hidden="true"
    />
  );
}

export function TableSkeleton({ rows = 4, columns = 5 }: { rows?: number; columns?: number }) {
  const { tr } = useI18n();
  return (
    <div className="divide-y divide-[#E2E8F0]" role="status" aria-label={tr('Loading table data')}>
      {Array.from({ length: rows }).map((_, rowIdx) => (
        <div
          key={rowIdx}
          className="grid gap-4 px-4 py-3.5 items-center"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: columns }).map((_, colIdx) => (
            <Skeleton
              key={colIdx}
              className={`h-4 ${colIdx === 0 ? 'w-4/5' : 'w-3/5'}`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export function CardSkeleton() {
  const { tr } = useI18n();
  return (
    <div
      className="bg-white border border-[#E2E8F0] rounded-lg p-5 space-y-3.5"
      role="status"
      aria-label={tr('Loading content')}
    >
      <Skeleton className="h-3.5 w-1/3" />
      <Skeleton className="h-7 w-1/2" />
      <Skeleton className="h-3 w-3/4" />
    </div>
  );
}

export function PageLoader({ label = 'Loading workspace...' }: { label?: string }) {
  const { tr } = useI18n();
  return (
    <div
      className="flex flex-col items-center justify-center py-20 text-center"
      role="status"
      aria-live="polite"
    >
      <Loader2 className="h-6 w-6 text-[#356AE6] animate-spin mb-3" aria-hidden="true" />
      <p className="text-[14px] text-[#64748B]">{tr(label)}</p>
    </div>
  );
}

export interface LoadingStateProps {
  variant?: 'page' | 'table' | 'cards' | 'inline';
  label?: string;
  rows?: number;
  columns?: number;
  cardCount?: number;
}

export function LoadingState({
  variant = 'page',
  label = 'Loading content...',
  rows = 4,
  columns = 4,
  cardCount = 4,
}: LoadingStateProps) {
  const { tr } = useI18n();
  if (variant === 'table') {
    return (
      <div className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden">
        <TableSkeleton rows={rows} columns={columns} />
      </div>
    );
  }

  if (variant === 'cards') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: cardCount }).map((_, idx) => (
          <CardSkeleton key={idx} />
        ))}
      </div>
    );
  }

  if (variant === 'inline') {
    return (
      <div className="inline-flex items-center gap-2 text-[13px] text-[#64748B]" role="status">
        <Loader2 className="h-4 w-4 text-[#356AE6] animate-spin" aria-hidden="true" />
        <span>{tr(label)}</span>
      </div>
    );
  }

  return <PageLoader label={label} />;
}
