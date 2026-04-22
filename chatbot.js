/* chatbot.js */

const topics = [
  { icon:'🌱', title:'SEASONAL CROPS', sub:'What to plant now', q:'What are the best crops to plant this season?' },
  { icon:'🐛', title:'PEST & DISEASE', sub:'Identify & treat', q:'How do I identify and treat leaf blight on rice?' },
  { icon:'💧', title:'IRRIGATION GUIDE', sub:'Water-saving tips', q:'Give me a smart irrigation schedule for tomatoes' },
  { icon:'🧪', title:'FERTILIZER PLAN', sub:'Nutrient schedules', q:'What fertilizers should I use for wheat and when?' },
  { icon:'💰', title:'MARKET TIMING', sub:'When to sell', q:'When is the best time to sell wheat for maximum price?' },
  { icon:'🌿', title:'SOIL HEALTH', sub:'Organic methods', q:'How can I improve soil health naturally without chemicals?' },
  { icon:'🏛️', title:'GOVT SCHEMES', sub:'Subsidies & support', q:'What government schemes are available for farmers in 2026?' },
];
const topicsEl = document.getElementById('sbTopics');
topics.forEach(t => {
  topicsEl.innerHTML += `<button class="sb-topic-btn" onclick="ask('${t.q}')">
    <span class="sbt-icon">${t.icon}</span>
    <div class="sbt-title">${t.title}</div>
    <div class="sbt-sub">${t.sub}</div>
  </button>`;
});

// ── RESPONSES ──
const RESPONSES = {
  plant: `<strong>// SEASONAL CROP RECOMMENDATIONS</strong><br><br>For March–April in South India, optimal crops are:<br><br>
    <strong>→ Groundnut</strong> — ideal for red loamy soil; 90–100 day crop<br>
    <strong>→ Cowpea</strong> — fast growing, fixes nitrogen naturally<br>
    <strong>→ Sorghum</strong> — drought tolerant, low water requirement<br>
    <strong>→ Sesame</strong> — high-value oil crop, minimal inputs<br><br>
    Ensure soil temperature ≥ 20°C before sowing. <strong>Next optimal window: Mar 12–18.</strong>`,

  pest: `<strong>// INTEGRATED PEST MANAGEMENT PROTOCOL</strong><br><br>
    <strong>STEP 1 — IDENTIFY:</strong> Check for leaf discoloration, holes, wilting, sticky residue.<br>
    <strong>STEP 2 — BIOLOGICAL:</strong> Neem oil spray (5ml/L water) — effective on 90% of common pests.<br>
    <strong>STEP 3 — NATURAL PREDATORS:</strong> Introduce ladybirds / lacewings for aphid control.<br>
    <strong>STEP 4 — CHEMICAL (last resort):</strong> Only if damage exceeds 25% canopy cover.<br><br>
    Which crop and which pest are you seeing? I can give targeted diagnosis.`,

  water: `<strong>// IRRIGATION SCHEDULE — TOMATOES</strong><br><br>
    <strong>Frequency:</strong> Every 2–3 days (dry season)<br>
    <strong>Volume:</strong> 4–6 litres per plant/day<br>
    <strong>Best time:</strong> 6am–8am (low evaporation)<br>
    <strong>Method:</strong> Drip irrigation → saves 40% water vs. flood<br><br>
    <strong>💡 PRO TIP:</strong> A soil moisture meter (₹200–500) gives real-time watering cues — no more guesswork.`,

  fertilizer: `<strong>// WHEAT FERTILIZER SCHEDULE</strong><br><br>
    <strong>BASAL (at sowing):</strong> DAP 50kg/acre + Zinc Sulphate 5kg/acre<br>
    <strong>21 DAYS:</strong> Urea 25kg/acre (1st top dress)<br>
    <strong>42 DAYS:</strong> Urea 25kg/acre (2nd top dress)<br><br>
    Avoid fertilizer if rain forecast within 48 hours. Use soil test results to fine-tune NPK ratios.`,

  market: `<strong>// WHEAT MARKET ANALYSIS</strong><br><br>
    Current: <strong>₹2,340/Qtl ▲ +1.8%</strong><br>
    7-day trend: <strong>RISING</strong><br>
    Best mandis: Indore, Delhi Wholesale, Ludhiana<br><br>
    <strong>RECOMMENDATION:</strong> Prices at 3-month high. Sell <strong>60% now</strong>, hold 40% for peak (expected +4–5 days).<br>
    Want me to locate the nearest mandi from your location?`,

  soil: `<strong>// NATURAL SOIL IMPROVEMENT PROTOCOL</strong><br><br>
    <strong>01 COMPOST:</strong> 4–6 tonnes/hectare FYM before sowing<br>
    <strong>02 GREEN MANURE:</strong> Dhaincha / sunn hemp — adds 80–100kg N/ha<br>
    <strong>03 CROP ROTATION:</strong> Alternate cereals ↔ legumes each season<br>
    <strong>04 MULCHING:</strong> Straw/leaves — retains moisture, suppresses weeds<br>
    <strong>05 VERMICOMPOST:</strong> Rich in micronutrients; excellent conditioner<br><br>
    Want a season-specific soil management schedule?`,

  govt: `<strong>// GOVERNMENT SCHEMES FOR FARMERS — 2026</strong><br><br>
    <strong>→ PM-KISAN:</strong> ₹6,000/year direct income support (3 instalments)<br>
    <strong>→ Fasal Bima Yojana:</strong> Crop insurance at sub-2% premium<br>
    <strong>→ Kisan Credit Card:</strong> Short-term credit @ 4% interest<br>
    <strong>→ PM Kusum:</strong> Solar pump at 90% subsidy<br>
    <strong>→ e-NAM:</strong> Online mandi platform for fair price discovery<br><br>
    Tell me your state and I'll check specific eligibility criteria.`,

  fallback: [
    `🌱 Based on current data and best agricultural practices, I recommend starting with a comprehensive soil test before making any major decisions. Healthy soil is your biggest asset.`,
    `💧 Water management is critical here. Smart irrigation scheduling aligned with evapotranspiration data can reduce water use by 35–45% while maintaining yield.`,
    `📊 Market data shows favorable conditions currently. Prices have trended upward over the past 2 weeks — a positive signal for your crop category.`,
    `🌿 Organic matter enrichment is the most sustainable long-term strategy. Composting, green manuring, and reduced tillage together build soil resilience significantly.`,
    `⚡ I'd recommend consulting our expert panel for this specific query. In the meantime, here are some evidence-based guidelines that apply broadly to your situation...`,
  ],
};

function getResponse(text) {
  const t = text.toLowerCase();
  if (t.includes('plant') || t.includes('crop') || t.includes('sow') || t.includes('grow') || t.includes('season')) return RESPONSES.plant;
  if (t.includes('pest') || t.includes('disease') || t.includes('insect') || t.includes('blight') || t.includes('fungus')) return RESPONSES.pest;
  if (t.includes('water') || t.includes('irrig') || t.includes('drip')) return RESPONSES.water;
  if (t.includes('fertiliz') || t.includes('nutrient') || t.includes('urea') || t.includes('npk')) return RESPONSES.fertilizer;
  if (t.includes('price') || t.includes('sell') || t.includes('market') || t.includes('mandi') || t.includes('wheat')) return RESPONSES.market;
  if (t.includes('soil') || t.includes('compost') || t.includes('organic') || t.includes('ph')) return RESPONSES.soil;
  if (t.includes('govt') || t.includes('scheme') || t.includes('subsid') || t.includes('kisan')) return RESPONSES.govt;
  return RESPONSES.fallback[Math.floor(Math.random() * RESPONSES.fallback.length)];
}

function now() {
  const d = new Date();
  return String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0');
}

function addMessage(html, role) {
  const msgs = document.getElementById('messages');
  const wrap = document.createElement('div');
  wrap.className = `msg-wrap ${role}`;
  const av = role === 'bot' ? '🌾' : '👤';
  wrap.innerHTML = `
    <div class="msg-av ${role}">${av}</div>
    <div class="msg-body">
      <div class="bubble ${role}">${html}</div>
      <div class="msg-time">${now()}</div>
    </div>`;
  msgs.appendChild(wrap);
  msgs.scrollTop = msgs.scrollHeight;
}

function showTyping() {
  const msgs = document.getElementById('messages');
  const wrap = document.createElement('div');
  wrap.className = 'typing-wrap';
  wrap.id = 'typingIndicator';
  wrap.innerHTML = `
    <div class="msg-av bot">🌾</div>
    <div class="typing-bubble">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>`;
  msgs.appendChild(wrap);
  msgs.scrollTop = msgs.scrollHeight;
}

function removeTyping() {
  const t = document.getElementById('typingIndicator');
  if (t) t.remove();
}

function sendMsg() {
  const inp = document.getElementById('chatInput');
  const text = inp.value.trim();
  if (!text) return;
  document.getElementById('chipsRow').style.display = 'none';
  addMessage(text, 'user');
  inp.value = '';
  inp.style.height = 'auto';
  showTyping();
  setTimeout(() => {
    removeTyping();
    addMessage(getResponse(text), 'bot');
  }, 700 + Math.random() * 500);
}

function ask(q) {
  document.getElementById('chatInput').value = q;
  sendMsg();
}

function clearChat() {
  document.getElementById('messages').innerHTML = '';
  document.getElementById('chipsRow').style.display = 'flex';
  addMessage(`<strong>// SESSION RESET</strong><br><br>Hello again. I'm FarmLink AI — your agricultural intelligence assistant.<br>What would you like help with today? 🌱`, 'bot');
}

// Initial welcome
addMessage(`<strong>// FARMLINK AI — ONLINE</strong><br><br>
  Hello! I'm your agricultural intelligence assistant, trained on thousands of farming datasets.<br><br>
  I can help with <strong>crop planning</strong>, <strong>pest diagnosis</strong>, <strong>market timing</strong>, <strong>irrigation schedules</strong>, <strong>soil health</strong>, and <strong>government schemes</strong>.<br><br>
  Select a topic from the sidebar or type your question below. 👇`, 'bot');
