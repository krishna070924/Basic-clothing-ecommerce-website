// app.js - shared utilities and category/index rendering
const API = '/api/products';

// Cart count helper (reads localStorage)
function cartCount(){
  try{ const c = JSON.parse(localStorage.getItem('cart')||'[]'); return c.reduce((s,i)=>s+(i.quantity||1),0); }catch(e){return 0}
}

function updateCartBadge(){
  const el = document.querySelectorAll('.cart-count');
  el.forEach(node => node.textContent = cartCount());
}

// Render a product card element (used on home and category pages)
function createProductCard(p){
  const el = document.createElement('div'); el.className='product-card';
  // metadata for client-side filtering
  if(p.category) el.setAttribute('data-category', p.category.toLowerCase());
  if(p.type) el.setAttribute('data-type', p.type.toLowerCase());
  el.innerHTML = `
    <img src="${p.image}" alt="${p.name}" loading="lazy">
    <div class="meta">
      <div class="title">${p.name}</div>
      <div class="price">₹${p.price}</div>
      <div class="desc" style="color:var(--muted);font-size:13px;margin-top:6px">${p.description}</div>
      <div class="actions">
        <button class="btn ghost" onclick="openModal('${p.id}')">View</button>
        <button class="btn" data-add="${p.id}">Add to cart</button>
      </div>
    </div>
  `;
  return el;
}

// Modal functionality
async function openModal(productId){
  try{
    const res = await fetch(`${API}/${productId}`);
    if(!res.ok) throw new Error('Product not found');
    const p = await res.json();
    // populate
    document.getElementById('modal-img').src = p.image;
    document.getElementById('modal-title').textContent = p.name;
    document.getElementById('modal-price').textContent = `₹${p.price}`;
    document.getElementById('modal-desc').textContent = p.description;
    const addBtn = document.getElementById('modal-add-cart');
    addBtn.onclick = ()=>{ addToCart(p); updateCartBadge(); closeModal(); };
    // show modal
    document.getElementById('product-modal').classList.remove('hidden');
  }catch(err){console.error(err)}
}

function closeModal(){
  document.getElementById('product-modal').classList.add('hidden');
}

// close handlers
document.addEventListener('click', (e)=>{
  if(e.target.matches('.close-modal')) closeModal();
  if(e.target.id === 'product-modal') closeModal();
});
document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeModal(); });

// Add click listener for add-to-cart buttons (delegated)
document.addEventListener('click', async (e)=>{
  const btn = e.target.closest('button[data-add]');
  if(!btn) return;
  const id = btn.getAttribute('data-add');
  try{
    const res = await fetch(`${API}/${id}`);
    if(!res.ok) throw new Error('Product not found');
    const p = await res.json();
    addToCart(p);
    updateCartBadge();
    btn.textContent = 'Added';
    setTimeout(()=>btn.textContent='Add to cart',800);
  }catch(err){console.error(err)}
});

// Simple addToCart helper stores minimal product info
function addToCart(product){
  const key = 'cart';
  const raw = localStorage.getItem(key) || '[]';
  const cart = JSON.parse(raw);
  const existing = cart.find(i=>i.id===product.id);
  if(existing) existing.quantity = (existing.quantity||1) + 1;
  else cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 });
  localStorage.setItem(key, JSON.stringify(cart));
}

// EXPORTS for other modules
window.app = { createProductCard, updateCartBadge, openModal };

// On load update badge
document.addEventListener('DOMContentLoaded', ()=>{ updateCartBadge(); });

// Sidebar filter logic: client-side only
function applyFilters(){
  const checks = Array.from(document.querySelectorAll('.filter-checkbox')).filter(i=>i.checked);
  const active = {};
  checks.forEach(c=>{
    const t = c.getAttribute('data-filter-type');
    const v = c.getAttribute('data-filter-value');
    if(!active[t]) active[t]=[]; active[t].push(v);
  });
  const cards = document.querySelectorAll('.product-card');
  cards.forEach(card=>{
    let visible = true;
    if(active['category'] && active['category'].length>0){
      const cat = (card.getAttribute('data-category')||'').toLowerCase();
      if(!active['category'].includes(cat)) visible = false;
    }
    if(active['type'] && active['type'].length>0){
      const type = (card.getAttribute('data-type')||'').toLowerCase();
      if(!active['type'].includes(type)) visible = false;
    }
    card.style.display = visible ? '' : 'none';
  });
}

document.addEventListener('change', (e)=>{
  if(e.target && e.target.classList && e.target.classList.contains('filter-checkbox')){
    applyFilters();
  }
});
