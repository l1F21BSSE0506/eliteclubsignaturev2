const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");

const root = path.resolve(__dirname, "..", "src");

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, out);
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

function rewriteImportExtensions(code) {
  return code
    .replace(/(from\s+["'][^"']+)\.tsx(["'])/g, "$1.jsx$2")
    .replace(/(from\s+["'][^"']+)\.ts(["'])/g, "$1.js$2")
    .replace(/(import\s+["'][^"']+)\.tsx(["'])/g, "$1.jsx$2")
    .replace(/(import\s+["'][^"']+)\.ts(["'])/g, "$1.js$2");
}

const sourceFiles = walk(root);

for (const file of sourceFiles) {
  const ext = path.extname(file);
  const loader = ext === ".tsx" ? "tsx" : "ts";
  const source = fs.readFileSync(file, "utf8");
  const result = esbuild.transformSync(source, {
    loader,
    format: "esm",
    jsx: "preserve",
    target: "es2020",
  });

  const nextFile =
    file.slice(0, -ext.length) + (ext === ".tsx" ? ".jsx" : ".js");
  fs.writeFileSync(nextFile, rewriteImportExtensions(result.code), "utf8");
}

console.log(`Converted ${sourceFiles.length} files.`);
