/* weather.js */

// ── CURRENT WEATHER ──
const conditions = [
  { icon:'⛅', desc:'Partly Cloudy', temp: 28 },
  { icon:'☀️', desc:'Sunny', temp: 32 },
  { icon:'🌤️', desc:'Mostly Clear', temp: 30 },
  { icon:'🌦️', desc:'Light Showers', temp: 25 },
];
const cond = conditions[Math.floor(Math.random() * conditions.length)];
document.getElementById('wIcon').textContent = cond.icon;
document.getElementById('wTemp').textContent = cond.temp + '°C';
document.getElementById('wDesc').textContent = cond.desc;
document.getElementById('wsHumid').textContent = '72%';
document.getElementById('wsWind').textContent = '14';
document.getElementById('wsRain').textContent = '2.4';
document.getElementById('wsUV').textContent = 'UV 6';

if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    p => { document.getElementById('wLoc').innerHTML = `<span class="loc-dot"></span> ${p.coords.latitude.toFixed(2)}°N, ${p.coords.longitude.toFixed(2)}°E`; },
    () => { document.getElementById('wLoc').innerHTML = `<span class="loc-dot"></span> Kātpādi, Tamil Nadu, IN`; }
  );
} else {
  document.getElementById('wLoc').innerHTML = `<span class="loc-dot"></span> Kātpādi, Tamil Nadu, IN`;
}

// ── ALERTS ──
const alerts = [
  { type:'warn', icon:'🌡️', title:'Heat Advisory — Fri & Sat', desc:'Temperatures expected to reach 38°C. Avoid field work between 11am–3pm. Ensure crops are well-irrigated.' },
  { type:'info', icon:'🌧️', title:'Rain Expected Tomorrow', desc:'Moderate rainfall of 8–12mm forecast. Avoid pesticide spraying. Delay fertilizer application by 2 days.' },
  { type:'good', icon:'✔', title:'Good Sowing Window — Next 3 Days', desc:'Mild temperatures and light soil moisture make this an ideal window for sowing groundnut and cowpea.' },
  { type:'good', icon:'📈', title:'Tomato Prices Rising +12%', desc:'Consider delaying harvest sale by 3–5 days for better returns. Peak expected Thursday–Friday.' },
];
const al = document.getElementById('alertsList');
alerts.forEach(a => {
  al.innerHTML += `<div class="alert-row ${a.type}">
    <div class="al-icon">${a.icon}</div>
    <div>
      <div class="al-title ${a.type}">${a.title}</div>
      <div class="al-desc">${a.desc}</div>
    </div>
  </div>`;
});

// ── FORECAST ──
const fDays  = ['Today','Tue','Wed','Thu','Fri','Sat','Sun'];
const fIcons = ['🌤️','☀️','🌦️','⛅','🌧️','☀️','🌤️'];
const fHi    = [31,33,28,29,25,34,32];
const fLo    = [22,23,21,20,19,24,22];
const fRain  = [10,5,40,25,80,5,15];
const fr = document.getElementById('forecastRow');
fDays.forEach((d,i) => {
  fr.innerHTML += `<div class="f-day${i===0?' active':''}">
    <div class="f-name">${d}</div>
    <span class="f-ico">${fIcons[i]}</span>
    <div class="f-hi">${fHi[i]}°</div>
    <div class="f-lo">${fLo[i]}° lo</div>
    <div class="f-rain">💧${fRain[i]}%</div>
  </div>`;
});

// ── HOURLY ──
const hTimes = ['6am','7am','8am','9am','10am','11am','12pm','1pm','2pm','3pm','4pm','5pm','6pm'];
const hIcons = ['🌤️','🌤️','☀️','☀️','☀️','⛅','⛅','🌦️','🌦️','⛅','🌤️','🌤️','🌙'];
const hTemps = [24,25,26,28,30,31,31,30,29,28,27,26,24];
const hr = document.getElementById('hourlyRow');
hTimes.forEach((h,i) => {
  hr.innerHTML += `<div class="h-item">
    <div class="h-time">${h}</div>
    <span class="h-ico">${hIcons[i]}</span>
    <div class="h-temp">${hTemps[i]}°</div>
    <div class="h-rain">${Math.floor(Math.random()*50)}%</div>
  </div>`;
});

// ── MARKET DATA ──
const allCrops = [
  {name:'Wheat',     icon:'🌾', cat:'grain',  price:2340, delta:+42,  pct:'+1.8%', sig:'buy' },
  {name:'Rice',      icon:'🍚', cat:'grain',  price:3850, delta:+75,  pct:'+2.0%', sig:'buy' },
  {name:'Maize',     icon:'🌽', cat:'grain',  price:1420, delta:-18,  pct:'-1.2%', sig:'hold'},
  {name:'Sorghum',   icon:'🌾', cat:'grain',  price:1680, delta:0,    pct:'0.0%',  sig:'hold'},
  {name:'Tomato',    icon:'🍅', cat:'veggie', price:620,  delta:+68,  pct:'+12.3%',sig:'buy' },
  {name:'Onion',     icon:'🧅', cat:'veggie', price:480,  delta:-22,  pct:'-4.4%', sig:'wait'},
  {name:'Potato',    icon:'🥔', cat:'veggie', price:390,  delta:+5,   pct:'+1.3%', sig:'hold'},
  {name:'Chilli',    icon:'🌶️', cat:'veggie', price:8200, delta:+320, pct:'+4.1%', sig:'buy' },
  {name:'Mango',     icon:'🥭', cat:'fruit',  price:2100, delta:-80,  pct:'-3.7%', sig:'wait'},
  {name:'Banana',    icon:'🍌', cat:'fruit',  price:560,  delta:+10,  pct:'+1.8%', sig:'hold'},
  {name:'Lentils',   icon:'🫘', cat:'pulse',  price:5200, delta:0,    pct:'0.0%',  sig:'hold'},
  {name:'Chickpea',  icon:'🫘', cat:'pulse',  price:4800, delta:+100, pct:'+2.1%', sig:'buy' },
];

const tabDefs = ['ALL','GRAIN','VEGGIE','FRUIT','PULSE'];
const mktTabs = document.getElementById('mktTabs');
tabDefs.forEach((t,i) => {
  const btn = document.createElement('button');
  btn.className = 'mkt-tab' + (i===0?' active':'');
  btn.textContent = t;
  btn.onclick = () => {
    document.querySelectorAll('.mkt-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderCrops(t === 'ALL' ? allCrops : allCrops.filter(c => c.cat === t.toLowerCase()));
  };
  mktTabs.appendChild(btn);
});

function spark(delta) {
  const s = delta > 0 ? '▁▂▃▅▆▇' : delta < 0 ? '▇▆▅▃▂▁' : '▄▄▄▄▄▄';
  const c = delta > 0 ? 'var(--neon)' : delta < 0 ? 'var(--red)' : 'var(--text3)';
  return `<span class="spark" style="color:${c}">${s}</span>`;
}

function sigBadge(sig) {
  if (sig === 'buy')  return `<span class="badge badge-green">SELL NOW</span>`;
  if (sig === 'wait') return `<span class="badge badge-red">WAIT</span>`;
  return `<span class="badge badge-amber">STABLE</span>`;
}

function renderCrops(data) {
  const tb = document.getElementById('mktBody');
  tb.innerHTML = '';
  data.forEach(c => {
    const chCls = c.delta > 0 ? 'ch-up' : c.delta < 0 ? 'ch-dn' : 'ch-fl';
    const chPfx = c.delta > 0 ? '▲' : c.delta < 0 ? '▼' : '–';
    tb.innerHTML += `<tr>
      <td><div class="crop-cell"><span class="crop-emoji">${c.icon}</span><span class="crop-name">${c.name}</span></div></td>
      <td><span class="price-val">₹${c.price.toLocaleString()}</span></td>
      <td><span class="${chCls}">${chPfx} ₹${Math.abs(c.delta)} (${c.pct})</span></td>
      <td>${spark(c.delta)}</td>
      <td>${sigBadge(c.sig)}</td>
    </tr>`;
  });
}
renderCrops(allCrops);

function searchCrops(val) {
  const filtered = allCrops.filter(c => c.name.toLowerCase().includes(val.toLowerCase()));
  renderCrops(filtered);
}

// ── BAR CHART ──
const chartData = [2180,2220,2260,2290,2310,2330,2340];
const chartDays = ['Mon','Tue','Wed','Thu','Fri','Sat','Now'];
const maxVal = Math.max(...chartData);
const bc = document.getElementById('barChart');
chartData.forEach((v,i) => {
  const h = Math.round((v/maxVal)*90);
  const isCurr = i === chartData.length-1;
  bc.innerHTML += `<div class="bc-bar-wrap">
    <div class="bc-bar${isCurr?' current':''}" style="height:${h}px;" title="₹${v}"></div>
    <div class="bc-label">${chartDays[i]}</div>
  </div>`;
});

// ── SELL SIGNALS ──
const signals = [
  { icon:'🌾', name:'Wheat',   rec:'SELL NOW', recCls:'badge-green',  desc:'3-month price high. Sell 60% now, hold 40% for peak.' },
  { icon:'🍅', name:'Tomato',  rec:'WAIT 3 DAYS', recCls:'badge-amber', desc:'Prices rising. Expected peak by end of week.' },
  { icon:'🫘', name:'Lentils', rec:'STABLE',  recCls:'badge-amber',  desc:'Good baseline return. Sell within the month.' },
  { icon:'🥭', name:'Mango',   rec:'WAIT',    recCls:'badge-red',    desc:'Prices dipping. Post-harvest demand expected in 10 days.' },
];
const ss = document.getElementById('sellSignals');
signals.forEach(s => {
  ss.innerHTML += `<div class="signal-row">
    <span class="sig-icon">${s.icon}</span>
    <div style="flex:1">
      <div class="sig-name">${s.name}</div>
      <div class="sig-desc">${s.desc}</div>
    </div>
    <span class="badge ${s.recCls}">${s.rec}</span>
  </div>`;
});

// Scroll reveal
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.style.opacity='1'; e.target.style.transform='translateY(0)'; }
  });
}, {threshold:0.08});
document.querySelectorAll('.card, .wn-stat, .f-day').forEach(el => {
  el.style.opacity='0'; el.style.transform='translateY(16px)';
  el.style.transition='opacity .5s ease, transform .5s ease';
  obs.observe(el);
});
