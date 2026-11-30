import fs from 'fs';
import path from 'path';
import React from 'react';

// Load the static HTML template at request time (server component)
export default function HomePage() {
  const filePath = path.join(process.cwd(), 'public', 'html-template', 'index.html');
  const rawHtml = fs.readFileSync(filePath, 'utf-8');
  // Extract the body content so we don't duplicate <html>/<head> tags
  const bodyMatch = rawHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const bodyContent = bodyMatch ? bodyMatch[1] : rawHtml;
  const normalized = bodyContent.replace(/\r\n/g, "\n");
  return <div dangerouslySetInnerHTML={{ __html: normalized }} />;
}
