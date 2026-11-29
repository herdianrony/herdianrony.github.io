const fs = require("node:fs");
const path = require("node:path");

const required = [
  "src/index.md",
  "src/about.md",
  "src/contact.md",
  "src/_includes/layouts/base.html",
  "src/assets/css/site.css",
  ".github/workflows/eleventy.yml"
];

const missing = required.filter((file) => !fs.existsSync(path.resolve(file)));
if (missing.length) {
  console.error("Required site files are missing:", missing.join(", "));
  process.exit(1);
}

const forbidden = ["Welcome to My Site", "My First Project", "My First Note", "Contact Me"];
const sourceFiles = ["src/index.md", "src/about.md", "src/contact.md", "src/_includes/sections/hero.html"];
const placeholders = sourceFiles.flatMap((file) => {
  const content = fs.readFileSync(file, "utf8");
  return forbidden.filter((value) => content.includes(value)).map((value) => `${file}: ${value}`);
});

if (placeholders.length) {
  console.error("Placeholder content remains:", placeholders.join("\n"));
  process.exit(1);
}

console.log("Content checks passed.");
