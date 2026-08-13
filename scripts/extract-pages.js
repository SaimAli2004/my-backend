const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const outDir = path.join(root, 'client', 'public', 'content');

const pages = [
  { file: 'index.html', out: 'home.html' },
  { file: 'about.html', out: 'about.html' },
  { file: 'services.html', out: 'services.html' },
  { file: 'contact.html', out: 'contact.html' },
  { file: 'portfolio.html', out: 'portfolio.html' },
  { file: 'admin.html', out: 'admin.html' },
];

function extractBodyContent(html, file) {
  const navEnd = html.indexOf('</nav>');
  const footerStart = html.indexOf('<footer');
  const adminStart = html.indexOf('<div class="admin-layout">');

  if (adminStart !== -1) {
    const scriptStart = html.lastIndexOf('<script src="https://cdn.jsdelivr.net/npm/bootstrap');
    return html.slice(adminStart, scriptStart > adminStart ? scriptStart : undefined).trim();
  }

  if (file === 'services.html') {
    const modalStart = html.indexOf('<!-- Modal for');
    const scriptStart = html.indexOf('<script src="https://cdn.jsdelivr.net/npm/bootstrap');
    const mainContent = html.slice(navEnd + 6, footerStart).trim();
    const modals = modalStart !== -1 ? html.slice(modalStart, scriptStart).trim() : '';
    return `${mainContent}\n\n${modals}`.trim();
  }

  if (navEnd === -1 || footerStart === -1) {
    throw new Error(`Could not find nav/footer boundaries in ${file}`);
  }

  return html.slice(navEnd + 6, footerStart).trim();
}

function fixPaths(content) {
  return content
    .replace(/href="index\.html"/g, 'href="/"')
    .replace(/href="about\.html"/g, 'href="/about"')
    .replace(/href="services\.html"/g, 'href="/services"')
    .replace(/href="portfolio\.html"/g, 'href="/portfolio"')
    .replace(/href="contact\.html"/g, 'href="/contact"')
    .replace(/src="assets\//g, 'src="/assets/');
}

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

pages.forEach(({ file, out }) => {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  const content = fixPaths(extractBodyContent(html, file));
  fs.writeFileSync(path.join(outDir, out), content, 'utf8');
  console.log(`Extracted ${file} -> content/${out}`);
});
