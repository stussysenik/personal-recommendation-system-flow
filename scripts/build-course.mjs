#!/usr/bin/env node
// Renders docs/course markdown into static pages under site/course.
// Zero dependencies by design; see docs/course/README.md.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, cpSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "docs/course");
const OUT = join(ROOT, "site/course");

// Fixed documents, then the units discovered from the folder.
const FIXED = [
  "syllabus", "voice", "foundations", "readings", "case-studies",
  "projects", "exams", "instructors", "glossary", "solutions", "materials", "README",
];
// Materials is the studio worksheet page; README is the "All materials" index.
const URLS = { materials: "/course/studio-materials/", README: "/course/materials/" };
const units = readdirSync(join(SRC, "units"))
  .filter((f) => f.endsWith(".md"))
  .sort();

const DOCS = [
  ...FIXED.map((name) => ({
    rel: `${name}.md`,
    src: join(SRC, `${name}.md`),
    url: URLS[name] ?? `/course/${name}/`,
  })),
  ...units.map((file) => {
    const slug = basename(file, ".md");
    return {
      rel: `units/${file}`,
      src: join(SRC, "units", file),
      url: `/course/units/${slug}/`,
    };
  }),
];

// ---- link resolution -------------------------------------------------------
const byRel = new Map();
const byBase = new Map();
for (const d of DOCS) {
  byRel.set(d.rel, d.url);
  byBase.set(basename(d.rel), d.url);
}

function resolveHref(href) {
  if (/^(https?:|mailto:|#|\/)/.test(href)) return href;
  const [path, hash = ""] = href.split("#");
  if (!path.endsWith(".md")) return href;
  const clean = path.replace(/^\.\//, "");
  const url = byRel.get(clean) ?? byBase.get(basename(clean));
  return url ? url + (hash ? `#${hash}` : "") : href;
}

// ---- inline markdown -------------------------------------------------------
const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function inline(text) {
  const codes = [];
  let s = text.replace(/`([^`]+)`/g, (_, c) => {
    codes.push(c);
    return `\u0000${codes.length - 1}\u0000`;
  });
  s = esc(s);
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,;:!?]|$)/g, "$1<em>$2</em>");
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, h) => {
    const title = t.replace(/\u0000(\d+)\u0000/g, (_, n) => codes[+n]);
    return `<a href="${resolveHref(h)}">${title}</a>`;
  });
  s = s.replace(/\u0000(\d+)\u0000/g, (_, n) => `<code>${esc(codes[+n])}</code>`);
  return s;
}

// ---- block markdown --------------------------------------------------------
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/`|\*|_|\[|\]|\(|\)/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function splitRow(line) {
  const cells = [];
  let cur = "";
  let inCode = false;
  const body = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  for (const ch of body) {
    if (ch === "`") inCode = !inCode;
    if (ch === "|" && !inCode) {
      cells.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  cells.push(cur.trim());
  return cells;
}

const isTableStart = (lines, i) =>
  lines[i].includes("|") &&
  i + 1 < lines.length &&
  /^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(lines[i + 1]) &&
  lines[i + 1].includes("-");

function parseList(lines, i) {
  const base = lines[i].match(/^(\s*)([-*]|\d+\.)\s+/);
  const indent0 = base[1].length;
  const ordered = /^\d/.test(base[2]);
  const items = [];
  while (i < lines.length) {
    const m = lines[i].match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
    if (!m) {
      if (/^\s{2,}\S/.test(lines[i]) && items.length) {
        items[items.length - 1].text += " " + lines[i].trim();
        i++;
        continue;
      }
      break;
    }
    const indent = m[1].length;
    if (indent < indent0) break;
    if (indent > indent0) {
      const [sub, next] = parseList(lines, i);
      items[items.length - 1].children.push(sub);
      i = next;
      continue;
    }
    items.push({ text: m[3], children: [] });
    i++;
  }
  const tag = ordered ? "ol" : "ul";
  const html =
    `<${tag}>` +
    items
      .map(
        (it) =>
          `<li>${inline(it.text)}${it.children.join("")}</li>`,
      )
      .join("") +
    `</${tag}>`;
  return [html, i];
}

function render(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  const toc = [];
  const used = new Map();
  let i = 0;

  const id = (text) => {
    let s = slugify(text);
    if (used.has(s)) {
      const n = used.get(s) + 1;
      used.set(s, n);
      s = `${s}-${n}`;
    } else used.set(s, 0);
    return s;
  };

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    // fenced code
    if (/^```/.test(line)) {
      const lang = line.slice(3).trim();
      const buf = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++;
      out.push(
        `<pre><code${lang ? ` class="language-${esc(lang)}"` : ""}>${esc(buf.join("\n"))}</code></pre>`,
      );
      continue;
    }
    // heading
    const h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      const level = h[1].length;
      const text = h[2].trim();
      const hid = id(text);
      if (level >= 2 && level <= 3) toc.push({ level, text, hid });
      out.push(`<h${level} id="${hid}">${inline(text)}</h${level}>`);
      i++;
      continue;
    }
    // rule
    if (/^\s*---\s*$/.test(line)) {
      out.push("<hr>");
      i++;
      continue;
    }
    // blockquote
    if (/^>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i]))
        buf.push(lines[i++].replace(/^>\s?/, ""));
      out.push(`<blockquote><p>${inline(buf.join(" "))}</p></blockquote>`);
      continue;
    }
    // table
    if (isTableStart(lines, i)) {
      const head = splitRow(lines[i]);
      const align = splitRow(lines[i + 1]).map((c) =>
        /^:-+:$/.test(c) ? "center" : /-:$/.test(c) ? "right" : "left",
      );
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim()) {
        rows.push(splitRow(lines[i++]));
      }
      const cell = (tag, text, k) =>
        `<${tag} style="text-align:${align[k] ?? "left"}">${inline(text)}</${tag}>`;
      out.push(
        `<div class="table-wrap"><table><thead><tr>${head
          .map((c, k) => cell("th", c, k))
          .join("")}</tr></thead><tbody>${rows
          .map((r) => `<tr>${r.map((c, k) => cell("td", c, k)).join("")}</tr>`)
          .join("")}</tbody></table></div>`,
      );
      continue;
    }
    // list
    if (/^(\s*)([-*]|\d+\.)\s+/.test(line)) {
      const [html, next] = parseList(lines, i);
      out.push(html);
      i = next;
      continue;
    }
    // paragraph
    const buf = [line];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,6}\s|>|```|\s*---\s*$)/.test(lines[i]) &&
      !/^(\s*)([-*]|\d+\.)\s+/.test(lines[i]) &&
      !isTableStart(lines, i)
    ) {
      buf.push(lines[i++]);
    }
    out.push(`<p>${inline(buf.join(" "))}</p>`);
  }
  return { html: out.join("\n"), toc };
}

// ---- page template ---------------------------------------------------------
const TOPBAR = `<a class="skip" href="#main">Skip to content</a>

  <header class="topbar">
    <a class="brand" href="/">Flow<span>.</span></a>
    <nav class="nav" aria-label="Primary">
      <a href="/">Idea</a>
      <a href="/course/" aria-current="page">Course</a>
      <a href="/lab/">Lab</a>
      <a href="/flow/">Builder</a>
    </nav>
    <div class="top-actions">
      <a class="btn gh" href="https://github.com/stussysenik/personal-recommendation-system-flow">GitHub</a>
      <a class="btn primary" href="/flow/">Open builder</a>
    </div>
  </header>`;

const FOOTER = `<footer class="footer">
    <span>Flow · MIT</span>
    <span>Algorithms of Attention</span>
    <span class="spacer"></span>
    <a href="https://github.com/stussysenik/personal-recommendation-system-flow">Source</a>
    <a href="/lab/">Lab</a>
    <a href="/flow/">Builder</a>
  </footer>`;

function page({ title, description, body, toc, rel, url }) {
  const tocHtml = toc.length
    ? `<nav class="toc" aria-label="On this page">
        <div class="toc-head">On this page</div>
        <a href="/course/">Course home</a>
        <a href="/course/materials/">All materials</a>
        ${toc
          .map(
            (t) =>
              `<a href="#${t.hid}" class="${t.level === 3 ? "toc-sub" : ""}">${t.text.replace(/`/g, "")}</a>`,
          )
          .join("")}
      </nav>`
    : `<nav class="toc" aria-label="On this page">
        <div class="toc-head">On this page</div>
        <a href="/course/">Course home</a>
        <a href="/course/materials/">All materials</a>
      </nav>`;
  return `<!doctype html>
<!-- Generated from ${esc(rel)} by scripts/build-course.mjs; edit the markdown, not this file. -->
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}${title === "Algorithms of Attention" ? "" : " · Algorithms of Attention"}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="/assets/site.css">
</head>
<body>
  ${TOPBAR}

  <main id="main">
    <div class="wrap course-body">
      ${tocHtml}
      <article class="prose" data-source="${esc(rel)}">
        ${body}
      </article>
    </div>
  </main>

  ${FOOTER}
</body>
</html>
`;
}

// ---- run -------------------------------------------------------------------
let written = 0;
for (const doc of DOCS) {
  const md = readFileSync(doc.src, "utf8");
  const { html, toc } = render(md);
  const h1 = md.match(/^#\s+(.*)$/m)?.[1] ?? basename(doc.rel, ".md");
  const firstPara = md
    .split("\n")
    .find((l) => l.trim() && !l.startsWith("#") && !l.startsWith(">") && !l.startsWith("|"))
    ?.replace(/[*`\[\]]/g, "")
    .slice(0, 150);
  const outFile = join(OUT, doc.url.replace(/^\/course\//, ""), "index.html");
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(
    outFile,
    page({
      title: h1.replace(/\s*·\s*/, " · "),
      description: firstPara ?? "Algorithms of Attention course material.",
      body: html,
      toc,
      rel: doc.rel,
      url: doc.url,
    }),
  );
  written++;
}
// Course data (sample catalog, interaction log) ships with the site so the
// studio briefs can point at a real file instead of a promise.
if (existsSync(join(SRC, "data"))) {
  cpSync(join(SRC, "data"), join(OUT, "data"), { recursive: true });
}
console.log(`built ${written} course pages into site/course/`);
