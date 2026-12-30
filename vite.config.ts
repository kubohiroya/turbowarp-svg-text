import { turboWarpExtension } from "@kubohiroya/vite-plugin-turbowarp-extension";
import packageJson from "./package.json" with { type: "json" };
import { defineConfig } from "vite";
import { extensionManifestPlugin } from "@kubohiroya/turbowarp-extension-manifest";
import { extensionDistributionPlugin } from "@kubohiroya/turbowarp-extension-manifest/distribution-plugin";
import definitions from "./src/block-definitions.json" with { type: "json" };
import { extensionConfig } from "./src/config.js";

export default defineConfig({
  plugins: [
    turboWarpExtension({
      id: extensionConfig.id,
      name: extensionConfig.name,
      description: extensionConfig.description,
      author: extensionConfig.author,
      license: extensionConfig.license,
      package: packageJson,
      fileName: `${extensionConfig.slug}.js`,
    }),
    extensionManifestPlugin({
      id: extensionConfig.id,
      definitions,
    }),
    {
      name: "normalize-generated-indentation",
      apply: "build",
      enforce: "post",
      generateBundle(_outputOptions, bundle) {
        for (const output of Object.values(bundle)) {
          if (output.type === "chunk") {
            output.code = output.code.replace(/^[\t ]+/gmu, (indentation) =>
              indentation.replace(/\t/gu, "  "),
            );
          }
        }
      },
    },
    // An editor checks this file before it moves a project to another version.
    extensionDistributionPlugin({
      packageMetadata: packageJson,
      settings: extensionConfig,
    }),
  ],
});
