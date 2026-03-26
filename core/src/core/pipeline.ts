import { TableState } from '../types/table';
import { buildRows } from './row';
import { memo } from '../utils';
import { sort } from './sort';

export function runPipeline<TData>(data: TData[], state: TableState) {
    const getDefaultRows = memo(() => buildRows<TData>(data), [data]);

    const getSortedRows = memo(() => sort<TData>(getDefaultRows(), state.sortConfig), [state.sortConfig]);

    return { getDefaultRows, getSortedRows };
}
