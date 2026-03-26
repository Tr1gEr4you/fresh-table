export function memo(func: Function, deps: any[]) {
    let lastResult: any | null = null;
    let lastDeps: any[] | null = null;

    const depsEqual = () => {
        if (lastDeps === null) return false;

        if (deps.length !== lastDeps.length) return false;

        for (let i = 0; i < deps.length; i++) {
            if (!Object.is(deps[i], lastDeps[i])) return false;
        }

        return true;
    };

    return () => {
        if (depsEqual()) {
            return lastResult;
        }

        lastDeps = deps;
        lastResult = func();

        return lastResult;
    };
}
