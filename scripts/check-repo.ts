// What only this extension needs. `turbowarp-extension-tools repo check` runs first and checks
// what the whole family shares.
import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import process from "node:process";
import { promisify } from "node:util";

interface PackResult {
  files: { path: string }[];
}

const execFileAsync = promisify(execFile);
const errors: string[] = [];

const packageMetadata = JSON.parse(await readFile("package.json", "utf8"));
const policy = JSON.parse(await readFile("repo-policy.json", "utf8"));
const readme = await readFile("README.md", "utf8");
const changelog = await readFile("CHANGELOG.md", "utf8");
const standaloneBundle = await readFile(
  policy.extension.standaloneBundle,
  "utf8",
);
const compositionBundle = await readFile(
  policy.extension.compositionBundle,
  "utf8",
);
const compositionTypes = await readFile(
  policy.extension.compositionTypes,
  "utf8",
);
const pages = [
  await readFile("docs/index.html", "utf8"),
  await readFile("docs/ja/index.html", "utf8"),
];

checkPolicy();
checkPackageMetadata();
checkReadme();
checkChangelog();
checkBundleMetadata();
await checkPackContents();

if (errors.length > 0) {
  throw new Error(`Repository policy check failed:\n- ${errors.join("\n- ")}`);
}

process.stdout.write("Repository policy is aligned.\n");

function checkPolicy() {
  if (policy.packageType !== "extension-composition") {
    errors.push("repo-policy.json packageType must be extension-composition");
  }
  if (policy.homepage !== "pages")
    errors.push(
      "repo-policy.json homepage must record Pages as the user entrypoint",
    );
  if (
    policy.integrations?.tmKamishibaiIssue !==
    "https://github.com/kubohiroya/tm-kamishibai/issues/636"
  ) {
    errors.push(
      "repo-policy.json must point to the current TM Kamishibai issue URL",
    );
  }
}

function checkPackageMetadata() {
  if (
    packageMetadata.homepage !==
    "https://kubohiroya.github.io/turbowarp-svg-text/"
  ) {
    errors.push("package.json homepage must point to the Pages user guide");
  }
}

function checkReadme() {
  const installLine = `pnpm add --save-exact ${packageMetadata.name}@${packageMetadata.version}`;
  const cdnUrl = `https://cdn.jsdelivr.net/npm/${packageMetadata.name}@${packageMetadata.version}/dist/svg-text.js`;
  if (!readme.includes(installLine))
    errors.push("README.md install example must match package version");
  if (!readme.includes(cdnUrl))
    errors.push("README.md CDN URL must match package version");
  if (!readme.includes("TM Kamishibai"))
    errors.push("README.md must use TM Kamishibai naming");
  if (
    !readme.includes("https://github.com/kubohiroya/tm-kamishibai/issues/636")
  ) {
    errors.push("README.md must link to the current TM Kamishibai issue");
  }
  if (!readme.includes("SPDX-License-Identifier: MPL-2.0")) {
    errors.push("README.md License section must include the SPDX identifier");
  }
  for (const page of pages) {
    if (!page.includes(installLine) || !page.includes(cdnUrl)) {
      errors.push(
        "Pages guides must match package version install and CDN examples",
      );
    }
    if (
      !page.includes("TM Kamishibai") ||
      !page.includes("https://github.com/kubohiroya/tm-kamishibai/issues/636")
    ) {
      errors.push("Pages guides must use the current TM Kamishibai link");
    }
  }
}

function checkChangelog() {
  if (!changelog.includes(`## ${packageMetadata.version} `)) {
    errors.push(
      "CHANGELOG.md must contain the current package version section",
    );
  }
}

function checkBundleMetadata() {
  if (!standaloneBundle.includes("// License: MPL-2.0")) {
    errors.push("dist/svg-text.js license metadata must be MPL-2.0");
  }
  if (!standaloneBundle.includes("// ID: kubohiroyasvgtext")) {
    errors.push("dist/svg-text.js must retain SVG Text extension ID");
  }
  if (!compositionBundle.includes("createSvgTextComposition")) {
    errors.push("dist/composition.js must retain the Composition API");
  }
  if (!compositionTypes.includes("createSvgTextComposition")) {
    errors.push(
      "dist/types/composition.d.ts must retain Composition API types",
    );
  }
  const legacyPoseNamePattern = new RegExp(
    [
      ["tm", "pose"].join(""),
      ["TM", "Pose"].join(""),
      ["TM", "POSE"].join(""),
    ].join("|"),
    "u",
  );
  if (legacyPoseNamePattern.test([readme, ...pages].join("\n"))) {
    errors.push("README and Pages must not retain legacy pose-era naming");
  }
}

async function checkPackContents() {
  const { stdout } = await execFileAsync("npm", [
    "pack",
    "--dry-run",
    "--ignore-scripts",
    "--json",
  ]);
  const [pack] = JSON.parse(stdout) as PackResult[];
  if (!pack) {
    errors.push("npm pack must report a package");
    return;
  }
  const files = new Set(pack.files.map((file) => file.path));
  for (const file of [
    policy.extension.compositionBundle,
    policy.extension.compositionTypes,
  ]) {
    if (!files.has(file)) errors.push(`npm pack must include ${file}`);
  }
}
