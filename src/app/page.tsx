import fs from 'fs';
import path from 'path';
import HomeClient from '@/components/HomeClient';

export default function HomePage() {
  const htmlPath = path.join(process.cwd(), 'public', 'html-template', 'index.html');
  const rawHtml = fs.readFileSync(htmlPath, 'utf-8');
  const bodyMatch = rawHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const rawBody = bodyMatch ? bodyMatch[1] : rawHtml;

  // Strip the static main.js script tag (handled by HomeClient with StoreContext integration)
  // and normalize CRLF -> LF to prevent SSR/client hydration mismatches.
  const bodyHtml = rawBody
    .replace(/<script\s+src="\/html-template\/js\/main\.js"[^>]*><\/script>/gi, '')
    .replace(/\r\n/g, '\n');

  return <HomeClient bodyHtml={bodyHtml} />;
}
