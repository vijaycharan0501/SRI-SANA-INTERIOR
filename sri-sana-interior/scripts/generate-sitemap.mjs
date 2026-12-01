import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SERVICES, ALL_PROJECTS, BLOG_POSTS } from '../src/constants/brand.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

export const SITE_URL = 'https://srisanainteriors.in';

const EXCLUDED_STATIC_PATHS = new Set(['/admin', '*']);

const ROUTE_META = {
  '/': { changefreq: 'weekly', priority: '1.0' },
  '/services': { changefreq: 'weekly', priority: '0.9' },
  '/projects': { changefreq: 'weekly', priority: '0.9' },
  '/about': { changefreq: 'monthly', priority: '0.8' },
  '/process': { changefreq: 'monthly', priority: '0.8' },
  '/design-to-reality': { changefreq: 'monthly', priority: '0.8' },
  '/contact': { changefreq: 'monthly', priority: '0.8' },
  '/testimonials': { changefreq: 'monthly', priority: '0.7' },
  '/showcase-3d': { changefreq: 'monthly', priority: '0.7' },
  '/blog': { changefreq: 'weekly', priority: '0.7' },
};

/**
 * Extract static public routes directly from src/App.jsx so new routes are
 * automatically included in future builds.
 */
function extractStaticRoutesFromApp() {
  const appPath = path.join(ROOT_DIR, 'src', 'App.jsx');
  const appSource = fs.readFileSync(appPath, 'utf8');
  const routeRegex = /<Route\s+[^>]*path=["']([^"']+)["']/g;
  const routes = [];
  let match;

  while ((match = routeRegex.exec(appSource)) !== null) {
    const routePath = match[1].trim();
    if (
      !EXCLUDED_STATIC_PATHS.has(routePath) &&
      !routePath.includes(':') &&
      !routes.includes(routePath)
    ) {
      routes.push(routePath);
    }
  }

  // Order key landing pages consistently at the top
  const preferredOrder = [
    '/',
    '/services',
    '/projects',
    '/about',
    '/process',
    '/testimonials',
    '/contact',
    '/design-to-reality',
    '/showcase-3d',
    '/blog',
  ];

  routes.sort((a, b) => {
    const ia = preferredOrder.indexOf(a);
    const ib = preferredOrder.indexOf(b);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return a.localeCompare(b);
  });

  return routes;
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildSitemapEntries() {
  const today = new Date().toISOString().split('T')[0];
  const entries = [];
  const seen = new Set();

  const addEntry = (routePath, changefreq = 'monthly', priority = '0.7') => {
    const normalizedPath = routePath === '/' ? '/' : `/${routePath.replace(/^\/+|\/+$/g, '')}`;
    if (seen.has(normalizedPath)) return;
    seen.add(normalizedPath);

    entries.push({
      loc: normalizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`,
      lastmod: today,
      changefreq,
      priority,
    });
  };

  // 1. Static routes discovered from App.jsx
  for (const routePath of extractStaticRoutesFromApp()) {
    const meta = ROUTE_META[routePath] || { changefreq: 'monthly', priority: '0.7' };
    addEntry(routePath, meta.changefreq, meta.priority);
  }

  // 2. Dynamic service detail routes
  for (const service of SERVICES) {
    if (service?.id) {
      addEntry(`/services/${service.id}`, 'monthly', '0.8');
    }
  }

  // 3. Dynamic project detail routes
  for (const project of ALL_PROJECTS) {
    if (project?.slug) {
      addEntry(`/projects/${project.slug}`, 'monthly', '0.8');
    }
  }

  // 4. Dynamic blog post routes
  for (const post of BLOG_POSTS) {
    if (post?.slug) {
      addEntry(`/blog/${post.slug}`, 'monthly', '0.6');
    }
  }

  return entries;
}

export function generateSitemapXml() {
  const entries = buildSitemapEntries();
  const urlNodes = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>
`;
}

export function writeSitemap(targetDirs = [path.join(ROOT_DIR, 'public')]) {
  const xml = generateSitemapXml();
  const written = [];

  for (const dir of targetDirs) {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const outPath = path.join(dir, 'sitemap.xml');
    fs.writeFileSync(outPath, xml, 'utf8');
    written.push(outPath);
  }

  return { xml, written, count: buildSitemapEntries().length };
}

// Allow direct CLI execution: node scripts/generate-sitemap.mjs
const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isDirectRun) {
  const distDir = path.join(ROOT_DIR, 'dist');
  const targets = [path.join(ROOT_DIR, 'public')];
  if (fs.existsSync(distDir)) {
    targets.push(distDir);
  }
  const result = writeSitemap(targets);
  console.log(`[sitemap] Generated ${result.count} URLs for ${SITE_URL}`);
  result.written.forEach((p) => console.log(`[sitemap] Wrote ${p}`));
}
