import { useCallback, useEffect } from 'react';
import HtmlContent from '../components/HtmlContent';
import useTypewriter from '../hooks/useTypewriter';
import api from '../utils/api';

function updateStatsInDom(stats) {
  document.querySelectorAll('.stat-number').forEach((el) => {
    el.setAttribute('data-target', String(stats.projects || 0));
    el.textContent = '0';
  });

  const heroStats = document.querySelectorAll('.hero-section .fw-bold[style*="font-size:1.6rem"]');
  if (heroStats.length >= 3) {
    heroStats[0].textContent = stats.projects || 0;
    heroStats[1].textContent = stats.clients || 0;
    heroStats[2].textContent = stats.countries || 0;
  }
}

export default function Home() {
  useTypewriter();

  const onLoaded = useCallback(() => {
    api.get('/stats')
      .then(({ data }) => updateStatsInDom(data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    document.title = 'CODXCURE - Software House';
  }, []);

  return <HtmlContent page="home" onLoaded={onLoaded} />;
}
