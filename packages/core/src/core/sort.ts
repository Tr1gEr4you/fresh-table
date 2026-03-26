import type { Row } from '../types/row';
import { SortConfig } from '../types/sort';

export function sort<TData>(rows: Row<TData>[], sortConfig?: SortConfig) {
    if (!sortConfig) return rows;

    return [...rows].sort((a, b) => {
        const aValue = a.original[sortConfig.columnKey as any];
        const bValue = b.original[sortConfig.columnKey as any];

        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
    });
}
