import fs from 'fs';
import path from 'path';

const FORBIDDEN_WORDS = [
  'Gallery',
  'lorem',
  'TODO',
  'halal',
  'delivery',
  'your-page',
  'best seller',
  'most popular',
];

// Words forbidden in visible text content
const FORBIDDEN_TEXT_WORDS = [
  'award',
  'review',
];

function checkFile(filePath: string): string[] {
  const content = fs.readFileSync(filePath, 'utf-8');
  const violations: string[] = [];

  for (const word of FORBIDDEN_WORDS) {
    const regex = new RegExp(`\\b${word}\\b`, 'i');
    if (regex.test(content)) {
      // Check if it's the HTML placeholder attribute (e.g. placeholder="...")
      if (word.toLowerCase() === 'placeholder' && /placeholder="[^"]*"/i.test(content)) {
        continue;
      }
      violations.push(`Found forbidden term "${word}" in ${filePath}`);
    }
  }

  // Check forbidden text words (case-insensitive in visible text)
  for (const word of FORBIDDEN_TEXT_WORDS) {
    // Look for word in text nodes (outside tags)
    const textOnly = content.replace(/<[^>]+>/g, ' ');
    const regex = new RegExp(`\\b${word}s?\\b`, 'i');
    if (regex.test(textOnly)) {
      violations.push(`Found forbidden claim term "${word}" in visible text of ${filePath}`);
    }
  }

  return violations;
}

function walkDir(dir: string): string[] {
  let files: string[] = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules' && entry.name !== '.git' && entry.name !== 'docs') {
        files = files.concat(walkDir(fullPath));
      }
    } else if (
      entry.name.endsWith('.html') ||
      entry.name.endsWith('.tsx') ||
      entry.name.endsWith('.ts')
    ) {
      if (!fullPath.includes('audit-content.ts') && !fullPath.includes('DATA_GAPS.md')) {
        files.push(fullPath);
      }
    }
  }

  return files;
}

function runAudit() {
  console.log('Running Content & Claims Audit across src/ and dist/ ...');
  const distDir = path.resolve(process.cwd(), 'dist');
  const srcDir = path.resolve(process.cwd(), 'src');

  const filesToCheck = [...walkDir(srcDir), ...(fs.existsSync(distDir) ? walkDir(distDir) : [])];
  const allViolations: string[] = [];

  for (const file of filesToCheck) {
    const violations = checkFile(file);
    if (violations.length > 0) {
      allViolations.push(...violations);
    }
  }

  if (allViolations.length > 0) {
    console.error('\nContent Audit FAILED: Forbidden terms detected:');
    allViolations.forEach((v) => console.error(`- ${v}`));
    process.exit(1);
  }

  console.log('\nContent Audit PASSED: Zero forbidden claims or placeholder strings found in src/ and dist/.\n');
}

runAudit();
