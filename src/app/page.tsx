'use client'; // test commit
import { Suspense, useEffect, useState } from 'react';

function HtmlContent() {
  const [html, setHtml] = useState('');

  // Load the static HTML file
  useEffect(() => {
    fetch('/html-template/index.html')
      .then((res) => res.text())
      .then(setHtml)
      .catch((e) => console.error('Failed to load HTML:', e));
  }, []);

  // Once the HTML is inserted, make fade‑up sections visible
  useEffect(() => {
    if (!html) return;
    document.querySelectorAll('.fade-up').forEach((el) => el.classList.add('visible'));
  }, [html]);

  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center text-[13px] uppercase tracking-[0.25em] text-black">
          LOJAIN DUBJAI
        </div>
      }
    >
      <HtmlContent />
    </Suspense>
  );
}
