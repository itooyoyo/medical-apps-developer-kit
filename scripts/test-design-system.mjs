import { readFile } from "node:fs/promises";

const index = await readFile("src/medical-ui/index.js", "utf8");
const components = await readFile("src/medical-ui/components.js", "utf8");
const tokens = await readFile("src/medical-ui/tokens.js", "utf8");
const css = await readFile("src/medical-ui/styles.css", "utf8");

const expectedExports = [
  "MedicalPage",
  "MedicalStepHeader",
  "MedicalCard",
  "MedicalSectionHeader",
  "MedicalAccordion",
  "MedicalButton",
  "MedicalInput",
  "MedicalSelect",
  "MedicalCheckbox",
  "MedicalCheckboxCard",
  "MedicalRadioGroup",
  "MedicalRadioCard",
  "MedicalAlert",
  "MedicalBadge",
  "MedicalDivider",
  "MedicalProgress",
  "MedicalBottomNavigation",
  "MedicalDialog",
  "MedicalEmptyState",
  "MedicalSkeleton"
];

const expectedTokens = [
  "background",
  "surface",
  "surfaceElevated",
  "surfaceMuted",
  "textPrimary",
  "textSecondary",
  "textMuted",
  "textInverse",
  "border",
  "borderStrong",
  "focusRing",
  "primary",
  "primaryHover",
  "primaryMuted",
  "success",
  "successMuted",
  "warning",
  "warningMuted",
  "danger",
  "dangerMuted",
  "info",
  "infoMuted",
  "disabled",
  "overlay"
];

const errors = [];

for (const name of expectedExports) {
  if (!index.includes(name) || !components.includes(`function ${name}`)) {
    errors.push(`Missing component export: ${name}`);
  }
}

for (const name of expectedTokens) {
  if (!tokens.includes(name)) {
    errors.push(`Missing token: ${name}`);
  }
}

for (const selector of [".medical-bottom-navigation", ".medical-checkbox", ".medical-choice-card", ".medical-alert", ".medical-accordion"]) {
  if (!css.includes(selector)) {
    errors.push(`Missing CSS selector: ${selector}`);
  }
}

if (!css.includes("env(safe-area-inset-bottom)")) {
  errors.push("Missing safe-area bottom support");
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`Design system test passed: ${expectedExports.length} components, ${expectedTokens.length} color tokens`);

