import { access, readFile } from "node:fs/promises";

const requiredFiles = [
  "index.html",
  "src/styles.css",
  "src/app.js",
  "src/data/catalog.js",
  "src/services/leadScoring.js",
  "src/services/mockCrm.js",
  "src/services/assistant.js",
  "src/integrations/adapters.js",
  "src/admin/cms.js"
];

const requiredText = [
  "Reliable filtration products",
  "Quotation request page",
  "Products supplied by Dynamic Carbons",
  "Sales & Marketing Command Center",
  "Request Quote",
  "DYNAMIC CARBONS AI",
  "MockIntegrationAdapter",
  "scoreLead"
];

for (const file of requiredFiles) {
  await access(file);
}

const html = await readFile("index.html", "utf8");
const app = await readFile("src/app.js", "utf8");
const scoring = await readFile("src/services/leadScoring.js", "utf8");
const adapters = await readFile("src/integrations/adapters.js", "utf8");
const combined = `${html}\n${app}\n${scoring}\n${adapters}`;

const normalized = combined.toLowerCase();
const missing = requiredText.filter((text) => !normalized.includes(text.toLowerCase()));
if (missing.length) {
  console.error(`Missing required implementation markers: ${missing.join(", ")}`);
  process.exit(1);
}

console.log("Verification passed: project files and core platform markers are present.");
