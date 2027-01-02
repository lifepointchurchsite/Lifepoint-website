// Lifepoint Church website
// Source lives in src/, the built site is written to docs/ (GitHub Pages serves docs/).
//
// While the site is a test on deetsweet.github.io/Lifepoint-website/ every link needs
// that prefix. When the domain moves across, set PATH_PREFIX to "/" (or delete it).

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });
  eleventyConfig.addPassthroughCopy({ "src/.nojekyll": ".nojekyll" });

  // Links typed straight into page text (href="/youth/") also need the prefix.
  // This adds it to any root-relative href/src that doesn't already have it.
  const prefix = (process.env.PATH_PREFIX || "/Lifepoint-website/").replace(/\/$/, "");
  eleventyConfig.addTransform("prefix-links", function (content) {
    if (!prefix || !(this.page.outputPath || "").endsWith(".html")) return content;
    return content.replace(/(href|src|poster)="\/(?!\/)([^"]*)"/g, (m, attr, rest) =>
      ("/" + rest).startsWith(prefix + "/") ? m : `${attr}="${prefix}/${rest}"`);
  });

  eleventyConfig.addGlobalData("brisbaneYear", () => new Date().toLocaleDateString("en-AU", { year: "numeric", timeZone: "Australia/Brisbane" }));
  eleventyConfig.addGlobalData("buildId", () => Date.now().toString(36));

  // Works out each section's background. Card sections go charcoal, unless the
  // section before is already charcoal, so two dark sections never sit together.
  // Blog: "22 November 2026" style dates, and posts newest first.
  eleventyConfig.addFilter("readableDate", (d) =>
    new Date(d).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }));
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  // Reorder listings only. Never change publication dates, URLs or the feed.
  eleventyConfig.addFilter("withFeaturedQuestion", (posts, rotation) => {
    const current = rotation?.history?.at(-1);
    if (!current) return posts;
    const pick = posts.find(p => p.fileSlug === current.slug &&
      p.data.label === "Questions about faith" && p.data.evergreen === true &&
      !p.data.draft && !p.data.video && p.date <= new Date());
    if (!pick) return posts;
    const rest = posts.filter(p => p !== pick);
    // Leave the lead position for a newer release.
    const slot = rest[0]?.date.toISOString().slice(0, 10) > current.date ? 1 : 0;
    rest.splice(slot, 0, { ...pick, featuredQuestion: true });
    return rest;
  });

  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/blog/*.md").sort((a, b) => b.date - a.date));

  eleventyConfig.addCollection("faithQuestions", (api) =>
    api.getFilteredByGlob("src/blog/*.md")
      .filter((p) => p.data.label === "Questions about faith")
      .sort((a, b) => a.data.title.localeCompare(b.data.title, "en-AU")));

  eleventyConfig.addFilter("withBg", (sections = []) => {
    // Match the rendered backgrounds, honour explicit colours, and keep
    // adjacent full-width sections (including a charcoal hero/footer) distinct.
    let previous = null;
    const cards = new Set(["cards", "csgroups", "csevents"]);
    const blueSafe = new Set(["text", "split", "cta", "quote", "gallery", "socials"]);
    return sections.map((s, index) => {
      if (s.type === "hero" || s.type === "givehero") {
        previous = "dark";
        return { ...s, _bg: "" };
      }
      if (s.type === "include") {
        // The embedded listings supply their own full-width backgrounds.
        previous = s.file === "embeds/groups-map.html" || s.file === "team-directory.njk" ? "white" : "linen";
        return { ...s, _bg: "" };
      }
      if (s.type === "sermons" || s.bgImg) {
        previous = s.bgImg ? "photo" : "sage";
        return { ...s, _bg: s.bgImg ? " sec--dark" : "" };
      }
      let bg = s.bg || (cards.has(s.type) && !s.light
        ? (previous === "dark" ? "linen" : "dark")
        : (["faq", "quote"].includes(s.type) ? "linen" : "white"));
      if (bg === previous) {
        if (bg === "dark") bg = s.type === "socials" || s.id === "leaders-strip" ? "blue" : "linen";
        else if (bg === "white" || bg === "linen") bg = blueSafe.has(s.type) ? "blue" : (bg === "white" ? "linen" : "white");
        else bg = "linen";
      }
      if (index === sections.length - 1 && bg === "dark") {
        // The footer is charcoal, so finish in a different colour.
        bg = previous === "blue" ? "linen" : "blue";
      }
      previous = bg;
      return { ...s, _bg: bg === "blue" ? " sec--dark sec--blue" : " sec--" + bg };
    });
  });

  eleventyConfig.on("eleventy.after", ({ results, outputMode, runMode }) => {
    if (outputMode === "fs" && runMode === "build") {
      require("./tools/check_search_migration.cjs")(results, process.env.PATH_PREFIX || "/Lifepoint-website/");
    }
  });

  return {
    dir: { input: "src", output: "docs", includes: "_includes", data: "_data" },
    pathPrefix: process.env.PATH_PREFIX || "/Lifepoint-website/",
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
};
