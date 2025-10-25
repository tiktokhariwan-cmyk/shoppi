
// Shared app script for demo site
(function(){
  const PRODUCTS = [
    {"id":1,"title":"Basic T-Shirt","price":19.99,"category":"clothes","img":"https://images.unsplash.com/photo-1520975912446-9f2e6c7d6c60?q=80&w=800&auto=format&fit=crop&s=0c6f3d7c3d1cb8e4f8b8f1a4b3b1a4e9","meta":"weich, atmungsaktiv"},
    {"id":2,"title":"Sneaker LX","price":79.90,"category":"clothes","img":"https://images.unsplash.com/photo-1600180758890-6f21b9c7f3a0?q=80&w=800&auto=format&fit=crop&s=ad6e7b0b2f3a9b2c4d5f6a7b8c9d0e1f","meta":"ledersohle"},
    {"id":3,"title":"Kabellose Kopfhörer","price":129.00,"category":"tech","img":"https://images.unsplash.com/photo-1518444026312-3b2b2e3a4f44?q=80&w=800&auto=format&fit=crop&s=3b6f2d8a7b5c6d4e1f2a3b4c5d6e7f8a","meta":"ANC, 30h Akkulaufzeit"},
    {"id":4,"title":"Espressomaschine Mini","price":249.00,"category":"home","img":"https://images.unsplash.com/photo-1543165776-3d8f7d6a9f5a?q=80&w=800&auto=format&fit=crop&s=2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d","meta":"kompakt, 15 bar"},
    {"id":5,"title":"Bettwäsche-Set","price":69.50,"category":"home","img":"https://images.unsplash.com/photo-1604480819773-5f9e8e3b6a2b?q=80&w=800&auto=format&fit=crop&s=9b8a7c6d5e4f3a2b1c0d9e8f7a6b5c4d","meta":"100% Baumwolle"},
    {"id":6,"title":"Smartwatch V2","price":199.99,"category":"tech","img":"https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=800&auto=format&fit=crop&s=6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d","meta":"Fitness & Notifications"},
    {"id":7,"title":"Winterjacke","price":139.00,"category":"clothes","img":"https://images.unsplash.com/photo-1540574163026-643ea20ade25?q=80&w=800&auto=format&fit=crop&s=0f1e2d3c4b5a69788796a5b4c3d2e1f0","meta":"warm & wasserabweisend"},
    {"id":8,"title":"Küchenmesser-Set","price":49.99,"category":"home","img":"https://images.unsplash.com/photo-1583511655826-3d1d3d7f1c1e?q=80&w=800&auto=format&fit=crop&s=1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d","meta":"rostfrei, 5-teilig"},
    {"id":9,"title":"Beanie Mütze","price":14.90,"category":"clothes","img":"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop&s=abc","meta":"kuschelig"},
    {"id":10,"title":"Bluetooth Speaker","price":59.90,"category":"tech","img":"https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800&auto=format&fit=crop&s=def","meta":"wasserdicht"},
    {"id":11,"title":"Standmixer Pro","price":89.90,"category":"home","img":"https://images.unsplash.com/photo-1512058564366-c9e3f1f9c07d?q=80&w=800&auto=format&fit=crop&s=ghi","meta":"stark & leise"},
    {"id":12,"title":"Sale T-Shirt", "price":9.99, "category":"sale", "img":"https://images.unsplash.com/photo-1520975912446-9f2e6c7d6c60?q=80&w=800","meta":"limitierte Auflage"}
  ];

  // simple cart stored in localStorage
  const CART_KEY = 'demo_cart_v1';
  function loadCart(){ try{ return JSON.parse(localStorage.getItem(CART_KEY) || '{}'); }catch(e){return {}}}
  function saveCart(c){ localStorage.setItem(CART_KEY, JSON.stringify(c)); updateCartUI(); }
  function addToCart(id, qty=1){
    const cart = loadCart();
    cart[id] = cart[id] || 0;
    cart[id] += qty;
    saveCart(cart);
    showMiniCart();
  }
  function removeFromCart(id){
    const cart = loadCart();
    delete cart[id];
    saveCart(cart);
  }
  function getCartItems(){
    const cart = loadCart();
    return Object.keys(cart).map(k=>{
      const p = PRODUCTS.find(x=>x.id==k);
      return { ...p, qty: cart[k] };
    });
  }

  // Render product grid (on products.html)
  function renderGrid(){
    const grid = document.getElementById('grid');
    if(!grid) return;
    const filter = document.getElementById('categoryFilter').value;
    const q = (document.getElementById('search')?.value || '').toLowerCase();
    const items = PRODUCTS.filter(p=>{
      if(filter!=='all' && p.category!==filter) return false;
      if(q && !(p.title.toLowerCase().includes(q) || p.meta.toLowerCase().includes(q))) return false;
      return true;
    });
    grid.innerHTML = items.map(p=>`
      <article class="card">
        <img src="${p.img}" alt="${p.title}"/>
        <div class="title">${p.title}</div>
        <div class="meta">${p.meta} • ${p.category}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
          <div style="font-weight:800">€${p.price.toFixed(2)}</div>
          <div>
            <button class="btn small" data-id="${p.id}" onclick="addToCart(${p.id})">In den Warenkorb</button>
            <button class="btn small outline" onclick="viewProduct(${p.id})">Details</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  // Minimal product detail
  window.viewProduct = function(id){
    const p = PRODUCTS.find(x=>x.id==id);
    if(!p) return alert('Produkt nicht gefunden.');
    alert(p.title + '\\n\\n' + p.meta + '\\nPreis: €' + p.price.toFixed(2) + '\\n\nDies ist eine Demo-Ansicht.');
  };

  // UI updates
  function updateCartUI(){
    const items = getCartItems();
    const count = items.reduce((s,i)=>s+i.qty,0);
    const mini = document.getElementById('cartMini');
    if(mini){
      document.getElementById('cartCount').textContent = count;
      mini.hidden = count===0;
    }
    // update checkout summary if on checkout page
    const itemsList = document.getElementById('itemsList');
    if(itemsList){
      if(items.length===0){ itemsList.textContent = 'Keine Artikel im Warenkorb.'; document.getElementById('orderTotal').textContent = '€0.00'; return; }
      itemsList.innerHTML = items.map(i=>`<div>${i.title} x ${i.qty} — €${(i.price*i.qty).toFixed(2)}</div>`).join('');
      const sum = items.reduce((s,i)=>s + i.price*i.qty,0);
      document.getElementById('orderTotal').textContent = '€' + sum.toFixed(2);
    }
  }

  // show mini cart briefly
  function showMiniCart(){
    const mini = document.getElementById('cartMini');
    if(!mini) return;
    mini.hidden = false;
    setTimeout(()=>{ mini.hidden = false }, 50);
    updateCartUI();
  }

  // Dark mode toggle
  function initTheme(){
    const t = document.getElementById('darkToggle');
    if(!t) return;
    t.onchange = ()=> document.body.setAttribute('data-theme', t.checked ? 'dark' : 'light');
  }

  // Checkout form handling
  function initCheckout(){
    const form = document.getElementById('orderForm');
    if(!form) return;
    form.addEventListener('submit', function(e){
      e.preventDefault();
      // Validate required fields (simple)
      const fm = new FormData(form);
      if(!fm.get('name')||!fm.get('email')||!fm.get('address')) return alert('Bitte fülle die Pflichtfelder aus.');
      // Simulate payment processing
      const items = getCartItems();
      const total = items.reduce((s,i)=>s + i.price*i.qty,0);
      const shipping = fm.get('shipping') === 'express' ? 9.90 : 4.90;
      const final = (total + shipping).toFixed(2);
      // clear cart
      localStorage.removeItem(CART_KEY);
      updateCartUI();
      alert('Zahlung erfolgreich (Demo)\\nBetrag: €' + final + '\\nDanke für deine Bestellung!');
      // redirect to home
      window.location.href = 'index.html';
    });
  }

  // attach helpers globally
  window.addToCart = function(id){ addToCart(id); updateCartUI(); alert('Artikel zum Warenkorb hinzugefügt (Demo).'); }
  window.removeFromCart = removeFromCart;

  // init on DOM ready
  document.addEventListener('DOMContentLoaded', function(){
    // set years
    if(document.getElementById('year')) document.getElementById('year').textContent = new Date().getFullYear();
    if(document.getElementById('year2')) document.getElementById('year2').textContent = new Date().getFullYear();
    if(document.getElementById('year3')) document.getElementById('year3').textContent = new Date().getFullYear();

    renderGrid();
    initTheme();
    initCheckout();
    updateCartUI();

    // bind search/filter if present
    const search = document.getElementById('search');
    if(search) search.addEventListener('input', renderGrid);
    const cat = document.getElementById('categoryFilter');
    if(cat) cat.addEventListener('change', renderGrid);
    // dark toggle on index products page (if not found it's okay)
    const dt = document.getElementById('darkToggle');
    if(dt){
      // preserve preference in localStorage
      const pref = localStorage.getItem('theme') === 'dark';
      dt.checked = pref;
      document.body.setAttribute('data-theme', pref ? 'dark' : 'light');
      dt.addEventListener('change', function(){ const dark = dt.checked; document.body.setAttribute('data-theme', dark ? 'dark' : 'light'); localStorage.setItem('theme', dark ? 'dark' : 'light'); });
    }
  });
})();
