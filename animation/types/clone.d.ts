/** A deep copy. A reactive proxy (the editor's document) makes structuredClone throw, so that case copies through JSON. */
export declare function clone<T>(value: T): T;
