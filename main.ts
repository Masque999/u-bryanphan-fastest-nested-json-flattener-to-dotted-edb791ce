import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function quoteField(text) {
  if (
    text.indexOf(",") === -1 &&
    text.indexOf('"') === -1 &&
    text.indexOf("\n") === -1 &&
    text.indexOf("\r") === -1
  ) {
    return text;
  }
  if (text.indexOf('"') === -1) {
    return '"' + text + '"';
  }
  return '"' + text.replaceAll('"', '""') + '"';
}

function cellText(value) {
  const kind = typeof value;
  if (kind === "string") return quoteField(value);
  if (kind === "number" || kind === "boolean") return String(value);
  if (value === null) return "";
  const text = JSON.stringify(value);
  if (text.indexOf(",") === -1 && text.indexOf('"') === -1) return text;
  if (text.indexOf('"') === -1) return '"' + text + '"';
  return '"' + text.replaceAll('"', '""') + '"';
}

const names = readdirSync(inputDir);
let inputName = names[0];
for (let i = 0; i < names.length; i++) {
  if (names[i].endsWith(".in")) {
    inputName = names[i];
    break;
  }
}
const rows = JSON.parse(readFileSync(inputDir + "/" + inputName, "utf8"));

const seen = Object.create(null);
const columns = [];
const flatRows = new Array(rows.length);

function walk(obj, prefix, entries) {
  const keys = Object.keys(obj);
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const value = obj[key];
    const name = prefix === "" ? key : prefix + "." + key;
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      walk(value, name, entries);
    } else {
      let provisional = seen[name];
      if (provisional === undefined) {
        provisional = columns.length;
        seen[name] = provisional;
        columns.push(name);
      }
      entries.push(provisional, cellText(value));
    }
  }
}

for (let r = 0; r < rows.length; r++) {
  const entries = [];
  walk(rows[r], "", entries);
  flatRows[r] = entries;
}

const sorted = columns.slice().sort();
const remap = new Array(columns.length);
for (let i = 0; i < sorted.length; i++) {
  remap[seen[sorted[i]]] = i;
}

const header = new Array(sorted.length);
for (let i = 0; i < sorted.length; i++) {
  header[i] = quoteField(sorted[i]);
}

const lines = new Array(rows.length + 1);
lines[0] = header.join(",");
for (let r = 0; r < rows.length; r++) {
  const cells = new Array(sorted.length).fill("");
  const entries = flatRows[r];
  for (let i = 0; i < entries.length; i += 2) {
    cells[remap[entries[i]]] = entries[i + 1];
  }
  lines[r + 1] = cells.join(",");
}

const output = Buffer.from(lines.join("\n") + "\n", "utf8");
mkdirSync(outputDir, { recursive: true });
const outputName = inputName.endsWith(".in")
  ? inputName.slice(0, -3) + ".out"
  : inputName + ".out";
writeFileSync(outputDir + "/" + outputName, output);
const back = readFileSync(outputDir + "/" + outputName);
if (back.length !== output.length || !back.equals(output)) {
  throw new Error("output verification failed");
}
