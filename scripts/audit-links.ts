import fs from 'fs';
import path from 'path';
import * as cheerio from 'cheerio';

function auditLinks() {
  console.log('Running Link Audit on prerendered dist/ HTML files...');
  const distDir = path.resolve(process.cwd(), 'dist');
  const htmlFiles = [
    path.join(distDir, 'index.html'),
    path.join(distDir, 'about/index.html'),
    path.join(distDir, 'menu/index.html'),
    path.join(distDir, 'contact/index.html'),
    path.join(distDir, '404.html'),
  ];

  let totalLinks = 0;
  const errors: string[] = [];

  for (const file of htmlFiles) {
    if (!fs.existsSync(file)) {
      errors.push(`Missing HTML file: ${file}`);
      continue;
    }

    const html = fs.readFileSync(file, 'utf-8');
    const $ = cheerio.load(html);

    $('a').each((_, el) => {
      totalLinks++;
      const href = $(el).attr('href');
      const text = $(el).text().trim();

      if (!href || href === '#' || href.trim() === '') {
        errors.push(`Empty or dead href found in ${path.relative(process.cwd(), file)} for text: "${text}"`);
        return;
      }

      if (href.startsWith('tel:')) {
        if (href !== 'tel:+19024448224') {
          errors.push(`Invalid phone href: "${href}"`);
        }
      } else if (href.startsWith('mailto:')) {
        if (href.toLowerCase() !== 'mailto:ambarsarirestaurantdartmouth@gmail.com') {
          errors.push(`Invalid mailto href: "${href}"`);
        }
      } else if (href.includes('wa.me')) {
        if (!href.includes('wa.me/19024448224')) {
          errors.push(`Invalid WhatsApp URL target: "${href}"`);
        }
      } else if (href.startsWith('/')) {
        // Valid internal route or asset
      } else if (href.startsWith('https://') || href.startsWith('http://')) {
        // Valid external link
      } else if (href.startsWith('#')) {
        // Fragment / anchor
      } else {
        errors.push(`Suspicious relative link without leading slash in ${file}: "${href}"`);
      }
    });
  }

  if (errors.length > 0) {
    console.error('\nLink Audit FAILED:');
    errors.forEach((e) => console.error(`- ${e}`));
    process.exit(1);
  }

  console.log(`\nLink Audit PASSED: Audited ${totalLinks} links across all pages. Zero dead/empty links found.\n`);
}

auditLinks();
