#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.argv[2] || ".");
const required = ["project-brief.md", "design-spec.md", "outline.md", "source-ledger.md", "manuscript.md"];
const findings = [];

function add(level, code, message, file = null) {
  findings.push({ level, code, message, file });
}

if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
  console.error(JSON.stringify({ ok: false, error: `Project folder not found: ${root}` }, null, 2));
  process.exit(2);
}

for (const name of required) {
  const file = path.join(root, name);
  if (!fs.existsSync(file)) add("error", "missing-file", `Required project file is missing: ${name}`, name);
}

const textFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "node_modules", "dist"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(md|html|css)$/i.test(entry.name)) textFiles.push(full);
  }
}
walk(root);

for (const file of textFiles) {
  const rel = path.relative(root, file).replaceAll("\\", "/");
  const text = fs.readFileSync(file, "utf8");

  if (/\b(TODO|TBD|FIXME|LOREM IPSUM)\b/i.test(text)) {
    add("warning", "placeholder", "Unresolved placeholder text found.", rel);
  }

  if (file.endsWith(".md")) {
    for (const match of text.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)) {
      if (!match[1].trim()) add("warning", "missing-alt", `Markdown image lacks alt text: ${match[2]}`, rel);
    }
  }

  if (file.endsWith(".html")) {
    for (const match of text.matchAll(/<img\b[^>]*>/gi)) {
      if (!/\balt\s*=/.test(match[0])) add("error", "missing-alt", "HTML image lacks an alt attribute.", rel);
    }
  }
}

const manuscript = path.join(root, "manuscript.md");
if (fs.existsSync(manuscript)) {
  const text = fs.readFileSync(manuscript, "utf8");
  const words = (text.match(/[\p{L}\p{N}’'-]+/gu) || []).length;
  const chapters = (text.match(/^#{1,2}\s+/gm) || []).length;
  if (words < 1000) add("warning", "short-manuscript", `Manuscript contains only ${words} words.` , "manuscript.md");
  if (chapters < 2) add("warning", "weak-structure", "Manuscript has fewer than two top-level headings.", "manuscript.md");
}

const errors = findings.filter((item) => item.level === "error");
const report = {
  ok: errors.length === 0,
  project: root,
  checkedFiles: textFiles.length,
  findings
};

console.log(JSON.stringify(report, null, 2));
process.exit(report.ok ? 0 : 1);

