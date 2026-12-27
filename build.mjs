// Builds the website into dist/. Run: node build.mjs
import { rmSync, mkdirSync, writeFileSync, copyFileSync, cpSync } from 'node:fs';
import c from './content/config.mjs';
import en from './content/en.mjs';
import tr from './content/tr.mjs';
import legal from './content/legal.mjs';

const langs = { en, tr };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const todos = new Set();
const ph = (v, label) => v ? esc(v) : (todos.add(label), `<mark class="todo">[${esc(label)}]</mark>`);
const paras = list => list.map(p => p.startsWith('> ') ? `<blockquote><p>${esc(p.slice(2))}</p></blockquote>` : `<p>${esc(p)}</p>`).join('\n');

/* ---------- drawings ---------- */
// Outlined artwork, so the lettering looks the same on every device.
const logo = prefix => `<img class="logo" src="${prefix}images/logo.svg" width="447" height="102" alt="${esc(c.siteName)}, ${esc(c.ownerName)}">`;


const dots = [[52, 372], [298, 160], [396, 196], [278, 228], [320, 257], [320, 303], [280, 402], [438, 536], [320, 72]];
const figure = t => `<svg class="figure" viewBox="0 0 560 620" role="img" aria-label="${esc(t.points.alt)}">
<path class="body" d="M282 290v62c0 20-14 30-40 38l-58 19c-40 14-58 42-62 86l-10 125h416l-10-125c-4-44-22-72-62-86l-58-19c-26-8-40-18-40-38v-62z"/>
<path class="skin" d="M282 290v62c0 20-14 30-40 38l-20 7c14 52 50 80 98 80s84-28 98-80l-20-7c-26-8-40-18-40-38v-62z"/>
<path class="line" d="M444 620l-6-112M262 408c18 2 34 7 46 15M378 408c-18 2-34 7-46 15"/>
<path class="hair" d="M320 46c-76 0-120 54-120 132 0 60 8 100 26 126h188c18-26 26-66 26-126 0-78-44-132-120-132z"/>
<path class="face" d="M320 84c-60 0-94 38-94 100 0 78 40 146 94 146s94-68 94-146c0-62-34-100-94-100z"/>
<path class="line" d="M260 166c12-9 28-10 42-5M380 166c-12-9-28-10-42-5M260 200c10 8 28 8 38 0M342 200c10 8 28 8 38 0M320 200c-2 14-8 26-8 32 0 5 5 6 10 6M300 276c13 8 27 8 40 0"/>
<path class="sleeve" d="M50 446h96l14 174H34z"/>
<path class="hand" d="M56 452V330c0-4-6-46-8-62-2-13 15-16 18-3l10 48-4-78c0-14 19-15 21-1l8 74 4-84c1-13 20-13 20 1l-1 86 14-64c3-13 21-10 19 4l-12 90c10-10 18-22 26-30 10-9 23 1 16 13-14 24-32 52-48 70v58z"/>
${dots.map(([x, y], i) => `<g class="point"><circle cx="${x}" cy="${y}" r="13"/><text x="${x}" y="${y + 5}">${i + 1}</text></g>`).join('')}</svg>`;

/* ---------- shared pieces ---------- */
const head = (lang, title, desc, prefix, alt = '') => `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#f8f1e6">
<link rel="icon" href="${prefix}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${prefix}style.css">
${alt}</head>`;

const insta = () => c.instagram ? `<a href="https://www.instagram.com/${esc(c.instagram)}/" rel="me noopener" class="insta" aria-label="Instagram: @${esc(c.instagram)}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.4"/><circle class="dot" cx="17.4" cy="6.6" r="1.3"/></svg></a>` : '';
const eftLogo = '<img class="eft-logo" src="../images/eft-international.png" width="278" height="175" alt="EFT International">';
const invite = t => `<section class="invite"><div class="wrap"><h2>${esc(t.invite.title)}</h2><div><p>${esc(t.invite.text)}</p><a class="button dark" href="${t.pages.contact}?topic=intro">${esc(t.invite.cta)}</a></div></div></section>`;

// Title, text and picture shown when a link is shared (WhatsApp, Facebook, LinkedIn ...).
const share = (t, o, key, base) => Object.entries({
  'og:type': key === 'post' ? 'article' : 'website', 'og:site_name': c.siteName, 'og:title': t.meta[key][0], 'og:description': t.meta[key][1],
  'og:url': `${base}/${t.code}/${t.pages[key]}`, 'og:locale': t.locale, 'og:locale:alternate': o.locale,
  'og:image': `${base}/images/share.jpg`, 'og:image:width': 1200, 'og:image:height': 630, 'og:image:alt': t.shareAlt,
}).map(([k, v]) => `<meta property="${k}" content="${esc(v)}">\n`).join('') + '<meta name="twitter:card" content="summary_large_image">\n';

function page(t, key, main) {
  const o = langs[t.other];
  const [title, desc] = t.meta[key];
  const base = c.siteUrl.replace(/\/$/, '');
  const alt = base ? `<link rel="canonical" href="${base}/${t.code}/${t.pages[key]}">\n` + [t, o].map(l => `<link rel="alternate" hreflang="${l.code}" href="${base}/${l.code}/${l.pages[key]}">\n`).join('') + share(t, o, key, base) : '';
  const current = key === 'post' ? 'blog' : key;
  const n = t.newsletter;
  return `${head(t.code, key === 'home' ? `${c.siteName}: ${title}` : `${title} | ${c.siteName}`, desc, '../', alt)}
<body>
<a class="skip" href="#main">${esc(t.skip)}</a>
<header class="top"><div class="wrap">
<a class="brand" href="index.html">${logo('../')}</a>
<nav>${Object.entries(t.nav).map(([k, v]) => `<a href="${t.pages[k]}"${k === current ? ' aria-current="page"' : ''}>${esc(v)}</a>`).join('')}</nav>
<a class="lang" lang="${o.code}" hreflang="${o.code}" href="../${o.code}/${o.pages[key]}">${t.otherLabel}</a>
</div></header>
<main id="main">
${main}
</main>
<footer>
<section class="news"><div class="wrap">
<div><h2>${esc(n.title)}</h2><p>${esc(n.text)}</p></div>
<form data-form="newsletter" action="${esc(c.newsletterEndpoint)}" method="post" data-off="${esc(n.off)}" data-sent="${esc(n.sent)}" data-fail="${esc(n.fail)}">
<p class="trap" aria-hidden="true"><label>Website <input name="_gotcha" tabindex="-1" autocomplete="off"></label></p>
<label for="news-email">${esc(n.email)}</label>
<div class="inline"><input id="news-email" name="${esc(c.newsletterEmailField)}" type="email" autocomplete="email" required><button class="button">${esc(n.cta)}</button></div>
<p class="note">${esc(n.note)} <a href="${t.pages.legal}#privacy">${esc(n.noteLink)}</a>.</p>
<p class="status" role="status"></p>
</form></div></section>
<div class="wrap foot">
<p class="disclaimer"><strong>${esc(t.disclaimer[0])}:</strong> ${esc(t.disclaimer[1])}</p>
<p class="legal-link"><span>© ${esc(c.siteName)}</span>${insta()}<a href="${t.pages.legal}">${esc(t.legalLink)}</a><a lang="de" hreflang="de" href="../de/impressum.html">Deutsch: Impressum & Datenschutz</a></p>
</div>
</footer>
<script src="../site.js" defer></script>${key === 'services' ? '\n<script src="../next-session.js" defer></script>' : ''}
</body>
</html>`;
}

/* ---------- pages ---------- */
const pages = {
  home: t => `<section class="hero"><img src="../images/landscape.jpg" width="1495" height="672" alt="" fetchpriority="high"><div class="wrap"><div class="hero-text"><h1>${esc(t.hero.title)}</h1><p>${esc(t.hero.text)}</p><p class="actions"><a class="button" href="${t.pages.contact}?topic=intro">${esc(t.hero.cta)}</a></p></div></div></section>
<section class="what wrap" id="eft"><div class="prose"><h2>${esc(t.what.title)}</h2>${paras(t.what.body)}</div>
<div class="points">${figure(t)}<div><h3>${esc(t.points.title)}</h3><ol>${t.points.list.map(p => `<li>${esc(p)}</li>`).join('')}</ol></div></div></section>
<section class="help"><div class="wrap"><div class="help-intro"><h2>${esc(t.help.title)}</h2>${paras(t.help.body)}</div>${eftLogo}
<dl>${t.help.areas.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></div></section>
${invite(t)}`,
  about: t => `<div class="wrap about"><figure class="portrait"><img src="../images/guler-hirsch.jpg" width="1100" height="1100" alt="${esc(c.ownerName)}"></figure>
<div class="prose"><h1>${esc(t.about.title)}</h1>${paras(t.about.intro)}<h2>${esc(t.about.storyTitle)}</h2>${paras(t.about.story)}</div></div>${invite(t)}`,
  services: t => `<div class="wrap services"><div class="lead"><h1>${esc(t.services.title)}</h1><div>${paras(t.services.body)}</div></div>
<ul class="offers">${t.services.offers.map(o => `<li><div><h2>${esc(o.name)}</h2>${o.detail ? `<p>${esc(o.detail)}</p>` : ''}${o.saving ? `<p class="saving">${esc(o.saving)}</p>` : ''}</div><p class="price">${esc(o.price)}</p><a class="more" href="${t.pages.contact}?topic=${o.topic}">${esc(o.cta)}</a></li>`).join('')}</ul></div>
<section class="steps wrap"><h2>${esc(t.services.steps.title)}</h2><ol>${t.services.steps.list.map(([a, b]) => `<li><h3>${esc(a)}</h3><p>${esc(b)}</p></li>`).join('')}</ol></section>
<section class="group"><div class="wrap"><h2>${esc(t.services.group.title)}</h2><div><p>${esc(t.services.group.text)}</p><p class="when"><strong>${esc(t.services.group.when)}</strong><span data-next-session hidden><br>${esc(t.services.group.next)} <time></time></span></p><a class="button" href="${t.pages.contact}?topic=group">${esc(t.services.group.cta)}</a></div></div></section>
<section class="faq wrap"><h2>${esc(t.services.faq.title)}</h2><dl>${t.services.faq.list.map(([q, a]) => `<div><dt>${esc(q)}</dt><dd>${esc(a)}</dd></div>`).join('')}</dl></section>`,
  blog: t => `<div class="wrap bloglist"><h1>${esc(t.blog.title)}</h1><article><h2><a href="${t.pages.post}">${esc(t.post.title)}</a></h2><p>${esc(t.post.body[0])}</p><a class="more" href="${t.pages.post}">${esc(t.blog.read)}</a></article></div>`,
  post: t => `<article class="wrap prose post"><p><a class="more" href="${t.pages.blog}">${esc(t.blog.back)}</a></p><h1>${esc(t.post.title)}</h1>${paras(t.post.body)}</article>${invite(t)}`,
  contact: t => { const k = t.contact; return `<div class="wrap contact"><div><h1>${esc(k.title)}</h1><p class="big">${esc(k.text)}</p>${c.email ? `<p>${esc(k.direct)}<br><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>` : ''}${c.instagram ? `<p>${esc(k.insta)}<br>${insta()}</p>` : ''}</div>
<form data-form="contact" action="${esc(c.formEndpoint)}" method="post" data-mail="${esc(c.email)}" data-off="${esc(k.off)}" data-mailmsg="${esc(k.mail)}" data-sent="${esc(k.sent)}" data-fail="${esc(k.fail)}">
<p class="trap" aria-hidden="true"><label>Website <input name="_gotcha" tabindex="-1" autocomplete="off"></label></p>
<label for="name">${esc(k.name)}</label><input id="name" name="name" autocomplete="name" required>
<label for="email">${esc(k.email)}</label><input id="email" name="email" type="email" autocomplete="email" required>
<label for="topic">${esc(k.topic)}</label><select id="topic" name="topic">${Object.entries(k.topics).map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('')}</select>
<label for="message">${esc(k.message)}</label><textarea id="message" name="message" rows="6" required aria-describedby="health"></textarea>
<p class="note" id="health">${esc(k.health)}</p>
<button class="button">${esc(c.formEndpoint ? k.cta : k.ctaMail)}</button>
<p class="note">${esc(k.note)} <a href="${t.pages.legal}#privacy">${esc(k.noteLink)}</a>.</p>
<p class="status" role="status"></p></form></div>`; },
  legal: t => legalBody(t.code),
};
function legalBody(code) {
  const l = legal[code](c, ph);
  const part = (id, [title, items]) => `<section id="${id}"><h2>${esc(title)}</h2>${items.map(([h, b]) => `<h3>${esc(h)}</h3>${b}`).join('\n')}</section>`;
  return `<div class="wrap prose legal"><h1>${esc(l.title)}</h1>${part('impressum', l.impressum)}${part('privacy', l.privacy)}</div>`;
}

/* ---------- write ---------- */
rmSync('dist', { recursive: true, force: true });
for (const d of ['en', 'tr', 'de']) mkdirSync(`dist/${d}`, { recursive: true });
for (const t of Object.values(langs)) for (const key of Object.keys(t.pages)) writeFileSync(`dist/${t.code}/${t.pages[key]}`, page(t, key, pages[key](t)));
// The former EFT page is now the home page; keep its old address working.
for (const l of ['en', 'tr']) writeFileSync(`dist/${l}/eft.html`, `<!DOCTYPE html><html lang="${l}"><meta charset="utf-8"><title>${esc(c.siteName)}</title><meta http-equiv="refresh" content="0; url=index.html#eft"><a href="index.html#eft">${esc(c.siteName)}</a></html>`);
writeFileSync('dist/de/impressum.html', `${head('de', `Impressum & Datenschutz | ${c.siteName}`, 'Impressum und Datenschutzerklärung.', '../')}
<body><header class="top"><div class="wrap"><a class="brand" href="../en/index.html">${logo('../')}</a><nav><a lang="en" href="../en/index.html">English</a><a lang="tr" href="../tr/index.html">Türkçe</a></nav></div></header><main id="main">${legalBody('de')}</main></body></html>`);
writeFileSync('dist/index.html', `${head('en', c.siteName, en.meta.home[1], '', c.siteUrl ? share(en, tr, 'home', c.siteUrl.replace(/\/$/, '')) : '')}
<body class="choose"><script>location.replace((navigator.language||'').toLowerCase().startsWith('tr')?'tr/index.html':'en/index.html')</script>
<main><h1>${logo('')}</h1><p><a href="en/index.html">English</a> <a lang="tr" href="tr/index.html">Türkçe</a></p></main></body></html>`);
// Page list for search engines.
if (c.siteUrl) {
  const base = c.siteUrl.replace(/\/$/, '');
  const urls = Object.values(langs).flatMap(t => Object.keys(t.pages).map(key => `<url><loc>${base}/${t.code}/${t.pages[key]}</loc>${[t, langs[t.other]].map(l => `<xhtml:link rel="alternate" hreflang="${l.code}" href="${base}/${l.code}/${l.pages[key]}"/>`).join('')}</url>`));
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
  writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
}
copyFileSync('src/favicon.svg', 'dist/favicon.svg');
for (const f of ['style.css', 'site.js', 'next-session.js']) copyFileSync(`src/${f}`, `dist/${f}`);
cpSync('src/images', 'dist/images', { recursive: true });
console.log(`Built dist/. Placeholders still on the site (in all languages):\n${[...todos].map(x => ' - ' + x).join('\n') || ' nothing'}`);
