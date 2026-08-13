import { useEffect, useRef, useState } from 'react';
import useSiteEffects from '../hooks/useSiteEffects';

export default function HtmlContent({ page, onLoaded }) {
  const containerRef = useRef(null);
  const [html, setHtml] = useState('');

  useEffect(() => {
    fetch(`/content/${page}.html`)
      .then((res) => res.text())
      .then((content) => setHtml(content))
      .catch(() => setHtml('<p class="text-center p-5">Failed to load page content.</p>'));
  }, [page]);

  useEffect(() => {
    if (!html || !containerRef.current) return;
    containerRef.current.innerHTML = html;
    onLoaded?.(containerRef.current);
  }, [html, onLoaded]);

  useSiteEffects([html, page]);

  return <div ref={containerRef} />;
}
