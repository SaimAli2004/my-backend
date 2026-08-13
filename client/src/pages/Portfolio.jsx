import { useEffect } from 'react';
import HtmlContent from '../components/HtmlContent';

export default function Portfolio() {
  useEffect(() => {
    document.title = 'Portfolio - CODXCURE';
  }, []);

  return <HtmlContent page="portfolio" />;
}
