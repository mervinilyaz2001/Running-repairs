#!/usr/bin/env node
/* Bundles the site into one self-contained HTML file (styles, scripts and
   favicon inlined), handy for sending the concept as a single attachment.
   Fonts and the map still load from Google, so it needs an internet connection.
   Usage: node tools/build-preview.js   ->   preview/running-repairs-preview.html */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const b64 = (p) => fs.readFileSync(path.join(root, p)).toString("base64");
const safe = (js) => js.replace(/<\/script/gi, "<\\/script");

let html = read("index.html");
const swap = (pattern, to) => {
  const before = html;
  html = html.replace(pattern, () => to);
  if (html === before) throw new Error("Not found in index.html: " + pattern);
};
swap(/<link rel="stylesheet" href="css\/styles\.css\?v=\d+">/, `<style>\n${read("css/styles.css")}\n</style>`);
swap(/<script src="js\/config\.js\?v=\d+"><\/script>/, `<script>\n${safe(read("js/config.js"))}\n</script>`);
swap(/<script src="js\/main\.js\?v=\d+"><\/script>/, `<script>\n${safe(read("js/main.js"))}\n</script>`);
swap('<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">', `<link rel="icon" href="data:image/svg+xml;base64,${b64("assets/favicon.svg")}" type="image/svg+xml">`);
html = html.replace(/<meta property="og:image"[^>]*>\n/, "");

fs.mkdirSync(path.join(root, "preview"), { recursive: true });
const out = path.join(root, "preview", "running-repairs-preview.html");
fs.writeFileSync(out, html);
console.log("Wrote " + path.relative(root, out) + " (" + Math.round(fs.statSync(out).size / 1024) + " KB)");
