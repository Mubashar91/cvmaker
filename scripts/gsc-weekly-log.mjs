// Weekly Search Console log: which pages (and queries) Google already shows, and which are growing.
//
// Each week: Search Console → Performance → Search results → last 7 days → Export → Download CSV.
// Unzip it, then run:
//   npm run seo:gsc-log -- "path/to/Pages.csv" ["path/to/Queries.csv"] [--week=2026-11-23]
//
// Rows are appended to seo-data/gsc-pages-log.csv and seo-data/gsc-queries-log.csv (commit them),
// and the script prints this week against the previous logged week, so you can grow the pages
// Google is already testing instead of adding new ones. Re-running for the same week replaces it.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename } from "node:path";

const args = process.argv.slice(2);
const files = args.filter(arg => !arg.startsWith("--"));
const week = args.find(arg => arg.startsWith("--week="))?.slice(7) ?? new Date().toISOString().slice(0, 10);
if (!files.length || !/^\d{4}-\d{2}-\d{2}$/.test(week)) {
  console.error('Usage: npm run seo:gsc-log -- "Pages.csv" ["Queries.csv"] [--week=YYYY-MM-DD]');
  process.exit(1);
}

/** Minimal CSV parser: quoted fields, doubled quotes, commas inside quotes. */
function parseCSV(text) {
  const rows = []; let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c === '"' && text[i + 1] === '"') { field += '"'; i++; } else if (c === '"') quoted = false; else field += c; }
    else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(field); rows.push(row); row = []; field = ""; }
    else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows.filter(r => r.some(cell => cell.trim()));
}
const csvCell = value => /[",\n]/.test(String(value)) ? `"${String(value).replace(/"/g, '""')}"` : String(value);
const number = value => Number(String(value).replace(/[%,\s]/g, "")) || 0;

const LOG_HEADER = "week,key,clicks,impressions,ctr,position";
mkdirSync("seo-data", { recursive: true });

for (const file of files) {
  const [header, ...data] = parseCSV(readFileSync(file, "utf8").replace(/^﻿/, ""));
  const kind = /page/i.test(header[0]) ? "pages" : /quer/i.test(header[0]) ? "queries" : null;
  if (!kind) { console.error(`${basename(file)}: expected a Search Console "Pages" or "Queries" export (first column "Top pages" or "Top queries").`); process.exit(1); }
  const column = name => header.findIndex(cell => cell.trim().toLowerCase() === name);
  const [clicksAt, impressionsAt, ctrAt, positionAt] = ["clicks", "impressions", "ctr", "position"].map(column);
  const rows = data.map(cells => ({
    key: kind === "pages" ? new URL(cells[0]).pathname : cells[0].trim(),
    clicks: number(cells[clicksAt]), impressions: number(cells[impressionsAt]), ctr: number(cells[ctrAt]), position: number(cells[positionAt]),
  }));

  const logPath = `seo-data/gsc-${kind}-log.csv`;
  const existing = existsSync(logPath) ? parseCSV(readFileSync(logPath, "utf8")).slice(1).filter(cells => cells[0] !== week) : [];
  const lines = [...existing.map(cells => cells.map(csvCell).join(",")), ...rows.map(r => [week, r.key, r.clicks, r.impressions, r.ctr, r.position].map(csvCell).join(","))];
  writeFileSync(logPath, `${LOG_HEADER}\n${lines.sort().join("\n")}\n`);

  const weeks = [...new Set([...existing.map(cells => cells[0]), week])].sort();
  const previous = weeks.filter(w => w < week).at(-1);
  const before = new Map(existing.filter(cells => cells[0] === previous).map(cells => [cells[1], number(cells[3])]));
  console.log(`\n${kind === "pages" ? "Pages" : "Queries"} for the week of ${week}${previous ? `, compared with ${previous}` : " (first logged week)"}: ${rows.length} rows → ${logPath}`);
  const table = rows.map(r => ({ [kind === "pages" ? "page" : "query"]: r.key, impressions: r.impressions, change: previous ? (before.has(r.key) ? r.impressions - before.get(r.key) : "new") : "", clicks: r.clicks, position: r.position ? r.position.toFixed(1) : "" }))
    .sort((a, b) => b.impressions - a.impressions).slice(0, 25);
  console.table(table);
  if (kind === "pages") {
    // Pages ranking on page 2 with real impressions are the cheapest wins: improve these first.
    const nearly = rows.filter(r => r.position >= 8 && r.position <= 20 && r.impressions >= 5).map(r => r.key);
    if (nearly.length) console.log(`Positions 8–20 with 5+ impressions (improve these first): ${nearly.join(", ")}`);
  }
}
