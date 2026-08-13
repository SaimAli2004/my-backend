import { useCallback, useEffect } from 'react';
import HtmlContent from '../components/HtmlContent';
import api from '../utils/api';

function wireContactForm(container) {
  const form = container.querySelector('form');
  if (!form || form.dataset.wired) return;

  form.dataset.wired = 'true';
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const inputs = form.querySelectorAll('input, textarea');
    const submitBtn = form.querySelector('button[type="submit"]');
    const payload = {
      name: inputs[0]?.value?.trim(),
      email: inputs[1]?.value?.trim(),
      phone: inputs[2]?.value?.trim(),
      company: inputs[3]?.value?.trim(),
      subject: inputs[4]?.value?.trim(),
      message: inputs[5]?.value?.trim(),
    };

    if (!payload.name || !payload.email || !payload.subject || !payload.message) return;

    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    try {
      await api.post('/contact', payload);
      submitBtn.textContent = 'Message Sent!';
      submitBtn.classList.replace('btn-primary', 'btn-success');
      form.reset();
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.classList.replace('btn-success', 'btn-primary');
        submitBtn.disabled = false;
      }, 2500);
    } catch {
      submitBtn.textContent = 'Try Again';
      submitBtn.disabled = false;
    }
  });
}

export default function Contact() {
  const onLoaded = useCallback((container) => {
    wireContactForm(container);
  }, []);

  useEffect(() => {
    document.title = 'Contact Us - CODXCURE';
  }, []);

  return <HtmlContent page="contact" onLoaded={onLoaded} />;
}
