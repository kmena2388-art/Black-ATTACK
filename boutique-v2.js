const BRAND_IMAGE='./bottle.svg';
const selectedSizes={};
let scrollStopTimer=null;
const state={products:[],cart:[],wishlist:[],promos:[],appliedPromo:null,activeCategory:'All',storeOpen:true,messages:[]};
try {
  const saved=JSON.parse(localStorage.getItem('black-attack-boutique-v1')||'{}');
  if(Array.isArray(saved.cart))state.cart=saved.cart;
  if(Array.isArray(saved.wishlist))state.wishlist=saved.wishlist;
} catch {}
function saveState(){
  try{localStorage.setItem('black-attack-boutique-v1',JSON.stringify({cart:state.cart,wishlist:state.wishlist}))}catch{}
}

const products=[
        { id: 'ba-01', name: 'Obsidian Pulse', category: 'Evening', price50: 1450, price100: 2350, inStock: true, image: BRAND_IMAGE, notes: 'Black Pepper · Smoked Iris · Dark Oud', desc: 'Sharp faceted darkness anchored by dry mineral woods and velvet incense.' },
        { id: 'ba-02', name: 'Nocturne 2027', category: 'Woody', price50: 1550, price100: 2490, inStock: true, image: BRAND_IMAGE, notes: 'Bergamot · Atlas Cedar · Vetiver', desc: 'Our founding signature extrait crafted for crisp Mediterranean evenings.' },
        { id: 'ba-03', name: 'Velvet Ash', category: 'Smoky', price50: 1380, price100: 2200, inStock: true, image: BRAND_IMAGE, notes: 'Birch Tar · Cacao Husk · Amber', desc: 'Warm resinous depth balanced with a cool, smoky matte finish.' },
        { id: 'ba-04', name: 'Midnight Neroli', category: 'Floral', price50: 1320, price100: 2100, inStock: true, image: BRAND_IMAGE, notes: 'Bitter Orange · Night Jasmine · Musk', desc: 'A restrained dark floral that opens bright and dries to clean skin.' },
        { id: 'ba-05', name: 'Corniche Mist', category: 'Fresh', price50: 1250, price100: 1980, inStock: true, image: BRAND_IMAGE, notes: 'Sea Salt · Crushed Mint · Driftwood', desc: 'Coastal mineral freshness inspired by early mornings along Alexandria.' },
        { id: 'ba-06', name: 'Saffron Ember', category: 'Spicy', price50: 1590, price100: 2520, inStock: true, image: BRAND_IMAGE, notes: 'Pink Pepper · Saffron · Clove', desc: 'Electric spice layered over dark leather and charred woods.' },
        { id: 'ba-07', name: 'Noir Praline', category: 'Sweet', price50: 1360, price100: 2160, inStock: true, image: BRAND_IMAGE, notes: 'Black Vanilla · Tonka · Labdanum', desc: 'Smooth dark gourmand wrapped in obsidian restraint.' },
        { id: 'ba-08', name: 'Carbon Rose', category: 'Floral', price50: 1490, price100: 2390, inStock: false, image: BRAND_IMAGE, notes: 'Damask Rose · Saffron · Patchouli', desc: 'Limited small-batch dark rose currently awaiting next bottling.' },
];
state.products=products;
    function showToast(msg) {
      const el = document.getElementById('toastBanner');
      const txt = document.getElementById('toastMessage');
      if (!el || !txt) return;
      txt.textContent = msg;
      el.classList.remove('opacity-0', 'translate-y-4');
      el.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => {
        el.classList.add('opacity-0', 'translate-y-4');
        el.classList.remove('opacity-100', 'translate-y-0');
      }, 2400);
    }

    function bottleSvgFallbackMarkup() {
      return `<svg viewBox="0 0 120 140" class="w-24 h-28" aria-hidden="true"><polygon points="34,34 86,34 100,52 100,122 84,132 36,132 20,122 20,52" fill="#161616" stroke="#c8ccd2" stroke-width="1.6"/><rect x="44" y="8" width="32" height="22" rx="3" fill="#0e0e0e" stroke="#8a8f98" stroke-width="1.2"/></svg>`;
    }

    function productMediaHtml(product) {
      const src = product.image || BRAND_IMAGE;
      return `
        <div class="relative h-44 bg-obsidian border-b border-white/10 overflow-hidden flex items-center justify-center">
          <img src="${src}" alt="${product.name}" class="w-full h-full object-cover" onerror="this.remove();" />
          <div class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-25">${bottleSvgFallbackMarkup()}</div>
          ${!product.inStock ? '<span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-rose-950/90 border border-rose-400/40 text-rose-200 text-[10px] font-display font-bold uppercase">Sold Out</span>' : ''}
        </div>
      `;
    }

    function syncNavbarGlass() {
      const header = document.getElementById('mainHeader');
      if (!header) return;
      header.classList.remove('nav-landed');
      header.classList.add('nav-scrolling');
      clearTimeout(scrollStopTimer);
      scrollStopTimer = setTimeout(() => {
        setTimeout(() => {
          header.classList.remove('nav-scrolling');
          header.classList.add('nav-landed');
        }, 0.01);
      }, 140);
    }

    function setCategory(cat) {
      state.activeCategory = cat;
      renderCatalog();
    }

    function getSize(id) {
      return selectedSizes[id] || 50;
    }

    function setSize(id, ml) {
      selectedSizes[id] = ml;
      renderCatalog();
    }

    function toggleWishlist(id) {
      const idx = state.wishlist.indexOf(id);
      if (idx >= 0) state.wishlist.splice(idx, 1);
      else state.wishlist.push(id);
      saveState();
      renderCatalog();
      renderWishlist();
    }

    function addToCart(id) {
      if (!state.storeOpen) { showToast('Atelier is currently paused'); return; }
      const prod = state.products.find((p) => p.id === id);
      if (!prod || !prod.inStock) { showToast('This scent is Sold Out'); return; }
      const ml = getSize(id);
      const price = ml === 100 ? prod.price100 : prod.price50;
      const existing = state.cart.find((i) => i.id === id && i.ml === ml);
      if (existing) existing.qty += 1;
      else state.cart.push({ id, name: prod.name, ml, price, qty: 1 });
      saveState();
      renderCart();
      showToast(`Added ${prod.name} (${ml}ml)`);
    }

    function updateCartQty(idx, delta) {
      const item = state.cart[idx];
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) state.cart.splice(idx, 1);
      saveState();
      renderCart();
    }

    function applyPromoCode() {
      const code = (document.getElementById('promoInput')?.value || '').trim().toUpperCase();
      const found = state.promos.find((p) => p.active && p.code.toUpperCase() === code);
      if (!found) {
        state.appliedPromo = null;
        document.getElementById('promoStatus').textContent = 'Invalid or inactive promo code.';
      } else {
        state.appliedPromo = found;
        document.getElementById('promoStatus').textContent = `Applied ${found.code} (${found.pct}% off)`;
      }
      saveState();
      renderCart();
    }

    function openQuickView(id) {
      const p = state.products.find((x) => x.id === id);
      if (!p) return;
      const ml = getSize(id);
      const price = ml === 100 ? p.price100 : p.price50;
      document.getElementById('qvTitle').textContent = p.name;
      document.getElementById('qvCat').textContent = `${p.category} · ${ml}ml`;
      document.getElementById('qvNotes').textContent = p.notes;
      document.getElementById('qvDesc').textContent = p.desc;
      document.getElementById('qvPrice').textContent = `${price} EGP`;
      document.getElementById('qvMedia').innerHTML = `<img src="${p.image || BRAND_IMAGE}" alt="${p.name}" class="w-full h-full object-cover" onerror="this.replaceWith(Object.assign(document.createElement('div'),{innerHTML:bottleSvgFallbackMarkup()}));" />`;
      const btn = document.getElementById('qvAddBtn');
      btn.disabled = !p.inStock || !state.storeOpen;
      btn.textContent = !p.inStock ? 'Sold Out' : (!state.storeOpen ? 'Store Paused' : 'Add to Bag');
      btn.onclick = () => { addToCart(id); closeQuickView(); };
      document.getElementById('quickViewModal').classList.remove('hidden');
    }

    function closeQuickView() { document.getElementById('quickViewModal').classList.add('hidden'); }

    function openCartDrawer() { renderCart(); document.getElementById('cartDrawer').classList.remove('hidden'); }

    function closeCartDrawer() { document.getElementById('cartDrawer').classList.add('hidden'); }

    function openChatDrawer(prefill = '') {
      renderChat();
      if (prefill) document.getElementById('chatInput').value = prefill;
      document.getElementById('chatDrawer').classList.remove('hidden');
    }

    function closeChatDrawer() { document.getElementById('chatDrawer').classList.add('hidden'); }

    function renderCatalog() {
      const cats = ['All', 'Floral', 'Fresh', 'Sweet', 'Evening', 'Woody', 'Smoky', 'Spicy'];
      document.getElementById('categoryPills').innerHTML = cats.map((c) => `
        <button type="button" onclick="setCategory('${c}')" class="px-3.5 py-1.5 rounded-full text-xs font-display uppercase tracking-wider border ${state.activeCategory === c ? 'bg-offWhite text-obsidian border-offWhite font-bold' : 'bg-charcoal text-silverMist border-white/15'}">${c}</button>
      `).join('');

      const q = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
      const sort = document.getElementById('sortSelect')?.value || 'featured';
      let list = state.products.filter((p) => {
        const catOk = state.activeCategory === 'All' || p.category === state.activeCategory;
        const qOk = !q || p.name.toLowerCase().includes(q) || p.notes.toLowerCase().includes(q);
        return catOk && qOk;
      });
      if (sort === 'price-asc') list = [...list].sort((a, b) => a.price50 - b.price50);
      if (sort === 'price-desc') list = [...list].sort((a, b) => b.price50 - a.price50);
      if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));

      document.getElementById('productGrid').innerHTML = list.map((p) => {
        const ml = getSize(p.id);
        const price = ml === 100 ? p.price100 : p.price50;
        const wished = state.wishlist.includes(p.id);
        return `
          <article class="rounded-2xl bg-charcoal border border-white/10 overflow-hidden flex flex-col">
            ${productMediaHtml(p)}
            <div class="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div class="flex items-start justify-between gap-2">
                  <button type="button" onclick="openQuickView('${p.id}')" class="text-left font-display text-sm font-bold uppercase tracking-wide hover:underline">${p.name}</button>
                  <button type="button" onclick="toggleWishlist('${p.id}')" class="text-xs ${wished ? 'text-amber-300' : 'text-slateAccent'}">${wished ? '♥' : '♡'}</button>
                </div>
                <p class="text-[11px] text-slateAccent mt-1">${p.notes}</p>
              </div>
              <div class="space-y-2.5">
                <div class="flex items-center justify-between">
                  <div class="flex gap-1">
                    <button type="button" onclick="setSize('${p.id}',50)" class="px-2.5 py-1 rounded-lg text-[10px] font-display border ${ml === 50 ? 'bg-offWhite text-obsidian border-offWhite font-bold' : 'bg-obsidian text-silverMist border-white/15'}">50ml</button>
                    <button type="button" onclick="setSize('${p.id}',100)" class="px-2.5 py-1 rounded-lg text-[10px] font-display border ${ml === 100 ? 'bg-offWhite text-obsidian border-offWhite font-bold' : 'bg-obsidian text-silverMist border-white/15'}">100ml</button>
                  </div>
                  <span class="font-display text-sm font-bold">${price} EGP</span>
                </div>
                <button type="button" onclick="addToCart('${p.id}')" ${!p.inStock || !state.storeOpen ? 'disabled' : ''} class="btn-metallic w-full py-2.5 rounded-xl text-xs font-display font-bold uppercase tracking-wider ${!p.inStock || !state.storeOpen ? 'bg-graphite text-slateAccent cursor-not-allowed' : 'bg-offWhite text-obsidian'}">
                  ${!p.inStock ? 'Sold Out' : (!state.storeOpen ? 'Store Paused' : 'Add to Bag')}
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('');
    }

    function renderWishlist() {
      const items = state.products.filter((p) => state.wishlist.includes(p.id));
      document.getElementById('wishlistGrid').innerHTML = items.length
        ? items.map((p) => `
          <div class="rounded-2xl bg-charcoal border border-white/10 p-4 flex items-center justify-between gap-3">
            <div>
              <div class="font-display text-xs font-bold uppercase">${p.name}</div>
              <div class="text-[11px] text-slateAccent">${p.price50} EGP (50ml)</div>
            </div>
            <button type="button" onclick="addToCart('${p.id}')" class="px-3 py-1.5 rounded-lg bg-offWhite text-obsidian text-[10px] font-display font-bold uppercase">Add</button>
          </div>
        `).join('')
        : '<div class="text-xs text-slateAccent">No saved fragrances yet.</div>';
    }

    function renderCart() {
      const count = state.cart.reduce((s, i) => s + i.qty, 0);
      document.getElementById('cartCountBadge').textContent = count;
      const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
      const pct = state.appliedPromo ? state.appliedPromo.pct : 0;
      const discount = Math.round(subtotal * (pct / 100));
      const total = subtotal - discount;

      document.getElementById('cartItems').innerHTML = state.cart.length
        ? state.cart.map((i, idx) => `
          <div class="rounded-xl bg-graphite border border-white/10 p-3 flex items-center justify-between gap-3 text-xs">
            <div>
              <div class="font-display font-bold">${i.name} (${i.ml}ml)</div>
              <div class="text-slateAccent">${i.price} EGP each</div>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" onclick="updateCartQty(${idx},-1)" class="w-6 h-6 rounded bg-obsidian border border-white/15">-</button>
              <span>${i.qty}</span>
              <button type="button" onclick="updateCartQty(${idx},1)" class="w-6 h-6 rounded bg-obsidian border border-white/15">+</button>
            </div>
          </div>
        `).join('')
        : '<div class="text-xs text-slateAccent">Your bag is empty.</div>';

      document.getElementById('cartSubtotal').textContent = `${subtotal} EGP`;
      document.getElementById('cartDiscount').textContent = `-${discount} EGP`;
      document.getElementById('cartTotal').textContent = `${total} EGP`;
      document.getElementById('checkoutSubmitBtn').disabled = !state.storeOpen || !state.cart.length;
    }
function continueAsGuest(){
  document.getElementById('gatewayScreen').classList.add('hidden');
  renderAll();
}
function lockBoutiqueToGateway(){document.getElementById('gatewayScreen').classList.remove('hidden')}
function toggleGatewaySignup(on){
  document.getElementById('gatewayLoginForm').classList.toggle('hidden',on);
  document.getElementById('gatewaySignupForm').classList.toggle('hidden',!on);
}
function demoNotice(e){
  e?.preventDefault();
  if(e?.target?.reset)e.target.reset();
  showToast('This feature is available in the storefront preview only.');
}
function handleGatewayLogin(e){demoNotice(e)}
function handleGatewaySignup(e){demoNotice(e)}
function handleAccountSubmit(e){demoNotice(e)}
function signOutCustomer(){lockBoutiqueToGateway()}
function adminLogout(){lockBoutiqueToGateway()}
function scrollToAdminPanel(){showToast('Admin is unavailable in this preview.')}
function toggleStoreAcceptance(){showToast('Admin is unavailable in this preview.')}
function savePauseMessage(){showToast('Admin is unavailable in this preview.')}
function setAdminTab(){}
function addAdminProduct(e){demoNotice(e)}
function addPromoCode(e){demoNotice(e)}
function handleProductImageUpload(){}
function setNewProductImageUrl(){}
function setAccountFormMode(mode){
  const signup=mode==='signup';
  document.getElementById('accNameRow').classList.toggle('hidden',!signup);
  document.getElementById('accPhoneRow').classList.toggle('hidden',!signup);
  document.getElementById('accSubmitBtn').textContent=signup?'Create Account':'Sign In';
}
function submitCheckoutOrder(e){demoNotice(e);showToast('Preview only. No order was placed.')}
function renderChat(){
  const box=document.getElementById('chatMessages');box.replaceChildren();
  const note=document.createElement('p');note.className='text-xs text-slateAccent';
  note.textContent='Preview conversation · Messages stay on this page.';box.append(note);
  for(const message of state.messages){
    const row=document.createElement('div');row.className='rounded-xl bg-offWhite text-obsidian p-3 text-xs ml-8';
    row.textContent=message;box.append(row);
  }
}
function sendChatMessage(e){
  e.preventDefault();const input=document.getElementById('chatInput');
  const text=input.value.trim();if(!text)return;
  state.messages.push(text);input.value='';renderChat();
}
function renderAll(){renderCatalog();renderWishlist();renderCart();renderChat()}
document.addEventListener('DOMContentLoaded',()=>{
  const note=document.createElement('p');
  note.className='text-[11px] text-slateAccent mb-3';
  note.textContent='Storefront preview · Use Continue as Guest to browse.';
  document.getElementById('gatewayLoginForm').before(note);
  syncNavbarGlass();renderAll();
  window.addEventListener('scroll',syncNavbarGlass,{passive:true});
});
