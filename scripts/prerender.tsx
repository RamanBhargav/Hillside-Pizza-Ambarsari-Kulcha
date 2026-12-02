import fs from 'fs';
import path from 'path';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { App } from '../src/App';
import { SEO_PAGES, DEFAULT_SITE_URL } from '../src/lib/seo';

const SITE_URL = process.env.VITE_SITE_URL || DEFAULT_SITE_URL;
const distDir = path.resolve(process.cwd(), 'dist');

const ROUTES = ['/', '/about', '/menu', '/contact', '/privacy-policy', '/404'];

async function prerender() {
  console.log('Starting static prerendering for routes:', ROUTES);

  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Vite build output not found at ${templatePath}. Run 'vite build' first.`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');

  for (const route of ROUTES) {
    const seoFn = SEO_PAGES[route] || SEO_PAGES['/'];
    const seo = seoFn(SITE_URL);

    // Render React App component to string
    const appHtml = renderToString(
      <StaticRouter location={route}>
        <App />
      </StaticRouter>
    );

    // Build head meta tags
    const canonicalUrl = `${SITE_URL}${seo.canonicalPath === '/' ? '' : seo.canonicalPath}`;
    const ogImage = `${SITE_URL}/brand/og-image.png`;

    const metaTags = `
    <title>${seo.title}</title>
    <meta name="description" content="${seo.description}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${seo.title}" />
    <meta property="og:description" content="${seo.description}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:site_name" content="Hillside Pizza &amp; Ambarsari Kulcha" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${seo.title}" />
    <meta name="twitter:description" content="${seo.description}" />
    <meta name="twitter:image" content="${ogImage}" />
    ${
      seo.jsonLd && seo.jsonLd.length > 0
        ? `<script type="application/ld+json">${JSON.stringify(
            seo.jsonLd.length === 1 ? seo.jsonLd[0] : seo.jsonLd
          )}</script>`
        : ''
    }
    `;

    // Replace <title>... in template
    let finalHtml = template.replace(
      /<title>[\s\S]*?<\/title>[\s\S]*?<meta name="description"[\s\S]*?>/,
      metaTags
    );

    // Inject prerendered HTML into root
    finalHtml = finalHtml.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`
    );

    // Determine output file path
    let outPath: string;
    if (route === '/') {
      outPath = path.join(distDir, 'index.html');
    } else if (route === '/404') {
      outPath = path.join(distDir, '404.html');
    } else {
      const routeDir = path.join(distDir, route.replace('/', ''));
      if (!fs.existsSync(routeDir)) {
        fs.mkdirSync(routeDir, { recursive: true });
      }
      outPath = path.join(routeDir, 'index.html');
    }

    fs.writeFileSync(outPath, finalHtml, 'utf-8');
    console.log(`Prerendered: ${route} -> ${outPath}`);
  }

  console.log('Prerendering completed successfully.');
}

prerender().catch((err) => {
  console.error('Prerendering failed:', err);
  process.exit(1);
});
