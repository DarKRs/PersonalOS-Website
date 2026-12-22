import { mkdir, writeFile } from 'node:fs/promises';
import en from './en.mjs';
import ru from './ru.mjs';

const docs = new URL('../docs/', import.meta.url);
const configuredUrl = new URL(process.env.PERSONAL_OS_SITE_URL || 'https://darkrs.github.io/PersonalOS-Website/');
if (!configuredUrl.pathname.endsWith('/')) configuredUrl.pathname += '/';
const websiteRepo = 'https://github.com/DarKRs/PersonalOS-Website';
const pages = { home: '', privacy: 'privacy/', contact: 'contact/' };
const glyphs = { tasks: '✓', journal: '✎', paper: '▤', calendar: '▦', chat: '…', git: '⇄' };

function route(language, page) {
  return (language === 'ru' ? 'ru/' : '') + pages[page];
}

function relative(language, page, target) {
  const depth = route(language, page).split('/').filter(Boolean).length;
  return (depth ? '../'.repeat(depth) : './') + target;
}

function absolute(language, page) {
  return new URL(route(language, page), configuredUrl).href;
}

function escapeAttribute(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}

function shell(locale, page, content) {
  const { lang, labels } = locale;
  const path = target => relative(lang, page, target);
  const link = key => path(route(lang, key));
  const title = page === 'home' ? 'Personal OS · ' + locale.home.eyebrow : locale[page].title + ' · Personal OS';
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeAttribute(locale[page].description)}">
  <meta name="theme-color" content="#f6f3ee">
  <title>${title}</title>
  <link rel="canonical" href="${absolute(lang, page)}">
  <link rel="alternate" hreflang="en" href="${absolute('en', page)}">
  <link rel="alternate" hreflang="ru" href="${absolute('ru', page)}">
  <link rel="alternate" hreflang="x-default" href="${absolute('en', page)}">
  <link rel="icon" href="${path('assets/mark.png')}" type="image/png">
  <link rel="stylesheet" href="${path('assets/site.css')}">
</head>
<body>
  <a class="skip" href="#main">${labels.skip}</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="${link('home')}"><img src="${path('assets/mark.png')}" width="34" height="34" alt="">Personal OS</a>
      <nav class="navigation" aria-label="${labels.navigation}">
        ${Object.keys(pages).map(key => `<a href="${link(key)}"${key === page ? ' aria-current="page"' : ''}>${labels[key]}</a>`).join('\n        ')}
      </nav>
      <nav class="language" aria-label="${labels.language}">
        ${['en', 'ru'].map(language => `<a href="${path(route(language, page))}" lang="${language}" hreflang="${language}" aria-label="${language === 'en' ? 'English' : 'Русский'}"${lang === language ? ' aria-current="true"' : ''}>${language.toUpperCase()}</a>`).join('\n        ')}
      </nav>
    </div>
  </header>
  <main id="main">
    ${content}
  </main>
  <footer class="site-footer">
    <div class="wrap footer-inner">
      <a class="brand" href="${link('home')}"><img src="${path('assets/mark.png')}" width="27" height="27" alt="">Personal OS</a>
      <div class="footer-links">
        <a href="${link('privacy')}">${labels.privacy}</a>
        <a href="${link('contact')}">${labels.contact}</a>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}

function demoView(demo, logo) {
  return `<figure class="demo">
        <div class="demo-app" aria-hidden="true">
          <div class="demo-bar">
            <span class="demo-brand"><img src="${logo}" width="20" height="20" alt=""> Personal OS</span>
            <span class="demo-date">${demo.date}</span>
          </div>
          <div class="demo-body">
            <div class="demo-sidebar">
              <span class="demo-sidebar-active">⌂</span><span>✓</span><span>▤</span><span>✎</span>
            </div>
            <div class="demo-desk">
              <div class="demo-heading">${demo.title}</div>
              <div class="demo-list">
                <div class="demo-list-title">${demo.section}</div>
                ${demo.rows.map(([label, time]) => `<div class="demo-row"><i></i><span>${label}</span><small>${time}</small></div>`).join('\n                ')}
              </div>
              <div class="demo-notes">
                <div class="demo-journal"><span>✎</span><strong>${demo.journal}</strong><small>${demo.journalNote}</small></div>
                <div class="demo-paper"><span>▤</span><strong>${demo.paper}</strong><small>${demo.paperNote}</small></div>
              </div>
            </div>
          </div>
        </div>
        <figcaption>${demo.caption}</figcaption>
      </figure>`;
}

function cards(items) {
  return items.map(([type, title, copy]) => `<article class="card ${type}">
          <span class="icon" aria-hidden="true">${glyphs[type]}</span>
          <h3>${title}</h3>
          <p>${copy}</p>
        </article>`).join('\n        ');
}

function home(locale) {
  const { lang, labels, home } = locale;
  const privacy = relative(lang, 'home', route(lang, 'privacy'));
  return `<section class="wrap hero">
      <div class="hero-copy">
        <p class="eyebrow">${home.eyebrow}</p>
        <h1>${home.title[0]} <em>${home.title[1]}</em></h1>
        <p class="hero-intro">${home.intro}</p>
        <div class="hero-actions">
          <a class="button" href="#features">${home.action} <span aria-hidden="true">↓</span></a>
          <a class="text-link" href="${privacy}">${labels.privacy} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      ${demoView(home.demo, relative(lang, 'home', 'assets/mark.png'))}
    </section>
    <section class="wrap section" id="features">
      <h2>${home.featuresTitle}</h2>
      <div class="cards">
        ${cards(home.features)}
      </div>
    </section>
    <section class="wrap section integrations">
      <h2>${home.integrationsTitle}</h2>
      <div class="cards">
        ${cards(home.integrations)}
      </div>
    </section>
    <aside class="wrap privacy-callout">
      <div><h2>${home.privacyTitle}</h2><p>${home.privacyCopy}</p></div>
      <a class="button outline" href="${privacy}">${labels.privacy} <span aria-hidden="true">↗</span></a>
    </aside>`;
}

function privacy({ privacy }) {
  return `<article class="wrap legal">
      <header class="page-intro">
        <h1>${privacy.title}</h1>
        <p>${privacy.intro}</p>
        <p class="modified"><time datetime="2026-12-22">${privacy.updated}</time></p>
      </header>
      <div class="legal-layout">
        <nav class="contents" aria-label="${privacy.contents}">
          <h2>${privacy.contents}</h2>
          <ul>
            ${privacy.sections.map(([id, title]) => `<li><a href="#${id}">${title}</a></li>`).join('\n            ')}
          </ul>
        </nav>
        <div class="legal-text">
          ${privacy.sections.map(([id, title, paragraphs]) => `<section id="${id}">
            <h2>${title}</h2>
            ${paragraphs.map(text => `<p>${text}</p>`).join('\n            ')}
          </section>`).join('\n          ')}
        </div>
      </div>
    </article>`;
}

function contact({ contact }) {
  return `<div class="wrap contact">
      <header class="page-intro">
        <h1>${contact.title}</h1>
        <p>${contact.intro}</p>
      </header>
      <div class="contact-grid">
        <section class="card">
          <h2>${contact.maintainer}</h2>
          <p>DarKRs · Personal OS</p>
          <a class="text-link" href="https://github.com/DarKRs">${contact.profile} <span aria-hidden="true">↗</span></a>
        </section>
        <section class="card">
          <h2>${contact.support}</h2>
          <p>${contact.supportText}</p>
          <a class="text-link" href="${websiteRepo}/issues">${contact.issues} <span aria-hidden="true">↗</span></a>
        </section>
      </div>
      <p class="contact-note">${contact.note}</p>
    </div>`;
}

const templates = { home, privacy, contact };
for (const locale of [en, ru]) {
  for (const [page, render] of Object.entries(templates)) {
    const directory = new URL(route(locale.lang, page), docs);
    await mkdir(directory, { recursive: true });
    await writeFile(new URL('index.html', directory), shell(locale, page, render(locale)), 'utf8');
  }
}
