export interface SvgTextInlineAppearance {
    readonly color?: string;
    readonly fontWeight?: "normal" | "bold";
}
export declare function normalizeInlineAppearance(value: unknown): SvgTextInlineAppearance | undefined;
