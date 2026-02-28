import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ModuleMetadata {
    directory: string;
    contents: Array<string>;
    name: string;
    description: string;
}
export interface DocumentationEntry {
    functionName: string;
    description: string;
    codeSnippet: string;
    usageExample: string;
}
export interface backendInterface {
    addDocumentation(functionName: string, codeSnippet: string, usageExample: string, description: string): Promise<void>;
    addModule(name: string, directory: string, contents: Array<string>, description: string): Promise<void>;
    getDocumentation(functionName: string): Promise<DocumentationEntry>;
    getModule(name: string): Promise<ModuleMetadata>;
    listAllDocumentation(): Promise<Array<DocumentationEntry>>;
    listModules(): Promise<Array<ModuleMetadata>>;
}
