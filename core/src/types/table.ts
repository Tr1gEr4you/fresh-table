import type { SortConfig } from './sort';

export interface TableState {
    sortConfig: SortConfig;
}

export interface TableOptions<TData> {
    data: TData[];
    columns: any[];
    state: TableState;
}
