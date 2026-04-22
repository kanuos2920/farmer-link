/* resources.js */

// Hero quick tags
const quickTags = ['PEST CONTROL','ORGANIC FARMING','IRRIGATION','SOIL HEALTH','MARKET TIPS','GOVT SCHEMES'];
const ht = document.getElementById('heroTags');
quickTags.forEach(tag => {
  ht.innerHTML += `<button class="hero-tag" onclick="searchArticles('${tag.toLowerCase()}')">${tag}</button>`;
});

// Featured side
const featSideData = [
  { icon:'💧', title:'Drip Irrigation: Save 40% Water & Boost Yields', meta:'8 min · Irrigation' },
  { icon:'💹', title:'When to Sell Tomatoes: Price Cycle Decoded', meta:'5 min · Market Guide' },
  { icon:'🌿', title:'Make Your Own Compost in 30 Days', meta:'6 min · Soil Health' },
  { icon:'🏛️', title:'2026 Government Farming Schemes — Complete Guide', meta:'10 min · Policy' },
];
const fs = document.getElementById('featSide');
featSideData.forEach(f => {
  fs.innerHTML += `<div class="feat-sm" onclick="location.href='chatbot.html'">
    <div class="feat-sm-icon">${f.icon}</div>
    <div>
      <div class="feat-sm-title">${f.title}</div>
      <div class="feat-sm-meta">${f.meta}</div>
    </div>
  </div>`;
});

// Categories
const cats = [
  { icon:'📚', name:'All Topics', cat:'all', count:48 },
  { icon:'🐛', name:'Pest Control', cat:'pest', count:12 },
  { icon:'🌱', name:'Soil Health', cat:'soil', count:9 },
  { icon:'💧', name:'Irrigation', cat:'water', count:8 },
  { icon:'💹', name:'Market Tips', cat:'market', count:7 },
  { icon:'🌿', name:'Organic', cat:'organic', count:6 },
  { icon:'🏛️', name:'Govt Schemes', cat:'govt', count:5 },
];
const cr = document.getElementById('catRow');
cats.forEach(c => {
  const btn = document.createElement('button');
  btn.className = 'cat-btn';
  btn.innerHTML = `<span>${c.icon}</span> ${c.name} <span class="cat-btn-count">${c.count}</span>`;
  btn.onclick = () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filtered = c.cat === 'all' ? articles : articles.filter(a => a.cat === c.cat);
    renderArticles(filtered);
  };
  cr.appendChild(btn);
});
cr.firstChild.classList.add('active');

// Articles
const articles = [
  { title:'Complete Guide to IPM for Rice', cat:'pest', icon:'🐛', bg:'#0a1a10', badge:'badge-green', tag:'PEST CONTROL', desc:'Identify and manage rice pests using eco-friendly integrated methods that preserve yield.', read:'7 min', author:'Dr. Meena S.' },
  { title:'Organic Fertilizers: What Works Best', cat:'organic', icon:'🌿', bg:'#0a1510', badge:'badge-teal', tag:'ORGANIC', desc:'Compare farmyard manure, green manure, and bio-fertilizers for different crops.', read:'6 min', author:'Agro Team' },
  { title:'How to Read a Soil Health Report', cat:'soil', icon:'🌱', bg:'#100f08', badge:'badge-amber', tag:'SOIL HEALTH', desc:'Understand pH, NPK levels, and what action to take for your specific farm.', read:'5 min', author:'Dr. Ravi K.' },
  { title:'Selling Crops Without Middlemen', cat:'market', icon:'💹', bg:'#080f18', badge:'badge-blue', tag:'MARKET', desc:'Connect directly with buyers and earn 20–40% more from your harvest output.', read:'8 min', author:'FarmLink Team' },
  { title:'Rainwater Harvesting for Small Farms', cat:'water', icon:'💧', bg:'#081018', badge:'badge-blue', tag:'IRRIGATION', desc:'Low-cost structures that work for 1–5 acre farms and dramatically reduce water costs.', read:'9 min', author:'Irrigation Dept.' },
  { title:'Applying for Kisan Credit Card', cat:'govt', icon:'🏛️', bg:'#100818', badge:'badge-teal', tag:'GOVT SCHEME', desc:'Step-by-step guide to apply online and get short-term credit at 4% interest.', read:'4 min', author:'FarmLink Legal' },
  { title:'Companion Planting Strategies', cat:'organic', icon:'🌻', bg:'#101008', badge:'badge-teal', tag:'ORGANIC', desc:'Use companion plants to repel pests and improve yield and soil health naturally.', read:'6 min', author:'Organic Collective' },
  { title:'Post-Harvest Storage Best Practices', cat:'market', icon:'🏚️', bg:'#180a08', badge:'badge-blue', tag:'MARKET', desc:'Reduce post-harvest losses by 50% with proven low-cost storage techniques.', read:'7 min', author:'Dr. Suresh P.' },
];

function renderArticles(data) {
  const ag = document.getElementById('articleGrid');
  ag.innerHTML = '';
  data.forEach((a, i) => {
    const div = document.createElement('div');
    div.className = 'art-card';
    div.style.animationDelay = (i * .06) + 's';
    div.innerHTML = `
      <div class="art-thumb" style="background:${a.bg}">${a.icon}</div>
      <div class="art-body">
        <span class="badge ${a.badge}" style="margin-bottom:10px;">${a.tag}</span>
        <div class="art-title">${a.title}</div>
        <div class="art-desc">${a.desc}</div>
        <div class="art-foot">
          <span class="art-read">⏱ ${a.read} · ${a.author}</span>
          <button class="art-save" title="Save">⊕</button>
        </div>
      </div>`;
    div.onclick = () => location.href = 'chatbot.html';
    ag.appendChild(div);
  });
}
renderArticles(articles);

function searchArticles(val) {
  const v = val.toLowerCase();
  const filtered = v ? articles.filter(a => a.title.toLowerCase().includes(v) || a.desc.toLowerCase().includes(v) || a.cat.includes(v) || a.tag.toLowerCase().includes(v)) : articles;
  renderArticles(filtered);
}

// Videos
const videos = [
  { icon:'🐛', title:'How to Make Neem Oil Spray at Home', meta:'24K views · Pest Control', dur:'7:24', bg:'#0a1510' },
  { icon:'🪱', title:'Vermicomposting Setup Step by Step', meta:'38K views · Soil Health', dur:'12:10', bg:'#100d0a' },
  { icon:'💧', title:'Installing Low-Cost Drip Irrigation', meta:'55K views · Irrigation', dur:'9:42', bg:'#080f18' },
  { icon:'💰', title:'How to Register & Sell at APMC Mandi', meta:'19K views · Market Guide', dur:'6:15', bg:'#10100a' },
];
const vg = document.getElementById('videoGrid');
videos.forEach(v => {
  vg.innerHTML += `<div class="vid-card" onclick="alert('▶ Playing: ${v.title}')">
    <div class="vid-thumb" style="background:${v.bg}">
      ${v.icon}
      <div class="vid-play">▶</div>
      <div class="vid-dur">${v.dur}</div>
    </div>
    <div class="vid-body">
      <div class="vid-title">${v.title}</div>
      <div class="vid-meta">${v.meta}</div>
    </div>
  </div>`;
});

// Crop Calendar
const calCrops = [
  { name:'🌾 Paddy',     sow:[6,7],    grow:[7,8,9],      harvest:[10,11] },
  { name:'🌽 Maize',     sow:[3,4,7,8],grow:[4,5,6,8,9,10],harvest:[7,11,12] },
  { name:'🫘 Groundnut', sow:[1,6,10], grow:[2,3,7,8,11], harvest:[4,9,12] },
  { name:'🍅 Tomato',    sow:[6,10],   grow:[7,8,11,12],  harvest:[9,10,1] },
  { name:'🧅 Onion',     sow:[10,11],  grow:[11,12,1],    harvest:[2,3] },
  { name:'🌶️ Chilli',    sow:[5,6,10], grow:[6,7,8,11,12],harvest:[9,10,1,2] },
];
const cb = document.getElementById('calBody');
calCrops.forEach(c => {
  let row = `<tr><td><div class="cal-crop">${c.name}</div></td>`;
  for (let m = 1; m <= 12; m++) {
    let cls = '', txt = '';
    if (c.sow.includes(m))     { cls='sow'; txt='SOW'; }
    else if (c.harvest.includes(m)) { cls='harvest'; txt='HRV'; }
    else if (c.grow.includes(m))    { cls='grow'; txt='GRW'; }
    row += `<td>${cls ? `<div class="cal-bar ${cls}">${txt}</div>` : ''}</td>`;
  }
  row += '</tr>';
  cb.innerHTML += row;
});

// Experts
const experts = [
  { av:'👨‍🔬', name:'DR. RAVI KUMAR', title:'Soil Scientist, TNAU', tags:['Soil','Organic'], avail:true },
  { av:'👩‍🌾', name:'DR. PRIYA ANAND', title:'Plant Pathologist', tags:['Disease','Pest'], avail:true },
  { av:'🧑‍💼', name:'MR. SENTHIL RAJ', title:'Agri Market Analyst', tags:['Markets','Trading'], avail:false },
  { av:'👩‍🔬', name:'DR. LAKSHMI DEVI', title:'Irrigation Engineer', tags:['Irrigation','Water'], avail:true },
];
const eg = document.getElementById('expertGrid');
experts.forEach(e => {
  const tags = e.tags.map(t => `<span class="exp-tag">${t.toUpperCase()}</span>`).join('');
  const avail = e.avail
    ? `<div class="exp-avail" style="color:var(--neon)">● AVAILABLE TODAY</div>`
    : `<div class="exp-avail" style="color:var(--text3)">○ AVAILABLE TOMORROW</div>`;
  eg.innerHTML += `<div class="exp-card">
    <div class="exp-avatar">${e.av}</div>
    <div class="exp-name">${e.name}</div>
    <div class="exp-title">${e.title}</div>
    <div class="exp-tags">${tags}</div>
    <button class="consult-btn" onclick="alert('Booking consultation with ${e.name}...')">CONSULT NOW</button>
    ${avail}
  </div>`;
});

// Scroll reveal
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.style.opacity='1'; e.target.style.transform='translateY(0)'; }
  });
}, {threshold:0.08});
document.querySelectorAll('.art-card,.vid-card,.exp-card,.feat-sm').forEach(el => {
  el.style.opacity='0'; el.style.transform='translateY(16px)';
  el.style.transition='opacity .5s ease, transform .5s ease';
  obs.observe(el);
});
