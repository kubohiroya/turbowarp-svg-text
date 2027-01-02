import {
  fixedChoiceBinding,
  fixedNumberBinding,
  registerFixedInputDefinitions,
} from "@kubohiroya/turbowarp-extension-data-editor";
import type {
  FixedInputBinding,
  FixedInputEditorOptions,
} from "@kubohiroya/turbowarp-extension-data-editor";
import type { SchemaBundle } from "@kubohiroya/turbowarp-extension-data-editor/schema";
import schemas from "../schemas/block-editor-fixed-inputs.schema.json";
import { extensionConfig } from "./config.js";

interface InputSchema {
  readonly type: string;
  readonly enum?: readonly string[];
  readonly pattern?: string;
}
const contracts = schemas.$defs as Readonly<
  Record<
    string,
    {
      readonly properties: Readonly<Record<string, InputSchema>>;
    }
  >
>;
const repository = "turbowarp-svg-text";
const canonicalSource = {
  repository,
  path: "schemas/block-editor-fixed-inputs.schema.json",
};
const contractRevision = "fixed-inputs-v1";
function bundle(opcode: string, argument: string): SchemaBundle {
  // The root is the exact canonical property document, with its JSON pointer recorded as a symbol.
  const source = {
    ...canonicalSource,
    symbol: `/$defs/${opcode}/properties/${argument}`,
  };
  return {
    identity: {
      ownerId: repository,
      contractId: `${opcode}.${argument}`,
      revision: contractRevision,
      variantId: "fixed",
    },
    dialect: "draft-07",
    root: {
      retrievalUri: `${schemas.$id}?binding=${opcode}.${argument}`,
      document: contracts[opcode]!.properties[
        argument
      ] as unknown as SchemaBundle["root"]["document"],
      artifact: { role: "canonical-schema", source },
    },
    resources: [],
    provenance: {
      canonicalSources: [
        source,
        {
          repository,
          path: "src/fixed-input-editors.ts",
          symbol: "fixedInputEditorOptions",
        },
        {
          repository: "turbowarp-extension-data-editor",
          path: "src/turbowarp/fixed-fields.js",
          version: "485f0e550e622235624b5e9176820161aeeba252",
          symbol: "prepareFixedChange",
        },
        { repository, path: "src/block-definitions.json" },
        { repository, path: "src/extension.ts", symbol: opcode },
      ],
      generatedFiles: [],
      referenceSchemas: [],
      generationSources: [],
    },
  };
}

function colorBinding(
  {
    argument,
    schemaBundle,
  }: Pick<FixedInputBinding, "argument" | "schemaBundle">,
  pattern: RegExp,
): FixedInputBinding {
  const text = (value: unknown): string => {
    if (typeof value !== "string") throw new TypeError("Invalid fixed string.");
    return value;
  };
  return {
    argument,
    schemaBundle,
    control: { kind: "color" },
    read: text,
    // Real native block colors require six digits; only NEW values enter this codec.
    encode: (value) =>
      text(value).replace(/^#([\da-f])([\da-f])([\da-f])$/iu, "#$1$1$2$2$3$3"),
    validateCandidate: (candidate) =>
      typeof candidate === "string" && pattern.test(candidate)
        ? []
        : [{ path: argument, message: "Check this value before saving." }],
  };
}

export function fixedInputEditorOptions(): readonly FixedInputEditorOptions[] {
  return Object.entries(contracts).map(([opcode, contract]) => {
    const bindings: FixedInputBinding[] = Object.entries(
      contract.properties,
    ).map(([argument, schema]) => {
      const options = { argument, schemaBundle: bundle(opcode, argument) };
      if (schema.enum)
        return fixedChoiceBinding({
          ...options,
          choices: schema.enum.map((value) => ({ value, label: value })),
          normalize: (value) => value.trim().toLowerCase(),
        });
      return schema.type === "number" || schema.type === "integer"
        ? fixedNumberBinding(options)
        : colorBinding(options, new RegExp(schema.pattern!, "u"));
    });
    return {
      apiVersion: 1,
      extensionId: extensionConfig.id,
      editorId: `${extensionConfig.id}.fixed.${opcode}`,
      opcodes: [`${extensionConfig.id}_${opcode}`],
      contractId: `${repository}.${opcode}.fixed`,
      contractRevision,
      bindings,
      validationContext: () => ({
        consumerId: repository,
        nowMs: 0,
        settings: null,
      }),
    };
  });
}

/** Optional GUI capability; ordinary runtime/composition consumers do not load the editor. */
export const registerFixedInputEditors = (scratch: unknown, runtime: unknown) =>
  registerFixedInputDefinitions(scratch, runtime, fixedInputEditorOptions());
