import type { FixedInputEditorOptions } from "@kubohiroya/turbowarp-extension-data-editor";
export declare function fixedInputEditorOptions(): readonly FixedInputEditorOptions[];
/** Optional GUI capability; ordinary runtime/composition consumers do not load the editor. */
export declare const registerFixedInputEditors: (scratch: unknown, runtime: unknown) => (() => void) | undefined;
