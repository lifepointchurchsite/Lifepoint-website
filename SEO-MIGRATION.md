# Protecting Lifepoint's search visibility at launch

Prepared 27 December 2026. The official domain is still on the old host. Do not change DNS until the launch is approved.

## What is in place

- Preserve the existing public URLs wherever possible: homepage, Sundays, Alpha, about, beliefs, ministries, kids, youth, young adults, care, prayer, baptism, Christian Foundations, events, connect, give, leaders, messages and migrated blog article slugs.
- The existing indexed contributor URL `/contributor/rev-dan-sweetman/` now has a genuine author profile and article index.
- `src/_data/redirects.json` contains 22 exact legacy path mappings, including the old building pages (/our-future-home/, /the-location/, /the-design/, /the-vision/, /the-investment/). Google search and live old-page content confirmed those pages concern the Community Hub project. Preserve each redirect. Legacy redirect pages stay out of the sitemap; their canonical destinations remain in the sitemap.
- GitHub Pages templates produce immediate HTML refresh redirects with a destination canonical and a normal link. This is a fallback, **not an HTTP 301**. Set equivalent permanent 301/308 rules on any future CDN/edge host capable of server-side redirects. Keep redirects for at least one year, ideally indefinitely.
- Each substantive page has a self-referencing official-domain canonical. The generated sitemap contains canonical URLs and actual article last-modified dates. robots.txt points to the official sitemap. The new /big-questions/ page links to public articles with plain HTML links, so search engines need no JavaScript to discover them.
- Each new article has its own title, description, author, publication date, related links and original cover choice. Do not mass-change displayed dates just to imply freshness; only change publication dates if the actual publication moves to January.
- A build-time check validates legacy redirect targets, sitemap coverage, article cover uniqueness and the hub's crawlable links.

## Before DNS cutover

1. Export Google Search Console Performance > Pages for the past 12–16 months, the Indexing > Pages report, and Links > Top linked pages. Export the old CMS page list or sitemap and old media/download URLs. **The public sitemap was not retrievable through the research tool; public search is only a partial URL inventory.** Compare every URL against the current site and add exact, relevant mappings for missing ones. Do not redirect missing unrelated pages to the home page.
2. Record baseline clicks, impressions, top queries and top landing pages. Keep the existing verified domain property, DNS verification TXT record, analytics measurement ID and any Search Console HTML verification token if used. No Search Console account data was available for this preparation.
3. Update the GitHub Pages custom domain to www.lifepoint.org.au and the build's PATH_PREFIX to / at cutover; preserve the existing mail and TXT records and ensure TLS is working. The current default prefix is intentionally kept for the preview; do not ship the prefixed build at the root domain.
4. Confirm the five outstanding ChurchSuite forms from CHURCHSUITE-FORMS.md and the legacy audio link. Old Church Co form URLs will not work after DNS unless replaced with the verified direct provider URLs. Check forms before launch.
5. Check a root-prefix build with `PATH_PREFIX=/ npx @11ty/eleventy`. Verify top pages, real redirects, sitemap, canonical links, robots, mobile loading and form submission. Keep a rollback plan and the old host available until the move is confirmed.

## On launch

- Use https://www.lifepoint.org.au/sitemap.xml in the existing Search Console domain property. Since the domain remains unchanged, do not use Google's Change of Address tool.
- Inspect the home page, main location pages, Alpha, Big Questions and a sample of articles in Search Console; request indexing selectively. Check several old URLs including /the-location, /last-sunday and /contributor/rev-dan-sweetman.
- Verify HTTP/HTTPS, www/non-www, trailing-slash variants, the old URL mappings and that there is no accidental preview path prefix. Google may take time to recrawl and rankings may temporarily move.

## After launch

Monitor Search Console weekly initially: indexed pages, not-found and redirect errors, clicks/impressions by landing page, leading search queries, sitemap status and Core Web Vitals. Compare with the recorded baseline. Fix real missing pages or incorrect redirects promptly. Check the existing weekly broken-link workflow; remove its official-domain exclusion once the domain is migrated.

Reference: [Google Search Central's site migration guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes). Google recommends permanent server-side redirects where possible; client redirects are a fallback.
