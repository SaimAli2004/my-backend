import { useCallback, useEffect } from 'react';
import HtmlContent from '../components/HtmlContent';
import api from '../utils/api';

function wireServiceForms(container) {
  container.querySelectorAll('.modal').forEach((modal) => {
    const title = modal.querySelector('.modal-title')?.textContent?.replace(' Service', '') || 'Service';
    const form = modal.querySelector('form');
    const btn = modal.querySelector('button.btn-primary.w-100');
    if (!form || !btn || btn.dataset.wired) return;

    btn.dataset.wired = 'true';
    btn.type = 'button';
    btn.addEventListener('click', async () => {
      const inputs = form.querySelectorAll('input, textarea');
      const name = inputs[0]?.value?.trim();
      const email = inputs[1]?.value?.trim();
      const message = inputs[2]?.value?.trim();

      if (!name || !email || !message) {
        btn.textContent = 'Fill all fields';
        setTimeout(() => { btn.textContent = 'Submit Request'; }, 2000);
        return;
      }

      btn.textContent = 'Sending...';
      btn.disabled = true;
      try {
        await api.post('/requests', { serviceName: title, name, email, message });
        btn.textContent = 'Request Sent!';
        btn.classList.replace('btn-primary', 'btn-success');
        form.reset();
        setTimeout(() => {
          btn.textContent = 'Submit Request';
          btn.classList.replace('btn-success', 'btn-primary');
          btn.disabled = false;
        }, 2500);
      } catch {
        btn.textContent = 'Try Again';
        btn.disabled = false;
      }
    });
  });
}

export default function Services() {
  const onLoaded = useCallback((container) => {
    wireServiceForms(container);
  }, []);

  useEffect(() => {
    document.title = 'Services - CODXCURE';
  }, []);

  return <HtmlContent page="services" onLoaded={onLoaded} />;
}
