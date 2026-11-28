# Bdayora

Bdayora is a free, static birthday wish link generator. It uses HTML, CSS, vanilla JavaScript, SVG, Canvas, URLSearchParams, and browser share/clipboard/download APIs. It has no login, database, application server, payment flow, or required API.

## Local preview

The project’s managed Preview serves the `public/` directory. For an independent local preview from the repository root, run:

```sh
python3 -m http.server 3000 --directory public
```

Then open `http://localhost:3000/`. `python3 tools/build_pages.py` regenerates the static supporting pages from the content in the source script. Run `node tests/smoke-check.js`, `node tests/ads-check.js`, and `python3 tests/static-check.py` for the current project checks.

## Cloudflare Pages

Publish the contents of `public/` as the static output directory. There is no build step or dependency installation: configure a static output directory of `public` and build command `true`. Deploy the repository through Cloudflare Pages, then verify the published URL, support-page routes, `_headers`, `_redirects`, sitemap, and robots response.

The PRD names `https://bdayora.com` as its intended domain, but purchase and domain ownership are not verified in this project. Before launch, confirm the domain and update the canonical URLs, JSON-LD, Open Graph URLs, sitemap, robots sitemap directive, and `llms.txt` if the actual public origin differs. Then connect the domain and verify HTTPS/DNS in Cloudflare Pages.

## Product and privacy notes

Greeting names and optional messages are encoded in query parameters, not kept in an application database. Anyone who can access a complete greeting link may view its content. Only the selected language preference is saved in local storage. The generator can load the individually configured Adsterra formats; the shared-greeting mode suppresses the ad module and all advertising requests. Social Bar and Popunder are off by default. The privacy policy describes the third-party ad behavior and remaining consent review. Static hosting providers may process request logs, which can include full URLs. Google Fonts is requested from its provider. Read and update the privacy draft against the final hosting configuration.

The generic social image intentionally does not promise unique recipient-name previews: a static HTML page cannot create a distinct Open Graph card for each query URL. Native sharing and greeting-card downloads depend on browser support.

## Production review still required

The six information pages are launch drafts, not legal advice or legal approval. Have the Privacy Policy, Terms, and Disclaimer reviewed for the actual jurisdictions and hosting behavior. Have all 15 language resources reviewed by native speakers before public launch. Verify parent-brand facts and the intended domain. No Cloudflare publication or custom-domain connection has been performed as part of this build.
