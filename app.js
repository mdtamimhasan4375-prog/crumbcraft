'use strict';
/* CrumbCraft — Bakery & Patisserie. All state lives in this browser (localStorage, cc_ keys). */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem('cc_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem('cc_'+k,JSON.stringify(v))}};
const money=n=>'$'+Number(n).toFixed(2);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=id=>'images/'+id+'.jpg';

const PRODUCTS=[
{id:1,name:'Midnight Chocolate Layer Cake',cat:'Cakes',price:42,img:291528,rating:4.9,reviews:412,pop:98,badge:'Bestseller',tags:['Vegetarian'],allergens:'Wheat, milk, egg, soy',desc:'Four layers of dark Belgian chocolate sponge, whipped ganache and a cocoa-nib crunch. Serves 10–12.'},
{id:2,name:'Berry Chocolate Celebration Cake',cat:'Cakes',price:48,img:2144200,rating:4.8,reviews:286,pop:91,badge:'',tags:['Vegetarian'],allergens:'Wheat, milk, egg',desc:'Chocolate sponge layered with mascarpone cream and macerated seasonal berries. Serves 12.'},
{id:3,name:'Hazelnut Cream Cake',cat:'Cakes',price:44,img:1120970,rating:4.8,reviews:198,pop:84,badge:'',tags:['Vegetarian','Contains nuts'],allergens:'Wheat, milk, egg, hazelnut',desc:'Toasted hazelnut praline cream between vanilla-bean sponges, finished with caramelised nuts. Serves 10.'},
{id:4,name:'Layered Berry Celebration Cake',cat:'Cakes',price:56,img:1721932,rating:5.0,reviews:167,pop:89,badge:'Wedding favourite',tags:['Vegetarian'],allergens:'Wheat, milk, egg',desc:'Our signature tall celebration cake with chantilly cream, fresh berries and edible flowers. Serves 16.'},
{id:5,name:'Chocolate Fudge Cupcake',cat:'Pastries',price:4.50,img:1028714,rating:4.9,reviews:623,pop:99,badge:'Bestseller',tags:['Vegetarian'],allergens:'Wheat, milk, egg, soy',desc:'Moist chocolate sponge with a molten fudge centre and glossy ganache swirl.'},
{id:6,name:'Raspberry Cloud Cupcake',cat:'Pastries',price:4.75,img:1055272,rating:4.8,reviews:441,pop:93,badge:'',tags:['Vegetarian'],allergens:'Wheat, milk, egg',desc:'Vanilla sponge, raspberry compote heart and a cloud of raspberry buttercream.'},
{id:7,name:'Pink Vanilla Cupcake',cat:'Pastries',price:4.25,img:853005,rating:4.7,reviews:358,pop:87,badge:'',tags:['Vegetarian','Eggless option'],allergens:'Wheat, milk',desc:'Madagascan vanilla sponge crowned with blush-pink buttercream and pearl sprinkles.'},
{id:8,name:'French Macarons — Box of 6',cat:'Pastries',price:14,img:808941,rating:4.9,reviews:512,pop:95,badge:'Gift pick',tags:['Gluten-free','Vegetarian','Contains nuts'],allergens:'Almond, egg, milk',desc:'Six hand-piped macarons: pistachio, salted caramel, raspberry, lemon, chocolate and vanilla.'},
{id:9,name:'Churros with Cinnamon Sugar',cat:'Pastries',price:7.50,img:372851,rating:4.8,reviews:274,pop:82,badge:'',tags:['Vegan'],allergens:'Wheat',desc:'Crisp golden churros dusted in cinnamon sugar, served warm with chocolate dip.'},
{id:10,name:'Seeded Sourdough Loaf',cat:'Breads',price:8.50,img:1775043,rating:4.9,reviews:389,pop:94,badge:'Baked 7 AM',tags:['Vegan'],allergens:'Wheat, sesame',desc:'48-hour fermented sourdough with sunflower, flax and sesame seeds. Crackling crust, open crumb.'},
{id:11,name:'Multigrain Sandwich Loaf',cat:'Breads',price:7.25,img:1756061,rating:4.7,reviews:231,pop:78,badge:'',tags:['Vegan'],allergens:'Wheat, oats, sesame',desc:'Soft sliced loaf of seven grains and honey-free malt — toast, sandwiches, everything.'},
{id:12,name:'Golden Dinner Rolls — Pack of 6',cat:'Breads',price:6.50,img:209206,rating:4.8,reviews:302,pop:85,badge:'',tags:['Vegetarian'],allergens:'Wheat, milk, egg',desc:'Pillow-soft enriched rolls brushed with melted butter, baked fresh twice daily.'},
{id:13,name:'Artisan Bread Basket',cat:'Breads',price:16,img:1070946,rating:4.8,reviews:176,pop:80,badge:'Weekend',tags:['Vegan option'],allergens:'Wheat, sesame',desc:'A baker\u2019s selection of the morning\u2019s loaves, rolls and seeded sticks for the table.'},
{id:14,name:'Choc-Chip Cookies — Pack of 6',cat:'Cookies & Bars',price:9,img:890577,rating:4.9,reviews:704,pop:97,badge:'Bestseller',tags:['Vegetarian'],allergens:'Wheat, milk, egg, soy',desc:'Crisp edges, chewy centres, puddles of 60% dark chocolate and a pinch of sea salt.'},
{id:15,name:'Raspberry Fudge Brownies — Box of 4',cat:'Cookies & Bars',price:12,img:3026804,rating:4.9,reviews:467,pop:92,badge:'',tags:['Vegetarian'],allergens:'Wheat, milk, egg, soy',desc:'Dense dark-chocolate brownies swirled with tart raspberry and baked in small trays.'},
{id:16,name:'Lemon & Strawberry Cheesecake',cat:'Desserts',price:38,img:1098592,rating:4.8,reviews:243,pop:86,badge:'',tags:['Vegetarian'],allergens:'Wheat, milk, egg',desc:'Baked lemon cheesecake on a butter-biscuit base, topped with glazed strawberries. Serves 8.'},
{id:17,name:'Wild Berry Cheesecake',cat:'Desserts',price:39,img:1126359,rating:4.8,reviews:219,pop:83,badge:'',tags:['Vegetarian','Gluten-free option'],allergens:'Milk, egg',desc:'Silky baked cheesecake under a glossy wild-berry compote. Serves 8.'},
{id:18,name:'Pink Swirl Cheesecake',cat:'Desserts',price:36,img:1414234,rating:4.7,reviews:158,pop:76,badge:'New',tags:['Vegetarian'],allergens:'Wheat, milk, egg',desc:'Raspberry-swirled cheesecake with a biscuit crumb and fresh berry finish. Serves 8.'},
{id:19,name:'Strawberry Garden Tart',cat:'Desserts',price:28,img:461431,rating:4.9,reviews:331,pop:90,badge:'Seasonal',tags:['Vegetarian'],allergens:'Wheat, milk, egg, almond',desc:'Crisp almond pastry, vanilla crème pâtissière and rows of ripe strawberries. Serves 6.'},
{id:20,name:'Dark Chocolate Torte Slice',cat:'Desserts',price:6.75,img:1854652,rating:4.8,reviews:289,pop:81,badge:'',tags:['Gluten-free','Vegetarian'],allergens:'Milk, egg, soy',desc:'Flourless dark chocolate torte with cocoa dust — rich, smooth and intensely chocolatey.'},
{id:21,name:'Buttermilk Pancakes with Berries',cat:'Desserts',price:11.50,img:376464,rating:4.8,reviews:394,pop:88,badge:'Brunch',tags:['Vegetarian'],allergens:'Wheat, milk, egg',desc:'Fluffy buttermilk stack with maple syrup, mascarpone and warm berries. Café & pickup.'},
{id:22,name:'Assorted Cake Slices — Box of 4',cat:'Desserts',price:22,img:4110001,rating:4.7,reviews:204,pop:79,badge:'',tags:['Vegetarian'],allergens:'Wheat, milk, egg, nuts',desc:'Four of the day\u2019s favourite slices, boxed for sharing — or not sharing at all.'},
{id:23,name:'Fresh Mint Tea',cat:'Drinks',price:4,img:1417945,rating:4.7,reviews:186,pop:74,badge:'',tags:['Vegan','Gluten-free'],allergens:'None',desc:'Hand-bruised fresh mint leaves steeped to order, lightly sweetened with cane sugar.'},
{id:24,name:'Cupcake Milkshake',cat:'Drinks',price:8.50,img:2638026,rating:4.8,reviews:257,pop:84,badge:'Kids love it',tags:['Vegetarian'],allergens:'Milk, wheat, egg',desc:'Vanilla-bean shake blended with cupcake crumb, whipped cream and sprinkles.'}
];
const CATS=['Cakes','Pastries','Breads','Cookies & Bars','Desserts','Drinks'];
const CATIMG={'Cakes':1721932,'Pastries':205961,'Breads':1070946,'Cookies & Bars':890577,'Desserts':461431,'Drinks':2638026};
const STORES=[
{name:'CrumbCraft — Maple Street (Flagship)',area:'Downtown',addr:'128 Maple Street, Downtown',phone:'+1 (555) 014-2201',open:7,close:21,img:2253643,note:'Full café, cake studio & tasting room'},
{name:'CrumbCraft — Riverside',area:'Riverside',addr:'42 Riverwalk Avenue, Riverside',phone:'+1 (555) 014-2202',open:7.5,close:20,img:683039,note:'Café seating by the river, weekend brunch'},
{name:'CrumbCraft — University Quarter',area:'University Quarter',addr:'9 College Road, University Quarter',phone:'+1 (555) 014-2203',open:7,close:22,img:205961,note:'Study-friendly café, late closing'},
{name:'CrumbCraft — Garden District',area:'Garden District',addr:'310 Rosewood Lane, Garden District',phone:'+1 (555) 014-2204',open:8,close:20,img:683039,note:'Bakery & patisserie counter, garden terrace'},
{name:'CrumbCraft — Northgate',area:'Northgate',addr:'77 Northgate Plaza, Northgate',phone:'+1 (555) 014-2205',open:7,close:21,img:2253643,note:'Bakery, celebration cake desk & parking'}
];
const fmtHour=h=>{const hh=Math.floor(h),mm=h%1?'30':'00',ap=hh>=12?'PM':'AM';return ((hh+11)%12+1)+':'+mm+' '+ap};
function storeOpen(s){const n=new Date(),t=n.getHours()+n.getMinutes()/60;return t>=s.open&&t<s.close}
function todayHours(s){return fmtHour(s.open)+' – '+fmtHour(s.close)}

/* ---------- auth ---------- */
const users=()=>store.get('users',[]);
const session=()=>store.get('session',null);
const currentUser=()=>users().find(u=>u.email===session())||null;
async function hashPw(pw,salt){
  const str=salt+'::'+pw;
  if(window.crypto&&crypto.subtle){const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(str));return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('')}
  let h1=5381,h2=52711;for(let i=0;i<str.length;i++){h1=(h1*33^str.charCodeAt(i))>>>0;h2=(h2*31^str.charCodeAt(i))>>>0}return h1.toString(16)+h2.toString(16);
}
function saveUser(u){const all=users();const i=all.findIndex(x=>x.email===u.email);if(i>=0)all[i]=u;else all.push(u);store.set('users',all)}
const validEmail=e=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

/* ---------- cart / favourites ---------- */
const cart=()=>store.get('cart',[]);
function setCart(c){store.set('cart',c);renderCartBadge();renderDrawer()}
const favs=()=>store.get('favs',[]);
function toggleFav(id){let f=favs();const on=f.includes(id);f=on?f.filter(x=>x!==id):[...f,id];store.set('favs',f);toast(on?'Removed from favourites':'Saved to favourites ♥');return !on}
function addToCart(item){const c=cart();const key=item.key;const ex=c.find(x=>x.key===key);if(ex)ex.qty+=item.qty;else c.push(item);setCart(c);toast('Added to cart: '+item.name);openDrawer()}
const cartCount=()=>cart().reduce((a,x)=>a+x.qty,0);
const cartSubtotal=()=>cart().reduce((a,x)=>a+x.price*x.qty,0);

/* ---------- toast / modal / drawer ---------- */
let toastTimer;
function toast(msg){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3400)}
function openModal(html){let w=$('#modalwrap');if(!w){w=document.createElement('div');w.id='modalwrap';w.className='modalwrap';w.innerHTML='<div class="modal" id="modalbox"></div>';document.body.appendChild(w);w.addEventListener('click',e=>{if(e.target===w)closeModal()})}$('#modalbox').innerHTML=html;w.classList.add('open')}
function closeModal(){const w=$('#modalwrap');if(w)w.classList.remove('open')}
function openDrawer(){renderDrawer();$('#drawer').classList.add('open');$('#scrim').classList.add('open')}
function closeDrawer(){$('#drawer').classList.remove('open');$('#scrim').classList.remove('open')}
function renderCartBadge(){const b=$('#cartbadge');if(b){b.textContent=cartCount();b.style.display=cartCount()?'':'none'}}
function renderDrawer(){const d=$('#drawer');if(!d)return;const c=cart();
  d.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><h3 style="margin:0">Your basket</h3><button class="iconbtn" onclick="closeDrawer()" aria-label="Close basket">✕</button></div>'+
  (c.length?c.map((x,i)=>'<div class="cartitem"><img src="'+x.img+'" alt=""><div style="flex:1"><b>'+esc(x.name)+'</b><div class="muted" style="font-size:.85rem">'+esc(x.detail||'')+'</div><div class="qty"><button onclick="drawerQty('+i+',-1)">−</button><span>'+x.qty+'</span><button onclick="drawerQty('+i+',1)">+</button></div> <b>'+money(x.price*x.qty)+'</b></div><button class="iconbtn" onclick="drawerRemove('+i+')" aria-label="Remove item">🗑</button></div>').join('')+
  '<div class="rowline total"><span>Subtotal</span><span>'+money(cartSubtotal())+'</span></div><p class="muted" style="font-size:.88rem">Free delivery on orders over $50.</p><a class="btn" style="display:block;text-align:center" href="checkout.html">Go to checkout</a><p style="text-align:center"><a href="menu.html">Continue shopping</a></p>'
  :'<div class="empty"><p style="font-size:2.4rem">🧁</p><p>Your basket is empty — the oven is warm though.</p><a class="btn" href="menu.html">Browse the menu</a></div>');
}
function drawerQty(i,d){const c=cart();c[i].qty+=d;if(c[i].qty<1)c.splice(i,1);setCart(c)}
function drawerRemove(i){const c=cart();c.splice(i,1);setCart(c);toast('Item removed')}

/* ---------- header / footer ---------- */
const NAV=[['menu.html','Menu'],['custom-cake.html','Custom Cakes'],['celebrations.html','Celebrations'],['locations.html','Locations'],['about.html','About'],['faq.html','FAQ'],['contact.html','Contact']];
function renderChrome(){
  const page=document.body.dataset.page||'';const u=currentUser();
  const theme=store.get('theme','light');document.documentElement.dataset.theme=theme;
  $('#header').innerHTML='<div class="topbar">Fresh from the oven daily · Free delivery over $50 · Custom cakes need 48 hours</div><nav class="nav">'+
  '<a class="logo" href="index.html">Crumb<span>Craft</span><small>Bakery &amp; Patisserie</small></a>'+
  '<div class="navlinks" id="navlinks">'+NAV.map(n=>'<a href="'+n[0]+'"'+(page===n[0]?' class="active"':'')+'>'+n[1]+'</a>').join('')+'</div>'+
  '<button class="iconbtn" onclick="searchModal()" aria-label="Search">🔍</button>'+
  '<button class="iconbtn" onclick="toggleTheme()" aria-label="Toggle theme">'+(theme==='dark'?'☀️':'🌙')+'</button>'+
  '<a class="iconbtn" style="display:flex;align-items:center;justify-content:center" href="'+(u?'dashboard.html':'login.html')+'" aria-label="Account" title="'+(u?esc(u.name):'Sign in')+'">👤</a>'+
  (u?'<a href="dashboard.html" style="font-family:Verdana,sans-serif;font-size:.85rem;font-weight:bold">Hi, '+esc(u.name.split(' ')[0])+'</a>':'')+
  '<button class="iconbtn" onclick="openDrawer()" aria-label="Basket">🧺<span class="badge" id="cartbadge"></span></button>'+
  '<button class="iconbtn burger" onclick="document.getElementById(\'navlinks\').classList.toggle(\'open\')" aria-label="Menu">☰</button></nav>';
  $('#footer').innerHTML='<div class="wrap"><div class="footgrid"><div><h3>CrumbCraft</h3><p>Bakery &amp; patisserie, handcrafting breads, cakes and pastries since 2014.</p><p>128 Maple Street, Downtown<br>+1 (555) 014-2201<br>hello@crumbcraft.example</p></div>'+
  '<div><h3>Shop</h3><a href="menu.html">Full menu</a><a href="custom-cake.html">Custom cake builder</a><a href="celebrations.html">Weddings &amp; events</a><a href="checkout.html">Checkout</a></div>'+
  '<div><h3>Visit</h3><a href="locations.html">Our 5 stores</a><a href="about.html">Our story</a><a href="faq.html">FAQ</a><a href="contact.html">Contact &amp; wholesale</a></div>'+
  '<div><h3>Account</h3><a href="login.html">Sign in</a><a href="signup.html">Create account</a><a href="dashboard.html">My dashboard</a><a href="forgot.html">Reset password</a></div>'+
  '<div><h3>The Sunday Crumb</h3><p>One email a week: new bakes, tasting invites, member offers.</p><form onsubmit="return subscribeNews(event)"><label for="footmail" style="color:#ffd9ae">Email address</label><input id="footmail" type="email" autocomplete="email"><p class="err" id="footerr"></p><button class="btn apricot small" type="submit">Subscribe</button></form></div></div>'+
  '<p style="text-align:center;margin-top:34px;font-family:Verdana,sans-serif;font-size:.82rem">© '+new Date().getFullYear()+' CrumbCraft Bakery &amp; Patisserie · Baked with real butter, always.</p></div>';
  if(!$('#drawer')){const d=document.createElement('div');d.id='drawer';d.className='drawer';document.body.appendChild(d);
    const s=document.createElement('div');s.id='scrim';s.className='scrim';s.onclick=closeDrawer;document.body.appendChild(s)}
  renderCartBadge();renderDrawer();
}
function toggleTheme(){const t=store.get('theme','light')==='dark'?'light':'dark';store.set('theme',t);renderChrome();toast(t==='dark'?'Evening mode on 🌙':'Morning mode on ☀️')}
function subscribeNews(e){e.preventDefault();const inp=e.target.querySelector('input');const err=e.target.querySelector('.err');
  if(!validEmail(inp.value.trim())){if(err)err.textContent='Please enter a valid email address.';toast('Please enter a valid email address');return false}
  const list=store.get('newsletter',[]);if(!list.includes(inp.value.trim()))list.push(inp.value.trim());store.set('newsletter',list);
  inp.value='';if(err)err.textContent='';toast('Welcome to The Sunday Crumb 🥐');return false}
function searchModal(){openModal('<h3>Search the bakery</h3><label for="sq">What are you craving?</label><input id="sq" type="search"><div id="sres" style="margin-top:14px"></div><p style="text-align:right"><button class="btn ghost small" onclick="closeModal()">Close</button></p>');
  const inp=$('#sq');inp.focus();const draw=()=>{const q=inp.value.trim().toLowerCase();const hits=q?PRODUCTS.filter(p=>(p.name+' '+p.cat+' '+p.desc).toLowerCase().includes(q)).slice(0,6):PRODUCTS.filter(p=>p.pop>=95);
    $('#sres').innerHTML=(q&&!hits.length?'<p class="muted">Nothing matched — try “chocolate”, “sourdough” or “macaron”.</p>':'<p class="muted" style="font-size:.85rem">'+(q?'Matches':'Most loved right now')+'</p>')+hits.map(p=>'<p><a href="menu.html?q='+encodeURIComponent(p.name)+'"><b>'+esc(p.name)+'</b></a> · '+money(p.price)+' · ★ '+p.rating+'</p>').join('')};
  inp.addEventListener('input',draw);draw()}

/* ---------- product cards / modal ---------- */
function productCard(p){const f=favs().includes(p.id);
  return '<article class="card prod"><img src="'+img(p.img)+'" alt="'+esc(p.name)+'" loading="lazy"><div class="body">'+
  '<button class="heart'+(f?' on':'')+'" onclick="favClick(this,'+p.id+')" aria-label="Save to favourites">'+(f?'♥':'♡')+'</button>'+
  (p.badge?'<span class="tag">'+esc(p.badge)+'</span>':'')+'<h3 style="margin-top:4px">'+esc(p.name)+'</h3>'+
  '<p class="muted" style="font-size:.92rem">'+esc(p.desc)+'</p><p class="stars">★★★★★ <span style="color:var(--muted);letter-spacing:0">'+p.rating+' ('+p.reviews+')</span></p>'+
  '<p>'+p.tags.map(t=>'<span class="tag">'+esc(t)+'</span>').join('')+'</p>'+
  '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px"><span class="price">'+money(p.price)+'</span>'+
  '<span><button class="btn ghost small" onclick="productModal('+p.id+')">Details</button> <button class="btn small" onclick="quickAdd('+p.id+')">Add</button></span></div></div></article>'}
function favClick(btn,id){const on=toggleFav(id);btn.classList.toggle('on',on);btn.textContent=on?'♥':'♡'}
function quickAdd(id){const p=PRODUCTS.find(x=>x.id===id);addToCart({key:'p'+id+'-std',name:p.name,detail:'Standard',price:p.price,qty:1,img:img(p.img)})}
function productModal(id){const p=PRODUCTS.find(x=>x.id===id);const isCake=p.cat==='Cakes'||p.cat==='Desserts';
  openModal('<img class="top" src="'+img(p.img)+'" alt="'+esc(p.name)+'"><h3 style="margin-top:14px">'+esc(p.name)+'</h3><p class="stars">★★★★★ '+p.rating+' · '+p.reviews+' reviews</p><p>'+esc(p.desc)+'</p>'+
  '<p>'+p.tags.map(t=>'<span class="tag">'+esc(t)+'</span>').join('')+'</p><p class="muted" style="font-size:.9rem">Allergens: '+esc(p.allergens)+'</p>'+
  '<label for="msize">Size</label><select id="msize" onchange="modalPrice('+p.id+')"><option value="1">Standard — '+money(p.price)+'</option><option value="1.6">Large (+60%) — '+money(p.price*1.6)+'</option>'+(isCake?'<option value="2.4">Celebration (+140%) — '+money(p.price*2.4)+'</option>':'<option value="1.8">Sharing box (+80%) — '+money(p.price*1.8)+'</option>')+'</select>'+
  (isCake?'<label for="mmsg">Message on the cake (optional, max 40 characters)</label><input id="mmsg" maxlength="40">':'')+
  '<label for="mqty">Quantity</label><input id="mqty" type="number" min="1" max="50" value="1" onchange="modalPrice('+p.id+')" oninput="modalPrice('+p.id+')">'+
  '<p class="rowline total" style="margin-top:14px"><span>Total</span><span id="mtotal">'+money(p.price)+'</span></p>'+
  '<p style="display:flex;gap:10px;justify-content:flex-end"><button class="btn ghost" onclick="closeModal()">Keep browsing</button><button class="btn" onclick="modalAdd('+p.id+')">Add to basket</button></p>')}
function modalPrice(id){const p=PRODUCTS.find(x=>x.id===id);const q=Math.max(1,parseInt($('#mqty').value)||1);$('#mtotal').textContent=money(p.price*parseFloat($('#msize').value)*q)}
function modalAdd(id){const p=PRODUCTS.find(x=>x.id===id);const mult=parseFloat($('#msize').value);const sizeLabel=$('#msize').selectedOptions[0].text.split(' — ')[0];
  const msg=$('#mmsg')?$('#mmsg').value.trim():'';const q=Math.max(1,parseInt($('#mqty').value)||1);
  addToCart({key:'p'+id+'-'+mult+'-'+msg,name:p.name,detail:sizeLabel+(msg?' · “'+msg+'”':''),price:+(p.price*mult).toFixed(2),qty:q,img:img(p.img)});closeModal()}


/* ---------- pages ---------- */
const REVIEWS=[
['Priya M.','★★★★★','The midnight chocolate cake ended my search for a birthday cake forever. Ordered at noon, picked up next day, gone in twenty minutes.'],
['Daniel R.','★★★★★','Seeded sourdough still warm at 7:15 AM. I plan my Saturdays around the Riverside counter now.'],
['Sofia L.','★★★★★','They built our three-tier wedding cake with fresh berries and it tasted even better than it looked. Tasting was a joy.'],
['Marcus T.','★★★★☆','Macarons are the real Parisian deal. Crumb Club points paid for my last box of cookies.']];
const BAKES=[['7:00 AM','Seeded sourdough & artisan loaves'],['8:30 AM','Cupcakes & morning pastries'],['11:00 AM','Golden dinner rolls, second bake'],['2:00 PM','Choc-chip cookies, warm trays'],['4:30 PM','Cheesecakes & tarts for the evening']];

function pageIndex(){
  const s=STORES[0],open=storeOpen(s);
  const best=[...PRODUCTS].sort((a,b)=>b.pop-a.pop).slice(0,4);
  $('#app').innerHTML=
  '<div class="wrap"><div class="hero"><div><p class="eyebrow">Bakery &amp; Patisserie · Since 2014</p><h1>Baked at dawn.<br>Gone by dusk.</h1>'+
  '<p style="font-size:1.12rem">CrumbCraft handcrafts sourdough, celebration cakes, macarons and pastries in five neighbourhood bakeries — real butter, slow fermentation, no shortcuts.</p>'+
  '<span class="hours-pill"><span class="dot'+(open?'':' closed')+'"></span>Maple Street today: '+todayHours(s)+' · '+(open?'Open now':'Opens '+fmtHour(s.open))+'</span>'+
  '<div class="actions"><a class="btn" href="menu.html">Order for pickup</a><a class="btn ghost" href="custom-cake.html">Design a custom cake</a></div>'+
  '<form class="searchbar" onsubmit="return heroSearch(event)"><input id="heroq" type="search" aria-label="Search the menu"><button class="btn apricot" type="submit">Search</button></form></div>'+
  '<img src="'+img(205961)+'" alt="The CrumbCraft patisserie counter full of pastries"></div></div>'+
  '<div class="wrap"><section style="padding-top:10px"><p class="eyebrow">Loved most</p><h2>This week\u2019s bestsellers</h2><div class="grid g4">'+best.map(productCard).join('')+'</div></section>'+
  '<section><div class="strip"><p class="eyebrow">Fresh from the oven</p><h2>Today\u2019s bakes</h2>'+BAKES.map(b=>'<div class="bake-row"><span>'+b[1]+'</span><b>'+b[0]+'</b></div>').join('')+'<p style="margin-top:16px"><a class="btn apricot" href="menu.html?cat=Breads">Reserve today\u2019s bread</a></p></div></section>'+
  '<section><div class="split"><img src="'+img(1721932)+'" alt="Layered celebration cake with berries" style="width:100%;height:380px;object-fit:cover;border-radius:22px;box-shadow:var(--shadow)"><div><p class="eyebrow">Custom cakes</p><h2>Your cake, designed by you</h2><p>Pick the occasion, tiers, sponge, filling and frosting colour — watch it come together live, add your inscription, and we bake it to order with 48 hours\u2019 notice.</p><p><a class="btn" href="custom-cake.html">Start designing</a> <a class="btn ghost" href="celebrations.html">Weddings &amp; events</a></p></div></div></section>'+
  '<section><p class="eyebrow">Browse</p><h2>From the counter</h2><div class="grid g3">'+CATS.map(c=>'<div class="catcard" onclick="location.href=\'menu.html?cat='+encodeURIComponent(c)+'\'"><img src="'+img(CATIMG[c])+'" alt="'+c+'"><span>'+c+'</span></div>').join('')+'</div></section>'+
  '<section><div class="split"><div><p class="eyebrow">Five neighbourhoods</p><h2>Find your CrumbCraft</h2>'+STORES.map(x=>'<p><b>'+esc(x.area)+'</b> — '+esc(x.addr)+' · '+todayHours(x)+' <span class="'+(storeOpen(x)?'open-now':'closed-now')+'">'+(storeOpen(x)?'Open now':'Closed')+'</span></p>').join('')+'<p><a class="btn" href="locations.html">All locations &amp; hours</a></p></div><img src="'+img(683039)+'" alt="Inside a CrumbCraft café" style="width:100%;height:360px;object-fit:cover;border-radius:22px;box-shadow:var(--shadow)"></div></section>'+
  '<section><p class="eyebrow">Kind words</p><h2>4.9 from 6,200+ reviews</h2><div class="grid g4">'+REVIEWS.map(r=>'<div class="card review"><p class="stars">'+r[1]+'</p><p>“'+r[2]+'”</p><p><b>'+r[0]+'</b></p></div>').join('')+'</div></section>'+
  '<section><div class="card" style="padding:32px;text-align:center"><h2>The Sunday Crumb</h2><p class="muted">New bakes, tasting invitations and member-only offers — one email, every Sunday.</p><form onsubmit="return subscribeNews(event)" style="max-width:460px;margin:16px auto 0"><label for="newsmail">Email address</label><input id="newsmail" type="email" autocomplete="email"><p class="err"></p><button class="btn" type="submit">Join the list</button></form></div></section></div>';
}
function heroSearch(e){e.preventDefault();const q=$('#heroq').value.trim();location.href='menu.html'+(q?'?q='+encodeURIComponent(q):'');return false}

let menuState={cat:'All',diet:'All',sort:'popular',q:''};
function pageMenu(){
  const params=new URLSearchParams(location.search);
  if(params.get('cat')&&CATS.includes(params.get('cat')))menuState.cat=params.get('cat');
  if(params.get('q'))menuState.q=params.get('q');
  $('#app').innerHTML='<div class="wrap"><section><p class="eyebrow">The counter</p><h1>Our menu</h1><p class="muted">Everything baked in-house daily. Tap a card for sizes, messages and allergens.</p>'+
  '<div class="chiprow" id="catchips">'+['All',...CATS].map(c=>'<button class="chip'+(menuState.cat===c?' on':'')+'" onclick="menuCat(\''+c+'\')">'+c+'</button>').join('')+'</div>'+
  '<div class="filters"><div><label for="mq">Search</label><input id="mq" type="search" value="'+esc(menuState.q)+'" oninput="menuState.q=this.value;drawMenu()"></div>'+
  '<div><label for="mdiet">Dietary</label><select id="mdiet" onchange="menuState.diet=this.value;drawMenu()"><option>All</option><option>Vegetarian</option><option>Vegan</option><option>Eggless</option><option>Gluten-free</option><option>Contains nuts</option></select></div>'+
  '<div><label for="msort">Sort by</label><select id="msort" onchange="menuState.sort=this.value;drawMenu()"><option value="popular">Most popular</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Highest rated</option></select></div></div>'+
  '<p class="muted" id="mcount"></p><div class="grid g4" id="mgrid"></div></section></div>';
  drawMenu();
}
function menuCat(c){menuState.cat=c;$$('#catchips .chip').forEach(ch=>ch.classList.toggle('on',ch.textContent===c));drawMenu()}
function drawMenu(){
  let list=PRODUCTS.filter(p=>(menuState.cat==='All'||p.cat===menuState.cat)&&
    (menuState.diet==='All'||p.tags.some(t=>t.toLowerCase().includes(menuState.diet.toLowerCase())))&&
    (!menuState.q||(p.name+' '+p.cat+' '+p.desc).toLowerCase().includes(menuState.q.toLowerCase())));
  const s=menuState.sort;
  list.sort((a,b)=>s==='price-low'?a.price-b.price:s==='price-high'?b.price-a.price:s==='rating'?b.rating-a.rating:b.pop-a.pop);
  $('#mcount').textContent=list.length+' item'+(list.length===1?'':'s')+(menuState.cat!=='All'?' in '+menuState.cat:'');
  $('#mgrid').innerHTML=list.length?list.map(productCard).join(''):'<div class="card empty" style="grid-column:1/-1"><p style="font-size:2rem">🥐</p><p>Nothing matches that craving yet.</p><button class="btn" onclick="menuReset()">Show everything</button></div>';
}
function menuReset(){menuState={cat:'All',diet:'All',sort:'popular',q:''};pageMenu()}

/* ---------- custom cake builder ---------- */
const FROSTING=[['Blush pink','#f4b8c9'],['Ivory cream','#f7ead2'],['Plum velvet','#7b2d52'],['Apricot','#f2b183'],['Pistachio','#b5c99a'],['Sky blue','#a8c8e8'],['Chocolate','#5a3825'],['Lemon','#f5dd8a']];
let cake={occasion:'Birthday',tiers:2,size:'8 inch',sponge:'Vanilla bean',filling:'Raspberry compote',color:'#f4b8c9',colorName:'Blush pink',extras:[],inscription:'',date:''};
const TIER_PRICE={1:45,2:78,3:118},SIZE_MULT={'6 inch':0.85,'8 inch':1,'10 inch':1.3,'12 inch':1.65},SERVES={'6 inch':8,'8 inch':14,'10 inch':22,'12 inch':32};
const EXTRA_PRICE={'Fresh flowers':18,'Custom topper':12,'Sparkler candles':6,'Gold leaf finish':22,'Fresh berry crown':16};
function cakePrice(){let p=TIER_PRICE[cake.tiers]*SIZE_MULT[cake.size];cake.extras.forEach(e=>p+=EXTRA_PRICE[e]);return Math.round(p)}
function cakeSVG(){
  const widths={1:[230],2:[250,185],3:[270,205,145]}[cake.tiers];const heights=[86,80,74];let y=300,rects='';
  for(let i=0;i<cake.tiers;i++){const w=widths[i],h=heights[i];y-=h;
    rects+='<rect x="'+(200-w/2)+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="14" fill="'+cake.color+'" stroke="rgba(0,0,0,.18)"/>'+
    '<path d="M'+(200-w/2)+' '+(y+16)+' q '+(w/8)+' 20 '+(w/4)+' 0 q '+(w/8)+' 20 '+(w/4)+' 0 q '+(w/8)+' 20 '+(w/4)+' 0 q '+(w/8)+' 20 '+(w/4)+' 0 L '+(200+w/2)+' '+y+' L '+(200-w/2)+' '+y+' Z" fill="rgba(255,255,255,.55)"/>';}
  const berries=cake.extras.includes('Fresh berry crown')?'<circle cx="168" cy="'+(y-6)+'" r="10" fill="#b3264e"/><circle cx="200" cy="'+(y-12)+'" r="11" fill="#7b2d52"/><circle cx="232" cy="'+(y-6)+'" r="10" fill="#d6336c"/>':'';
  const flowers=cake.extras.includes('Fresh flowers')?'<text x="150" y="'+(y-4)+'" font-size="26">🌸</text><text x="228" y="'+(y-4)+'" font-size="26">🌼</text>':'';
  const candles=cake.extras.includes('Sparkler candles')?'<text x="186" y="'+(y-14)+'" font-size="30">🕯️</text>':'';
  const topper=cake.extras.includes('Custom topper')?'<text x="200" y="'+(y-22)+'" text-anchor="middle" font-size="19" font-style="italic" fill="#c9973f">'+esc(cake.occasion)+'</text>':'';
  const gold=cake.extras.includes('Gold leaf finish')?'<circle cx="200" cy="255" r="52" fill="none" stroke="#c9973f" stroke-width="3" stroke-dasharray="4 7"/>':'';
  const insc=cake.inscription?'<text x="200" y="262" text-anchor="middle" font-size="21" font-style="italic" fill="#5c1f3d">'+esc(cake.inscription)+'</text>':'';
  return '<svg viewBox="0 0 400 330" style="width:100%;max-width:430px;display:block;margin:0 auto" role="img" aria-label="Your cake preview"><ellipse cx="200" cy="308" rx="165" ry="15" fill="rgba(92,31,61,.18)"/>'+rects+gold+insc+berries+flowers+candles+topper+'</svg>';
}
function pageCustom(){
  const min=new Date(Date.now()+48*3600*1000).toISOString().slice(0,10);
  $('#app').innerHTML='<div class="wrap"><section><p class="eyebrow">Cake studio</p><h1>Design your custom cake</h1><p class="muted">Baked to order with 48 hours\u2019 notice. Watch your cake change as you choose.</p>'+
  '<div class="split"><div class="card" style="padding:24px"><div id="cakepreview">'+cakeSVG()+'</div><p style="text-align:center" class="muted" id="cakesummary"></p>'+
  '<div class="rowline"><span>Base cake</span><span id="cb-base"></span></div><div id="cb-extras"></div>'+
  '<div class="rowline total"><span>Estimated price</span><span id="cb-total"></span></div>'+
  '<p style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button class="btn" onclick="cakeToCart()">Add cake to basket</button><button class="btn ghost" onclick="saveDesign()">Save this design</button></p><p class="err" id="cakeerr"></p></div>'+
  '<div><label for="cocc">Occasion</label><select id="cocc" onchange="cake.occasion=this.value;drawCake()"><option>Birthday</option><option>Wedding</option><option>Anniversary</option><option>Baby shower</option><option>Graduation</option><option>Just because</option></select>'+
  '<label>Tiers</label><div class="chiprow" id="tierchips">'+[1,2,3].map(t=>'<button class="chip'+(cake.tiers===t?' on':'')+'" onclick="cake.tiers='+t+';drawCake()">'+t+' tier'+(t>1?'s':'')+' · '+money(TIER_PRICE[t])+'</button>').join('')+'</div>'+
  '<label for="csize">Base size</label><select id="csize" onchange="cake.size=this.value;drawCake()">'+Object.keys(SIZE_MULT).map(s=>'<option'+(cake.size===s?' selected':'')+' value="'+s+'">'+s+' — serves about '+SERVES[s]+'</option>').join('')+'</select>'+
  '<label for="csponge">Sponge</label><select id="csponge" onchange="cake.sponge=this.value;drawCake()"><option>Vanilla bean</option><option>Dark chocolate</option><option>Lemon drizzle</option><option>Red velvet</option><option>Carrot &amp; walnut</option><option>Eggless vanilla</option></select>'+
  '<label for="cfill">Filling</label><select id="cfill" onchange="cake.filling=this.value;drawCake()"><option>Raspberry compote</option><option>Salted caramel</option><option>Chocolate ganache</option><option>Lemon curd</option><option>Strawberry cream</option><option>Hazelnut praline</option></select>'+
  '<label>Frosting colour — <span id="colorname">'+cake.colorName+'</span></label><div>'+FROSTING.map(f=>'<button class="swatch'+(cake.color===f[1]?' on':'')+'" style="background:'+f[1]+'" title="'+f[0]+'" aria-label="'+f[0]+'" onclick="cake.color=\''+f[1]+'\';cake.colorName=\''+f[0]+'\';drawCake()"></button>').join('')+'</div>'+
  '<label>Extras</label>'+Object.keys(EXTRA_PRICE).map(e=>'<p style="margin:6px 0"><label style="display:inline;font-weight:normal"><input type="checkbox" style="width:auto" '+(cake.extras.includes(e)?'checked':'')+' onchange="toggleExtra(\''+e+'\',this.checked)"> '+e+' (+'+money(EXTRA_PRICE[e])+')</label></p>').join('')+
  '<label for="cinsc">Inscription on the cake (max 30 characters)</label><input id="cinsc" maxlength="30" value="'+esc(cake.inscription)+'" oninput="cake.inscription=this.value;drawCake()">'+
  '<label for="cdate">Pickup date (at least 48 hours ahead)</label><input id="cdate" type="date" min="'+min+'" value="'+cake.date+'" onchange="cake.date=this.value">'+
  '</div></div></section>'+
  '<section><p class="eyebrow">From the studio</p><h2>Recent celebration cakes</h2><div class="grid g4 gallery">'+
  [[1721932,'Berry layer cake for a June wedding'],[2144200,'Berry chocolate birthday cake'],[132694,'Chocolate & strawberry slice'],[1120970,'Hazelnut cream anniversary cake']].map(g=>'<figure style="margin:0"><img src="'+img(g[0])+'" alt="'+g[1]+'"><figcaption class="muted" style="font-size:.9rem;padding:6px 2px">'+g[1]+'</figcaption></figure>').join('')+'</div></section></div>';
  drawCake();
}
function toggleExtra(e,on){cake.extras=on?[...cake.extras,e]:cake.extras.filter(x=>x!==e);drawCake()}
function drawCake(){
  if(!$('#cakepreview'))return;
  $('#cakepreview').innerHTML=cakeSVG();
  $('#colorname').textContent=cake.colorName;
  $$('#tierchips .chip').forEach((c,i)=>c.classList.toggle('on',cake.tiers===i+1));
  $$('.swatch').forEach((s,i)=>s.classList.toggle('on',cake.color===FROSTING[i][1]));
  $('#cakesummary').textContent=cake.tiers+'-tier '+cake.size+' '+cake.sponge.toLowerCase()+' cake, '+cake.filling.toLowerCase()+' filling, '+cake.colorName.toLowerCase()+' frosting · serves about '+SERVES[cake.size]*cake.tiers;
  $('#cb-base').textContent=money(Math.round(TIER_PRICE[cake.tiers]*SIZE_MULT[cake.size]));
  $('#cb-extras').innerHTML=cake.extras.map(e=>'<div class="rowline"><span>'+e+'</span><span>'+money(EXTRA_PRICE[e])+'</span></div>').join('');
  $('#cb-total').textContent=money(cakePrice());
}
function cakeValid(){const min=new Date(Date.now()+48*3600*1000).toISOString().slice(0,10);
  if(!cake.date){$('#cakeerr').textContent='Please choose a pickup date at least 48 hours ahead.';return false}
  if(cake.date<min){$('#cakeerr').textContent='Custom cakes need 48 hours — earliest pickup is '+min+'.';return false}
  $('#cakeerr').textContent='';return true}
function cakeDesc(){return cake.occasion+' · '+cake.tiers+' tier · '+cake.size+' · '+cake.sponge+' · '+cake.filling+' · '+cake.colorName+(cake.extras.length?' · '+cake.extras.join(', '):'')+(cake.inscription?' · “'+cake.inscription+'”':'')+' · pickup '+cake.date}
function cakeToCart(){if(!cakeValid())return;addToCart({key:'cake-'+Date.now(),name:'Custom '+cake.occasion+' Cake',detail:cakeDesc(),price:cakePrice(),qty:1,img:img(1721932)})}
function saveDesign(){const u=currentUser();const designs=store.get('designs',[]);designs.unshift({id:Date.now(),email:u?u.email:'guest',desc:cakeDesc(),price:cakePrice(),color:cake.color,date:cake.date});store.set('designs',designs);toast('Design saved — find it in your dashboard 🎂')}

/* ---------- celebrations ---------- */
const PACKAGES=[
['The Intimate',180,'Serves 20–30','Two-tier cake, 24 macarons, tasting for two, delivery within the city.'],
['The Celebration',420,'Serves 50–80','Three-tier cake, dessert table of 60 pieces, tasting for four, setup included.'],
['The Grand Affair',890,'Serves 120–200','Four-tier showpiece, full patisserie table, tasting for six, dedicated cake stylist.']];
function pageCelebrations(){
  const min=new Date(Date.now()+24*3600*1000).toISOString().slice(0,10);
  $('#app').innerHTML='<div class="wrap"><section><p class="eyebrow">Weddings &amp; events</p><h1>Celebrations, crumb by crumb</h1>'+
  '<div class="split"><div><p style="font-size:1.1rem">From garden weddings to milestone birthdays, our cake studio designs, bakes, delivers and styles the sweet centrepiece of your day.</p><p>Wedding cakes: book 4–8 weeks ahead. Celebration cakes: 48 hours. Dessert tables: 1 week.</p><p><a class="btn" href="custom-cake.html">Design your cake</a></p></div>'+
  '<img src="'+img(4110001)+'" alt="Cake slices plated for a celebration" style="width:100%;height:320px;object-fit:cover;border-radius:22px;box-shadow:var(--shadow)"></div></section>'+
  '<section><h2>Packages</h2><div class="grid g3">'+PACKAGES.map(p=>'<div class="card" style="padding:24px"><h3>'+p[0]+'</h3><p class="price">from '+money(p[1])+'</p><p><span class="tag">'+p[2]+'</span></p><p>'+p[3]+'</p><button class="btn small" onclick="packageToCart(\''+p[0]+'\','+p[1]+')">Reserve package</button></div>').join('')+'</div></section>'+
  '<section><div class="split"><div class="card" style="padding:26px"><h2>How much cake?</h2><label for="guests">Number of guests</label><input id="guests" type="number" min="5" max="500" value="60" oninput="calcServings()"><div id="calcres" style="margin-top:14px"></div></div>'+
  '<div class="card" style="padding:26px"><h2>Book a tasting</h2><form onsubmit="return bookTasting(event)">'+
  '<label for="tname">Your name</label><input id="tname" autocomplete="name"><label for="temail">Email</label><input id="temail" type="email" autocomplete="email">'+
  '<label for="tdate">Preferred date</label><input id="tdate" type="date" min="'+min+'"><label for="ttime">Time</label><select id="ttime"><option>10:00 AM</option><option>12:00 PM</option><option>2:00 PM</option><option>4:00 PM</option></select>'+
  '<label for="tguests">Guests at the tasting (1–6)</label><input id="tguests" type="number" min="1" max="6" value="2">'+
  '<p class="err" id="terr"></p><button class="btn" type="submit">Request tasting</button></form><div id="mybookings"></div></div></div></section></div>';
  calcServings();drawBookings();
}
function packageToCart(name,price){addToCart({key:'pkg-'+name,name:name+' Package',detail:'Celebration package — we confirm details by email',price:price,qty:1,img:img(1721932)})}
function calcServings(){const g=Math.max(0,parseInt($('#guests').value)||0);let rec;
  if(g<=14)rec=['1 tier · 8 inch',45];else if(g<=30)rec=['2 tiers · 8 + 6 inch',96];else if(g<=60)rec=['3 tiers · 10 + 8 + 6 inch',168];
  else if(g<=110)rec=['3 tiers · 12 + 10 + 8 inch',245];else if(g<=180)rec=['4 tiers · 12 + 10 + 8 + 6 inch',340];else rec=['4 tiers + kitchen cakes',460];
  $('#calcres').innerHTML=g?'<p>For <b>'+g+' guests</b> we recommend:</p><p style="font-size:1.25rem"><b>'+rec[0]+'</b></p><p class="muted">Estimated from '+money(rec[1])+' · about '+money(rec[1]/g)+' per guest. Add a dessert table and most couples order cake for 80% of guests.</p><p><a class="btn small" href="custom-cake.html">Design it now</a></p>':'<p class="muted">Enter your guest count.</p>'}
function bookTasting(e){e.preventDefault();const name=$('#tname').value.trim(),email=$('#temail').value.trim(),date=$('#tdate').value,time=$('#ttime').value,g=parseInt($('#tguests').value);
  const err=m=>{$('#terr').textContent=m;return false};
  if(name.length<2)return err('Please tell us your name.');
  if(!validEmail(email))return err('Please enter a valid email address.');
  if(!date)return err('Please pick a date for your tasting.');
  if(!(g>=1&&g<=6))return err('Tastings welcome 1 to 6 guests.');
  const u=currentUser();const bookings=store.get('bookings',[]);
  bookings.unshift({id:Date.now(),name,email,date,time,guests:g,account:u?u.email:email});
  store.set('bookings',bookings);$('#terr').textContent='';e.target.reset();$('#tguests').value=2;
  toast('Tasting requested for '+date+' at '+time+' 🍰');drawBookings();return false}
function drawBookings(){const el=$('#mybookings');if(!el)return;const u=currentUser();const mine=store.get('bookings',[]).filter(b=>!u||b.account===u.email||b.email===u.email);
  el.innerHTML=mine.length?'<h3 style="margin-top:20px">Your tasting requests</h3>'+mine.map(b=>'<p>🍰 '+esc(b.date)+' · '+esc(b.time)+' · '+b.guests+' guest'+(b.guests>1?'s':'')+' ('+esc(b.name)+')</p>').join(''):''}

/* ---------- checkout ---------- */
let co={mode:'pickup',promo:null};
function pageCheckout(){
  const u=currentUser();const today=new Date().toISOString().slice(0,10);
  const pref=store.get('preferredStore',0);
  $('#app').innerHTML='<div class="wrap"><section><p class="eyebrow">Almost there</p><h1>Checkout</h1><div class="split"><div>'+
  '<div class="card" style="padding:24px"><h3>Your basket</h3><div id="coitems"></div></div>'+
  '<div class="card" style="padding:24px;margin-top:20px"><h3>Pickup or delivery</h3><div class="chiprow">'+
  '<button class="chip on" id="chip-pickup" onclick="coMode(\'pickup\')">🏪 Pickup</button><button class="chip" id="chip-delivery" onclick="coMode(\'delivery\')">🚲 Delivery ($4.95, free over $50)</button></div>'+
  '<div id="pickupbox"><label for="costore">Pickup store</label><select id="costore" onchange="store.set(\'preferredStore\',this.selectedIndex);drawCheckout()">'+STORES.map((s,i)=>'<option'+(i===pref?' selected':'')+'>'+esc(s.name)+' — '+esc(s.addr)+'</option>').join('')+'</select></div>'+
  '<div id="deliverybox" style="display:none"><label for="coaddr">Delivery address</label><input id="coaddr" autocomplete="street-address" value="'+esc(u&&u.addresses&&u.addresses[0]?u.addresses[0]:'')+'"></div>'+
  '<label for="codate">Date</label><input id="codate" type="date" min="'+today+'" value="'+today+'">'+
  '<label for="cotime">Time slot</label><select id="cotime"><option>8:00 AM</option><option>10:00 AM</option><option>12:00 PM</option><option>2:00 PM</option><option>4:00 PM</option><option>6:00 PM</option></select></div>'+
  '<div class="card" style="padding:24px;margin-top:20px"><h3>Your details</h3>'+
  '<label for="coname">Full name</label><input id="coname" autocomplete="name" value="'+esc(u?u.name:'')+'">'+
  '<label for="coemail">Email</label><input id="coemail" type="email" autocomplete="email" value="'+esc(u?u.email:'')+'">'+
  '<label for="cophone">Phone</label><input id="cophone" type="tel" autocomplete="tel" value="'+esc(u?u.phone||'':'')+'">'+
  '<label for="conote">Note for the bakers (optional)</label><textarea id="conote" rows="2"></textarea></div></div>'+
  '<div class="card summary"><h3>Order summary</h3><label for="copromo">Promo code</label><div style="display:flex;gap:8px"><input id="copromo"><button class="btn ghost small" onclick="applyPromo()">Apply</button></div>'+
  '<p class="muted" style="font-size:.85rem">Try FRESH10 for 10% off, or FIRSTBAKE for 15% off your first order.</p><p class="err" id="promoerr"></p><div id="cosummary"></div>'+
  '<p class="err" id="coerr"></p><button class="btn" style="width:100%" onclick="placeOrder()">Place order</button>'+
  '<p class="muted" style="font-size:.88rem">Pay at pickup or on delivery — card and cash accepted. Crumb Club members earn 1 point per $1.</p></div></div></section></div>';
  drawCheckout();
}
function coMode(m){co.mode=m;$('#chip-pickup').classList.toggle('on',m==='pickup');$('#chip-delivery').classList.toggle('on',m==='delivery');
  $('#pickupbox').style.display=m==='pickup'?'':'none';$('#deliverybox').style.display=m==='delivery'?'':'none';drawCheckout()}
function coTotals(){const sub=cartSubtotal();let disc=0;
  if(co.promo)disc=sub*co.promo.pct/100;
  const fee=co.mode==='delivery'?(sub-disc>=50||sub===0?0:4.95):0;
  return{sub,disc,fee,total:sub-disc+fee}}
function drawCheckout(){const c=cart();if(!$('#coitems'))return;
  $('#coitems').innerHTML=c.length?c.map((x,i)=>'<div class="cartitem"><img src="'+x.img+'" alt=""><div style="flex:1"><b>'+esc(x.name)+'</b><div class="muted" style="font-size:.85rem">'+esc(x.detail||'')+'</div><div class="qty"><button onclick="coQty('+i+',-1)">−</button><span>'+x.qty+'</span><button onclick="coQty('+i+',1)">+</button></div> <b>'+money(x.price*x.qty)+'</b></div><button class="iconbtn" onclick="coRemove('+i+')" aria-label="Remove">🗑</button></div>').join('')
  :'<div class="empty"><p style="font-size:2.2rem">🧺</p><p>Your basket is empty.</p><a class="btn" href="menu.html">Browse the menu</a></div>';
  const t=coTotals();
  $('#cosummary').innerHTML='<div class="rowline"><span>Subtotal</span><span>'+money(t.sub)+'</span></div>'+
  (t.disc?'<div class="rowline"><span>Promo '+esc(co.promo.code)+' (−'+co.promo.pct+'%)</span><span>−'+money(t.disc)+'</span></div>':'')+
  '<div class="rowline"><span>'+(co.mode==='delivery'?'Delivery':'Pickup')+'</span><span>'+(t.fee?money(t.fee):'Free')+'</span></div>'+
  '<div class="rowline total"><span>Total</span><span>'+money(t.total)+'</span></div>'+
  '<p class="muted" style="font-size:.88rem">You will earn '+Math.floor(t.total)+' Crumb Club points.</p>';
}
function coQty(i,d){const c=cart();c[i].qty+=d;if(c[i].qty<1)c.splice(i,1);setCart(c);drawCheckout()}
function coRemove(i){const c=cart();c.splice(i,1);setCart(c);drawCheckout();toast('Item removed')}
function applyPromo(){const code=$('#copromo').value.trim().toUpperCase();const rewards=store.get('rewards',[]);
  const r=rewards.find(x=>x.code===code&&!x.used);
  if(code==='FRESH10')co.promo={code,pct:10};
  else if(code==='FIRSTBAKE')co.promo={code,pct:15};
  else if(r)co.promo={code,pct:r.pct};
  else{co.promo=null;$('#promoerr').textContent='That code is not valid — check the spelling and try again.';drawCheckout();return}
  $('#promoerr').textContent='';toast('Promo applied: '+co.promo.pct+'% off 🎉');drawCheckout()}
function placeOrder(){
  const err=m=>{$('#coerr').textContent=m;toast(m)};
  if(!cart().length)return err('Your basket is empty — add something delicious first.');
  const name=$('#coname').value.trim(),email=$('#coemail').value.trim(),phone=$('#cophone').value.trim(),date=$('#codate').value,time=$('#cotime').value;
  const today=new Date().toISOString().slice(0,10);
  if(name.length<2)return err('Please enter your full name.');
  if(!validEmail(email))return err('Please enter a valid email address.');
  if(phone.replace(/\D/g,'').length<7)return err('Please enter a valid phone number.');
  if(!date||date<today)return err('Please choose today or a future date.');
  if(co.mode==='delivery'&&$('#coaddr').value.trim().length<8)return err('Please enter your full delivery address.');
  const t=coTotals();const num='CC-'+Math.floor(100000+Math.random()*900000);
  const order={num,email,name,phone,items:cart(),subtotal:t.sub,discount:t.disc,fee:t.fee,total:t.total,mode:co.mode,
    store:co.mode==='pickup'?$('#costore').value:'',address:co.mode==='delivery'?$('#coaddr').value.trim():'',
    date,time,note:$('#conote').value.trim(),points:Math.floor(t.total),placed:new Date().toISOString(),status:'Confirmed'};
  const orders=store.get('orders',[]);orders.unshift(order);store.set('orders',orders);
  if(co.promo){const rewards=store.get('rewards',[]);const r=rewards.find(x=>x.code===co.promo.code);if(r){r.used=true;store.set('rewards',rewards)}}
  const u=currentUser();if(u){u.points=(u.points||0)+order.points;saveUser(u)}
  setCart([]);co.promo=null;
  openModal('<div style="text-align:center"><p style="font-size:3rem;margin:0">🎂</p><h3>Order confirmed!</h3>'+
  '<p>Order number <b>'+num+'</b></p><p>'+(order.mode==='pickup'?'Pickup from <b>'+esc(order.store)+'</b>':'Delivery to <b>'+esc(order.address)+'</b>')+'<br>'+esc(date)+' at '+esc(time)+'</p>'+
  '<p>Total <b>'+money(order.total)+'</b> · '+order.points+' Crumb Club points earned</p><p class="muted">A confirmation is on its way to '+esc(email)+'.</p>'+
  '<p><a class="btn" href="dashboard.html">View my orders</a> <a class="btn ghost" href="menu.html">Keep browsing</a></p></div>');
  drawCheckout();
}

/* ---------- auth pages ---------- */
function nextUrl(){const n=new URLSearchParams(location.search).get('next');return n&&/^[a-z-]+\.html$/.test(n)?n:'dashboard.html'}
function pageLogin(){if(currentUser()){location.href='dashboard.html';return}
  $('#app').innerHTML='<div class="wrap"><section><div class="card formcard"><p class="eyebrow">Crumb Club</p><h1 style="font-size:2.2rem">Welcome back</h1>'+
  '<form onsubmit="return doLogin(event)"><label for="lemail">Email</label><input id="lemail" type="email" autocomplete="email">'+
  '<label for="lpw">Password</label><input id="lpw" type="password" autocomplete="current-password">'+
  '<p class="err" id="lerr"></p><button class="btn" style="width:100%" type="submit">Sign in</button></form>'+
  '<p style="text-align:center"><a href="forgot.html">Forgot your password?</a></p><p style="text-align:center" class="muted">New to CrumbCraft? <a href="signup.html">Create an account</a></p></div></section></div>'}
async function doLogin(e){e.preventDefault();const email=$('#lemail').value.trim().toLowerCase(),pw=$('#lpw').value;
  const u=users().find(x=>x.email===email);
  if(!u){$('#lerr').textContent='No account with that email — create one below.';return false}
  if(await hashPw(pw,u.salt)!==u.hash){$('#lerr').textContent='That password does not match. Try again or reset it.';return false}
  store.set('session',email);toast('Welcome back, '+u.name.split(' ')[0]+' 🥐');location.href=nextUrl();return false}
function pageSignup(){if(currentUser()){location.href='dashboard.html';return}
  $('#app').innerHTML='<div class="wrap"><section><div class="card formcard"><p class="eyebrow">Crumb Club</p><h1 style="font-size:2.2rem">Join the club</h1><p class="muted">Earn points on every order, save favourites and designs, reorder in one tap.</p>'+
  '<form onsubmit="return doSignup(event)"><label for="sname">Full name</label><input id="sname" autocomplete="name">'+
  '<label for="semail">Email</label><input id="semail" type="email" autocomplete="email">'+
  '<label for="sphone">Phone (optional)</label><input id="sphone" type="tel" autocomplete="tel">'+
  '<label for="spw">Password (at least 8 characters)</label><input id="spw" type="password" autocomplete="new-password">'+
  '<label for="spw2">Confirm password</label><input id="spw2" type="password" autocomplete="new-password">'+
  '<p class="err" id="serr"></p><button class="btn" style="width:100%" type="submit">Create account</button></form>'+
  '<p style="text-align:center" class="muted">Already a member? <a href="login.html">Sign in</a></p></div></section></div>'}
async function doSignup(e){e.preventDefault();const name=$('#sname').value.trim(),email=$('#semail').value.trim().toLowerCase(),phone=$('#sphone').value.trim(),pw=$('#spw').value,pw2=$('#spw2').value;
  const err=m=>{$('#serr').textContent=m;return false};
  if(name.length<2)return err('Please enter your name.');
  if(!validEmail(email))return err('Please enter a valid email address.');
  if(users().some(u=>u.email===email))return err('That email already has an account — sign in instead.');
  if(pw.length<8)return err('Password needs at least 8 characters.');
  if(pw!==pw2)return err('Passwords do not match.');
  const salt=Math.random().toString(36).slice(2)+Date.now().toString(36);
  saveUser({name,email,phone,salt,hash:await hashPw(pw,salt),points:50,addresses:[],created:new Date().toISOString()});
  store.set('session',email);toast('Welcome to Crumb Club — 50 bonus points added 🎉');location.href=nextUrl();return false}
function pageForgot(){
  $('#app').innerHTML='<div class="wrap"><section><div class="card formcard"><p class="eyebrow">Crumb Club</p><h1 style="font-size:2.2rem">Reset password</h1>'+
  '<form onsubmit="return doForgot(event)"><label for="femail">Account email</label><input id="femail" type="email" autocomplete="email">'+
  '<p class="err" id="ferr"></p><button class="btn" style="width:100%" type="submit">Send reset code</button></form><div id="fstep2"></div>'+
  '<p style="text-align:center" class="muted">Remembered it? <a href="login.html">Sign in</a></p></div></section></div>'}
function doForgot(e){e.preventDefault();const email=$('#femail').value.trim().toLowerCase();
  if(!users().some(u=>u.email===email)){$('#ferr').textContent='No account with that email.';return false}
  const code=String(Math.floor(100000+Math.random()*900000));
  store.set('reset',{email,code,exp:Date.now()+15*60*1000});$('#ferr').textContent='';
  openModal('<div style="text-align:center"><p style="font-size:2.6rem;margin:0">✉️</p><h3>Your reset code</h3><p style="font-size:2rem;letter-spacing:.3em"><b>'+code+'</b></p><p class="muted">Enter it below within 15 minutes to choose a new password.</p><button class="btn" onclick="closeModal()">Got it</button></div>');
  $('#fstep2').innerHTML='<form onsubmit="return doReset(event)"><label for="fcode">6-digit code</label><input id="fcode" inputmode="numeric" maxlength="6">'+
  '<label for="fnew">New password (at least 8 characters)</label><input id="fnew" type="password" autocomplete="new-password">'+
  '<p class="err" id="ferr2"></p><button class="btn" style="width:100%" type="submit">Set new password</button></form>';return false}
async function doReset(e){e.preventDefault();const r=store.get('reset',null);const code=$('#fcode').value.trim(),pw=$('#fnew').value;
  if(!r||Date.now()>r.exp){$('#ferr2').textContent='That code has expired — request a new one.';return false}
  if(code!==r.code){$('#ferr2').textContent='That code does not match.';return false}
  if(pw.length<8){$('#ferr2').textContent='Password needs at least 8 characters.';return false}
  const u=users().find(x=>x.email===r.email);u.salt=Math.random().toString(36).slice(2);u.hash=await hashPw(pw,u.salt);saveUser(u);
  store.set('reset',null);toast('Password updated — sign in with your new one 🔐');location.href='login.html';return false}

/* ---------- dashboard ---------- */
function tierOf(p){return p>=500?['Gold',null]:p>=200?['Silver',500]:['Bronze',200]}
function pageDashboard(){
  const u=currentUser();if(!u){location.href='login.html?next=dashboard.html';return}
  const orders=store.get('orders',[]).filter(o=>o.email===u.email);
  const designs=store.get('designs',[]).filter(d=>d.email===u.email||d.email==='guest');
  const bookings=store.get('bookings',[]).filter(b=>b.account===u.email||b.email===u.email);
  const favProducts=PRODUCTS.filter(p=>favs().includes(p.id));
  const pts=u.points||0,[tier,next]=tierOf(pts);
  $('#app').innerHTML='<div class="wrap"><section><p class="eyebrow">Crumb Club · '+tier+' member</p><h1>Hello, '+esc(u.name.split(' ')[0])+'</h1>'+
  '<div class="grid g3"><div class="card stat"><b>'+pts+'</b>points balance<div class="progress" style="margin:12px 0"><i style="width:'+(next?Math.min(100,pts/next*100):100)+'%"></i></div><span class="muted">'+(next?(next-pts)+' points to '+(tier==='Bronze'?'Silver':'Gold'):'Top tier — enjoy!')+'</span></div>'+
  '<div class="card stat"><b>'+orders.length+'</b>orders placed</div><div class="card stat"><b>'+favProducts.length+'</b>favourite bakes</div></div>'+
  '<div class="card" style="padding:24px;margin-top:22px"><h3>Redeem points</h3><p class="muted">100 points = 10% off code · 250 points = 20% off code. Codes work at checkout.</p>'+
  '<p><button class="btn small" onclick="redeem(100,10)" '+(pts<100?'disabled':'')+'>Redeem 100 pts → 10% off</button> <button class="btn small" onclick="redeem(250,20)" '+(pts<250?'disabled':'')+'>Redeem 250 pts → 20% off</button></p><div id="myrewards"></div></div>'+
  '<h2 style="margin-top:36px">My orders</h2>'+(orders.length?orders.map((o,i)=>'<div class="card" style="padding:20px;margin-bottom:14px"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px"><b>'+o.num+'</b><span class="tag">'+o.status+'</span><span>'+esc(o.date)+' · '+esc(o.time)+' · '+(o.mode==='pickup'?'Pickup':'Delivery')+'</span><b>'+money(o.total)+'</b></div><p class="muted">'+o.items.map(x=>x.qty+'× '+esc(x.name)).join(', ')+'</p><button class="btn ghost small" onclick="reorder('+i+')">Reorder</button></div>').join('')
    :'<div class="card empty"><p style="font-size:2.2rem">🧁</p><p>No orders yet — your first bake is waiting.</p><a class="btn" href="menu.html">Browse the menu</a></div>')+
  '<h2 style="margin-top:36px">Favourites</h2>'+(favProducts.length?'<div class="grid g4">'+favProducts.map(productCard).join('')+'</div>':'<p class="muted">Tap the heart on any product to save it here. <a href="menu.html">Find a favourite</a></p>')+
  '<h2 style="margin-top:36px">Saved cake designs</h2>'+(designs.length?designs.map(d=>'<div class="card" style="padding:18px;margin-bottom:12px"><b>'+money(d.price)+'</b> · '+esc(d.desc)+'</div>').join(''):'<p class="muted">No saved designs yet. <a href="custom-cake.html">Design a cake</a></p>')+
  '<h2 style="margin-top:36px">Tasting bookings</h2>'+(bookings.length?bookings.map(b=>'<p>🍰 '+esc(b.date)+' · '+esc(b.time)+' · '+b.guests+' guests</p>').join(''):'<p class="muted">No tastings booked. <a href="celebrations.html">Book a tasting</a></p>')+
  '<div class="split" style="margin-top:36px"><div class="card" style="padding:24px"><h3>Profile</h3><form onsubmit="return saveProfile(event)"><label for="pname">Name</label><input id="pname" value="'+esc(u.name)+'"><label for="pphone">Phone</label><input id="pphone" value="'+esc(u.phone||'')+'"><p class="muted" style="font-size:.9rem">'+esc(u.email)+'</p><p class="err" id="perr"></p><button class="btn small" type="submit">Save profile</button></form></div>'+
  '<div class="card" style="padding:24px"><h3>Delivery addresses</h3><div id="addrlist"></div><form onsubmit="return addAddress(event)"><label for="newaddr">Add an address</label><input id="newaddr"><p class="err" id="aerr"></p><button class="btn small" type="submit">Add address</button></form></div></div>'+
  '<p style="margin-top:30px"><button class="btn ghost" onclick="logout()">Sign out</button></p></section></div>';
  drawRewards();drawAddresses();
}
function drawRewards(){const el=$('#myrewards');if(!el)return;const u=currentUser();
  const mine=store.get('rewards',[]).filter(r=>r.email===u.email);
  el.innerHTML=mine.length?mine.map(r=>'<p>🎟️ <b>'+r.code+'</b> — '+r.pct+'% off '+(r.used?'<span class="muted">(used)</span>':'<span class="open-now">ready at checkout</span>')+'</p>').join(''):''}
function redeem(cost,pct){const u=currentUser();if((u.points||0)<cost){toast('Not enough points yet');return}
  u.points-=cost;saveUser(u);const code='CRUMB'+pct+'-'+Math.random().toString(36).slice(2,7).toUpperCase();
  const rewards=store.get('rewards',[]);rewards.unshift({code,pct,email:u.email,used:false});store.set('rewards',rewards);
  openModal('<div style="text-align:center"><p style="font-size:2.6rem;margin:0">🎟️</p><h3>Your '+pct+'% off code</h3><p style="font-size:1.6rem"><b>'+code+'</b></p><p class="muted">Use it at checkout. It is saved in your dashboard too.</p><button class="btn" onclick="closeModal()">Lovely</button></div>');
  pageDashboard()}
function reorder(i){const u=currentUser();const o=store.get('orders',[]).filter(x=>x.email===u.email)[i];if(!o)return;
  const c=cart();o.items.forEach(x=>{const ex=c.find(y=>y.key===x.key);if(ex)ex.qty+=x.qty;else c.push({...x})});setCart(c);toast('Order '+o.num+' added back to your basket');openDrawer()}
function saveProfile(e){e.preventDefault();const u=currentUser();const name=$('#pname').value.trim();
  if(name.length<2){$('#perr').textContent='Please enter your name.';return false}
  u.name=name;u.phone=$('#pphone').value.trim();saveUser(u);renderChrome();toast('Profile saved ✓');return false}
function drawAddresses(){const el=$('#addrlist');if(!el)return;const u=currentUser();
  el.innerHTML=(u.addresses&&u.addresses.length)?u.addresses.map((a,i)=>'<p>🏠 '+esc(a)+' <button class="btn ghost small" onclick="removeAddress('+i+')">Remove</button></p>').join(''):'<p class="muted">No saved addresses yet.</p>'}
function addAddress(e){e.preventDefault();const a=$('#newaddr').value.trim();
  if(a.length<8){$('#aerr').textContent='Please enter a full address.';return false}
  const u=currentUser();u.addresses=u.addresses||[];u.addresses.push(a);saveUser(u);$('#newaddr').value='';$('#aerr').textContent='';drawAddresses();toast('Address saved 🏠');return false}
function removeAddress(i){const u=currentUser();u.addresses.splice(i,1);saveUser(u);drawAddresses();toast('Address removed')}
function logout(){store.set('session',null);toast('Signed out — see you soon 🥐');location.href='index.html'}

/* ---------- about / locations / faq / contact ---------- */
function pageAbout(){
  $('#app').innerHTML='<div class="wrap"><section><p class="eyebrow">Our story</p><h1>From one oven to five neighbourhoods</h1>'+
  '<div class="split"><div><p style="font-size:1.1rem">CrumbCraft began in 2014 as a single Maple Street bakery with one deck oven, a sourdough starter named Doughbi-Wan, and a stubborn belief: bread should take its time.</p><p>Twelve years on we bake for five neighbourhoods, but nothing essential has changed. Our sourdough still ferments for 48 hours. Our butter still comes from the same family dairy. Every celebration cake is still sketched by hand before it is baked.</p><p>We mill heritage grains with local farmers, rescue surplus bread into puddings and crumbs so almost nothing is wasted, and train a new class of apprentice bakers every spring.</p></div>'+
  '<img src="'+img(2253643)+'" alt="Inside the flagship CrumbCraft bakery" style="width:100%;height:380px;object-fit:cover;border-radius:22px;box-shadow:var(--shadow)"></div></section>'+
  '<section><div class="grid g4"><div class="card stat"><b>2014</b>founded</div><div class="card stat"><b>5</b>neighbourhood stores</div><div class="card stat"><b>48h</b>sourdough fermentation</div><div class="card stat"><b>120+</b>wedding cakes a year</div></div></section>'+
  '<section><h2>Meet the bakers</h2><div class="grid g3">'+
  [['Maya Chen','Head Baker','Trained in Paris, obsessed with lamination. Her croissant has a waiting list.'],
   ['Tomás Rivera','Cake Studio Lead','Sketches every wedding cake by hand; believes berries belong on everything.'],
   ['Aisha Bello','Head of Bread','Guardian of the starter, champion of heritage grains and slow mornings.']].map(t=>'<div class="card" style="padding:24px"><h3>'+t[0]+'</h3><p><span class="tag">'+t[1]+'</span></p><p>'+t[2]+'</p></div>').join('')+'</div></section>'+
  '<section><div class="split"><img src="'+img(683039)+'" alt="CrumbCraft café seating" style="width:100%;height:340px;object-fit:cover;border-radius:22px;box-shadow:var(--shadow)"><div><h2>Sourced close to home</h2><p>Flour from mills within 80 miles, eggs from free-range farms we visit twice a year, berries picked at peak season and frozen within hours for winter cakes.</p><p><a class="btn" href="locations.html">Visit a store</a> <a class="btn ghost" href="contact.html">Wholesale enquiries</a></p></div></div></section></div>';
}
function pageLocations(){
  $('#app').innerHTML='<div class="wrap"><section><p class="eyebrow">Visit us</p><h1>Our stores</h1>'+
  '<div class="filters"><div><label for="locq">Search by area or street</label><input id="locq" type="search" oninput="drawStores()"></div></div>'+
  '<div class="grid g3" id="storegrid"></div></section></div>';
  drawStores();
}
function drawStores(){const q=($('#locq')?$('#locq').value:'').toLowerCase();const pref=store.get('preferredStore',0);
  const list=STORES.map((s,i)=>[s,i]).filter(([s])=>!q||(s.name+' '+s.area+' '+s.addr).toLowerCase().includes(q));
  $('#storegrid').innerHTML=list.length?list.map(([s,i])=>{const open=storeOpen(s);
    return '<article class="card"><img src="'+img(s.img)+'" alt="'+esc(s.name)+'" style="width:100%;height:190px;object-fit:cover"><div class="storecard" style="padding:20px"><h3>'+esc(s.name)+'</h3>'+
    '<p>📍 '+esc(s.addr)+'<br>📞 <a href="tel:'+s.phone.replace(/[^+\d]/g,'')+'">'+s.phone+'</a><br>🕐 Today '+todayHours(s)+' · <span class="'+(open?'open-now':'closed-now')+'">'+(open?'Open now':'Closed — opens '+fmtHour(s.open))+'</span></p>'+
    '<p class="muted">'+esc(s.note)+'</p>'+(i===pref?'<p><span class="tag">Your pickup store</span></p>':'')+
    '<p style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn small" onclick="pickStore('+i+')">Order for pickup here</button><a class="btn ghost small" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s.addr)+'">Directions</a></p></div></article>'}).join('')
  :'<div class="card empty" style="grid-column:1/-1"><p>No store matches that area yet.</p><button class="btn" onclick="document.getElementById(\'locq\').value=\'\';drawStores()">Show all stores</button></div>'}
function pickStore(i){store.set('preferredStore',i);toast(STORES[i].area+' set as your pickup store 🏪');drawStores()}
const FAQS=[
['How much notice do custom cakes need?','48 hours for celebration cakes, 4–8 weeks for wedding cakes in peak season. The cake builder enforces the 48-hour minimum automatically.'],
['Do you offer eggless, vegan or gluten-free bakes?','Yes — filter the menu by dietary needs. Our eggless vanilla sponge and gluten-free torte are baked in a separate morning shift to reduce cross-contact.'],
['What allergens should I know about?','Every product lists its allergens. Our kitchens handle wheat, milk, egg, nuts, soy and sesame, so tell us about severe allergies in the order note and we will call you before baking.'],
['How does delivery work?','Delivery is $4.95 and free on orders over $50, within 6 miles of any store, in two-hour windows from 8 AM to 6 PM. Cakes travel in chilled, level boxes.'],
['Can I change or cancel an order?','Yes — up to 24 hours before pickup or delivery for a full refund. Custom cakes can be changed up to 48 hours ahead. Call your store with your order number.'],
['How should I store my cake?','Buttercream cakes keep 2 days at cool room temperature, away from sunlight. Cheesecakes and cream tarts belong in the fridge and taste best within 3 days.'],
['Do you bake for weddings and large events?','Happily — see our celebrations page for packages, a servings calculator and tasting bookings.'],
['What is Crumb Club?','Our free loyalty club: 1 point per $1, 50 bonus points when you join, and 10–20% off codes when you redeem 100 or 250 points in your dashboard.'],
['Do you offer wholesale?','Yes, for cafés, grocers and offices — breads, pastries and cakes at trade pricing. Choose “Wholesale” on the contact form and we reply within one business day.'],
['What payment methods do you accept?','Card and cash at pickup or on delivery. Online orders are confirmed instantly with an order number; you pay when you receive your bakes.'],
['Can I write a message on a cake?','Of course — add up to 40 characters on menu cakes, or use the inscription field in the custom cake builder and see it on the preview.']];
function pageFaq(){
  $('#app').innerHTML='<div class="wrap"><section style="max-width:820px;margin:0 auto"><p class="eyebrow">Good to know</p><h1>Frequently asked questions</h1>'+
  '<div class="accordion">'+FAQS.map((f,i)=>'<div class="item'+(i===0?' open':'')+'"><button class="q" onclick="this.parentElement.classList.toggle(\'open\')">'+f[0]+'</button><div class="a"><p>'+f[1]+'</p></div></div>').join('')+'</div>'+
  '<p style="text-align:center;margin-top:26px">Still curious? <a class="btn" href="contact.html">Ask us anything</a></p></section></div>';
}
function pageContact(){
  const topic=new URLSearchParams(location.search).get('topic');
  $('#app').innerHTML='<div class="wrap"><section><p class="eyebrow">Say hello</p><h1>Contact us</h1><div class="split">'+
  '<div class="card" style="padding:26px"><form onsubmit="return sendMessage(event)">'+
  '<label for="ctopic">Topic</label><select id="ctopic"><option>General question</option><option>Order help</option><option>Custom cake enquiry</option><option'+(topic==='wholesale'?' selected':'')+'>Wholesale</option><option>Feedback</option></select>'+
  '<label for="cname">Your name</label><input id="cname" autocomplete="name"><label for="cemail">Email</label><input id="cemail" type="email" autocomplete="email">'+
  '<label for="cmsg">Message</label><textarea id="cmsg" rows="5"></textarea><p class="err" id="cerr"></p>'+
  '<button class="btn" type="submit">Send message</button></form><div id="sentmsgs"></div></div>'+
  '<div><div class="card" style="padding:24px"><h3>Flagship store</h3><p>128 Maple Street, Downtown<br>📞 <a href="tel:+15550142201">+1 (555) 014-2201</a><br>✉️ hello@crumbcraft.example</p><p>Today: '+todayHours(STORES[0])+' · <span class="'+(storeOpen(STORES[0])?'open-now':'closed-now')+'">'+(storeOpen(STORES[0])?'Open now':'Closed')+'</span></p><p><a class="btn ghost small" href="locations.html">All 5 stores</a></p></div>'+
  '<img src="'+img(205961)+'" alt="CrumbCraft patisserie counter" style="width:100%;height:260px;object-fit:cover;border-radius:20px;margin-top:20px;box-shadow:var(--shadow)"></div></div></section></div>';
  drawSent();
}
function sendMessage(e){e.preventDefault();const name=$('#cname').value.trim(),email=$('#cemail').value.trim(),msg=$('#cmsg').value.trim(),topic=$('#ctopic').value;
  const err=m=>{$('#cerr').textContent=m;return false};
  if(name.length<2)return err('Please tell us your name.');
  if(!validEmail(email))return err('Please enter a valid email address.');
  if(msg.length<10)return err('Please write a little more (at least 10 characters) so we can help.');
  const msgs=store.get('messages',[]);msgs.unshift({id:Date.now(),topic,name,email,msg,at:new Date().toISOString()});store.set('messages',msgs);
  $('#cerr').textContent='';e.target.reset();toast('Message sent — we reply within one business day 💌');drawSent();return false}
function drawSent(){const el=$('#sentmsgs');if(!el)return;const msgs=store.get('messages',[]);
  el.innerHTML=msgs.length?'<h3 style="margin-top:22px">Your sent messages</h3>'+msgs.slice(0,5).map(m=>'<p><span class="tag">'+esc(m.topic)+'</span> '+esc(m.msg.slice(0,90))+(m.msg.length>90?'…':'')+'</p>').join(''):''}

/* ---------- init ---------- */
document.addEventListener('DOMContentLoaded',()=>{
  renderChrome();
  const page=document.body.dataset.page;
  ({'index.html':pageIndex,'menu.html':pageMenu,'custom-cake.html':pageCustom,'celebrations.html':pageCelebrations,
    'checkout.html':pageCheckout,'dashboard.html':pageDashboard,'login.html':pageLogin,'signup.html':pageSignup,
    'forgot.html':pageForgot,'about.html':pageAbout,'locations.html':pageLocations,'faq.html':pageFaq,'contact.html':pageContact}[page]||pageIndex)();
});
