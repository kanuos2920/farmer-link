/* index.js — FarmLink Landing Page */

// ── TERMINAL ANIMATION ──
const termLines = [
  { type: 'out', cls: 'green', text: '✓ System online — FarmLink v2.0' },
  { type: 'out', cls: '', text: '  Connecting to data feeds...' },
  { type: 'out', cls: 'green', text: '✓ Weather API         [LIVE]' },
  { type: 'out', cls: 'green', text: '✓ Market Data         [LIVE]' },
  { type: 'out', cls: 'green', text: '✓ AI Assistant        [READY]' },
  { type: 'out', cls: 'green', text: '✓ Location Services   [ACTIVE]' },
  { type: 'out', cls: '', text: '' },
  { type: 'out', cls: 'amber', text: '  Farmers online:     50,241' },
  { type: 'out', cls: 'amber', text: '  Active queries:     1,892' },
  { type: 'out', cls: '', text: '' },
  { type: 'prompt', text: 'Status: ALL SYSTEMS OPERATIONAL' },
];

const termBody = document.getElementById('terminalBody');
let lineIdx = 0;

function addTermLine() {
  if (lineIdx >= termLines.length) {
    const cursor = document.createElement('div');
    cursor.className = 't-line';
    cursor.innerHTML = '<span class="t-prompt">$</span> <span class="t-cursor"></span>';
    termBody.appendChild(cursor);
    return;
  }
  const l = termLines[lineIdx++];
  const div = document.createElement('div');
  div.className = 't-line';
  div.style.animationDelay = '0s';
  if (l.type === 'prompt') {
    div.innerHTML = `<span class="t-prompt">$</span> <span class="t-cmd" style="color:var(--neon)">${l.text}</span>`;
  } else {
    div.innerHTML = `<span class="t-out ${l.cls}">${l.text}</span>`;
  }
  termBody.appendChild(div);
  termBody.scrollTop = termBody.scrollHeight;
  setTimeout(addTermLine, 180);
}
setTimeout(addTermLine, 600);

// ── TICKER ──
const tickerData = [
  { icon: '🌾', name: 'WHEAT',   price: '₹2,340', change: '+1.8%', up: true },
  { icon: '🍚', name: 'RICE',    price: '₹3,850', change: '+2.0%', up: true },
  { icon: '🍅', name: 'TOMATO',  price: '₹620',   change: '+12.3%',up: true },
  { icon: '🌽', name: 'MAIZE',   price: '₹1,420', change: '-1.2%', up: false },
  { icon: '🧅', name: 'ONION',   price: '₹480',   change: '-4.4%', up: false },
  { icon: '🫘', name: 'LENTILS', price: '₹5,200', change: '0.0%',  up: null },
  { icon: '🌶️', name: 'CHILLI',  price: '₹8,200', change: '+4.1%', up: true },
  { icon: '🥭', name: 'MANGO',   price: '₹2,100', change: '-3.7%', up: false },
  { icon: '🥔', name: 'POTATO',  price: '₹390',   change: '+1.3%', up: true },
  { icon: '🌿', name: 'SOYBEAN', price: '₹3,900', change: '+0.8%', up: true },
];

const track = document.getElementById('tickerTrack');
const buildTicker = (data) => data.map(d => {
  const cls = d.up === true ? 't-up' : d.up === false ? 't-down' : '';
  return `<span class="ticker-item">
    <span class="t-icon">${d.icon}</span>
    <span>${d.name}</span>
    <span>${d.price}/Qtl</span>
    <span class="${cls}">${d.up === true ? '▲' : d.up === false ? '▼' : '–'} ${d.change}</span>
  </span>`;
}).join('');
track.innerHTML = buildTicker(tickerData) + buildTicker(tickerData); // duplicate for loop

// ── FEATURES ──
const features = [
  { num:'01', icon:'🌦️', name:'WEATHER INTELLIGENCE', desc:'Hyper-local forecasts, hourly updates, rain alerts and 7-day outlooks tailored to your farm location.', link:'weather.html' },
  { num:'02', icon:'💹', name:'LIVE MARKET PRICES', desc:'Real-time crop price data from 1500+ mandis. Trend analysis and sell-timing recommendations.', link:'weather.html' },
  { num:'03', icon:'🤖', name:'AI ASSISTANT', desc:'24/7 multilingual AI chatbot for crop guidance, pest diagnosis, soil health, and expert consultations.', link:'chatbot.html' },
  { num:'04', icon:'📍', name:'LOCATION SERVICES', desc:'Find nearest agri-shops, mandis, and collection centers. Map-based discovery with turn-by-turn directions.', link:'nearby.html' },
  { num:'05', icon:'📚', name:'KNOWLEDGE HUB', desc:'Guides, video tutorials, crop calendars, and expert articles on sustainable and modern farming techniques.', link:'resources.html' },
  { num:'06', icon:'🌿', name:'SUSTAINABILITY TOOLS', desc:'Carbon footprint tracking, organic certification pathways, and water conservation planning tools.', link:'resources.html' },
];
const fg = document.getElementById('featuresGrid');
features.forEach((f, i) => {
  fg.innerHTML += `
  <a href="${f.link}" class="feat-card fade-up" style="animation-delay:${i * .08}s">
    <div class="feat-num">// ${f.num}</div>
    <div class="feat-icon-wrap">${f.icon}</div>
    <div class="feat-name">${f.name}</div>
    <div class="feat-desc">${f.desc}</div>
    <div class="feat-link">EXPLORE MODULE →</div>
  </a>`;
});

// ── STEPS ──
const steps = [
  { n:'01', title:'SIGN UP FREE', desc:'Create your account in under 2 minutes. No tech expertise required.' },
  { n:'02', title:'SET LOCATION', desc:'Allow location access for hyper-local weather, prices and nearby services.' },
  { n:'03', title:'EXPLORE TOOLS', desc:'Access weather, market data, AI chat and location services instantly.' },
  { n:'04', title:'GROW SMARTER', desc:'Apply data-driven insights and watch your productivity and income rise.' },
];
const sr = document.getElementById('stepsRow');
steps.forEach((s, i) => {
  sr.innerHTML += `
  <div class="step-card fade-up" style="animation-delay:${i*.1}s">
    <div class="step-num-wrap">
      <div class="step-ring"></div>
      <div class="step-ring r2"></div>
      <div class="step-circle">${s.n}</div>
    </div>
    <div class="step-title">${s.title}</div>
    <div class="step-desc">${s.desc}</div>
  </div>`;
});

// ── METRICS ──
const metrics = [
  { val:'50K+', lbl:'Farmers Active' },
  { val:'1.5M', lbl:'Queries Resolved' },
  { val:'98%', lbl:'Uptime SLA' },
  { val:'200+', lbl:'Villages Covered' },
  { val:'12', lbl:'Languages Supported' },
];
const mg = document.getElementById('metricsGrid');
metrics.forEach(m => {
  mg.innerHTML += `<div class="metric-item"><div class="metric-val">${m.val}</div><div class="metric-lbl">${m.lbl}</div></div>`;
});

// ── PAGES SHOWCASE ──
const pages = [
  { cls:'c1', icon:'🌦️', tag:'MODULE 01', title:'WEATHER & MARKET PRICES', href:'weather.html',
    desc:'Real-time weather dashboards, 7-day forecasts, hourly breakdowns, farm alerts, and live market price tables with trend indicators.',
    feats:['Live Forecast','Farm Alerts','Price Table','Sell Signals'] },
  { cls:'c2', icon:'🤖', tag:'MODULE 02', title:'AI FARMING ASSISTANT', href:'chatbot.html',
    desc:'An intelligent chatbot trained on agricultural data. Ask about crops, pests, irrigation, market timing, and government schemes — any time.',
    feats:['24/7 Chat','Multilingual','Keyword AI','Expert Routing'] },
  { cls:'c3', icon:'📍', tag:'MODULE 03', title:'FIND NEARBY SERVICES', href:'nearby.html',
    desc:'Interactive map to find nearest agri-input shops and crop-selling markets. Filter by category, distance, and opening status.',
    feats:['Live Map','Shop Finder','Market Locator','Directions'] },
  { cls:'c4', icon:'📚', tag:'MODULE 04', title:'KNOWLEDGE HUB', href:'resources.html',
    desc:'Library of farming guides, video tutorials, interactive crop calendar, expert connect portal, and government scheme information.',
    feats:['Guides','Video Tutorials','Crop Calendar','Expert Connect'] },
];
const pg = document.getElementById('pagesGrid');
pages.forEach(p => {
  const featsHtml = p.feats.map(f => `<span class="pg-feat">${f}</span>`).join('');
  pg.innerHTML += `
  <a href="${p.href}" class="pg-card ${p.cls}">
    <div class="pg-icon">${p.icon}</div>
    <div class="pg-body">
      <div class="pg-tag">${p.tag}</div>
      <div class="pg-title">${p.title}</div>
      <div class="pg-desc">${p.desc}</div>
      <div class="pg-features">${featsHtml}</div>
    </div>
  </a>`;
});

// ── TESTIMONIALS ──
const testis = [
  { av:'👨‍🌾', text:"FarmLink's weather alerts saved my entire wheat crop last season. Got a hail warning 2 days early and covered everything in time. This platform is a game-changer.", name:'Raju Sharma', loc:'Madhya Pradesh, IN' },
  { av:'👩‍🌾', text:"Found a direct buyer market 8km away using FarmLink. No middlemen — I sold my tomatoes for 40% more. The market intelligence feature alone is worth everything.", name:'Priya Devi', loc:'Tamil Nadu, IN' },
  { av:'🧑‍🌾', text:"The AI chatbot answered my rice blight question at midnight. Clear, helpful, in my own language. I was completely amazed at how accurate the diagnosis was.", name:'Abubakar Musa', loc:'Kano State, NG' },
];
const tg = document.getElementById('testiGrid');
testis.forEach(t => {
  tg.innerHTML += `
  <div class="testi-card">
    <div class="testi-quote">"</div>
    <div class="testi-text">${t.text}</div>
    <div class="testi-author">
      <div class="testi-av">${t.av}</div>
      <div>
        <div class="testi-name">${t.name}</div>
        <div class="testi-loc">📍 ${t.loc}</div>
      </div>
    </div>
  </div>`;
});

// ── SCROLL REVEAL ──
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.feat-card, .step-card, .pg-card, .testi-card, .metric-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  obs.observe(el);
});
