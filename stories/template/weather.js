/* DemiralpGoals Esnaf Lokantası — Büyükçekmece hava durumu katmanı.
 * Kullanım (story HTML'inde </body>'den hemen önce):
 *   <script src="../template/weather.js"
 *     data-weather="kar" data-temp="0°C" data-label="KARLI" data-wind="0"></script>
 * data-weather: gunes | parcali | bulut | yagmur | firtina | kar | sis
 * data-wind="1": rüzgâr ≥ 40 km/sa ise uçuşan peçeteler eklenir.
 * Tüm animasyon süreleri 8 sn'nin böleni: 8 sn'lik kare dizisi kusursuz döngü olur
 * (make_weather_video.py bu döngüyü render eder). Rastgelelik sabit tohumludur.
 */
(function () {
  const me = document.currentScript;
  const W = (me.dataset.weather || '').trim();
  if (!W) return;
  const TEMP = me.dataset.temp || '';
  const LABEL = me.dataset.label || '';
  const WIND = me.dataset.wind === '1';

  let seed = 20261207;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  const pick = (a) => a[Math.floor(rnd() * a.length)];

  const css = `
  #wx{position:absolute;inset:0;pointer-events:none;z-index:50;overflow:hidden}
  #wx .p{position:absolute;top:0;left:0}
  #wxbadge{position:absolute;top:118px;left:50%;transform:translateX(-50%);z-index:60;
    background:#fff7e6;border:4px solid #8e1418;border-radius:40px;padding:4px 26px 2px;
    font-family:'Bebas Neue';font-size:38px;letter-spacing:4px;color:#8e1418;white-space:nowrap;
    box-shadow:4px 4px 0 #8e1418;display:flex;align-items:center;gap:12px}
  #wxbadge b{font-weight:400;color:#2b1d12}
  @keyframes wxfall{from{transform:translate(var(--x0),-60px)}to{transform:translate(var(--x1),1980px)}}
  @keyframes wxrain{from{transform:translate(var(--x0),-120px) rotate(12deg)}to{transform:translate(var(--x1),1990px) rotate(12deg)}}
  @keyframes wxspin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
  @keyframes wxsway{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
  @keyframes wxbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
  @keyframes wxdrift{0%,100%{transform:translateX(0)}50%{transform:translateX(var(--dx))}}
  @keyframes wxflash{0%,1%{opacity:0}2%{opacity:.75}4%{opacity:.1}6%{opacity:.6}9%,100%{opacity:0}}
  @keyframes wxbolt{0%,1%{opacity:0}2%,8%{opacity:1}10%,100%{opacity:0}}
  @keyframes wxfog{from{transform:translateX(0)}to{transform:translateX(-1080px)}}
  @keyframes wxripple{0%{transform:scale(.2);opacity:.9}100%{transform:scale(1.6);opacity:0}}
  @keyframes wxflap{0%,100%{transform:rotate(-14deg) scaleY(1)}25%{transform:rotate(10deg) scaleY(-1)}50%{transform:rotate(-6deg) scaleY(1)}75%{transform:rotate(16deg) scaleY(-1)}}
  @keyframes wxnap{from{transform:translate(-120px,var(--y)) rotate(0)}to{transform:translate(1200px,calc(var(--y) - 40px)) rotate(720deg)}}
  .wxmascot{position:absolute;z-index:55;left:24px;bottom:6px;width:180px;height:196px}
  .wxmascot>svg{width:100%;height:100%}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const box = document.createElement('div'); box.id = 'wx'; document.body.appendChild(box);
  const add = (html) => { box.insertAdjacentHTML('beforeend', html); return box.lastElementChild; };

  // --- Rozet: BÜYÜKÇEKMECE · 0°C · KARLI ---
  const ICON = {gunes:'☀', parcali:'⛅', bulut:'☁', yagmur:'☂', firtina:'⚡', kar:'❄', sis:'≋'}[W] || '';
  const badge = document.createElement('div'); badge.id = 'wxbadge';
  badge.innerHTML = `<span>${ICON}</span><span>BÜYÜKÇEKMECE</span><b>·</b><span>${TEMP}</span><b>·</b><span>${LABEL}</span>`;
  document.body.appendChild(badge);

  const DIVS = [8, 4, 2];           // saniye: 8'in bölenleri
  const flakes = (n, sizes, durs, color) => {
    for (let i = 0; i < n; i++) {
      const s = pick(sizes), d = pick(durs), x0 = rnd() * 1080, x1 = x0 + (rnd() * 160 - 80) + (WIND ? 220 : 0);
      add(`<svg class="p" width="${s}" height="${s}" viewBox="-10 -10 20 20" style="--x0:${x0}px;--x1:${x1}px;opacity:${0.65 + rnd() * 0.35};animation:wxfall ${d}s linear ${-rnd() * d}s infinite"><g stroke="${color}" stroke-width="2.4" stroke-linecap="round"><path d="M0-9V9M-7.8-4.5L7.8 4.5M-7.8 4.5L7.8-4.5"/></g><circle r="2.2" fill="#fff"/></svg>`);
    }
  };
  const dots = (n) => {
    for (let i = 0; i < n; i++) {
      const s = 6 + rnd() * 9, d = pick([8, 4]), x0 = rnd() * 1080, x1 = x0 + rnd() * 120 - 60 + (WIND ? 200 : 0);
      add(`<div class="p" style="width:${s}px;height:${s}px;border-radius:50%;background:#fff;box-shadow:0 0 5px 1px rgba(80,120,165,.55);--x0:${x0}px;--x1:${x1}px;animation:wxfall ${d}s linear ${-rnd() * d}s infinite"></div>`);
    }
  };
  const rain = (n, op) => {
    for (let i = 0; i < n; i++) {
      const h = 40 + rnd() * 50, d = pick([1, 0.5, 1]), x0 = rnd() * 1300 - 100, x1 = x0 - 380;
      add(`<div class="p" style="width:3px;height:${h}px;border-radius:2px;background:linear-gradient(rgba(70,110,160,0),rgba(70,110,160,${op}));--x0:${x0}px;--x1:${x1}px;animation:wxrain ${d}s linear ${-rnd() * d}s infinite"></div>`);
    }
    for (let i = 0; i < 6; i++) {   // alt örtüde su halkaları
      const x = 80 + rnd() * 900, y = 1760 + rnd() * 130;
      add(`<div class="p" style="left:${x}px;top:${y}px;width:70px;height:22px;border:3px solid rgba(70,110,160,.7);border-radius:50%;animation:wxripple 1s ease-out ${-rnd()}s infinite"></div>`);
    }
  };
  const cloud = (x, y, sc, col, dx, d) => add(
    `<svg class="p" style="left:${x}px;top:${y}px;--dx:${dx}px;animation:wxdrift ${d}s ease-in-out infinite" width="${260 * sc}" height="${130 * sc}" viewBox="0 0 260 130"><path d="M50 118C20 118 6 98 10 80 14 60 34 52 50 56 52 30 76 12 104 16 124 0 168 4 180 32 206 22 238 40 236 66 256 72 258 104 238 114 232 118 226 118 220 118Z" fill="${col}" stroke="#2b1d12" stroke-width="5" stroke-linejoin="round"/></svg>`);
  const sun = (x, y, size, glasses) => add(
    `<div class="p" style="left:${x}px;top:${y}px;width:${size}px;height:${size}px">
      <svg width="${size}" height="${size}" viewBox="-100 -100 200 200" style="position:absolute;inset:0;animation:wxspin 8s linear infinite"><g stroke="#e8a317" stroke-width="10" stroke-linecap="round">${Array.from({length: 12}, (_, k) => `<path d="M0-62V-92" transform="rotate(${k * 30})"/>`).join('')}</g></svg>
      <svg width="${size}" height="${size}" viewBox="-100 -100 200 200" style="position:absolute;inset:0"><circle r="54" fill="#ffc93c" stroke="#2b1d12" stroke-width="6"/>${glasses ? '<path d="M-40-12H40" stroke="#2b1d12" stroke-width="6"/><rect x="-42" y="-14" width="34" height="22" rx="9" fill="#2b1d12"/><rect x="8" y="-14" width="34" height="22" rx="9" fill="#2b1d12"/>' : '<circle cx="-18" cy="-8" r="6" fill="#2b1d12"/><circle cx="18" cy="-8" r="6" fill="#2b1d12"/>'}<path d="M-22 20Q0 40 22 20" stroke="#2b1d12" stroke-width="6" fill="none" stroke-linecap="round"/></svg></div>`);

  const snowman = () => add(`<div class="wxmascot" style="transform-origin:50% 100%;animation:wxsway 2s ease-in-out infinite">
    <svg viewBox="0 0 230 250">
      <ellipse cx="115" cy="238" rx="110" ry="14" fill="#fff" stroke="#9fb6cc" stroke-width="3"/>
      <circle cx="115" cy="182" r="58" fill="#fff" stroke="#2b1d12" stroke-width="5"/>
      <circle cx="115" cy="94" r="42" fill="#fff" stroke="#2b1d12" stroke-width="5"/>
      <path d="M60 160L18 128M170 160L212 124" stroke="#6b4a2b" stroke-width="6" stroke-linecap="round"/>
      <path d="M78 128Q115 146 152 128L150 142Q115 158 80 142Z" fill="#c41e24" stroke="#2b1d12" stroke-width="4"/>
      <path d="M140 136L150 178L132 176Z" fill="#c41e24" stroke="#2b1d12" stroke-width="4"/>
      <circle cx="101" cy="86" r="5" fill="#2b1d12"/><circle cx="129" cy="86" r="5" fill="#2b1d12"/>
      <path d="M115 96L146 104L115 106Z" fill="#f08a24" stroke="#2b1d12" stroke-width="3"/>
      <path d="M100 114Q115 122 130 114" stroke="#2b1d12" stroke-width="4" fill="none" stroke-linecap="round"/>
      <rect x="82" y="40" width="66" height="16" rx="4" fill="#2b1d12"/><rect x="92" y="6" width="46" height="38" rx="6" fill="#2b1d12"/><rect x="92" y="32" width="46" height="8" fill="#c41e24"/>
      <circle cx="115" cy="172" r="5" fill="#2b1d12"/><circle cx="115" cy="194" r="5" fill="#2b1d12"/><circle cx="115" cy="216" r="5" fill="#2b1d12"/>
    </svg></div>`);
  const umbrella = (stormy) => add(`<div class="wxmascot" style="animation:wxbob 2s ease-in-out infinite">
    <svg viewBox="0 0 230 250" style="overflow:visible">
      <g style="transform-origin:115px 110px;animation:${stormy ? 'wxflap 1s' : 'wxspin 2s linear'} infinite">
        <path d="M15 110A100 100 0 0 1 215 110Q190 96 165 110Q140 96 115 110Q90 96 65 110Q40 96 15 110Z" fill="#c41e24" stroke="#2b1d12" stroke-width="5" stroke-linejoin="round"/>
        <path d="M115 12Q90 60 65 110M115 12Q140 60 165 110" stroke="#fff" stroke-width="5" fill="none"/>
        <path d="M115 12V2" stroke="#2b1d12" stroke-width="6" stroke-linecap="round"/>
      </g>
      <path d="M115 110V214Q115 236 95 236Q78 236 78 220" stroke="#2b1d12" stroke-width="8" fill="none" stroke-linecap="round"/>
    </svg></div>`);
  const napkins = () => {
    for (let i = 0; i < 5; i++) {
      const y = i % 2 ? 30 + rnd() * 90 : 1790 + rnd() * 90, d = pick([4, 8]);
      add(`<svg class="p" width="54" height="54" viewBox="0 0 54 54" style="--y:${y}px;animation:wxnap ${d}s linear ${-rnd() * d}s infinite"><rect x="4" y="4" width="46" height="46" fill="#fff" stroke="#8e1418" stroke-width="3"/><path d="M4 4L50 50" stroke="#c41e24" stroke-width="3"/></svg>`);
    }
  };

  switch (W) {
    case 'kar':
      // tepe örtünün üstüne kar birikintisi
      add(`<svg class="p" style="top:146px" width="1080" height="40" viewBox="0 0 1080 40" preserveAspectRatio="none"><path d="M0 4H1080V14Q1040 34 1000 16Q960 30 920 14Q870 36 820 16Q780 28 740 12Q690 34 640 16Q600 30 560 14Q510 36 460 16Q420 28 380 14Q330 34 280 16Q240 30 200 12Q150 34 100 16Q50 30 0 14Z" fill="#fff" stroke="#b8cadb" stroke-width="3"/></svg>`);
      dots(60); flakes(24, [22, 28, 34], DIVS, '#8fb3d4'); snowman(); break;
    case 'yagmur':
      cloud(-40, 40, 1.2, '#cfd6dc', 40, 4); cloud(700, 20, 1.1, '#bfc8d0', -40, 4);
      rain(140, 0.55); umbrella(false); break;
    case 'firtina':
      add(`<div class="p" style="inset:0;width:1080px;height:1920px;background:#fffbe8;opacity:0;animation:wxflash 4s linear infinite"></div>`);
      add(`<svg class="p" style="left:790px;top:8px;opacity:0;animation:wxbolt 4s linear infinite" width="120" height="232" viewBox="0 0 170 330"><path d="M100 0L30 160H90L40 330L160 120H96L140 0Z" fill="#ffd400" stroke="#2b1d12" stroke-width="6" stroke-linejoin="round"/></svg>`);
      cloud(-40, 30, 1.25, '#9aa6b2', 40, 4); cloud(620, 0, 1.3, '#8b97a3', -40, 4);
      rain(180, 0.65); umbrella(true); break;
    case 'gunes':
      sun(40, -30, 230, true); break;
    case 'parcali':
      sun(30, -20, 210, true); cloud(140, 40, 0.9, '#fff', 40, 4); cloud(760, 10, 1.0, '#fff', -50, 8); break;
    case 'bulut':
      cloud(-30, 20, 1.2, '#e4e8ec', 50, 8); cloud(380, 0, 1.0, '#d6dce2', -40, 4); cloud(760, 30, 1.2, '#e4e8ec', 40, 8);
      add(`<div class="wxmascot" style="animation:wxbob 2s ease-in-out infinite"><svg viewBox="0 0 260 150" style="margin-top:30px"><path d="M50 118C20 118 6 98 10 80 14 60 34 52 50 56 52 30 76 12 104 16 124 0 168 4 180 32 206 22 238 40 236 66 256 72 258 104 238 114 232 118 226 118 220 118Z" fill="#dde3e8" stroke="#2b1d12" stroke-width="5"/><circle cx="105" cy="74" r="6" fill="#2b1d12"/><circle cx="155" cy="74" r="6" fill="#2b1d12"/><path d="M110 98Q130 88 150 98" stroke="#2b1d12" stroke-width="5" fill="none" stroke-linecap="round"/></svg></div>`);
      break;
    case 'sis':
      for (let k = 0; k < 4; k++) {
        const y = 120 + k * 470;
        add(`<div class="p" style="top:${y}px;width:2160px;height:260px;opacity:.6;animation:wxfog ${k % 2 ? 8 : 4}s linear infinite;background:radial-gradient(ellipse 270px 110px at 270px 130px,rgba(196,202,208,.95),rgba(196,202,208,0)),radial-gradient(ellipse 300px 120px at 810px 130px,rgba(186,193,200,.9),rgba(186,193,200,0));background-size:1080px 260px;background-repeat:repeat-x"></div>`);
      }
      break;
  }
  if (WIND) napkins();
})();
