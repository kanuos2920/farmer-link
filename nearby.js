/* nearby.js */

const SHOPS = [
  {id:'s1',type:'shop',name:'Green Harvest Agri Store',sub:'Full-Service Agri Shop',icon:'🏪',dist:'1.2 km',open:true,tags:['seeds','fertilizer','equipment','pesticide'],items:'Certified Seeds, NPK, Drip Kits, Pumps',hours:'Mon–Sat 8am–7pm',phone:'+91 98765 43210',pin:{top:'38%',left:'56%'}},
  {id:'s2',type:'shop',name:'Kissan Seeds Centre',sub:'Seeds Specialist',icon:'🌱',dist:'2.4 km',open:true,tags:['seeds','fertilizer'],items:'Hybrid Seeds, Organic Fertilizers, Soil Kits',hours:'Mon–Sun 7am–8pm',phone:'+91 94321 56789',pin:{top:'24%',left:'32%'}},
  {id:'s3',type:'shop',name:'Bhumi Agro Equipment',sub:'Equipment & Tools',icon:'🔧',dist:'3.1 km',open:false,tags:['equipment'],items:'Tractors, Tillers, Sprayers, Pipes',hours:'Mon–Sat 9am–6pm',phone:'+91 87654 32109',pin:{top:'62%',left:'66%'}},
  {id:'s4',type:'shop',name:'Nala Fertilizer Depot',sub:'Fertilizer & Chemicals',icon:'🧪',dist:'4.5 km',open:true,tags:['fertilizer','pesticide'],items:'Urea, DAP, Micronutrients, Neem Oil',hours:'Mon–Sat 8am–6pm',phone:'+91 76543 21098',pin:{top:'76%',left:'38%'}},
  {id:'s5',type:'shop',name:'Surabhi Crop Science',sub:'Precision Agri Store',icon:'🏪',dist:'5.8 km',open:true,tags:['seeds','fertilizer','pesticide'],items:'Premium Seeds, Bio-Fertilizers, IPM Products',hours:'Mon–Sun 7:30am–7:30pm',phone:'+91 65432 10987',pin:{top:'20%',left:'72%'}},
];
const MARKETS = [
  {id:'m1',type:'market',name:'Kātpādi APMC Mandi',sub:'Wholesale Grain Market',icon:'🛒',dist:'0.8 km',open:true,tags:['grain','wholesale'],items:'Wheat, Rice, Sorghum, Maize, Pulses',hours:'Mon–Sat 6am–2pm',phone:'+91 41652 30000',pin:{top:'46%',left:'48%'}},
  {id:'m2',type:'market',name:'Vellore Vegetable Hub',sub:'Fresh Produce Market',icon:'🥦',dist:'3.2 km',open:true,tags:['vegetables','direct'],items:'Tomatoes, Onions, Chilies, Greens',hours:'Daily 5am–12pm',phone:'+91 41654 21000',pin:{top:'30%',left:'58%'}},
  {id:'m3',type:'market',name:'TN Collection Centre',sub:'Govt Procurement Center',icon:'🏦',dist:'4.9 km',open:true,tags:['collection','government'],items:'Paddy, Groundnut (MSP)',hours:'Mon–Fri 9am–5pm',phone:'+91 41656 78900',pin:{top:'68%',left:'28%'}},
  {id:'m4',type:'market',name:'Arcot Direct Market',sub:'Farmer-Direct Market',icon:'🤝',dist:'8.1 km',open:true,tags:['direct','vegetables','grain'],items:'All crops — no middlemen, fair price guarantee',hours:'Tue & Fri 6am–1pm',phone:'+91 41650 12345',pin:{top:'84%',left:'56%'}},
];

let currentTab = 'shops';
let currentTag = 'all';
let selectedId = null;

const shopFilters = ['all','seeds','fertilizer','equipment','pesticide'];
const mktFilters  = ['all','grain','vegetables','direct','collection','government'];

function renderPins(data) {
  document.querySelectorAll('.map-pin').forEach(p => p.remove());
  data.forEach(p => {
    const pin = document.createElement('div');
    pin.className = `map-pin${p.id === selectedId ? ' selected' : ''}`;
    pin.style.top  = p.pin.top;
    pin.style.left = p.pin.left;
    const cls = p.type === 'shop' ? 'shop' : 'mkt';
    pin.innerHTML = `<div class="pin-body ${cls}"><span>${p.icon}</span></div><div class="pin-label">${p.name.split(' ')[0]}</div>`;
    pin.onclick = () => showDetail(p.id);
    document.getElementById('mapCanvas').appendChild(pin);
  });
}

function renderList(data) {
  const list = document.getElementById('placeList');
  if (!data.length) {
    list.innerHTML = `<div style="padding:40px;text-align:center;font-family:var(--font-mono);font-size:.75rem;color:var(--text3);letter-spacing:1px;">NO RESULTS FOUND</div>`;
    return;
  }
  list.innerHTML = '';
  data.forEach(p => {
    const chips = p.tags.slice(0,3).map(t => `<span class="place-chip">${t.toUpperCase()}</span>`).join('');
    const openBadge = p.open ? `<span class="badge badge-green" style="font-size:.6rem;">OPEN</span>` : `<span class="badge badge-red" style="font-size:.6rem;">CLOSED</span>`;
    const row = document.createElement('div');
    row.className = `place-row${p.id === selectedId ? ' selected' : ''}`;
    row.innerHTML = `
      <div class="place-emoji-box">${p.icon}</div>
      <div class="place-info">
        <div class="place-name">${p.name}</div>
        <div class="place-type">${p.sub}</div>
        <div class="place-chips">${chips}</div>
      </div>
      <div class="place-meta">
        <div class="place-dist">${p.dist}</div>
        ${openBadge}
        <button class="place-dir-btn" onclick="event.stopPropagation();alert('Directions to ${p.name} — available in full app')">→ DIR</button>
      </div>`;
    row.onclick = () => showDetail(p.id);
    list.appendChild(row);
  });
}

function renderFilterChips() {
  const filters = currentTab === 'shops' ? shopFilters : mktFilters;
  const fc = document.getElementById('filterChips');
  fc.innerHTML = '';
  filters.forEach(f => {
    const btn = document.createElement('button');
    btn.className = `f-chip${f === currentTag ? ' active' : ''}`;
    btn.textContent = f.toUpperCase();
    btn.onclick = () => { currentTag = f; renderFilterChips(); applyFilters(); };
    fc.appendChild(btn);
  });
}

function applyFilters(search = '') {
  const src = currentTab === 'shops' ? SHOPS : MARKETS;
  let data = currentTag === 'all' ? src : src.filter(p => p.tags.includes(currentTag));
  if (search) data = data.filter(p => p.name.toLowerCase().includes(search) || p.items.toLowerCase().includes(search));
  renderList(data);
  renderPins(data);
}

function filterPlaces(val) { applyFilters(val.toLowerCase()); }

function switchTab(tab, btn) {
  currentTab = tab;
  currentTag = 'all';
  document.querySelectorAll('.list-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderFilterChips();
  applyFilters();
}

function showDetail(id) {
  selectedId = id;
  const p = [...SHOPS, ...MARKETS].find(x => x.id === id);
  applyFilters(document.getElementById('searchInput').value.toLowerCase());
  const dc = document.getElementById('detailContent');
  dc.innerHTML = `
    <div class="detail-hdr">
      <div class="detail-icon-big">${p.icon}</div>
      <div class="detail-title-block">
        <div class="dt-name">${p.name}</div>
        <div class="dt-type">${p.sub} · ${p.type === 'shop' ? 'AGRI-SHOP' : 'MARKET'}</div>
      </div>
    </div>
    <div class="detail-grid">
      <div class="dg-item"><div class="dg-lbl">Distance</div><div class="dg-val">📍 ${p.dist}</div></div>
      <div class="dg-item"><div class="dg-lbl">Status</div><div class="dg-val" style="color:${p.open?'var(--neon)':'var(--red)'}">${p.open?'OPEN NOW':'CLOSED'}</div></div>
      <div class="dg-item"><div class="dg-lbl">Hours</div><div class="dg-val" style="font-size:.8rem;">${p.hours}</div></div>
      <div class="dg-item"><div class="dg-lbl">Phone</div><div class="dg-val" style="font-size:.8rem;">${p.phone}</div></div>
    </div>
    <div class="detail-items">
      <div class="di-lbl">AVAILABLE ITEMS</div>
      <div class="di-val">${p.items}</div>
    </div>
    <div class="detail-btns">
      <button class="btn btn-neon" onclick="alert('Directions to ${p.name}')">🗺️ DIRECTIONS</button>
      <button class="btn btn-ghost" onclick="location.href='chatbot.html'">💬 ASK AI</button>
    </div>`;
  document.getElementById('detailDrawer').classList.add('open');
  document.getElementById('drawerOverlay').classList.add('show');
}

function closeDetail() {
  document.getElementById('detailDrawer').classList.remove('open');
  document.getElementById('drawerOverlay').classList.remove('show');
  selectedId = null;
  applyFilters(document.getElementById('searchInput').value.toLowerCase());
}

function locateMe() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      p => alert(`📍 Location: ${p.coords.latitude.toFixed(4)}°N, ${p.coords.longitude.toFixed(4)}°E\nShowing nearest places.`),
      () => alert('Location access denied. Please enable in browser settings.')
    );
  }
}

// Init
document.getElementById('shopCount').textContent = SHOPS.length;
document.getElementById('mktCount').textContent  = MARKETS.length;
renderFilterChips();
applyFilters();
