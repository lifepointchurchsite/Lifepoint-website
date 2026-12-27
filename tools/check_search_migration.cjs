// Fail a production build rather than publish missing mapped pages or an incomplete question hub.
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const redirects = require("../src/_data/redirects.json");
const images = require("../src/_data/images.json");
const site = require("../src/_data/site.json");

module.exports = function checkSearchMigration(results, pathPrefix) {
  const prefix = (pathPrefix || "/").replace(/\/$/, "");
  const normalise = (url) => {
    if (typeof url !== "string") return "";
    const clean = url.split(/[?#]/)[0];
    return prefix && clean.startsWith(prefix + "/") ? clean.slice(prefix.length) : clean;
  };
  const pages = new Map(results.filter(r => r.url).map(r => [normalise(r.url), r]));
  const errors = [];
  const ensure = (ok, message) => { if (!ok) errors.push(message); };
  const get = (url) => pages.get(url)?.content || "";
  const sitemap = get("/sitemap.xml");
  const hub = get("/big-questions/");
  const hrefs = new Set(Array.from(hub.matchAll(/href="([^"]+)"/g), m => normalise(m[1])));
  ensure(hub.includes('id="question-search"'), "Missing Big Questions search input");
  ensure(sitemap.includes(site.url + "/big-questions/"), "Big Questions missing from sitemap");
  ensure(sitemap.includes(site.url + "/contributor/rev-dan-sweetman/"), "Author profile missing from sitemap");
  for (const {from, to} of redirects) {
    ensure(pages.has(from), "Missing redirect route: " + from);
    ensure(pages.has(to), "Missing redirect destination: " + to);
    ensure(!redirects.some(r => r.from === to), "Redirect chain: " + from + " -> " + to);
    ensure(!sitemap.includes("<loc>" + site.url + from + "</loc>"), "Redirect included in sitemap: " + from);
  }
  const covers = new Map();
  let questions = 0;
  for (const file of fs.readdirSync(path.join(__dirname, "../src/blog"))) {
    if (!file.endsWith(".md")) continue;
    const md = fs.readFileSync(path.join(__dirname, "../src/blog", file), "utf8");
    const front = md.split(/^---\s*$/m)[1] || "";
    if (!/^label:\s*Questions about faith\s*$/m.test(front)) continue;
    questions++;
    const slug = file.replace(/^\d{4}-\d{2}-\d{2}-/, "").replace(/\.md$/, "");
    const url = "/blog/" + slug + "/";
    ensure(pages.has(url), "Missing question page: " + url);
    ensure(hrefs.has(url), "Question not linked from Big Questions: " + url);
    ensure(sitemap.includes("<loc>" + site.url + url + "</loc>"), "Question missing from sitemap: " + url);
    ensure(get(url).includes('rel="canonical" href="' + site.url + url + '"'), "Wrong canonical: " + url);
    const key = front.match(/^img:\s*(\S+)\s*$/m)?.[1];
    const image = images[key]?.file;
    const disk = image && path.join(__dirname, "../src/assets/img", image);
    ensure(disk && fs.existsSync(disk), "Missing question image: " + url);
    if (disk && fs.existsSync(disk)) {
      const hash = crypto.createHash("sha256").update(fs.readFileSync(disk)).digest("hex");
      ensure(!covers.has(hash), "Duplicate question covers: " + covers.get(hash) + " and " + url);
      covers.set(hash, url);
    }
  }
  ensure(questions >= 41, "Expected at least 41 faith questions, found " + questions);
  if (errors.length) throw new Error("Search migration checks failed:\n" + errors.join("\n"));
  console.log("[SEO migration] " + redirects.length + " legacy routes and " + questions + " linked question pages checked.");
};
