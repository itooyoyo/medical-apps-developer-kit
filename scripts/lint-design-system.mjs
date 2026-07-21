import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const requiredFiles = [
  "src/medical-ui/index.js",
  "src/medical-ui/components.js",
  "src/medical-ui/tokens.js",
  "src/medical-ui/styles.css",
  "src/medical-ui/index.d.ts",
  "docs/DesignSystem.md",
  "docs/ComponentGuide.md"
];

const errors = [];

for (const file of requiredFiles) {
  try {
    await readFile(file, "utf8");
  } catch {
    errors.push(`Missing required file: ${file}`);
  }
}

const css = await readFile("src/medical-ui/styles.css", "utf8");
const forbiddenCss = ["writing-mode", "whitespace-nowrap", "position:absolute"];
for (const token of forbiddenCss) {
  if (css.includes(token)) {
    errors.push(`Avoid unsafe CSS token: ${token}`);
  }
}

const docs = await readdir("docs");
if (!docs.includes("ComponentGuide.md")) {
  errors.push("ComponentGuide.md must be present in docs/");
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log("Design system lint passed");

