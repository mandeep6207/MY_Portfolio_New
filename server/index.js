import express from "express";
import compression from "compression";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { sendContactEmails } from "./contact.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, "..", "dist");
const port = process.env.PORT || 3000;

// Optional: e.g. CANONICAL_HOST=mandeepkumar.xyz
// gets a 301 there, so Google only ever sees one version of each URL. Leave it
// unset if the reverse proxy already handles this.
const canonicalHost = process.env.CANONICAL_HOST;

// Prerendered pages (scripts/prerender.mjs) → their HTML file in dist/.
const PAGES = {
  "/": "index.html",
  "/hi": "hi/index.html",
  "/certifications": "certifications/index.html",
  "/hi/certifications": "hi/certifications/index.html",
  "/imprint": "imprint/index.html",
  "/privacy": "privacy/index.html",
  "/hi/imprint": "hi/imprint/index.html",
  "/hi/privacy": "hi/privacy/index.html",
};
// Old or alternative spellings → their canonical URL.
const REDIRECTS = {
  "/en": "/",
  "/index.html": "/",
  "/en/imprint": "/imprint",
  "/en/privacy": "/privacy",
  "/impressum": "/hi/imprint",
  "/datenschutz": "/hi/privacy",
  "/impressum.html": "/hi/imprint",
  "/datenschutz.html": "/hi/privacy",
  "/de": "/hi",
  "/de/impressum": "/hi/imprint",
  "/de/datenschutz": "/hi/privacy",
  "/de/certifications": "/hi/certifications",
  "/og-image.png": "/og-image.jpg",
};

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", true);
app.use(compression());

if (canonicalHost) {
  app.use((req, res, next) => {
    if (req.path === "/api/health" || req.hostname === canonicalHost) return next();
    res.redirect(301, `https://${canonicalHost}${req.originalUrl}`);
  });
}

app.use(express.json({ limit: "32kb" }));

// Health check (handy for Docker / Dokploy)
app.get("/api/health", (_req, res) => res.json({ ok: true }));

// Contact form → useSend
app.post("/api/contact", async (req, res) => {
  try {
    const { status, body } = await sendContactEmails(req.body || {});
    res.status(status).json(body);
  } catch (err) {
    console.error("contact handler error", err);
    res.status(500).json({ error: "Server error" });
  }
});

const NOT_FOUND = { hi: "hi/404.html", en: "404.html" };
function notFoundPage(req, res) {
  const lang = req.path === "/" || req.path.startsWith("/en") || req.path.startsWith("/imprint") || req.path.startsWith("/privacy")
    ? "en"
    : req.path.startsWith("/hi") || req.path.startsWith("/datenschutz")
      ? "hi"
      : "en";
  const file = fs.existsSync(path.join(distDir, NOT_FOUND[lang])) ? NOT_FOUND[lang] : "index.html";
  sendPage(res, file, 404);
}

const sendPage = (res, file, status = 200) => {
  res.status(status);
  res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
  res.sendFile(path.join(distDir, file));
};

app.get("*", (req, res, next) => {
  const query = req.originalUrl.slice(req.path.length);
  // One URL per page: no trailing slash, lowercase.
  const clean = req.path.length > 1 ? req.path.replace(/\/+$/, "").toLowerCase() : "/";
  const target = REDIRECTS[clean] ?? (clean !== req.path && PAGES[clean] ? clean : null);
  if (target) return res.redirect(301, target + query);
  if (PAGES[req.path]) return sendPage(res, PAGES[req.path]);
  next();
});

// HTML files are only reachable through their clean URLs above.
app.use((req, res, next) => (req.path.endsWith(".html") ? notFoundPage(req, res) : next()));

// Static assets (hashed → long cache).
app.use(
  express.static(distDir, {
    index: false,
    // Don't serve dist/en/ etc. as directories — the page routes own those paths.
    redirect: false,
    maxAge: "1h",
    setHeaders: (res, filePath) => {
      if (filePath.includes(`${path.sep}assets${path.sep}`)) {
        res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
      } else if (filePath.includes(`${path.sep}projects${path.sep}`)) {
        res.setHeader("Cache-Control", "public, max-age=604800");
      }
    },
  })
);

// Everything else is a real 404 (not the home page with a 200, which Google
// would flag as a soft 404).
app.use(notFoundPage);

app.listen(port, () => {
  console.log(`MANDEEP portfolio running on http://0.0.0.0:${port}`);
});
