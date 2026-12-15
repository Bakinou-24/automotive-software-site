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
function orderMessage(p){ return `Hello Automotive Software, I would like to buy: ${p.title}. Please send me payment details and next steps.`; }
function head(title, desc, prefix=''){ return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="icon" type="image/png" sizes="32x32" href="${prefix}assets/images/favicon-32.png">
  <link rel="icon" type="image/png" sizes="192x192" href="${prefix}assets/images/favicon-192.png">
  <link rel="apple-touch-icon" sizes="180x180" href="${prefix}assets/images/apple-touch-icon.png">
  <meta property="og:image" content="https://automotive-software-site.pages.dev/assets/images/logo.jpg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${prefix}assets/css/style.css">
</head>`; }
function nav(active='', prefix=''){ return `
<header class="nav">
  <a class="brand" href="${prefix}index.html">
    <img class="brand-mark brand-logo" src="${prefix}assets/images/logo.jpg" alt="Automotive Software logo" width="48" height="48">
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
  </nav>
</header>`; }
function footer(prefix=''){ return `
<footer class="footer">
  <div class="footer-grid">
    <div>
      <div class="brand brand-footer">
        <img class="brand-mark brand-logo brand-logo-footer" src="${prefix}assets/images/logo.jpg" alt="Automotive Software logo" width="64" height="64">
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
        <li><a href="${prefix}delivery.html">Delivery &amp; Support</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© 2026 Automotive Software. All rights reserved.</span>
    <span>Payments: USDT (TRC20/ERC20) • Visa/Mastercard • PayPal</span>
  </div>
  <div class="footer-trust">
    <span>Digital products</span>
    <span>Remote installation (TeamViewer / AnyDesk)</span>
    <span>Worldwide support</span>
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
    </div>`; }
function priceBlockSmall(p){ return `
    <div class="price-block small">
      <div class="price-main">
        <span class="price-now">$${money(p.finalUsd)}</span>
        <span class="price-was">$${money(p.originalUsd)}</span>
        <span class="discount-badge">-${p.discount}%</span>
      </div>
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
        <a class="btn btn-wa" href="${esc(payCardHref)}" target="_blank" rel="noopener">Pay now here</a>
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
      </div>
    </div>
    <div class="payment-grid">
      <div class="pay-card">
        <div class="pay-card-head"><span class="pay-icon usdt">₮</span><div><h3>USDT (Crypto)</h3><p>Send USDT on TRC20 or ERC20 network.</p></div></div>
        <div class="usdt-qr-grid">
          <div class="usdt-qr">
            <div class="usdt-qr-label">TRC20</div>
            <img class="usdt-qr-img" src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(trc20)}" alt="TRC20 USDT QR code" loading="lazy">
            <div class="wallet-row"><code>${esc(trc20)}</code><button class="copy-btn" data-copy="${esc(trc20)}" onclick="copyText(this)">Copy</button></div>
          </div>
          <div class="usdt-qr">
            <div class="usdt-qr-label">ERC20</div>
            <img class="usdt-qr-img" src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(erc20)}" alt="ERC20 USDT QR code" loading="lazy">
            <div class="wallet-row"><code>${esc(erc20)}</code><button class="copy-btn" data-copy="${esc(erc20)}" onclick="copyText(this)">Copy</button></div>
          </div>
        </div>
        <p class="pay-note">Amount to send: <strong>${money(p.finalUsdt)} USDT</strong>. After payment, share your transaction ID on WhatsApp or Telegram.</p>
      </div>
      <div class="pay-card">
        <div class="pay-card-head"><span class="pay-icon cardic">💳</span><div><h3>Visa / Mastercard</h3><p>Pay securely with card.</p></div></div>
        ${cardLink ? `<a class="btn btn-primary btn-full" href="${esc(cardLink)}" target="_blank" rel="noopener">Pay with Card</a>` : `<a class="btn btn-primary btn-full" href="${WA}" target="_blank" rel="noopener">Request card payment via WhatsApp</a><p class="pay-note">Card payment is arranged manually for now. Click to contact us on WhatsApp and we will send you a secure card payment link or invoice.</p>`}
        <div class="or-line"><span>or</span></div>
        <a class="btn btn-secondary btn-full" href="${TG}" target="_blank" rel="noopener">Request card payment via Telegram</a>
      </div>
      <div class="pay-card">
        <div class="pay-card-head"><span class="pay-icon pp">P</span><div><h3>PayPal</h3><p>Pay with your PayPal account.</p></div></div>
        ${paypal ? `<a class="btn btn-primary btn-full" href="${esc(paypal)}" target="_blank" rel="noopener">Pay with PayPal</a>` : `<button class="btn btn-muted btn-full" disabled>PayPal — available on request</button><p class="pay-note">Contact us on WhatsApp or Telegram to get a PayPal payment option.</p>`}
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
    <div class="strip-item"><span class="strip-icon">🔒</span><div><strong>Secure payments</strong><p>USDT, Visa/Mastercard, PayPal</p></div></div>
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
      <div class="catalog-meta"></div>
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
      <div class="pay-card"><div class="pay-card-head"><span class="pay-icon pp">P</span><div><h3>PayPal</h3><p>Available on request</p></div></div><p class="muted">Contact us on WhatsApp or Telegram to get a PayPal payment option.</p></div>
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
      <details class="faq-item"><summary>Which payment methods do you accept?</summary><p>We accept USDT (TRC20 and ERC20). Visa/Mastercard and PayPal are available on request via WhatsApp/Telegram.</p></details>
      <details class="faq-item"><summary>How do I pay with USDT?</summary><p>Open the product page, copy the TRC20 or ERC20 wallet address, send the exact USDT amount, then contact us with your transaction ID and product name.</p></details>
      <details class="faq-item"><summary>Can you help me choose the right software?</summary><p>Yes. Contact us on WhatsApp or Telegram and tell us your vehicle/ECU/task. We'll recommend the right tool.</p></details>
    </div>
  </section>
  <section class="section alt" id="policies">
    <div class="section-head center">
      <div class="eyebrow">Trust &amp; policies</div>
      <h2>Clear policies, professional service</h2>
      <p>Everything you need to know before you order — no surprises.</p>
    </div>
    <div class="trust-grid">
      <a class="trust-card" href="privacy.html">
        <div class="trust-icon">🔒</div>
        <h3>Privacy Policy</h3>
        <p>Your data stays private. We only use the details you share to process your order and support you.</p>
        <span class="trust-link">Read policy →</span>
      </a>
      <a class="trust-card" href="refund.html">
        <div class="trust-icon">↩️</div>
        <h3>Refund Policy</h3>
        <p>Fair and transparent rules for digital products, with support-first resolution for any issue.</p>
        <span class="trust-link">Read policy →</span>
      </a>
      <a class="trust-card" href="delivery.html">
        <div class="trust-icon">⚡</div>
        <h3>Delivery &amp; Support</h3>
        <p>Digital delivery after payment confirmation, plus remote installation via TeamViewer or AnyDesk.</p>
        <span class="trust-link">Read policy →</span>
      </a>
      <a class="trust-card" href="terms.html">
        <div class="trust-icon">🛡️</div>
        <h3>Secure Payments</h3>
        <p>Pay with USDT (TRC20/ERC20), Visa/Mastercard, or PayPal on request through our approved channels.</p>
        <span class="trust-link">Read terms →</span>
      </a>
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
const UPDATED = 'December 2026';
function legalIntro(text){ return `<span class="legal-updated">Last updated: ${UPDATED}</span><p>${text}</p>`; }

const terms = simplePage('Terms of Service','Terms of Service', legalIntro('These terms apply to every purchase made from Automotive Software. By ordering, you confirm that you have read and accepted them.') + `
<h2>Products &amp; services</h2><p>We sell digital automotive software and provide related remote installation and technical support. Product details, supported brands and compatibility notes are listed on each product page.</p>
<h2>Orders &amp; payment</h2><p>An order is confirmed once payment is received and verified. Accepted methods: USDT (TRC20/ERC20), Visa/Mastercard through a secure payment link, and PayPal on request. Prices are shown in USD on each product page.</p>
<h2>Pricing &amp; discounts</h2><p>Displayed prices already include the discount shown on the product page. We may change prices or promotions at any time; the price confirmed at checkout applies to your order.</p>
<h2>Delivery</h2><p>Digital products are delivered after payment confirmation through the contact channel used for the order (WhatsApp or Telegram). Optional remote installation is arranged by appointment.</p>
<h2>Licence &amp; acceptable use</h2><p>You receive the right to use the software for your own professional activity. You must not resell, redistribute or share the files without our written permission. You are responsible for using the software in compliance with the laws and licensing rules of your country.</p>
<h2>Support</h2><p>We provide installation assistance and technical support via TeamViewer or AnyDesk where applicable. Contact us with your order details and a clear description of the issue.</p>
<h2>Liability</h2><p>Software is provided as described on its product page. We are not responsible for damage caused by incorrect use, by modifying files without a backup, or by using the software on unsupported hardware.</p>
<h2>Changes</h2><p>We may update these terms. The latest version is always published on this page.</p>
<h2>Contact</h2><p>Questions about these terms? <a href="${WA}" target="_blank" rel="noopener">WhatsApp</a> or <a href="${TG}" target="_blank" rel="noopener">Telegram</a>.</p>`);

const privacy = simplePage('Privacy Policy','Privacy Policy', legalIntro('We respect your privacy. This page explains which information we collect, why we collect it, and how you can contact us about it.') + `
<h2>Information we collect</h2><ul class="check-list"><li>Contact details you send us (name, WhatsApp/Telegram handle, email if provided).</li><li>Order details: product name, amount, and payment proof such as a transaction ID.</li><li>Technical details you choose to share for support (vehicle, ECU, error messages, screenshots).</li></ul>
<h2>How we use your information</h2><p>Only to process your order, deliver the software, provide installation and technical support, and answer your questions. We do not sell or rent your data.</p>
<h2>Payments</h2><p>Crypto payments are made directly on the blockchain and are publicly visible by nature. Card payments are processed by an external payment provider on their own secure page; we never see or store your full card number. PayPal payments are handled by PayPal.</p>
<h2>Data retention</h2><p>We keep order records only as long as needed to provide support, handle refund requests, and meet accounting obligations. You can ask us to delete your personal data when it is no longer required.</p>
<h2>Sharing</h2><p>We share information only with the providers needed to complete your order (for example a card processor) or when required by law.</p>
<h2>Cookies &amp; third parties</h2><p>This website does not use advertising or tracking cookies. It loads fonts from Google Fonts, and QR codes are generated by an external QR service; those providers may receive your IP address as part of the request.</p>
<h2>Security</h2><p>We use secure channels and limit access to order information. No system is completely immune to risk, so please avoid sending sensitive data that is not needed for your order.</p>
<h2>Your rights</h2><p>You can ask to access, correct or delete the personal information we hold about you. Contact us and we will respond as quickly as possible.</p>
<h2>Changes</h2><p>If this policy changes, the updated version will be published on this page with a new date.</p>
<h2>Contact</h2><p>Privacy questions: <a href="${WA}" target="_blank" rel="noopener">WhatsApp</a> or <a href="${TG}" target="_blank" rel="noopener">Telegram</a>.</p>`);

const refund = simplePage('Refund Policy','Refund Policy', legalIntro('We want every customer to be satisfied. Because our products are digital, this policy explains clearly when a refund is possible and how to request one.') + `
<h2>Digital products</h2><p>Our products are digital software delivered electronically. Once the files have been delivered, downloaded or activated, the purchase is generally final.</p>
<h2>Before you order</h2><p>Please check the product page carefully and contact us if you are unsure about compatibility. We are happy to confirm the right tool for your vehicle, ECU or task before you pay.</p>
<h2>When a refund may be approved</h2><ul class="check-list"><li>You paid but never received the product or access details.</li><li>The delivered product is materially different from its description.</li><li>We cannot provide a working solution after reasonable remote support attempts.</li><li>You were charged twice for the same order by mistake.</li></ul>
<h2>When a refund is not available</h2><ul class="check-list"><li>The software has already been delivered and activated successfully.</li><li>The issue comes from unsupported hardware, a wrong file choice confirmed by you, or incorrect use.</li><li>You changed your mind after delivery.</li><li>The request is made long after delivery without any prior support contact.</li></ul>
<h2>How to request a refund</h2><p>Contact us within 7 days of purchase on <a href="${WA}" target="_blank" rel="noopener">WhatsApp</a> or <a href="${TG}" target="_blank" rel="noopener">Telegram</a> with: your order/product name, payment proof (transaction ID or receipt), and a short description of the problem. Screenshots or a short video help us resolve it faster.</p>
<h2>Support first</h2><p>Most issues are solved remotely. Before any refund decision we will try to fix the problem with you via TeamViewer or AnyDesk.</p>
<h2>Processing</h2><p>Approved refunds are usually processed within 5-10 business days. Crypto refunds are sent to the same wallet address used for payment, minus network fees where applicable. Card refunds are returned through the original payment provider.</p>
<h2>Chargebacks</h2><p>Please contact us before opening a payment dispute. A chargeback opened without contacting us may delay the resolution of your issue.</p>
<h2>Contact</h2><p>Refund questions: <a href="${WA}" target="_blank" rel="noopener">WhatsApp</a> or <a href="${TG}" target="_blank" rel="noopener">Telegram</a>.</p>`);

const delivery = simplePage('Delivery & Support','Delivery & Support', legalIntro('How your software is delivered, how long it takes, and how remote installation and support work.') + `
<h2>Digital delivery</h2><p>All products are delivered digitally. Nothing is shipped by post. After your payment is confirmed, we send your download/access details and activation guidance through WhatsApp or Telegram.</p>
<h2>Delivery time</h2><p>Most orders are delivered within a few minutes to a few hours during working hours. In peak periods or for manual verification, delivery may take up to 24 hours. If you have not received anything after 24 hours, contact us immediately.</p>
<h2>What you receive</h2><ul class="check-list"><li>The software files or access link for the product you ordered.</li><li>Installation and activation instructions.</li><li>Optional remote installation and a short walkthrough.</li></ul>
<h2>Remote installation</h2><p>We install and configure the software on your PC via TeamViewer or AnyDesk. You keep control of the session at all times and can stop it whenever you want. We never ask for your bank credentials or wallet seed phrase.</p>
<h2>Requirements</h2><ul class="check-list"><li>A Windows PC that meets the product requirements.</li><li>A stable internet connection for the remote session.</li><li>TeamViewer or AnyDesk installed (we can help you set it up).</li></ul>
<h2>Support</h2><p>Technical support is included after purchase for installation and usage questions. Contact us with your order details and describe the issue; we answer as quickly as possible during working hours.</p>
<h2>If delivery fails</h2><p>If a link expires or a file does not work, we resend it or provide an alternative at no extra cost. If we cannot deliver the product at all, you are covered by our <a href="refund.html">Refund Policy</a>.</p>
<h2>Contact</h2><p>Delivery questions: <a href="${WA}" target="_blank" rel="noopener">WhatsApp</a> or <a href="${TG}" target="_blank" rel="noopener">Telegram</a>.</p>`);

fs.writeFileSync(path.join(root,'terms.html'), terms);
fs.writeFileSync(path.join(root,'privacy.html'), privacy);
fs.writeFileSync(path.join(root,'refund.html'), refund);
fs.writeFileSync(path.join(root,'delivery.html'), delivery);
console.log('ok');
