import fs from 'fs';
import path from 'path';

const root = process.cwd();
const cfg = JSON.parse(fs.readFileSync(path.join(root,'site.config.json'),'utf8'));
const products = JSON.parse(fs.readFileSync(path.join(root,'products.json'),'utf8'));
const RATE = cfg.currency?.eurToUsd || 1.08;
const WA = cfg.contacts.whatsapp;
const TG = cfg.contacts.telegram;

function esc(s=''){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
function money(n){ return Number(n).toFixed(2); }
function getDiscount(slug){ const by=cfg.discounts?.bySlug||{}; if(typeof by[slug]==='number') return by[slug]; return cfg.discounts?.default ?? 35; }
function enrich(p){
  const discount=getDiscount(p.slug);
  const originalEur=p.priceEur;
  const finalEur=+(originalEur*(100-discount)/100).toFixed(2);
  const originalUsd=+(originalEur*RATE).toFixed(2);
  const finalUsd=+(finalEur*RATE).toFixed(2);
  return {...p,discount,originalEur,finalEur,originalUsd,finalUsd,finalUsdt:finalUsd};
}
const items=products.map(enrich);
function orderMessage(p){ return `Hello Automotive Software, I would like to buy: ${p.title}. Price: $${money(p.finalUsd)} USD / €${money(p.finalEur)} EUR / ${money(p.finalUsdt)} USDT. Please send me payment details and next steps.`; }
function head(title, desc, prefix=''){ return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${prefix}assets/css/style.css">
</head>`; }
function nav(active='', prefix=''){ return `
<header class="nav">
  <a class="brand" href="${prefix}index.html">
    <span class="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
    </span>
    <span class="brand-name">
      <strong>Automotive <span>Software</span></strong>
      <small>Professional automotive software solutions</small>
    </span>
  </a>
  <button class="menu-toggle" aria-label="Open menu" onclick="toggleMenu()">☰</button>
  <nav class="nav-links" id="navLinks">
    <a href="${prefix}index.html" class="${active==='home'?'active':''}">Home</a>
    <a href="${prefix}index.html#catalog" class="${active==='catalog'?'active':''}">Software</a>
    <a href="${prefix}index.html#how">How to buy</a>
    <a href="${prefix}index.html#contact">Contact</a>
    <a class="nav-cta" href="${WA}" target="_blank" rel="noopener">WhatsApp</a>
  </nav>
</header>`; }
function footer(prefix=''){ return `
<footer class="footer">
  <div class="footer-grid">
    <div>
      <div class="brand brand-footer">
        <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg></span>
        <span class="brand-name"><strong>Automotive <span>Software</span></strong><small>Professional automotive software solutions</small></span>
      </div>
      <p class="footer-text">Professional automotive software solutions for workshops, technicians, and ECU specialists. Remote installation and technical support available worldwide.</p>
      <div class="footer-contacts">
        <a class="pill pill-wa" href="${WA}" target="_blank" rel="noopener">WhatsApp</a>
        <a class="pill pill-tg" href="${TG}" target="_blank" rel="noopener">Telegram</a>
      </div>
    </div>
    <div>
      <h4>Quick links</h4>
      <ul>
        <li><a href="${prefix}index.html">Home</a></li>
        <li><a href="${prefix}index.html#catalog">Software</a></li>
        <li><a href="${prefix}index.html#how">How to buy</a></li>
        <li><a href="${prefix}index.html#contact">Contact</a></li>
      </ul>
    </div>
    <div>
      <h4>Support</h4>
      <ul>
        <li><a href="${WA}" target="_blank" rel="noopener">WhatsApp support</a></li>
        <li><a href="${TG}" target="_blank" rel="noopener">Telegram support</a></li>
        <li><a href="${prefix}index.html#services">Remote installation</a></li>
        <li><a href="${prefix}index.html#faq">FAQ</a></li>
      </ul>
    </div>
    <div>
      <h4>Legal</h4>
      <ul>
        <li><a href="${prefix}terms.html">Terms of Service</a></li>
        <li><a href="${prefix}privacy.html">Privacy Policy</a></li>
        <li><a href="${prefix}refund.html">Refund Policy</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© 2026 Automotive Software. All rights reserved.</span>
    <span>Payments: USDT (TRC20/ERC20) • Visa/Mastercard • PayPal (coming soon)</span>
  </div>
</footer>
<div class="float-contact">
  <a class="float-btn float-wa" href="${WA}" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp">
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.94 11.94 0 0 0 12.02 0C5.4 0 .02 5.38.02 12c0 2.12.55 4.18 1.6 6L0 24l6.16-1.58A11.95 11.95 0 0 0 12.02 24C18.64 24 24 18.62 24 12c0-3.2-1.25-6.2-3.48-8.52zM12.02 21.8c-1.86 0-3.68-.5-5.28-1.44l-.38-.22-3.66.94.98-3.56-.24-.38A9.77 9.77 0 0 1 2.22 12c0-5.4 4.4-9.8 9.8-9.8 2.62 0 5.08 1.02 6.92 2.88A9.74 9.74 0 0 1 21.82 12c0 5.4-4.4 9.8-9.8 9.8zm5.38-7.34c-.3-.14-1.74-.86-2.02-.96-.28-.1-.48-.14-.68.14-.2.3-.78.96-.96 1.16-.18.2-.36.22-.66.08-.3-.14-1.24-.46-2.36-1.46-.88-.78-1.46-1.74-1.64-2.04-.18-.3-.02-.46.14-.6.14-.14.3-.36.44-.54.14-.18.2-.3.3-.5.1-.2.04-.38-.02-.54-.06-.14-.68-1.64-.94-2.24-.24-.58-.5-.5-.68-.5h-.58c-.2 0-.54.08-.82.38-.28.3-1.08 1.06-1.08 2.58s1.1 2.98 1.26 3.18c.16.2 2.16 3.3 5.24 4.62.74.32 1.3.5 1.74.64.74.24 1.4.2 1.92.12.58-.08 1.74-.72 1.98-1.4.24-.68.24-1.28.16-1.4-.08-.12-.28-.2-.58-.34z"/></svg>
  </a>
  <a class="float-btn float-tg" href="${TG}" target="_blank" rel="noopener" aria-label="Telegram" title="Telegram">
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
  </a>
</div>
<script src="${prefix}assets/js/main.js"></script>`; }
function priceBlock(p){ return `
    <div class="price-block">
      <div class="price-main">
        <span class="price-now">$${money(p.finalUsd)} <small>USD</small></span>
        <span class="price-was">$${money(p.originalUsd)}</span>
        <span class="discount-badge">-${p.discount}%</span>
      </div>
      <div class="price-sub"><span>€${money(p.finalEur)} EUR</span><span class="dot">•</span><span>${money(p.finalUsdt)} USDT</span></div>
    </div>`; }
function priceBlockSmall(p){ return `
    <div class="price-block small">
      <div class="price-main">
        <span class="price-now">$${money(p.finalUsd)}</span>
        <span class="price-was">$${money(p.originalUsd)}</span>
        <span class="discount-badge">-${p.discount}%</span>
      </div>
      <div class="price-sub">€${money(p.finalEur)} EUR &nbsp;•&nbsp; ${money(p.finalUsdt)} USDT</div>
    </div>`; }
function productCard(p, prefix=''){
  const cardLinks = cfg.payments?.cardLinksBySlug || {};
  const cardLink = cardLinks[p.slug] || cfg.payments?.card || '';
  const payCardHref = cardLink || WA;
  return `
  <article class="card" data-title="${esc(p.title.toLowerCase())}" data-price="${p.finalUsd}" data-category="${esc((p.category||'').toLowerCase())}">
    <a class="card-media" href="${prefix}products/${p.slug}.html">
      <img src="${prefix}${p.image}" alt="${esc(p.imageAlt || p.title)}" loading="lazy">
      <span class="card-badge">-${p.discount}%</span>
    </a>
    <div class="card-body">
      <div class="card-tag">${esc(p.category || 'Software')}</div>
      <h3><a href="${prefix}products/${p.slug}.html">${esc(p.title)}</a></h3>
      <p class="card-desc">${esc(p.short)}</p>
      ${priceBlockSmall(p)}
      <div class="card-actions">
        <a class="btn btn-primary" href="${prefix}products/${p.slug}.html">View details</a>
        <a class="btn btn-ghost" href="${WA}" target="_blank" rel="noopener">Buy on WhatsApp</a>
        <a class="btn btn-secondary" href="${esc(payCardHref)}" target="_blank" rel="noopener">Pay by card</a>
      </div>
    </div>
  </article>`; }
function paymentBlock(p){
  const trc20 = cfg.payments?.usdt?.trc20 || 'YOUR_TRC20_USDT_ADDRESS_HERE';
  const erc20 = cfg.payments?.usdt?.erc20 || 'YOUR_ERC20_USDT_ADDRESS_HERE';
  const cardLinks = cfg.payments?.cardLinksBySlug || {};
  const cardLink = cardLinks[p.slug] || cfg.payments?.card || '';
  const paypal = cfg.payments?.paypal || '';
  const msg = esc(orderMessage(p));
  return `
  <section class="payment-panel" id="buy">
    <div class="section-head">
      <div>
        <div class="eyebrow">Payment options</div>
        <h2>Buy this product</h2>
        <p>Choose your preferred payment method. After payment, send your proof and product name on WhatsApp or Telegram for fast delivery and remote installation.</p>
      </div>
      <div class="order-total">
        <span>Order total</span>
        <strong>$${money(p.finalUsd)} <small>USD</small></strong>
        <div class="order-total-sub">€${money(p.finalEur)} EUR • ${money(p.finalUsdt)} USDT</div>
      </div>
    </div>
    <div class="payment-grid">
      <div class="pay-card">
        <div class="pay-card-head"><span class="pay-icon usdt">₮</span><div><h3>USDT (Crypto)</h3><p>Send USDT on TRC20 or ERC20 network.</p></div></div>
        <div class="wallet"><label>TRC20 address</label><div class="wallet-row"><code>${esc(trc20)}</code><button class="copy-btn" data-copy="${esc(trc20)}" onclick="copyText(this)">Copy</button></div></div>
        <div class="wallet"><label>ERC20 address</label><div class="wallet-row"><code>${esc(erc20)}</code><button class="copy-btn" data-copy="${esc(erc20)}" onclick="copyText(this)">Copy</button></div></div>
        <p class="pay-note">Amount to send: <strong>${money(p.finalUsdt)} USDT</strong>. After payment, share your transaction ID on WhatsApp or Telegram.</p>
      </div>
      <div class="pay-card">
        <div class="pay-card-head"><span class="pay-icon cardic">💳</span><div><h3>Visa / Mastercard</h3><p>Pay by card securely.</p></div></div>
        ${cardLink ? `<a class="btn btn-primary btn-full" href="${esc(cardLink)}" target="_blank" rel="noopener">Pay by card</a>` : `<a class="btn btn-primary btn-full" href="${WA}" target="_blank" rel="noopener">Pay by card via WhatsApp</a><p class="pay-note">Card payment is arranged manually for now. Click to contact us on WhatsApp and we will send you a secure card payment link or invoice.</p>`}
        <div class="or-line"><span>or</span></div>
        <a class="btn btn-secondary btn-full" href="${TG}" target="_blank" rel="noopener">Request card payment via Telegram</a>
      </div>
      <div class="pay-card">
        <div class="pay-card-head"><span class="pay-icon pp">P</span><div><h3>PayPal</h3><p>Pay with your PayPal account.</p></div></div>
        ${paypal ? `<a class="btn btn-primary btn-full" href="${esc(paypal)}" target="_blank" rel="noopener">Pay with PayPal</a>` : `<button class="btn btn-muted btn-full" disabled>PayPal — coming soon</button><p class="pay-note">PayPal will be available soon. For now, please use USDT or contact us for another option.</p>`}
        <div class="or-line"><span>quick contact</span></div>
        <div class="quick-contact">
          <a class="btn btn-wa btn-full" href="${WA}" target="_blank" rel="noopener">Order on WhatsApp</a>
          <a class="btn btn-tg btn-full" href="${TG}" target="_blank" rel="noopener">Order on Telegram</a>
        </div>
      </div>
    </div>
    <div class="order-box">
      <div>
        <h3>Quick order message</h3>
        <p>Copy this message and send it to us on WhatsApp or Telegram.</p>
      </div>
      <textarea id="orderMsg" class="order-msg" readonly>${msg}</textarea>
      <div class="order-box-actions">
        <button class="btn btn-secondary" onclick="copyOrderMsg()">Copy message</button>
        <a class="btn btn-wa" href="${WA}" target="_blank" rel="noopener">Open WhatsApp</a>
        <a class="btn btn-tg" href="${TG}" target="_blank" rel="noopener">Open Telegram</a>
      </div>
    </div>
  </section>`; }
function productPage(p){
  const compat = (p.compatibility||[]).length ? `<ul class="check-list">${p.compatibility.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>` : '<p class="muted">Contact us to confirm compatibility for your setup.</p>';
  const incl = (p.included||[]).length ? `<ul class="check-list">${p.included.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>` : '<ul class="check-list"><li>Remote installation</li></ul>';
  const desc = esc(p.description).replace(/\n/g,'<br>');
  const related = items.filter(x=>x.slug!==p.slug).slice(0,4);
  return `${head(`${p.title} | Automotive Software`, p.short, '../')}
<body>
${nav('catalog','../')}
<main class="page">
  <section class="breadcrumbs">
    <a href="../index.html">Home</a><span>/</span><a href="../index.html#catalog">Software</a><span>/</span><span>${esc(p.title)}</span>
  </section>
  <section class="product-hero">
    <div class="product-media">
      <img src="../${p.image}" alt="${esc(p.imageAlt || p.title)}">
    </div>
    <div class="product-info">
      <div class="eyebrow">${esc(p.category || 'Software')}</div>
      <h1>${esc(p.title)}</h1>
      <p class="lead">${esc(p.lead || p.short)}</p>
      ${priceBlock(p)}
      <div class="product-cta">
        <a class="btn btn-primary" href="#buy">Buy now</a>
        <a class="btn btn-wa" href="${WA}" target="_blank" rel="noopener">WhatsApp</a>
        <a class="btn btn-tg" href="${TG}" target="_blank" rel="noopener">Telegram</a>
      </div>
      <div class="trust-row">
        <span>✔ Remote installation</span>
        <span>✔ Tech support</span>
        <span>✔ TeamViewer / AnyDesk</span>
      </div>
    </div>
  </section>
  ${paymentBlock(p)}
  <section class="detail-section">
    <div class="detail-card detail-card-desc">
      <div class="eyebrow">Product details</div>
      <h2>Description</h2>
      <p class="detail-text">${desc}</p>
    </div>
    <div class="detail-grid">
      <div class="detail-card">
        <h2>Compatibility</h2>
        ${compat}
      </div>
      <div class="detail-card">
        <h2>What's included</h2>
        ${incl}
        <h3 class="subhead">Updates & support</h3>
        <p class="muted">${esc(p.updates || 'Support included.')}</p>
        ${p.version ? `<p class="muted"><strong>Version:</strong> ${esc(p.version)}</p>` : ''}
      </div>
    </div>
  </section>
  <section class="section">
    <div class="section-head row">
      <div>
        <div class="eyebrow">More software</div>
        <h2>You may also like</h2>
      </div>
      <a class="btn btn-secondary" href="../index.html#catalog">View all</a>
    </div>
    <div class="cards-grid">
      ${related.map(r=>productCard(r,'../')).join('\n')}
    </div>
  </section>
</main>
${footer('../')}
</body>
</html>`; }
function indexPage(){ const cards = items.map(p=>productCard(p,'')).join('\n'); return `${head('Automotive Software | Professional Automotive Software Solutions', 'Professional automotive software for ECU programming, diagnostics, IMMO, airbag, and more. Remote installation and tech support via TeamViewer or AnyDesk.')}
<body>
${nav('home','')}
<main>
  <section class="hero">
    <div class="hero-inner">
      <div class="hero-copy">
        <p class="eyebrow">Professional automotive software</p>
        <h1>Powerful tools for <span>automotive professionals</span></h1>
        <p class="hero-lead">IMMO OFF • Airbag • ECU programming • Diagnostic tools. Reliable software, clean workflow, and real technical support.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#catalog">Browse software</a>
          <a class="btn btn-secondary" href="#how">How to buy</a>
        </div>
        <div class="hero-trust">
          <div><strong>${items.length}+</strong><span>Software products</span></div>
          <div><strong>Remote</strong><span>Installation & support</span></div>
          <div><strong>Worldwide</strong><span>Service</span></div>
        </div>
      </div>
      <div class="hero-panel">
        <div class="hero-panel-card">
          <div class="panel-kicker">Featured service</div>
          <h2>Remote software installation & tech support</h2>
          <p>We install and configure your software remotely via <strong>TeamViewer</strong> or <strong>AnyDesk</strong>. Fast, safe, and professional.</p>
          <ul class="check-list light">
            <li>Remote installation on your PC</li>
            <li>Configuration and activation help</li>
            <li>Technical support after purchase</li>
          </ul>
          <div class="panel-actions">
            <a class="btn btn-wa" href="${WA}" target="_blank" rel="noopener">Chat on WhatsApp</a>
            <a class="btn btn-tg" href="${TG}" target="_blank" rel="noopener">Chat on Telegram</a>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section class="strip">
    <div class="strip-item"><span class="strip-icon">⚡</span><div><strong>Fast delivery</strong><p>Get access after payment confirmation</p></div></div>
    <div class="strip-item"><span class="strip-icon">🔒</span><div><strong>Secure payments</strong><p>USDT, Visa/Mastercard, PayPal (soon)</p></div></div>
    <div class="strip-item"><span class="strip-icon">🛠️</span><div><strong>Remote support</strong><p>Installation via TeamViewer / AnyDesk</p></div></div>
    <div class="strip-item"><span class="strip-icon">🌍</span><div><strong>Worldwide service</strong><p>Support for workshops and technicians</p></div></div>
  </section>
  <section class="section" id="catalog">
    <div class="section-head row">
      <div>
        <div class="eyebrow">Software catalog</div>
        <h2>Our software</h2>
        <p>Choose your software and start working like a professional. <strong>Special discounts applied</strong> (20%–35% off).</p>
      </div>
      <div class="catalog-meta"><span class="count-pill" id="productCount">${items.length} products</span></div>
    </div>
    <div class="catalog-tools">
      <input id="searchInput" class="search-input" type="search" placeholder="Search software..." oninput="filterProducts()">
      <select id="sortSelect" class="sort-select" onchange="sortProducts()">
        <option value="featured">Sort: Featured</option>
        <option value="price-low">Price: Low to high</option>
        <option value="price-high">Price: High to low</option>
        <option value="name">Name: A to Z</option>
      </select>
    </div>
    <div class="cards-grid" id="productsGrid">${cards}</div>
    <p id="noResults" class="no-results" style="display:none;">No products found. Try a different search.</p>
  </section>
  <section class="section alt" id="services">
    <div class="split">
      <div>
        <div class="eyebrow">Our service</div>
        <h2>Remote installation & technical support</h2>
        <p class="section-lead">We don't just sell software — we help you get it working. Our team provides remote installation and setup through TeamViewer or AnyDesk, so you can start using your tools with confidence.</p>
        <ul class="check-list">
          <li>Software installation and setup on your PC</li>
          <li>Remote assistance via TeamViewer or AnyDesk</li>
          <li>Activation and configuration guidance</li>
          <li>After-purchase technical support</li>
          <li>Help choosing the right software for your needs</li>
        </ul>
        <div class="inline-actions">
          <a class="btn btn-wa" href="${WA}" target="_blank" rel="noopener">Get support on WhatsApp</a>
          <a class="btn btn-tg" href="${TG}" target="_blank" rel="noopener">Get support on Telegram</a>
        </div>
      </div>
      <div class="service-cards">
        <div class="service-card"><div class="service-icon">💻</div><h3>Remote installation</h3><p>We connect via TeamViewer or AnyDesk and install the software for you.</p></div>
        <div class="service-card"><div class="service-icon">🧰</div><h3>Technical support</h3><p>Get help with setup, activation, and common issues.</p></div>
        <div class="service-card"><div class="service-icon">📦</div><h3>Digital delivery</h3><p>Fast access to your software after payment confirmation.</p></div>
        <div class="service-card"><div class="service-icon">🤝</div><h3>Professional guidance</h3><p>Honest advice to help you pick the right tool for your work.</p></div>
      </div>
    </div>
  </section>
  <section class="section" id="how">
    <div class="section-head center">
      <div class="eyebrow">Simple process</div>
      <h2>How to buy</h2>
      <p>Simple, fast, and secure. Get your software in a few easy steps.</p>
    </div>
    <div class="steps">
      <div class="step"><div class="step-num">1</div><h3>Choose your software</h3><p>Browse the catalog and open the product you need.</p></div>
      <div class="step"><div class="step-num">2</div><h3>Contact us or pay</h3><p>Pay with USDT (TRC20/ERC20) or contact us on WhatsApp/Telegram for card payment and assistance.</p></div>
      <div class="step"><div class="step-num">3</div><h3>Confirm payment</h3><p>Send your payment proof and product name. We confirm quickly.</p></div>
      <div class="step"><div class="step-num">4</div><h3>Receive & install</h3><p>Get your software and optional remote installation via TeamViewer or AnyDesk.</p></div>
    </div>
  </section>
  <section class="section alt" id="payments">
    <div class="section-head center">
      <div class="eyebrow">Payment methods</div>
      <h2>Flexible payment options</h2>
      <p>Choose the method that works best for you.</p>
    </div>
    <div class="payment-grid payment-grid-home">
      <div class="pay-card"><div class="pay-card-head"><span class="pay-icon usdt">₮</span><div><h3>USDT</h3><p>TRC20 & ERC20 supported</p></div></div><p class="muted">Fast crypto payment. Wallet addresses are shown on each product page at checkout.</p></div>
      <div class="pay-card"><div class="pay-card-head"><span class="pay-icon cardic">💳</span><div><h3>Visa / Mastercard</h3><p>Card payment available</p></div></div><p class="muted">Contact us on WhatsApp or Telegram and we'll provide a secure card payment option.</p></div>
      <div class="pay-card"><div class="pay-card-head"><span class="pay-icon pp">P</span><div><h3>PayPal</h3><p>Coming soon</p></div></div><p class="muted">PayPal will be available soon. In the meantime, use USDT or contact us for alternatives.</p></div>
    </div>
  </section>
  <section class="section" id="faq">
    <div class="section-head center">
      <div class="eyebrow">FAQ</div>
      <h2>Frequently asked questions</h2>
    </div>
    <div class="faq">
      <details class="faq-item"><summary>How do I receive the software?</summary><p>After your payment is confirmed, we send you the download/access details and guide you through installation. We can also install it remotely for you.</p></details>
      <details class="faq-item"><summary>Do you offer remote installation?</summary><p>Yes. We offer remote software installation and technical support via TeamViewer or AnyDesk.</p></details>
      <details class="faq-item"><summary>Which payment methods do you accept?</summary><p>We accept USDT (TRC20 and ERC20). Visa/Mastercard payment is available on request via WhatsApp/Telegram. PayPal will be available soon.</p></details>
      <details class="faq-item"><summary>How do I pay with USDT?</summary><p>Open the product page, copy the TRC20 or ERC20 wallet address, send the exact USDT amount, then contact us with your transaction ID and product name.</p></details>
      <details class="faq-item"><summary>Can you help me choose the right software?</summary><p>Yes. Contact us on WhatsApp or Telegram and tell us your vehicle/ECU/task. We'll recommend the right tool.</p></details>
    </div>
  </section>
  <section class="section contact-section" id="contact">
    <div class="contact-card">
      <div>
        <div class="eyebrow">Contact us</div>
        <h2>Need help or ready to order?</h2>
        <p>Message us on WhatsApp or Telegram. We respond quickly and can help you with product selection, payment, and remote installation.</p>
        <div class="contact-points">
          <div class="contact-point"><strong>WhatsApp:</strong> <a href="${WA}" target="_blank" rel="noopener">Open WhatsApp chat</a></div>
          <div class="contact-point"><strong>Telegram:</strong> <a href="${TG}" target="_blank" rel="noopener">@AutomotivesoftwareSolutions</a></div>
          <div class="contact-point"><strong>Service:</strong> Remote installation & tech support (TeamViewer / AnyDesk)</div>
        </div>
      </div>
      <div class="contact-actions">
        <a class="btn btn-wa btn-lg" href="${WA}" target="_blank" rel="noopener">Contact on WhatsApp</a>
        <a class="btn btn-tg btn-lg" href="${TG}" target="_blank" rel="noopener">Contact on Telegram</a>
        <p class="muted">Tip: include the product name and your preferred payment method for a faster response.</p>
      </div>
    </div>
  </section>
</main>
${footer('')}
</body>
</html>`; }
function simplePage(title, heading, bodyHtml){ return `${head(`${title} | Automotive Software`, title, '')}
<body>${nav('', '')}<main class="page legal-page"><section class="legal-card"><div class="eyebrow">Automotive Software</div><h1>${esc(heading)}</h1>${bodyHtml}</section></main>${footer('')}</body></html>`; }

for (const p of items){ fs.writeFileSync(path.join(root,'products',`${p.slug}.html`), productPage(p)); }
fs.writeFileSync(path.join(root,'index.html'), indexPage());
const terms = simplePage('Terms of Service','Terms of Service', `<p>By purchasing from Automotive Software, you agree to the following terms.</p><h2>Products & services</h2><p>We provide digital automotive software products and related remote installation/support services. Product details and compatibility are listed on each product page.</p><h2>Orders & payment</h2><p>Orders are confirmed after payment is received. Available payment methods are shown on our website (USDT TRC20/ERC20, card by arrangement, and PayPal when available).</p><h2>Delivery</h2><p>Digital products are delivered after payment confirmation via the contact method used for the order (WhatsApp/Telegram as agreed).</p><h2>Support</h2><p>We offer remote installation and technical support via TeamViewer or AnyDesk where applicable. Please contact us with your order details for assistance.</p><h2>Acceptable use</h2><p>You are responsible for using the software in compliance with applicable laws and regulations in your country or region.</p><h2>Contact</h2><p>For questions, contact us on <a href="${WA}" target="_blank" rel="noopener">WhatsApp</a> or <a href="${TG}" target="_blank" rel="noopener">Telegram</a>.</p>`);
const privacy = simplePage('Privacy Policy','Privacy Policy', `<p>We respect your privacy and keep your information confidential.</p><h2>Information we collect</h2><p>We may collect information you provide when contacting us or placing an order, such as your name, contact details, and order/payment information.</p><h2>How we use information</h2><p>We use your information to process orders, deliver products, provide support, and communicate with you about your purchase.</p><h2>Payments</h2><p>Payments may be handled through third-party providers or crypto networks depending on the method you choose. We do not store full card details on this website.</p><h2>Sharing</h2><p>We do not sell your personal information. We only share information when necessary to complete your order or provide support.</p><h2>Contact</h2><p>For privacy questions, contact us on <a href="${WA}" target="_blank" rel="noopener">WhatsApp</a> or <a href="${TG}" target="_blank" rel="noopener">Telegram</a>.</p>`);
const refund = simplePage('Refund Policy','Refund Policy', `<p>We want customers to be satisfied with their purchase. Please read this policy before ordering.</p><h2>Digital products</h2><p>Because our products are digital software, refunds are generally not available once the software has been delivered, downloaded, or activated.</p><h2>When a refund may be considered</h2><ul class="check-list"><li>You were charged but did not receive the product.</li><li>The product delivered is materially different from the description.</li><li>We cannot provide a working solution after reasonable support attempts.</li></ul><h2>Support first</h2><p>If you have an issue, contact us first. We offer remote installation and technical support via TeamViewer/AnyDesk and will do our best to resolve the problem.</p><h2>How to request help</h2><p>Contact us on <a href="${WA}" target="_blank" rel="noopener">WhatsApp</a> or <a href="${TG}" target="_blank" rel="noopener">Telegram</a> with your order details and issue.</p>`);
fs.writeFileSync(path.join(root,'terms.html'), terms);
fs.writeFileSync(path.join(root,'privacy.html'), privacy);
fs.writeFileSync(path.join(root,'refund.html'), refund);
console.log('ok');
