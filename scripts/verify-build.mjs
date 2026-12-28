import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import manifest from "../manifest.json" with { type: "json" };

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const dist = resolve(root, "dist");
const errors = [];

function fail(message) {
  errors.push(message);
}

if (!existsSync(dist)) fail("dist/ is missing; run npm run build first");

const expectedSlugs = [
  "52shuku-beranda",
  ...Array.from({ length: 23 }, (_, i) => `52shuku-rak-${String(i + 1).padStart(2, "0")}`),
  ...Array.from({ length: 209 }, (_, i) => `52shuku-tag-${String(i).padStart(3, "0")}`),
  "52shuku-rak-penulis-favorit",
  "52shuku-rak-penulis-paling-disukai",
  "52shuku-cari-novel-mirip",
];

if (manifest.pages.length !== 236) fail(`manifest lists ${manifest.pages.length} pages, expected 236`);
for (const slug of expectedSlugs) {
  if (!manifest.pages.some((page) => page.slug === slug)) fail(`manifest missing ${slug}`);
}

const homeHtmlPath = join(dist, "index.html");
if (!existsSync(homeHtmlPath)) fail("dist/index.html is missing");
else {
  const homeHtml = readFileSync(homeHtmlPath, "utf8");
  if (!homeHtml.includes('<meta name="robots" content="noindex, nofollow" />')) {
    fail("homepage is missing noindex, nofollow");
  }
  if (!homeHtml.includes("Rak Novel GL")) fail("homepage title is not the colored catalog beranda");
  if (homeHtml.includes("Arsip Saya") || homeHtml.includes("Fanfic GL")) {
    fail("homepage still looks like the white outer archive list");
  }
  if (!homeHtml.includes('src="/baihe-book/assets/') && !homeHtml.includes('href="/baihe-book/assets/')) {
    fail("homepage assets are not using the /baihe-book/ Pages base");
  }
}

for (const slug of expectedSlugs) {
  const pageHtml = join(dist, "52shuku", slug, "index.html");
  if (!existsSync(pageHtml)) fail(`missing catalog page dist/52shuku/${slug}/index.html`);
  else {
    const html = readFileSync(pageHtml, "utf8");
    if (!html.includes('<meta name="robots" content="noindex, nofollow" />')) {
      fail(`${slug} is missing noindex, nofollow`);
    }
  }
}

const robotsPath = join(dist, "robots.txt");
if (!existsSync(robotsPath)) fail("dist/robots.txt is missing");
else {
  const robots = readFileSync(robotsPath, "utf8").replaceAll("\r\n", "\n");
  if (robots !== "User-agent: *\nDisallow: /\n") fail(`robots.txt content mismatch: ${JSON.stringify(robots)}`);
}

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

if (existsSync(dist)) {
  const files = walk(dist);
  const fanficHits = files.filter((file) => file.includes("/fanfic/") || file.toLowerCase().includes("fanfic"));
  if (fanficHits.length) fail(`fanfic files in dist: ${fanficHits.join(", ")}`);
  if (existsSync(join(dist, "fanfic"))) fail("dist/fanfic exists");

  const htmlFiles = files.filter((file) => file.endsWith(".html"));
  for (const file of htmlFiles) {
    const html = readFileSync(file, "utf8");
    if (html.includes("/ropzten-arsip/")) fail(`${file} still references /ropzten-arsip/`);
    if (!html.includes("/baihe-book/assets/")) fail(`${file} is missing the /baihe-book/ asset base`);
    if (html.includes("/fanfic/")) fail(`${file} still links to fanfic`);
    if (html.includes("Fanfic GL") || html.includes("Katalog fanfic GL")) {
      fail(`${file} still contains the white outer archive copy`);
    }
  }

  const jsFiles = files.filter((file) => file.endsWith(".js"));
  let sawCatalogBanner = false;
  let sawShelfLabel = false;
  for (const file of jsFiles) {
    const js = readFileSync(file, "utf8");
    if (js.includes("/ropzten-arsip/")) fail(`${file} still references /ropzten-arsip/`);
    if (js.includes("/fanfic/")) fail(`${file} still links to fanfic`);
    if (js.includes("KATALOG NOVEL GL")) sawCatalogBanner = true;
    if (js.includes("Rak 01") && js.includes("#0f9d94")) sawShelfLabel = true;
  }
  if (!sawCatalogBanner) fail("built JS is missing the colored catalog banner");
  if (!sawShelfLabel) fail("built JS is missing colored shelf labels");

  const homeBundle = jsFiles.map((file) => readFileSync(file, "utf8")).join("\n");
  if (!homeBundle.includes("Rak tag") || !homeBundle.includes("52shuku-tag-000")) {
    fail("built JS is missing tag shelf browsing");
  }
  if (!homeBundle.includes("10.256") && !homeBundle.includes("10256")) {
    fail("built JS is missing the updated novel count");
  }
  if (!homeBundle.includes("https://ropzten.github.io/daftar-pustaka/") || !homeBundle.includes("https://ropzten.github.io/fanfic-book/")) {
    fail("built JS is missing the library footer links");
  }
  if (!homeBundle.includes("Daftar pustaka kita") || !homeBundle.includes("Baihe book")) {
    fail("built JS is missing the library footer labels");
  }
}

if (errors.length) {
  console.error("Build verification failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log("Build verification passed:");
console.log("- homepage is the colored 52shuku beranda");
console.log("- 236 catalog pages are present, including 209 tag shelves, Rak Penulis Favorit, and Rak Penulis Paling Disukai");
console.log("- no fanfic pages or fanfic links");
console.log("- noindex, nofollow and robots.txt are present");
console.log("- white outer archive list is not the homepage");
