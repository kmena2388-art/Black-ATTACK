const scents = [
  {name:'Obsidian Pulse',category:'Evening',p50:1450,p100:2350,notes:'Black Pepper · Smoked Iris · Dark Oud',desc:'Sharp faceted darkness anchored by dry mineral woods and velvet incense.'},
  {name:'Nocturne 2027',category:'Woody',p50:1550,p100:2490,notes:'Bergamot · Atlas Cedar · Vetiver',desc:'Our founding signature extrait crafted for crisp Mediterranean evenings.'},
  {name:'Velvet Ash',category:'Smoky',p50:1380,p100:2200,notes:'Birch Tar · Cacao Husk · Amber',desc:'Warm resinous depth balanced with a cool, smoky matte finish.'},
  {name:'Midnight Neroli',category:'Floral',p50:1320,p100:2100,notes:'Bitter Orange · Night Jasmine · Musk',desc:'A restrained dark floral that opens bright and dries to clean skin.'},
  {name:'Corniche Mist',category:'Fresh',p50:1250,p100:1980,notes:'Sea Salt · Crushed Mint · Driftwood',desc:'Coastal mineral freshness inspired by early mornings along Alexandria.'},
  {name:'Saffron Ember',category:'Spicy',p50:1590,p100:2520,notes:'Pink Pepper · Saffron · Clove',desc:'Electric spice layered over dark leather and charred woods.'},
  {name:'Noir Praline',category:'Sweet',p50:1360,p100:2160,notes:'Black Vanilla · Tonka · Labdanum',desc:'Smooth dark gourmand wrapped in obsidian restraint.'},
  {name:'Carbon Rose',category:'Floral',p50:1490,p100:2390,notes:'Damask Rose · Saffron · Patchouli',desc:'Limited small-batch dark rose awaiting the next bottling.',soldOut:true}
];
const $ = id => document.getElementById(id);
const read = (key, fallback) => {try{return JSON.parse(localStorage.getItem('ba-'+key)) ?? fallback}catch{return fallback}};
let bag = read('bag',[]), wishes = read('wishes',[]), category = 'All';
const sizes = scents.map(()=>50);
let serial = 0, timer;
function persist(){try{localStorage.setItem('ba-bag',JSON.stringify(bag));localStorage.setItem('ba-wishes',JSON.stringify(wishes))}catch{}}
function bottle(label='BLACK ATTACK'){
  const n = ++serial;
  return `<svg viewBox="0 0 210 250" role="img" aria-label="${label} perfume bottle" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="cap${n}" x1="0" x2="1" y1="0" y2=".2"><stop stop-color="#555"/><stop offset=".15" stop-color="#202020"/><stop offset=".55" stop-color="#101010"/><stop offset="1" stop-color="#414141"/></linearGradient>
    <linearGradient id="glass${n}" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#454545"/><stop offset=".23" stop-color="#1b1b1b"/><stop offset=".58" stop-color="#111"/><stop offset="1" stop-color="#292929"/></linearGradient>
  </defs>
  <path d="M72 62h66v16H72z" fill="#262626" stroke="#676767"/>
  <rect x="69" y="14" width="72" height="49" rx="5" fill="url(#cap${n})" stroke="#777" stroke-width="1.2"/>
  <path d="M75 19h60M75 57h60" stroke="#999" opacity=".4"/>
  <path d="M53 76h104l26 28v111l-23 20H50l-23-20V104z" fill="url(#glass${n})" stroke="#a0a0a0" stroke-width="1.8"/>
  <path d="m53 76 10 20h84l10-20M27 104l36-8-8 116-28 3m156-111-36-8 8 116 28 3M50 235l5-23h100l5 23" fill="none" stroke="#777" stroke-width="1.4"/>
  <path d="M63 96h84l8 116H55z" fill="#151515" stroke="#4a4a4a"/>
  <path d="M34 105v103M176 105v103" stroke="#ddd" opacity=".25"/>
  <rect x="68" y="124" width="74" height="58" rx="2" fill="#111" stroke="#777"/>
  <text x="105" y="145" text-anchor="middle" fill="#e4e4e4" font-family="Arial,sans-serif" font-size="8" font-weight="700" letter-spacing="1">BLACK</text>
  <text x="105" y="158" text-anchor="middle" fill="#e4e4e4" font-family="Arial,sans-serif" font-size="8" font-weight="700" letter-spacing="1">ATTACK</text>
  <text x="105" y="172" text-anchor="middle" fill="#999" font-family="Arial,sans-serif" font-size="4.5" letter-spacing="1">EXTRAIT</text></svg>`;
}
function toast(msg){$('toast').textContent=msg;$('toast').style.display='block';clearTimeout(timer);timer=setTimeout(()=>$('toast').style.display='none',2200)}
function update(){
  const q=$('search').value.trim().toLowerCase(), sort=$('sort').value;
  let list=scents.map((s,i)=>({...s,i})).filter(s=>(category==='All'||s.category===category)&&(!q||(s.name+' '+s.notes).toLowerCase().includes(q)));
  if(sort==='asc')list.sort((a,b)=>a.p50-b.p50);
  if(sort==='desc')list.sort((a,b)=>b.p50-a.p50);
  if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));
  $('categories').innerHTML=['All','Floral','Fresh','Sweet','Evening','Woody','Smoky','Spicy'].map(c=>`<button class="${c===category?'active':''}" data-cat="${c}">${c}</button>`).join('');
  $('products').innerHTML=list.length?list.map(s=>`<article class="product">
    <div class="productArt">${bottle()}</div>
    <div class="productInfo"><div class="productTop"><div><p class="eyebrow" style="margin:0 0 5px">${s.category}</p><h3>${s.name}</h3></div>
    <button class="heart" data-wish="${s.i}" aria-label="Toggle ${s.name} wishlist">${wishes.includes(s.i)?'♥':'♡'}</button></div>
    <p>${s.notes}</p><div class="sizeRow"><button class="size ${sizes[s.i]===50?'active':''}" data-size="50" data-i="${s.i}">50ml</button>
    <button class="size ${sizes[s.i]===100?'active':''}" data-size="100" data-i="${s.i}">100ml</button>
    <span class="price">${sizes[s.i]===50?s.p50:s.p100} EGP</span></div>
    <button class="light" data-add="${s.i}" ${s.soldOut?'disabled':''}>${s.soldOut?'Sold out':'Add to bag'}</button>
    <button class="outline" data-detail="${s.i}">Scent details</button></div></article>`).join(''):'<p class="muted">No matching scents.</p>';
  $('wishes').innerHTML=wishes.length?wishes.map(i=>scents[i]? `<div class="wishrow"><strong>${scents[i].name}</strong><button class="outline" data-wish="${i}">Remove</button></div>`:'').join(''):'No saved fragrances yet.';
  $('bagCount').textContent=bag.reduce((n,x)=>n+x.qty,0);persist();
}
function openBag(){
  $('drawerTitle').textContent='Shopping bag';
  const total=bag.reduce((n,x)=>n+x.price*x.qty,0);
  $('drawerBody').innerHTML=bag.length?bag.map((x,j)=>`<div class="cartrow"><div><strong>${scents[x.i].name}</strong><p class="muted">${x.ml}ml · ${x.price} EGP</p></div>
  <div><button class="outline" data-qty="-1" data-i="${j}">−</button> ${x.qty} <button class="outline" data-qty="1" data-i="${j}">+</button></div></div>`).join('')+
  `<div class="cartrow"><strong>Total</strong><strong>${total} EGP</strong></div><button class="light" data-summary="1">Order summary</button>`:'<p class="muted">Your bag is empty.</p>';
  if(!$('drawer').open)$('drawer').showModal();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  if(d.cat){category=d.cat;update()}
  if(d.wish!==undefined){let i=Number(d.wish);wishes=wishes.includes(i)?wishes.filter(x=>x!==i):[...wishes,i];update();toast('Wishlist updated')}
  if(d.size){sizes[Number(d.i)]=Number(d.size);update()}
  if(d.add!==undefined){let i=Number(d.add),ml=sizes[i],s=scents[i];if(s.soldOut)return;let line=bag.find(x=>x.i===i&&x.ml===ml);if(line)line.qty++;else bag.push({i,ml,qty:1,price:ml===50?s.p50:s.p100});update();toast('Added to bag')}
  if(d.detail!==undefined){let s=scents[Number(d.detail)];$('drawerTitle').textContent=s.name;$('drawerBody').innerHTML=`<p class="eyebrow">${s.category}</p><p class="muted">${s.notes}</p><div class="details"><p>${s.desc}</p></div>`;$('drawer').showModal()}
  if(d.qty){let i=Number(d.i);bag[i].qty+=Number(d.qty);bag=bag.filter(x=>x.qty>0);update();openBag()}
  if(d.summary){$('drawerTitle').textContent='Order summary';$('drawerBody').innerHTML=`<p class="muted">Demo summary · No order has been placed.</p><div class="cartrow"><strong>Total</strong><strong>${bag.reduce((n,x)=>n+x.price*x.qty,0)} EGP</strong></div><p class="muted">Delivery is available across Alexandria.</p>`}
});
$('heroBottle').innerHTML=bottle();
$('bagButton').onclick=openBag;$('heroBag').onclick=openBag;
$('closeDrawer').onclick=()=>$('drawer').close();
$('search').oninput=update;$('sort').onchange=update;
update();
