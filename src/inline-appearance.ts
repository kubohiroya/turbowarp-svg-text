// Resolved inline appearance; DSL style names are interpreted by the host.
export interface SvgTextInlineAppearance {
  readonly color?: string;
  readonly fontWeight?: "normal" | "bold";
}
export function normalizeInlineAppearance(
  value: unknown,
): SvgTextInlineAppearance | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== "object" || value === null || Array.isArray(value))
    throw new TypeError("Invalid inline appearance");
  const spec = value as Record<string, unknown>;
  if (
    Object.keys(spec).some((key) => key !== "color" && key !== "fontWeight") ||
    (spec.color !== undefined &&
      (typeof spec.color !== "string" ||
        !/^#[0-9a-f]{6}$/iu.test(spec.color))) ||
    (spec.fontWeight !== undefined &&
      spec.fontWeight !== "normal" &&
      spec.fontWeight !== "bold")
  )
    throw new TypeError("Invalid inline appearance");
  return Object.freeze({
    ...(typeof spec.color === "string" ? { color: spec.color } : {}),
    ...(spec.fontWeight === "normal" || spec.fontWeight === "bold"
      ? { fontWeight: spec.fontWeight }
      : {}),
  });
}
