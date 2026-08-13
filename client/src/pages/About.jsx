import { useEffect } from 'react';
import HtmlContent from '../components/HtmlContent';

export default function About() {
  useEffect(() => {
    document.title = 'About Us - CODXCURE';
  }, []);

  return <HtmlContent page="about" />;
}
