import React from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';

export function TableContainer({
  className = '',
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`w-full overflow-x-auto ${className}`}>
      <table className="w-full border-collapse text-left">{children}</table>
    </div>
  );
}

export function TableHeader({
  className = '',
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <thead className={`bg-[#F8FAFC] border-b border-[#E2E8F0] ${className}`}>
      {children}
    </thead>
  );
}

export function TableBody({
  className = '',
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <tbody className={`divide-y divide-[#E2E8F0] bg-white ${className}`}>{children}</tbody>;
}

export function TableRow({
  className = '',
  onClick,
  children,
}: {
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <tr
      onClick={onClick}
      className={[
        'transition-colors duration-100',
        onClick ? 'cursor-pointer hover:bg-[#F8FAFC]' : 'hover:bg-[#F8FAFC]/60',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </tr>
  );
}

interface TableHeadProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  align?: 'left' | 'right' | 'center';
  sortable?: boolean;
  sortDirection?: 'asc' | 'desc' | null;
  onSort?: () => void;
}

export function TableHead({
  align = 'left',
  sortable = false,
  sortDirection = null,
  onSort,
  className = '',
  children,
  ...rest
}: TableHeadProps) {
  const alignClass =
    align === 'right' ? 'text-right' : align === 'center' ? 'text-center' : 'text-left';

  return (
    <th
      scope="col"
      className={`px-4 py-3 text-[12px] font-semibold text-[#64748B] whitespace-nowrap ${alignClass} ${className}`}
      {...rest}
    >
      {sortable && onSort ? (
        <button
          type="button"
          onClick={onSort}
          className={`inline-flex items-center gap-1 hover:text-[#172033] transition-colors cursor-pointer focus-visible:outline-none focus-visible:text-[#356AE6] ${
            align === 'right' ? 'flex-row-reverse' : ''
          }`}
        >
          <span>{children}</span>
          {sortDirection === 'asc' ? (
            <ArrowUp className="h-3.5 w-3.5 text-[#356AE6]" aria-hidden="true" />
          ) : sortDirection === 'desc' ? (
            <ArrowDown className="h-3.5 w-3.5 text-[#356AE6]" aria-hidden="true" />
          ) : (
            <ArrowUpDown className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
          )}
        </button>
      ) : (
        children
      )}
    </th>
  );
}

interface TableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  align?: 'left' | 'right' | 'center';
  numeric?: boolean;
}

export function TableCell({
  align = 'left',
  numeric = false,
  className = '',
  children,
  ...rest
}: TableCellProps) {
  const alignClass =
    align === 'right' ? 'text-right' : align === 'center' ? 'text-center' : 'text-left';

  return (
    <td
      className={[
        'px-4 py-3 text-[14px] text-[#172033] align-middle',
        alignClass,
        numeric ? 'font-mono-tabular' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </td>
  );
}
