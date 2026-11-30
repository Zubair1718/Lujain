'use client';
import React, { useEffect, useState } from 'react';

export default function HomePage() {
  const [html, setHtml] = useState('');

  useEffect(() => {
    // Load the static HTML template from the public folder at runtime on the client
    fetch('/html-template/index.html')
      .then((res) => res.text())
      .then((raw) => {
        const bodyMatch = raw.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
        const bodyContent = bodyMatch ? bodyMatch[1] : raw;
        setHtml(bodyContent.replace(/\r\n/g, '\n'));
      })
      .catch((e) => {
        console.error('Failed to load template', e);
      });
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
