// Usage: node update-ptc-page.cjs "path\to\your\PtcProductsPage.jsx"
const fs = require("fs");

const file = process.argv[2];
if (!file) {
  console.log('Give the page file path: node update-ptc-page.cjs "src\\...\\PtcProductsPage.jsx"');
  process.exit(1);
}

const original = fs.readFileSync(file, "utf8");
let code = original.replace(/\r\n/g, "\n");
const missing = [];

function swap(find, replacement) {
  const next = code.replace(find, () => replacement);
  if (next === code) missing.push(String(find).slice(0, 60));
  code = next;
}

const CODEBEAMER = `  {
    id: "ptc-codebeamer",
    name: "PTC Codebeamer",
    short: "Codebeamer",
    logo: codebeamerLogo,
    icon: ListChecks,
    tagline: "Application Lifecycle Management (ALM) for product & software engineering",
    overview:
      "Codebeamer is PTC's ALM platform for developing complex products and software. It brings requirements, risks and tests together with traceability, and supports product line engineering for managing variants.",
    features: [
      "Requirements management with end-to-end traceability",
      "Risk management, including hazard analysis and FMEA",
      "Test and quality management",
      "Product line engineering for variants and reuse",
      "Agile, Waterfall and hybrid ways of working, with DevOps integrations",
    ],
    gmmspl:
      "GMMSPL helps teams set up Codebeamer workflows for requirements, risk and test traceability.",
    stats: [
      { label: "Category", value: "ALM" },
      { label: "Focus", value: "Traceability" },
      { label: "Methods", value: "Agile · Waterfall" },
    ],
    videos: [{ youtubeId: "", title: "Codebeamer ALM overview" }],
    searchQuery: "PTC Codebeamer ALM overview",
    officialUrl: "https://www.ptc.com/en/products/codebeamer",
    image: null,
  },
`;

swap(/\bGlasses,/, "ListChecks,");
swap(
  'import vuforiaLogo from "@/assets/logo/ptc/vuforia.png";',
  'import codebeamerLogo from "@/assets/logo/ptc/codebeamer.png";'
);
swap(/  \{\n    id: "ptc-vuforia",[\s\S]*?\n  \},\n(?=\];)/, CODEBEAMER);
swap("Arbortext and Vuforia", "Arbortext and Codebeamer");
swap("from design to the shop floor", "from requirements to release");
swap(
  /Each PTC product covers one step\.[\s\S]*?AR instructions in sync\./,
  "Each PTC product covers part of the work. Together they connect calculations, models, product data,\n          documentation, requirements and tests."
);
swap('"Document", "Deliver"', '"Document", "Trace"');

if (missing.length) {
  console.log("Nothing was changed. Could not find:\n" + missing.join("\n"));
  process.exit(1);
}

fs.writeFileSync(file + ".bak", original);
fs.writeFileSync(file, original.includes("\r\n") ? code.replace(/\n/g, "\r\n") : code);
console.log("Done. Vuforia replaced with Codebeamer. Backup saved as " + file + ".bak");