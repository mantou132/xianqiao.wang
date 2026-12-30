import { readFileSync } from 'node:fs';

for (const [lang, file] of Object.entries({ en: 'dist/web/index.html', zh: 'dist/web/zh/index.html' })) {
  const { name } = JSON.parse(readFileSync(`src/locales/${lang}.json`, 'utf8'));
  const html = readFileSync(file, 'utf8');
  // Gem inserts hydration markers between the heading tag and its text.
  const heading = html.match(/<h1\b[^>]*>(.*?)<\/h1>/s)?.[1].replace(/<!--.*?-->/gs, '').trim();
  if (heading !== name || html.includes('[object Object]')) {
    throw new Error(`Invalid prerender in ${file}. Expected the heading "${name}" and no stringified objects.`);
  }
}
