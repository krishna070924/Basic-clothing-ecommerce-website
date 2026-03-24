// cart.js - handles cart page behaviors: render, update quantities, remove, checkout
const CART_KEY = 'cart';

function readCart(){ try{return JSON.parse(localStorage.getItem(CART_KEY)||'[]')}catch(e){return []} }
function writeCart(c){ localStorage.setItem(CART_KEY, JSON.stringify(c)); window.app.updateCartBadge(); }

function renderCart(){
  const wrap = document.getElementById('cart-list'); if(!wrap) return;
  const cart = readCart(); wrap.innerHTML='';
  if(cart.length===0){ wrap.innerHTML = '<p>Your cart is empty.</p>'; return; }

  cart.forEach((item, idx)=>{
    const row = document.createElement('div'); row.className='cart-item';
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div style="flex:1">
        <div style="display:flex;justify-content:space-between"><strong>${item.name}</strong><span>₹${(item.price*item.quantity).toFixed(2)}</span></div>
        <div style="margin-top:8px">Qty: <input type="number" min="1" value="${item.quantity}" data-idx="${idx}" style="width:68px;padding:6px"></div>
      </div>
      <div><button data-remove="${idx}">Remove</button></div>
    `;
    wrap.appendChild(row);
  });

  const total = cart.reduce((s,i)=>s + i.price*(i.quantity||1), 0);
  const footer = document.createElement('div'); footer.className='cart-summary';
  footer.innerHTML = `<div><strong>Total</strong></div><div><strong>₹${total.toFixed(2)}</strong></div>`;
  wrap.appendChild(footer);

  // events
  wrap.addEventListener('click', e=>{
    const rem = e.target.closest('button[data-remove]'); if(!rem) return;
    const idx = Number(rem.getAttribute('data-remove'));
    const c = readCart(); c.splice(idx,1); writeCart(c); renderCart();
  });
  wrap.addEventListener('change', e=>{
    const input = e.target.closest('input[type="number"]'); if(!input) return;
    const idx = Number(input.getAttribute('data-idx')); const val = Math.max(1, Number(input.value)||1);
    const c = readCart(); c[idx].quantity = val; writeCart(c); renderCart();
  });
}

// Wire checkout button
function wireProceed(){
  const btn = document.getElementById('proceed-checkout'); if(!btn) return;
  btn.addEventListener('click', ()=>{ window.location.href = '/checkout.html'; });
}

document.addEventListener('DOMContentLoaded', ()=>{ renderCart(); wireProceed(); });
