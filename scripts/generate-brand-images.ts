import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

async function generate() {
  const brandDir = path.resolve(process.cwd(), 'public/brand');
  const publicDir = path.resolve(process.cwd(), 'public');
  const iconSvgPath = path.join(brandDir, 'logo-icon.svg');
  const iconSvg = fs.readFileSync(iconSvgPath);

  // apple-touch-icon.png (180x180)
  await sharp(iconSvg)
    .resize(180, 180)
    .png()
    .toFile(path.join(brandDir, 'apple-touch-icon.png'));
  console.log('Generated apple-touch-icon.png (180x180)');

  // icon-192.png
  await sharp(iconSvg)
    .resize(192, 192)
    .png()
    .toFile(path.join(brandDir, 'icon-192.png'));
  console.log('Generated icon-192.png');

  // icon-512.png
  await sharp(iconSvg)
    .resize(512, 512)
    .png()
    .toFile(path.join(brandDir, 'icon-512.png'));
  console.log('Generated icon-512.png');

  // Copy favicon to root public as well
  fs.copyFileSync(path.join(brandDir, 'favicon.svg'), path.join(publicDir, 'favicon.svg'));

  // Generate og-image.png (1200x630)
  const ogSvg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
    <!-- Background -->
    <rect width="1200" height="630" fill="#FBF5EA"/>
    <rect x="40" y="40" width="1120" height="550" rx="24" fill="#FFFDF8" stroke="#EADFCB" stroke-width="2"/>
    
    <!-- Accent Decorative Circles -->
    <circle cx="1060" cy="140" r="180" fill="#E8892B" fill-opacity="0.08"/>
    <circle cx="120" cy="510" r="140" fill="#C8321F" fill-opacity="0.06"/>

    <!-- Central Content Group -->
    <g transform="translate(100, 100)">
      <!-- Large Emblem -->
      <g transform="translate(40, 20) scale(2.8)">
        <circle cx="50" cy="50" r="44" stroke="#E8892B" stroke-width="4" fill="#FBF5EA" stroke-dasharray="8 2" />
        <path d="M 14 50 A 36 36 0 0 1 86 50 Z" fill="#E8892B" fill-opacity="0.25" />
        <circle cx="50" cy="50" r="22" fill="#E8892B" fill-opacity="0.3" />
        <ellipse cx="36" cy="36" rx="2.2" ry="1.2" transform="rotate(-25 36 36)" fill="#1E1A17" />
        <ellipse cx="48" cy="28" rx="2.2" ry="1.2" transform="rotate(15 48 28)" fill="#1E1A17" />
        <ellipse cx="62" cy="34" rx="2.2" ry="1.2" transform="rotate(-35 62 34)" fill="#1E1A17" />
        <ellipse cx="42" cy="42" rx="2" ry="1" transform="rotate(40 42 42)" fill="#1E1A17" />
        <path d="M 6 52 Q 28 38 48 48 T 88 46 L 88 50 A 42 42 0 0 1 12 78 Z" fill="#C8321F" />
        <path d="M 10 58 Q 32 46 54 54 T 92 52 L 92 56 A 44 44 0 0 1 10 74 Z" fill="#1E1A17" />
        <line x1="50" y1="50" x2="90" y2="35" stroke="#C8321F" stroke-width="2.5" stroke-linecap="round" />
        <line x1="50" y1="50" x2="88" y2="65" stroke="#C8321F" stroke-width="2.5" stroke-linecap="round" />
      </g>

      <!-- Typography -->
      <text x="380" y="110" font-family="'Fraunces', Georgia, serif" font-size="54" font-weight="700" letter-spacing="3" fill="#1E1A17">HILLSIDE</text>
      <text x="382" y="150" font-family="'DM Sans', system-ui, sans-serif" font-size="20" font-weight="600" letter-spacing="6" fill="#C8321F">PIZZA &amp; AMBARSARI KULCHA</text>
      
      <line x1="380" y1="180" x2="920" y2="180" stroke="#EADFCB" stroke-width="2"/>

      <text x="382" y="230" font-family="'DM Sans', system-ui, sans-serif" font-size="24" font-weight="500" fill="#1E1A17">Authentic Clay-Oven Amritsari Kulcha &amp; Stone-Baked Pizzas</text>
      <text x="382" y="270" font-family="'DM Sans', system-ui, sans-serif" font-size="18" fill="#4F6B3A">575 Main Street, Unit 4 · Dartmouth, Nova Scotia · (902) 444-8224</text>
      
      <!-- Badges -->
      <g transform="translate(382, 310)">
        <rect x="0" y="0" width="220" height="40" rx="20" fill="#FBF5EA" stroke="#EADFCB"/>
        <text x="110" y="25" font-family="'DM Sans', system-ui, sans-serif" font-size="14" font-weight="600" fill="#1E1A17" text-anchor="middle">100% Fresh Daily</text>

        <rect x="235" y="0" width="230" height="40" rx="20" fill="#FBF5EA" stroke="#EADFCB"/>
        <text x="350" y="25" font-family="'DM Sans', system-ui, sans-serif" font-size="14" font-weight="600" fill="#C8321F" text-anchor="middle">Authentic Tandoor</text>
      </g>
    </g>
  </svg>
  `;

  await sharp(Buffer.from(ogSvg))
    .png()
    .toFile(path.join(brandDir, 'og-image.png'));
  console.log('Generated og-image.png (1200x630)');
}

generate().catch(console.error);
