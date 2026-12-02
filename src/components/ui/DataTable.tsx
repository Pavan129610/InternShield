import React, { useMemo, useState } from 'react';
import { Inbox, Search } from 'lucide-react';
import {
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from './Table';
import { Input } from './FormField';
import { TableSkeleton } from './LoadingState';
import { EmptyState } from './EmptyState';
import { useI18n } from '../../i18n/I18nContext';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  align?: 'left' | 'right' | 'center';
  numeric?: boolean;
  sortable?: boolean;
  sortValue?: (row: T) => string | number;
  render: (row: T) => React.ReactNode;
  className?: string;
}

export interface DataTableProps<T> {
  data: T[];
  columns: DataTableColumn<T>[];
  rowKey: (row: T) => string;
  loading?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  searchFilter?: (row: T, query: string) => boolean;
  toolbarExtra?: React.ReactNode;
  onRowClick?: (row: T) => void;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: React.ReactNode;
  skeletonRows?: number;
}

export function DataTable<T>({
  data,
  columns,
  rowKey,
  loading = false,
  searchable = false,
  searchPlaceholder = 'Search records...',
  searchFilter,
  toolbarExtra,
  onRowClick,
  emptyTitle = 'No records found',
  emptyDescription = 'There are no items matching your current criteria.',
  emptyAction,
  skeletonRows = 4,
}: DataTableProps<T>) {
  const { tr } = useI18n();
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const resolvedSearchPlaceholder = searchPlaceholder === 'Search records...' ? tr(searchPlaceholder) : searchPlaceholder;
  const resolvedEmptyTitle = emptyTitle === 'No records found' ? tr(emptyTitle) : emptyTitle;
  const resolvedEmptyDescription =
    emptyDescription === 'There are no items matching your current criteria.'
      ? tr(emptyDescription)
      : emptyDescription;

  const handleSort = (colKey: string) => {
    if (sortKey === colKey) {
      setSortDir((prev) => (prev === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortKey(colKey);
      setSortDir('desc');
    }
  };

  const processedRows = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    let rows = data;

    if (searchable && trimmed && searchFilter) {
      rows = rows.filter((row) => searchFilter(row, trimmed));
    }

    if (sortKey) {
      const col = columns.find((c) => c.key === sortKey);
      if (col?.sortValue) {
        const getVal = col.sortValue;
        rows = [...rows].sort((a, b) => {
          const av = getVal(a);
          const bv = getVal(b);
          if (typeof av === 'number' && typeof bv === 'number') {
            return sortDir === 'asc' ? av - bv : bv - av;
          }
          const comp = String(av).localeCompare(String(bv));
          return sortDir === 'asc' ? comp : -comp;
        });
      }
    }

    return rows;
  }, [data, query, searchable, searchFilter, sortKey, sortDir, columns]);

  const showToolbar = searchable || Boolean(toolbarExtra);

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-lg shadow-[0_1px_2px_0_rgba(20,42,79,0.03)] overflow-hidden">
      {showToolbar && (
        <div className="px-4 py-3.5 sm:px-5 border-b border-[#E2E8F0] bg-[#F8FAFC]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {searchable ? (
            <div className="w-full sm:w-72">
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={resolvedSearchPlaceholder}
                leftAdornment={<Search className="h-4 w-4" />}
                aria-label={resolvedSearchPlaceholder}
              />
            </div>
          ) : (
            <div />
          )}
          {toolbarExtra && <div className="flex items-center gap-2 flex-wrap">{toolbarExtra}</div>}
        </div>
      )}

      {loading ? (
        <TableSkeleton rows={skeletonRows} columns={columns.length} />
      ) : processedRows.length === 0 ? (
        <EmptyState
          icon={<Inbox className="h-5 w-5" />}
          title={resolvedEmptyTitle}
          description={resolvedEmptyDescription}
          action={
            query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-[13px] font-medium text-[#356AE6] hover:underline cursor-pointer"
              >
                {tr('Clear search')}
              </button>
            ) : (
              emptyAction
            )
          }
        />
      ) : (
        <TableContainer>
          <TableHeader>
            <tr>
              {columns.map((col) => (
                <TableHead
                  key={col.key}
                  align={col.align}
                  sortable={col.sortable}
                  sortDirection={sortKey === col.key ? sortDir : null}
                  onSort={col.sortable ? () => handleSort(col.key) : undefined}
                >
                  {col.header}
                </TableHead>
              ))}
            </tr>
          </TableHeader>
          <TableBody>
            {processedRows.map((row) => (
              <TableRow
                key={rowKey(row)}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
              >
                {columns.map((col) => (
                  <TableCell
                    key={col.key}
                    align={col.align}
                    numeric={col.numeric}
                    className={col.className}
                  >
                    {col.render(row)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </TableContainer>
      )}
    </div>
  );
}
