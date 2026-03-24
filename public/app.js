// Frontend logic: fetch products, render gallery, manage cart in localStorage
// Utility: read/write cart from localStorage
function readCart(){
  try{ return JSON.parse(localStorage.getItem('cart')||'[]'); } catch(e){ return []; }
}
function writeCart(cart){ localStorage.setItem('cart', JSON.stringify(cart)); updateCartCount(); }

function updateCartCount(){
  const countEl = document.getElementById('cart-count');
  if(!countEl) return;
  const cart = readCart();
  const qty = cart.reduce((s,i)=>s+(i.quantity||1),0);
  countEl.textContent = qty;
}

// Add product (object) to cart — merge by id
function addToCart(product){
  const cart = readCart();
  const existing = cart.find(i=>i.id===product.id);
  if(existing){ existing.quantity = (existing.quantity||1) + 1; }
  else{ cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 }); }
  writeCart(cart);
}

// Render functions for index and cart pages
async function renderProducts(){
  const wrap = document.getElementById('products-grid');
  if(!wrap) return;
  const res = await fetch('/api/products');
  const products = await res.json();
  wrap.innerHTML = '';
  products.forEach(p=>{
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div class="name">${p.name}</div>
      <div class="desc">${p.description}</div>
      <div class="line">
        <div class="price">$${p.price.toFixed(2)}</div>
      </div>
      <div class="actions">
        <button class="primary">Add to cart</button>
      </div>
    `;
    const btn = card.querySelector('button');
    btn.addEventListener('click', ()=>{
      addToCart(p);
      btn.textContent = 'Added';
      setTimeout(()=>btn.textContent='Add to cart',800);
    });
    wrap.appendChild(card);
  });
}

function renderCartPage(){
  const wrap = document.getElementById('cart-list');
  if(!wrap) return;
  const cart = readCart();
  wrap.innerHTML = '';
  if(cart.length===0){ wrap.innerHTML = '<p>Your cart is empty.</p>'; return; }

  cart.forEach((item, idx)=>{
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="meta">
        <div class="line"><strong>${item.name}</strong><span>$${(item.price*item.quantity).toFixed(2)}</span></div>
        <div class="desc">$${item.price.toFixed(2)} × <input type="number" min="1" value="${item.quantity}" data-idx="${idx}" style="width:64px;padding:6px;margin-left:8px"></div>
      </div>
      <div>
        <button data-remove="${idx}">Remove</button>
      </div>
    `;
    wrap.appendChild(el);
  });

  // total
  const total = cart.reduce((s,i)=>s + i.price*(i.quantity||1), 0);
  const totEl = document.createElement('div');
  totEl.style.marginTop='12px';
  totEl.innerHTML = `<strong>Total: $${total.toFixed(2)}</strong>`;
  wrap.appendChild(totEl);

  // events: remove and quantity change
  wrap.addEventListener('click', e=>{
    const rem = e.target.closest('button[data-remove]');
    if(rem){
      const i = Number(rem.getAttribute('data-remove'));
      const c = readCart(); c.splice(i,1); writeCart(c); renderCartPage();
    }
  });
  wrap.addEventListener('change', e=>{
    const input = e.target.closest('input[type="number"]');
    if(input){
      const idx = Number(input.getAttribute('data-idx'));
      const val = Math.max(1, Number(input.value)||1);
      const c = readCart(); c[idx].quantity = val; writeCart(c); renderCartPage();
    }
  });
}

// Checkout form behaviour: clear cart and redirect to thank you
function wireCheckout(){
  const form = document.getElementById('checkout-form');
  if(!form) return;
  form.addEventListener('submit', e=>{
    e.preventDefault();
    // minimal validation already enforced by required attributes
    localStorage.removeItem('cart');
    window.location.href = '/thankyou.html';
  });
}

// Initialize depending on page
document.addEventListener('DOMContentLoaded', ()=>{
  updateCartCount();
  renderProducts();
  renderCartPage();
  wireCheckout();
});
