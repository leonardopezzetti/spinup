#!/usr/bin/env node
/* Spinup helper: copy only the files a visitor needs into dist/, ready to upload to any static host.
   Left out on purpose: CLAUDE.md, tools/, affiliates/, playbooks/content/ (drafts, research, notes), supabase/ (server side), private/ (paid text in clear, keys).
   Usage:  node tools/build-site.mjs      (run from the project root; overwrites files in dist/, removes the old plain-text PDF) */
import fs from "node:fs";
import { buildSeo } from "./build-seo.mjs";

const out = "dist";
fs.mkdirSync(out + "/playbooks", { recursive: true });
fs.mkdirSync(out + "/icons", { recursive: true });
fs.rmSync(out + "/playbooks/ai-content-for-brands.pdf", { force: true });
const copy = (from, to = from) => { fs.copyFileSync(from, out + "/" + to); return to; };
const done = [copy("data.js"), copy("favicon.ico")];
for (const f of fs.readdirSync("icons")) if (/\.(png|jpg)$/.test(f)) done.push(copy("icons/" + f));
for (const f of fs.readdirSync("playbooks")) if (/\.(html|css|js|pdf)$/.test(f)) done.push(copy("playbooks/" + f));

fs.mkdirSync(out + "/playbooks/locked", { recursive: true });
for (const f of fs.readdirSync("playbooks/locked")) done.push(copy("playbooks/locked/" + f));

// the bare address is the wheel (worker.js moves /business-wheel there), so links go straight to it
fs.rmSync(out + "/business-wheel.html", { force: true });
for (const f of done) if (/^playbooks\/.*\.html$/.test(f)) fs.writeFileSync(out + "/" + f, fs.readFileSync(out + "/" + f, "utf8").replaceAll("../business-wheel.html", "../"));
done.push(...buildSeo(out));

const size = done.reduce((n, f) => n + fs.statSync(out + "/" + f).size, 0);
console.log(done.length + " files, " + (size / 1048576).toFixed(1) + " MB in " + out + "/\n" + done.sort().join("\n"));
