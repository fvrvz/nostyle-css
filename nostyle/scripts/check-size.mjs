import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { resolve } from "node:path";

const budgets = [
  { file: "dist/nostyle.css", maxRawKb: 65, maxGzipKb: 14 },
  { file: "dist/nostyle.treeshake.css", maxRawKb: 26, maxGzipKb: 6 }
];

let failed = false;

for (const { file, maxRawKb, maxGzipKb } of budgets) {
  const fullPath = resolve(process.cwd(), file);
  const content = readFileSync(fullPath);
  const rawKb = content.byteLength / 1024;
  const gzipKb = gzipSync(content, { level: 9 }).byteLength / 1024;

  const status = rawKb <= maxRawKb && gzipKb <= maxGzipKb ? "PASS" : "FAIL";
  if (status === "FAIL") failed = true;

  console.log(
    `[${status}] ${file}: ${rawKb.toFixed(2)} KB raw (limit ${maxRawKb} KB), ${gzipKb.toFixed(2)} KB gzip (limit ${maxGzipKb} KB)`
  );
}

if (failed) {
  process.exit(1);
}
