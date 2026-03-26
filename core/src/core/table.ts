import { TableOptions } from '../types/table';
import { runPipeline } from './pipeline';

export function createTableInstance<TData>(options: TableOptions<TData>) {
    const { getDefaultRows, getSortedRows } = runPipeline<TData>(options.data, options.state);

    return {
        getDefaultRows,
        getSortedRows,
    };
}
