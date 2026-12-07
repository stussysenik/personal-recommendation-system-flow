#!/usr/bin/env node
// Verifies every reading-list entry against a publisher/index record.
// Books -> Open Library, quoted works -> Crossref, CS conference fallback -> Semantic Scholar.
// Writes a review table to docs/course/eval/citations-report.md.
// A WEAK or NONE row is a citation to fix or drop, never to keep on faith.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const COURSE = join(ROOT, "docs/course");
const DELAY = 350;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- collect entries -------------------------------------------------------
function entriesFromReadings() {
  const out = [];
  for (const line of readFileSync(join(COURSE, "readings.md"), "utf8").split("\n")) {
    if (/^- /.test(line)) out.push(line.slice(2));
    else if (/^\| /.test(line) && !/^\|---/.test(line) && !/^\| Work/.test(line)) {
      const cell = line.split("|")[1]?.trim();
      if (cell) out.push(cell);
    }
  }
  return out;
}
function entriesFromUnits() {
  const out = [];
  const dir = join(COURSE, "units");
  for (const f of readdirSync(dir).sort()) {
    const text = readFileSync(join(dir, f), "utf8");
    const after = text.split(/^## Further reading/m)[1];
    if (!after) continue;
    const section = after.split(/^## /m)[0];
    for (const line of section.split("\n")) {
      if (/^[-*] /.test(line)) out.push(line.slice(2));
    }
  }
  return out;
}

// ---- parse a citation ------------------------------------------------------
function parse(entry) {
  const quoted = entry.match(/[“"'](.+?)[”"']/);
  const italic = entry.match(/\*([^*]+)\*/);
  const title = quoted ? quoted[1] : italic ? italic[1] : null;
  const year = (entry.match(/\((?:[^)]*\b)?(1[89]\d\d|20[0-2]\d)/) || entry.match(/\b(1[89]\d\d|20[0-2]\d)\b/))?.[1];
  const author = entry.split(",")[0].replace(/^[A-Z]\.\s*/, "").trim();
  const kind = quoted ? "paper" : title ? "book" : "document";
  return { entry, title, year, author, kind };
}

const STOP = new Set("the a an of for and in on to with from without as at by is are be it its this that what why how do does not no more than when where which who whom whose can cannot should would could may might must will just only also into over under between through during before after above below up down out off again further then once here there all any both each few most other some such own same so too very s t don now".split(" "));
const tokens = (s) => new Set(
  s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/)
    .filter((w) => w.length > 1 && !STOP.has(w))
);
function overlap(entryTitle, candidate) {
  const a = tokens(entryTitle), b = tokens(candidate || "");
  if (!a.size) return 0;
  let hit = 0;
  for (const w of a) if (b.has(w)) hit++;
  return hit / a.size;
}
function judge(entryTitle, records) {
  let best = { score: 0 };
  for (const r of records) {
    const s = overlap(entryTitle, r.title);
    if (s > best.score) best = { ...r, score: s };
  }
  const status = best.score >= 0.75 ? "MATCH" : best.score >= 0.45 ? "WEAK" : "NONE";
  return { ...best, status };
}

// ---- network lookups -------------------------------------------------------
// Each host gets a minimum spacing and one cooldown retry on 429; a host that
// keeps refusing is skipped for a cooldown, then re-probed -- a permanent mark
// would turn every later row into a false NONE.
const deadHosts = new Map(); // host -> when it was marked dead
const DEAD_TTL = 60000;
const lastCall = new Map();
const PACING = { "openlibrary.org": 1100, "www.googleapis.com": 1100, "api.crossref.org": 600, "api.semanticscholar.org": 1100 };
async function getJSON(url, headers = {}) {
  const host = new URL(url).host;
  if (deadHosts.has(host) && Date.now() - deadHosts.get(host) < DEAD_TTL) return null;
  const wait = (lastCall.get(host) || 0) + (PACING[host] || 300) - Date.now();
  if (wait > 0) await sleep(wait);
  lastCall.set(host, Date.now());
  for (let attempt = 0; attempt < 2; attempt++) {
    let res;
    try {
      res = await fetch(url, { headers: { "User-Agent": "curriculum-verifier (educational)", ...headers } });
    } catch {
      // A network failure (timeout, reset) is a dead host, not a crash.
      await sleep(1500);
      continue;
    }
    if (res.ok) {
      try { return JSON.parse(await res.text()); } catch { return null; }
    }
    if (res.status === 429) { await sleep(5000); continue; }
    if (res.status >= 500) { await sleep(1500); continue; }
    return null;
  }
  deadHosts.set(host, Date.now());
  process.stderr.write(`\n[${host} rate-limited; skipping for ${DEAD_TTL / 1000}s]\n`);
  return null;
}
async function openLibrary(title, author) {
  const q = encodeURIComponent(`${title} ${author}`);
  const j = await getJSON(`https://openlibrary.org/search.json?q=${q}&fields=title,author_name,first_publish_year&limit=3`);
  return (j?.docs || []).map((d) => ({ title: d.title, year: d.first_publish_year, by: (d.author_name || [])[0], source: "OpenLibrary" }));
}
async function crossref(title, author) {
  const q = encodeURIComponent(`${title} ${author}`);
  const j = await getJSON(`https://api.crossref.org/works?query.bibliographic=${q}&rows=3&select=title,author,issued`);
  return (j?.message?.items || []).map((it) => ({
    title: it.title?.[0],
    year: it.issued?.["date-parts"]?.[0]?.[0],
    by: it.author?.[0]?.family,
    source: "Crossref",
  }));
}
async function googleBooks(title, author) {
  const q = encodeURIComponent(`intitle:${title}${author ? ` inauthor:${author}` : ""}`);
  const j = await getJSON(`https://www.googleapis.com/books/v1/volumes?q=${q}&maxResults=3`);
  return (j?.items || []).map((it) => ({
    title: it.volumeInfo?.title,
    year: Number(it.volumeInfo?.publishedDate?.slice(0, 4)) || undefined,
    by: it.volumeInfo?.authors?.[0],
    source: "GoogleBooks",
  }));
}
async function scholar(title) {
  const q = encodeURIComponent(title);
  const j = await getJSON(`https://api.semanticscholar.org/graph/v1/paper/search?query=${q}&fields=title,year,venue,authors&limit=3`);
  return (j?.data || []).map((p) => ({ title: p.title, year: p.year, by: p.authors?.[0]?.name, source: "SemanticScholar" }));
}

// ---- run -------------------------------------------------------------------
const all = [...entriesFromReadings(), ...entriesFromUnits()].map(parse).filter((e) => e.title);
const seen = new Map();
for (const e of all) {
  const key = [...tokens(e.title)].sort().join(" ");
  if (!seen.has(key)) seen.set(key, e);
}
const unique = [...seen.values()];
const documents = [...entriesFromReadings(), ...entriesFromUnits()].map(parse).filter((e) => !e.title);

async function lookup(e) {
  if (e.kind === "book") {
    const records = await openLibrary(e.title, e.author);
    if (judge(e.title, records).status !== "MATCH") return [...records, ...(await googleBooks(e.title, e.author))];
    return records;
  }
  const records = await crossref(e.title, e.author);
  if (judge(e.title, records).status !== "MATCH") return [...records, ...(await scholar(e.title))];
  return records;
}
function detailOf(e, verdict) {
  const yearNote = verdict.year && e.year && Math.abs(Number(verdict.year) - Number(e.year)) > 1 ? ` (entry says ${e.year})` : "";
  return verdict.title ? `${verdict.by ?? "?"}, ${verdict.year ?? "?"} [${verdict.source}]${yearNote}` : "no record found";
}

const rows = [];
for (const [i, e] of unique.entries()) {
  const verdict = judge(e.title, await lookup(e));
  rows.push({ ...e, ...verdict, detail: detailOf(e, verdict) });
  process.stderr.write(`\r${i + 1}/${unique.length}`);
  await sleep(DELAY);
}
process.stderr.write("\n");

// A NONE can be a rate-limit window, not a missing work: wait out the cooldown
// and retry those rows once with fresh host state.
const retries = rows.filter((r) => r.status === "NONE");
if (retries.length) {
  process.stderr.write(`retrying ${retries.length} NONE rows after a cooldown\n`);
  await sleep(30000);
  deadHosts.clear();
  for (const r of retries) {
    // Wait out a cooldown on the host this row needs, instead of skipping it.
    const primary = r.kind === "book" ? "openlibrary.org" : "api.crossref.org";
    const marked = deadHosts.get(primary);
    if (marked) {
      const left = DEAD_TTL - (Date.now() - marked);
      if (left > 0) await sleep(left);
      deadHosts.delete(primary);
    }
    const verdict = judge(r.title, await lookup(r));
    Object.assign(r, verdict, { detail: detailOf(r, verdict) });
    await sleep(DELAY);
  }
}

const count = (s) => rows.filter((r) => r.status === s).length;
const md = [
  "# Citation verification record",
  "",
  `> Generated by \`scripts/verify-citations.mjs\` on ${new Date().toISOString().slice(0, 10)}. Books checked against Open Library; quoted works against Crossref, then Semantic Scholar for CS proceedings. A MATCH confirms the work exists with a matching title; year disagreements are printed inline.`,
  "",
  `Entries: ${rows.length} unique works (${all.length} citations, duplicates collapsed) · MATCH ${count("MATCH")} · WEAK ${count("WEAK")} · NONE ${count("NONE")}`,
  "",
  "| Status | Entry | Closest record |",
  "|---|---|---|",
  ...rows.map((r) => `| ${r.status} | ${r.entry.replace(/\|/g, "\\|").slice(0, 140)} | ${(r.detail || "").replace(/\|/g, "\\|")} |`),
  "",
  "## Official documents (checked by hand)",
  "",
  ...documents.map((d) => `- ${d.entry}`),
  "",
];
writeFileSync(join(COURSE, "eval/citations-report.md"), md.join("\n"));

console.log(`\n${rows.length} unique works`);
for (const s of ["NONE", "WEAK"]) {
  const bad = rows.filter((r) => r.status === s);
  if (bad.length) {
    console.log(`\n${s} (${bad.length}):`);
    bad.forEach((r) => console.log(`  - ${r.entry.slice(0, 110)}\n      closest: ${r.detail}`));
  }
}
console.log(`\nMATCH ${count("MATCH")} · WEAK ${count("WEAK")} · NONE ${count("NONE")}`);
console.log(`report: docs/course/eval/citations-report.md`);
