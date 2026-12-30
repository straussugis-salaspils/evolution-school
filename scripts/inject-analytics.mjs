import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const skip = new Set([".git", "node_modules", "visual-package", "artifacts", "docs", "dist"]);
const sourceOnlyDirectories = new Set([
  path.join("assets", "reiki-articles", "inserts"),
]);
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  if (entry.isDirectory() && skip.has(entry.name)) return [];
  const absolute = path.join(dir, entry.name);
  if (
    entry.isDirectory() &&
    sourceOnlyDirectories.has(path.relative(root, absolute))
  ) {
    return [];
  }
  return entry.isDirectory() ? walk(absolute) : [absolute];
});
const includes = '  <link rel="stylesheet" href="/cookie-consent.css">\n  <script src="/analytics.js" defer></script>';
const isVerificationFile = (file) => /^yandex_[a-f0-9]+\.html$/i.test(path.basename(file));
const analyticsFreePages = new Set([
  "971426-off-switch/index.html",
  "relationship-test/index.html",
  "relationship-test/relationship-challenges-online/index.html",
  "trainer/ice-cream-market/index.html",
]);
let changed = 0;
for (const file of walk(root).filter((file) => file.endsWith(".html") && !isVerificationFile(file))) {
  const relative = path.relative(root, file).replaceAll("\\", "/");
  if (analyticsFreePages.has(relative)) continue;
  const source = fs.readFileSync(file, "utf8");
  if (source.includes("/analytics.js")) continue;
  if (!/<\/head>/i.test(source)) throw new Error(`Missing </head>: ${relative}`);
  fs.writeFileSync(file, source.replace(/\s*<\/head>/i, `\n${includes}\n</head>`), "utf8");
  changed += 1;
}
console.log(`Analytics shared layer inserted into ${changed} HTML file(s).`);
