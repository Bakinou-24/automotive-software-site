function toggleMenu(){
  const nav = document.getElementById('navLinks');
  if(!nav) return;
  nav.classList.toggle('open');
}

function copyText(btn){
  const text = btn.getAttribute('data-copy') || '';
  if(!text) return;
  navigator.clipboard.writeText(text).then(()=>{
    const old = btn.textContent;
    btn.textContent = 'Copied!';
    btn.classList.add('copied');
    setTimeout(()=>{ btn.textContent = old; btn.classList.remove('copied'); }, 1600);
  }).catch(()=>{
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); btn.textContent = 'Copied!'; setTimeout(()=>btn.textContent='Copy',1600);} catch(e){}
    document.body.removeChild(ta);
  });
}

function copyOrderMsg(){
  const el = document.getElementById('orderMsg');
  if(!el) return;
  const text = el.value || el.textContent || '';
  navigator.clipboard.writeText(text).then(()=>{
    const btns = document.querySelectorAll('.order-box-actions .btn-secondary');
    btns.forEach(b=>{ const old=b.textContent; b.textContent='Copied!'; setTimeout(()=>b.textContent=old,1600); });
  }).catch(()=>{
    el.select(); document.execCommand('copy');
  });
}

function filterProducts(){
  const q = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
  const cards = Array.from(document.querySelectorAll('#productsGrid .card'));
  let visible = 0;
  cards.forEach(card=>{
    const title = (card.getAttribute('data-title') || '').toLowerCase();
    const match = !q || title.includes(q);
    card.style.display = match ? '' : 'none';
    if(match) visible++;
  });
  const count = document.getElementById('productCount');
  if(count) count.textContent = visible + ' products';
  const no = document.getElementById('noResults');
  if(no) no.style.display = visible === 0 ? 'block' : 'none';
}

function sortProducts(){
  const grid = document.getElementById('productsGrid');
  const sel = document.getElementById('sortSelect');
  if(!grid || !sel) return;
  const cards = Array.from(grid.querySelectorAll('.card'));
  const val = sel.value;
  cards.sort((a,b)=>{
    const ta = a.getAttribute('data-title') || '';
    const tb = b.getAttribute('data-title') || '';
    const pa = parseFloat(a.getAttribute('data-price') || '0');
    const pb = parseFloat(b.getAttribute('data-price') || '0');
    if(val === 'price-low') return pa - pb;
    if(val === 'price-high') return pb - pa;
    if(val === 'name') return ta.localeCompare(tb);
    return 0; // featured = original order
  });
  // for featured, restore original order by reloading? easier keep original index
  if(val === 'featured'){
    cards.sort((a,b)=> (parseInt(a.dataset.index||0) - parseInt(b.dataset.index||0)));
  }
  cards.forEach(c=>grid.appendChild(c));
}

document.addEventListener('DOMContentLoaded', ()=>{
  // store original index for featured sort
  document.querySelectorAll('#productsGrid .card').forEach((c,i)=> c.dataset.index = i);

  // close mobile menu on link click
  document.querySelectorAll('.nav-links a').forEach(a=>{
    a.addEventListener('click', ()=>{
      const nav = document.getElementById('navLinks');
      if(nav) nav.classList.remove('open');
    });
  });
});
