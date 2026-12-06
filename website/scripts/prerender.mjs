import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';

// Render the actual React components so crawlers and visitors receive the same content.
const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
});
try {
  const template = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
  const serviceTemplate = await readFile(new URL('../dist/roofers.html', import.meta.url), 'utf8');
  for (const [file, component, page] of [
    ['index.html', '/src/App.jsx', 'home'],
    ['roofers.html', '/src/RoofingApp.jsx', 'roofers'],
    ['samantha-demo.html', '/src/SamanthaDemo.jsx', 'demo'],
  ]) {
    const { default: Component } = await server.ssrLoadModule(component);
    const markup = renderToString(React.createElement(Component));
    const path = new URL(`../dist/${file}`, import.meta.url);
    let html = page === 'demo' ? template : await readFile(path, 'utf8');
    if (page === 'demo') html = html.replace(/<title>.*?<\/title>/, '<title>Interactive Samantha Demo | MidSize AI</title>').replace('https://www.midsizeai.com/" />', 'https://www.midsizeai.com/samantha-demo" />');
    const placeholder = '<div id="root"></div>';
    if (!html.includes(placeholder)) throw new Error(`Missing root placeholder in ${file}`);
    await writeFile(path, html.replace(placeholder, () => `<div id="root" data-prerender="${page}">${markup}</div>`));
    console.log(`Prerendered ${file}: ${markup.length} characters`);
  }
  // Serve the actual offer to crawlers and visitors before JavaScript runs.
  const servicePath = '/services/pay-per-lead-for-roofers';
  const { default: ServicePage, serviceFunnels } = await server.ssrLoadModule('/src/RooferServiceFunnel.jsx');
  const service = serviceFunnels[servicePath];
  const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  const title = `${service.eyebrow.replace(/\b\w/g, (char) => char.toUpperCase())} | MidSize AI`;
  const markup = renderToString(React.createElement(ServicePage, { path: servicePath }));
  const schema = { '@context': 'https://schema.org', '@type': 'Service', name: service.title, description: service.description, url: service.canonical, provider: { '@type': 'Organization', name: 'MidSize AI', url: 'https://www.midsizeai.com/' } };
  const html = serviceTemplate
    .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, () => `<meta name="description" content="${escape(service.description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, () => `<link rel="canonical" href="${service.canonical}" />`)
    .replace(/<meta property="og:(title|description|url)" content="[^"]*" \/>/g, (tag, key) => `<meta property="og:${key}" content="${escape({ title, description: service.description, url: service.canonical }[key])}" />`)
    .replace(/<script type="application\/ld\+json">.*?<\/script>/s, () => `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-prerender="ppl">${markup}</div>`);
  await writeFile(new URL('../dist/pay-per-lead-for-roofers.html', import.meta.url), html);
  console.log(`Prerendered pay-per-lead-for-roofers.html: ${markup.length} characters`);
} finally {
  await server.close();
}
