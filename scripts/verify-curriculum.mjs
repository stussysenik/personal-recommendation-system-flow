#!/usr/bin/env node
// Checks the course sources: structure, links, required sections, drafting
// artifacts, and citation hygiene. Zero dependencies. Exit 1 on any failure.
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname, basename, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const COURSE = join(ROOT, "docs/course");
const UNITS = join(COURSE, "units");
const SITE = join(ROOT, "site/course");

const failures = [];
const warnings = [];
const fail = (file, msg) => failures.push(`${file}: ${msg}`);
const warn = (file, msg) => warnings.push(`${file}: ${msg}`);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const mdFiles = walk(COURSE).filter((f) => f.endsWith(".md"));
const rel = (f) => relative(COURSE, f);

// ---- 1. required documents ------------------------------------------------
const REQUIRED = [
  "README.md", "syllabus.md", "voice.md", "foundations.md", "readings.md",
  "case-studies.md", "projects.md", "exams.md", "instructors.md", "glossary.md",
  "solutions.md",
];
for (const name of REQUIRED) {
  if (!existsSync(join(COURSE, name))) fail(name, "required document missing");
}

// ---- 2. units 01..08, each with required sections -------------------------
const UNIT_SECTIONS = [
  "Overview", "Objectives", "Key questions", "Reading map", "Lecture",
  "Formal core", "Case studies", "Studio", "Problem set",
  "Seminar discussion", "Reflection", "Rubric", "Further reading",
  "Terms introduced",
];
const unitFiles = readdirSync(UNITS).filter((f) => f.endsWith(".md")).sort();
for (let n = 1; n <= 8; n++) {
  const prefix = String(n).padStart(2, "0");
  const file = unitFiles.find((f) => f.startsWith(prefix));
  if (!file) {
    fail(`units/${prefix}`, "unit page missing");
    continue;
  }
  const text = readFileSync(join(UNITS, file), "utf8");
  for (const s of UNIT_SECTIONS) {
    const re = new RegExp(`^#{1,3}\\s+.*${s}`, "im");
    if (!re.test(text)) fail(`units/${file}`, `missing section matching "${s}"`);
  }
  if (!/^#\s+/m.test(text)) fail(`units/${file}`, "missing H1");
  if (text.split("\n").length < 180) warn(`units/${file}`, "unit page is thin (<180 lines)");
}

// ---- 3. every markdown file: H1 and no drafting artifacts ------------------
const ARTIFACTS = [
  /\bTODO\b/, /\bFIXME\b/, /\bTBD\b/, /\bLorem ipsum\b/i,
  /\bplaceholder\b/i, /\bself-correct/i, /\bas an AI\b/i,
  /^I cannot help/m, /^I'm sorry/m, /\?\?\?/,,
];
for (const f of mdFiles) {
  const text = readFileSync(f, "utf8");
  if (!/^#\s+/m.test(text)) fail(rel(f), "missing H1");
  ARTIFACTS.forEach((re) => {
    const m = text.match(re);
    if (m) fail(rel(f), `drafting artifact: "${m[0]}"`);
  });
}

// ---- 4. internal .md links resolve ----------------------------------------
for (const f of mdFiles) {
  const text = readFileSync(f, "utf8");
  for (const m of text.matchAll(/\]\(([^)\s]+?\.md)(#[^)]*)?\)/g)) {
    const target = m[1].replace(/^\.\//, "");
    const candidates = [
      join(dirname(f), target),
      join(COURSE, target),
      join(UNITS, basename(target)),
    ];
    if (!candidates.some((p) => existsSync(p))) {
      fail(rel(f), `dead internal link: ${m[1]}`);
    }
  }
}

// ---- 5. http links must look like real citations --------------------------
for (const f of mdFiles) {
  const text = readFileSync(f, "utf8");
  for (const m of text.matchAll(/\]\((https?:[^)\s]+)\)/g)) {
    if (/example\.com|localhost|127\.0\.0\.1/.test(m[1]))
      fail(rel(f), `non-real URL: ${m[1]}`);
  }
}

// ---- 6. glossary sanity: terms point at a unit or F ------------------------
const glossary = readFileSync(join(COURSE, "glossary.md"), "utf8");
const termLines = glossary.split("\n").filter((l) => /^\*\*[^*]+\*\*/.test(l));
if (termLines.length < 120) fail("glossary.md", `only ${termLines.length} terms; expected 120+`);
for (const line of termLines) {
  if (!/\((U[1-8]|F|all|course-wide|product)/.test(line) && !/\([^)]*U[1-8]/.test(line)) {
    warn("glossary.md", `term without unit tag: ${line.slice(0, 60)}`);
  }
}

// ---- 7. eval record exists and has a score table --------------------------
const scorecard = join(COURSE, "eval/scorecard.md");
if (!existsSync(scorecard)) {
  fail("eval/scorecard.md", "quality record missing");
} else {
  const text = readFileSync(scorecard, "utf8");
  if (!/\|\s*Criterion/.test(text) && !/\|\s*criterion/i.test(text))
    fail("eval/scorecard.md", "no score table");
}

// ---- 8. generated site matches sources ------------------------------------
if (existsSync(SITE)) {
  const pages = [
    ...readdirSync(SITE).filter((n) => statSync(join(SITE, n)).isDirectory()),
  ];
  for (const doc of ["syllabus", "glossary", "case-studies", "exams"]) {
    if (!pages.includes(doc)) fail("site/course", `missing generated page: ${doc}/`);
  }
} else {
  warn("site/course", "site not built yet; run node scripts/build-course.mjs");
}

// ---- report ---------------------------------------------------------------
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  warnings.forEach((w) => console.log("  ! " + w));
}
if (failures.length) {
  console.log(`\n${failures.length} failure(s):`);
  failures.forEach((f) => console.log("  x " + f));
  process.exit(1);
}
console.log(`\nOK: ${mdFiles.length} markdown files, ${unitFiles.length} units, ${termLines.length} glossary terms`);
