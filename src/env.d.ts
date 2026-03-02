/// <reference types="vite/client" />

declare module '*.scss' {
    const url: string;
    export default url;
}

declare module '*.json' {
    const value: Record<string, unknown>;
    export default value;
}
