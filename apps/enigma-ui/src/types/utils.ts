export type Deprecated<T> = {
    /** @deprecated */ [P in keyof T]: T[P];
};
