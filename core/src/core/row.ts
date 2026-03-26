export function buildRow<TData>(original: TData, index: number) {
    return {
        id: index.toString(),
        index,
        original,
    };
}

export function buildRows<TData>(data: TData[]) {
    return data.map((original, index) => buildRow(original, index));
}
