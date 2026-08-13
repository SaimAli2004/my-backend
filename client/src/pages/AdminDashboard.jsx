import { useCallback, useEffect } from 'react';
import HtmlContent from '../components/HtmlContent';

function initAdminCharts() {
  if (!window.Chart) return;

  window.Chart.defaults.color = '#e0e0e0';
  window.Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';

  const revenueCanvas = document.getElementById('revenueChart');
  if (revenueCanvas && !revenueCanvas.dataset.initialized) {
    revenueCanvas.dataset.initialized = 'true';
    new window.Chart(revenueCanvas.getContext('2d'), {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Revenue ($)',
          data: [15000, 22000, 18000, 28000, 25000, 35000],
          backgroundColor: 'rgba(178, 34, 34, 0.2)',
          borderColor: '#B22222',
          borderWidth: 2,
          fill: true,
          tension: 0.4,
        }],
      },
      options: { responsive: true, maintainAspectRatio: false },
    });
  }

  const projectsCanvas = document.getElementById('monthlyProjectsChart');
  if (projectsCanvas && !projectsCanvas.dataset.initialized) {
    projectsCanvas.dataset.initialized = 'true';
    new window.Chart(projectsCanvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Completed Projects',
          data: [5, 8, 6, 12, 10, 15],
          backgroundColor: '#B22222',
          borderRadius: 4,
        }],
      },
      options: { responsive: true, maintainAspectRatio: false },
    });
  }

  const techCanvas = document.getElementById('techUsageChart');
  if (techCanvas && !techCanvas.dataset.initialized) {
    techCanvas.dataset.initialized = 'true';
    new window.Chart(techCanvas.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: ['React', 'Node.js', 'Laravel', 'Vue.js', 'Other'],
        datasets: [{
          data: [35, 25, 20, 10, 10],
          backgroundColor: ['#61DAFB', '#339933', '#FF2D20', '#4FC08D', '#8B0000'],
          borderWidth: 0,
        }],
      },
      options: { responsive: true, maintainAspectRatio: false, cutout: '70%' },
    });
  }

  const clientsCanvas = document.getElementById('topClientsChart');
  if (clientsCanvas && !clientsCanvas.dataset.initialized) {
    clientsCanvas.dataset.initialized = 'true';
    new window.Chart(clientsCanvas.getContext('2d'), {
      type: 'line',
      data: {
        labels: ['Q1', 'Q2', 'Q3', 'Q4'],
        datasets: [
          { label: 'Acme Corp', data: [5000, 15000, 25000, 20000], borderColor: '#28a745', tension: 0.4 },
          { label: 'TechSolutions', data: [10000, 12000, 18000, 30000], borderColor: '#17a2b8', tension: 0.4 },
        ],
      },
      options: { responsive: true, maintainAspectRatio: false },
    });
  }
}

function wireAdminNav(container) {
  container.querySelectorAll('.admin-nav-link').forEach((link) => {
    if (link.dataset.wired) return;
    link.dataset.wired = 'true';
    link.addEventListener('click', (e) => {
      e.preventDefault();
      container.querySelectorAll('.admin-nav-link').forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
      container.querySelectorAll('.tab-pane').forEach((p) => p.classList.remove('active'));
      const targetId = link.getAttribute('data-target');
      const target = container.querySelector(`#${targetId}`);
      if (target) target.classList.add('active');
      const pageTitle = container.querySelector('#pageTitle');
      if (pageTitle) pageTitle.innerText = link.innerText.trim();
      if (targetId === 'analytics' || targetId === 'dashboard') {
        setTimeout(initAdminCharts, 100);
      }
    });
  });
}

export default function AdminDashboard() {
  const onLoaded = useCallback((container) => {
    wireAdminNav(container);
    initAdminCharts();
  }, []);

  useEffect(() => {
    document.title = 'Admin Dashboard - CODXCURE';
    if (!document.getElementById('chartjs-script')) {
      const script = document.createElement('script');
      script.id = 'chartjs-script';
      script.src = 'https://cdn.jsdelivr.net/npm/chart.js';
      script.onload = initAdminCharts;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <>
      <style>{`
        .tab-pane { display: none; }
        .tab-pane.active { display: block; animation: fadeIn 0.5s; }
        .chart-container { position: relative; height: 300px; width: 100%; }
      `}</style>
      <HtmlContent page="admin" onLoaded={onLoaded} />
    </>
  );
}
