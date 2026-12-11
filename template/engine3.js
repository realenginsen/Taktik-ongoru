// ===== v3 "reels" kurgu motoru =====
// engine.js'ten SONRA yüklenir; onun çizim çekirdeğini (kamera, saha, oyuncu, simülasyon, backFigure, text...) kullanır,
// sahne listesini ve renderScene/sceneList/audioEvents'i kendi kurgusuyla değiştirir.
// Kurgu: ani açılış (canlı taktik an + kelime kelime iddia) → büyük rakam kartları → 2B diziliş/eksikler
// → senaryolar (oynat · DONDUR + telestratör çizimi · devam · sonuç damgası) → düello → skor → yorum çağrısı.
// Tüm sahne süreleri müziğin vuruşuna (124 BPM) oturur; kesmeler vuruşta.
const BPM = 124, BEAT = 60 / BPM;
const RL = M.reel;
const MARK = '"Caveat Brush"';
const SAFE_B = 1440;                       // Instagram alt arayüzü: önemli içerik bu çizginin üstünde
const tcol3 = c => c === 'w' || !c ? '#FFFFFF' : tcol(c);
const beats = n => Math.round(n) * BEAT;
const SP = RL.speed || .7, TS = RL.teleSlow || 1.6;   // oyun ağır çekim katsayısı, çizim yavaşlatma
const snap = s => Math.max(1, Math.ceil(s / BEAT - 1e-6)) * BEAT;

// ---------- ortak görsel dil ----------
function grainy(alpha = .07) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.globalCompositeOperation = 'overlay';
  const p = ctx.createPattern(grain, 'repeat'); ctx.translate((FRAME * 53) % 256, (FRAME * 17) % 256);
  ctx.fillStyle = p; ctx.fillRect(-256, -256, W + 512, H + 512); ctx.restore();
}
function vignette(k = .6) {
  const g = ctx.createRadialGradient(W / 2, H * .45, H * .2, W / 2, H * .5, H * .78);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${k})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function topShade(h = 520, k = .85) {
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgba(4,6,10,${k})`); g.addColorStop(1, 'rgba(4,6,10,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, h);
}
function lowShade(y0 = 1100, k = .88) {
  const g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, 'rgba(4,6,10,0)'); g.addColorStop(.35, `rgba(4,6,10,${k * .8})`); g.addColorStop(1, `rgba(4,6,10,${k})`);
  ctx.fillStyle = g; ctx.fillRect(0, y0, W, H - y0);
}
// sert, kutusuz başlık: küçük üst satır + büyük satırlar
function headline(t, kicker, head, opt = {}) {
  const y = opt.y || 250, a = eexp(seg(t, opt.t0 || 0, (opt.t0 || 0) + .18));
  ctx.save(); ctx.globalAlpha = a; ctx.translate(0, (1 - a) * 24);
  if (kicker) {
    const ky = y - (opt.size || 104) * .92 - 22;
    ctx.fillStyle = opt.kcol || ACC; ctx.fillRect(64, ky - 4, 44, 8);
    text(kicker, 122, ky, `800 34px ${DISP}`, opt.kcol || ACC, 'left', '5px', 'middle');
  }
  const font = `800 ${opt.size || 104}px ${DISP}`;
  const lines = wrapLines(trU(head), font, opt.maxw || 940).slice(0, 2);
  lines.forEach((l, i) => {
    const yy = y + i * (opt.size || 104) * .92;
    ctx.save(); ctx.font = font; ctx.letterSpacing = '0px'; ctx.lineJoin = 'round'; ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(4,6,10,.75)';
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.strokeText(l, 62, yy); ctx.restore();
    text(l, 62, yy, font, COL.white, 'left', '0px');
  });
  ctx.restore();
}
// alt bilgi cümlesi (kaynaklı), güvenli alanda
function factLine(t, s, t0, y = 1330) {
  if (!s) return;
  const a = eout(seg(t, t0, t0 + .25)); if (a <= 0) return;
  const font = `600 38px ${BODY}`, lines = wrapLines(s, font, 900).slice(0, 3);
  ctx.save(); ctx.globalAlpha = a;
  const y0 = y - (lines.length - 1) * 50;
  ctx.fillStyle = ACC; ctx.fillRect(62, y0 - 34, 6, lines.length * 50 + 4);
  lines.forEach((l, i) => {
    ctx.save(); ctx.font = font; ctx.lineJoin = 'round'; ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(4,6,10,.8)'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.strokeText(l, 90, y0 + i * 50); ctx.restore();
    text(l, 90, y0 + i * 50, font, COL.white, 'left');
  });
  ctx.restore();
}
// kalıcı küçük maç etiketi
function matchTag(t) {
  const a = eout(seg(t, 0, .2)) * .95;
  ctx.save(); ctx.globalAlpha = a;
  if (bothLogos()) {
    crest('h', 88, 88, 50, { blur: 8 }); crest('a', 146, 88, 50, { blur: 8 });
    text(`${TH.h.code} – ${TH.a.code}`, 184, 88, `800 34px ${DISP}`, COL.white, 'left', '3px', 'middle');
  } else {
    ctx.fillStyle = TH.h.col; ctx.fillRect(64, 70, 14, 34); ctx.fillStyle = TH.a.col; ctx.fillRect(82, 70, 14, 34);
    text(`${TH.h.code} – ${TH.a.code}`, 110, 88, `800 34px ${DISP}`, COL.white, 'left', '3px', 'middle');
  }
  text(RL.tag, W - 64, 88, `700 30px ${DISP}`, 'rgba(242,245,248,.78)', 'right', '3px', 'middle');
  ctx.restore();
}
function markText(s, x, y, size, col, rot = -.05, align = 'center') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.font = `400 ${size}px ${MARK}`; ctx.letterSpacing = '1px'; ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.lineWidth = size * .22; ctx.strokeStyle = 'rgba(4,6,10,.85)'; ctx.strokeText(s, 0, 0);
  ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore();
}

// ---------- telestratör (dondurulmuş karede elle çizim) ----------
function resolveP(sim, simT, v) { return typeof v === 'string' ? sim.pos(v, simT) : v; }
function wob(i, k = 1) { return Math.sin(i * 1.7 + k) * .0012 + Math.sin(i * .63 + 2 * k) * .0009; }
function strokeScreen(pts, col, lw) {
  if (pts.length < 2) return;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(4,6,10,.55)'; ctx.lineWidth = lw + 8;
  ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)); ctx.stroke();
  ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke();
  ctx.restore();
}
function headScreen(a, b, col, size = 34) {
  const an = Math.atan2(b.y - a.y, b.x - a.x);
  ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(an);
  ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-size, -size * .62); ctx.lineTo(-size * .72, 0); ctx.lineTo(-size, size * .62); ctx.closePath();
  ctx.lineJoin = 'round'; ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(4,6,10,.55)'; ctx.stroke(); ctx.fillStyle = col; ctx.fill(); ctx.restore();
}
function drawTele(cam, sim, simT, it, u) {
  const p = eio(seg(u, it.at || 0, (it.at || 0) + (it.d || .4)));
  if (p <= 0) return;
  const col = tcol3(it.c), lw = it.lw || 10;
  const G = (x, y) => cam.pn(x, y, .06);
  let labAt = null;
  if (it.k === 'arrow') {
    const A = resolveP(sim, simT, it.a), B = resolveP(sim, simT, it.b), bend = it.bend || 0;
    const mx = (A[0] + B[0]) / 2 - (B[1] - A[1]) * bend * 1.5, my = (A[1] + B[1]) / 2 + (B[0] - A[0]) * bend;
    const n = 40, pts = [];
    for (let i = 0; i <= n * p; i++) { const s = i / n; const x = (1 - s) * (1 - s) * A[0] + 2 * (1 - s) * s * mx + s * s * B[0], y = (1 - s) * (1 - s) * A[1] + 2 * (1 - s) * s * my + s * s * B[1]; pts.push(G(x + wob(i), y + wob(i, 3))); }
    if (it.dash) { ctx.save(); ctx.setLineDash([22, 16]); }
    strokeScreen(pts, col, lw);
    if (it.dash) ctx.restore();
    if (p > .92 && pts.length > 3) headScreen(pts[pts.length - 4], pts[pts.length - 1], col);
    labAt = pts[pts.length - 1];
  } else if (it.k === 'circle') {
    const C = resolveP(sim, simT, it.a), r = it.r || 4, rx = r / 68, ry = r / 105 * (it.sq || 1);
    const n = 60, a0 = -1.9, pts = [];
    for (let i = 0; i <= n * p * 1.08; i++) { const an = a0 + i / n * Math.PI * 2; const k = 1 + .06 * (i / n); pts.push(G(C[0] + Math.cos(an) * rx * k, C[1] + Math.sin(an) * ry * k)); }
    strokeScreen(pts, col, lw);
    labAt = G(C[0], C[1] - ry * 1.25);
  } else if (it.k === 'line') {
    const pts0 = it.pts.map(v => resolveP(sim, simT, v)), n = pts0.length - 1, pts = [];
    const L = p * n;
    for (let i = 0; i <= Math.floor(L); i++) pts.push(G(...pts0[i]));
    if (L < n) { const i = Math.floor(L), f = L - i; pts.push(G(lerp(pts0[i][0], pts0[i + 1][0], f), lerp(pts0[i][1], pts0[i + 1][1], f))); }
    ctx.save(); ctx.setLineDash([26, 14]); strokeScreen(pts, col, lw * .8); ctx.restore();
    const lp = pts0[it.labI ?? 0]; labAt = G(lp[0], lp[1] + .035);
  } else if (it.k === 'zone') {
    const pts0 = it.pts.map(v => resolveP(sim, simT, v));
    ctx.save(); ctx.globalAlpha = p;
    polyPath(cam, pts0.map(q => [(q[0] - .5) * 68, (q[1] - .5) * 105, .04]), true); ctx.closePath();
    ctx.fillStyle = rgba(col, .26); ctx.fill();
    ctx.save(); ctx.clip(); ctx.strokeStyle = rgba(col, .55); ctx.lineWidth = 5;
    for (let x = -W; x < W * 2; x += 34) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + H * .5, H); ctx.stroke(); }
    ctx.restore();
    ctx.setLineDash([20, 12]); ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 12; ctx.stroke();
    ctx.restore();
    const cx = pts0.reduce((s, q) => s + q[0], 0) / pts0.length, cy = pts0.reduce((s, q) => s + q[1], 0) / pts0.length;
    labAt = G(cx, cy);
  } else if (it.k === 'measure') {
    const A = resolveP(sim, simT, it.a), B = resolveP(sim, simT, it.b);
    const Bp = [lerp(A[0], B[0], p), lerp(A[1], B[1], p)];
    const a = G(...A), b = G(...Bp);
    strokeScreen([a, b], col, lw * .8);
    headScreen(b, a, col, 26); if (p > .95) headScreen(a, b, col, 26);
    const m = Math.round(Math.hypot((B[0] - A[0]) * 68, (B[1] - A[1]) * 105));
    if (it.lab) it._lab = it.lab.replace('{m}', m);
    labAt = G((A[0] + B[0]) / 2, (A[1] + B[1]) / 2);
  }
  const lab = it._lab || it.lab;
  if (lab && labAt) {
    const la = seg(u, (it.at || 0) + (it.d || .4) * .7, (it.at || 0) + (it.d || .4) + .2);
    if (la > 0) { ctx.save(); ctx.globalAlpha = la; markText(lab, labAt.x + (it.lx || 0), labAt.y + (it.ly ?? -46), it.ls || 60, col, it.rot ?? -.05); ctx.restore(); }
  }
}

// ---------- canlı taktik kare (donma desteğiyle) ----------
const SIMS3 = {};
function simFor(key, spec) { return SIMS3[key] || (SIMS3[key] = makeSim(Object.assign({}, spec, { zones: [], lines: [] }))); }
// takım hatları (blok kayması): spec.bands = [[t0, t1, [pid...], 'acc'|'danger'|'w', etiket]] — oyuncularla birlikte kayan şerit
function drawBands(cam, sim, simT) {
  (sim.spec.bands || []).forEach(([t0, t1, pids, c, lab]) => {
    const a = seg(simT, t0, t0 + .3) * (1 - seg(simT, t1, t1 + .3)); if (a <= 0) return;
    const col = tcol3(c), P = pids.map(pid => sim.pos(pid, simT)).sort((u, v) => u[0] - v[0]);
    const W3 = P.map(q => [(q[0] - .5) * 68, (q[1] - .5) * 105, .03]);
    const mid = cam.pn(P[Math.floor(P.length / 2)][0], P[Math.floor(P.length / 2)][1]);
    ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    polyPath(cam, W3); ctx.strokeStyle = rgba(col, .22); ctx.lineWidth = clamp(mid.s * 3.2, 14, 80); ctx.stroke();
    polyPath(cam, W3); ctx.setLineDash([18, 12]); ctx.lineDashOffset = -simT * 40; ctx.strokeStyle = rgba(col, .9); ctx.lineWidth = 5; ctx.shadowColor = col; ctx.shadowBlur = 10; ctx.stroke();
    ctx.restore();
    if (lab) { const L = P[0]; groundLabel(cam, L[0] + .02, L[1] + .045, lab, col, a); }
  });
}
function drawPlay(sim, cam, simT, frozenK, focus) {
  if (frozenK > 0) {
    ctx.save(); ctx.filter = `saturate(${1 - .7 * frozenK}) brightness(${1 - .3 * frozenK}) contrast(${1 + .1 * frozenK})`;
    drawPitch(cam, simT); drawBands(cam, sim, simT); drawSimFrame(sim, cam, simT); ctx.restore();
    if (focus && focus.length) {   // odak oyuncular renkli kalır
      focus.forEach(pid => { const p = sim.pos(pid, simT); const tk = drawToken(cam, pid, p[0], p[1], { hl: 1, time: simT }); drawTag(tk, pid, true); });
    }
    ctx.fillStyle = `rgba(20,30,60,${.12 * frozenK})`; ctx.fillRect(0, 0, W, H);
  } else { drawPitch(cam, simT); drawBands(cam, sim, simT); drawSimFrame(sim, cam, simT); }
}
const FZC = {};
function frozenPlay(key, sim, cam, simT, fk, focus, zoom, ann) {
  const Z2 = () => { ctx.translate(W / 2, H / 2); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H / 2); };
  if (fk >= .999) {
    if (!FZC[key]) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); drawPlay(sim, cam, simT, 1, focus); ctx.restore(); const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(cv, 0, 0); FZC[key] = c; }
    ctx.save(); ctx.fillStyle = '#03060C'; ctx.fillRect(0, 0, W, H); Z2(); ctx.drawImage(FZC[key], 0, 0); ann(); ctx.restore();
  } else { ctx.save(); Z2(); drawPlay(sim, cam, simT, fk, focus); ann(); ctx.restore(); }
}
function freezeFlash(t, F) { const k = 1 - seg(t, F, F + .14); if (t >= F && k > 0) { ctx.fillStyle = `rgba(255,255,255,${.55 * k})`; ctx.fillRect(0, 0, W, H); } }
function pausedBadge(t, F, FE, by = 560) {
  if (t < F || t > FE) return;
  const a = eout(seg(t, F, F + .15)) * (1 - seg(t, FE - .12, FE));
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(4,6,10,.7)'; ctx.fillRect(W - 230, by, 166, 56);
  ctx.fillStyle = COL.white; ctx.fillRect(W - 210, by + 14, 9, 28); ctx.fillRect(W - 194, by + 14, 9, 28);
  text('DURDUR', W - 172, by + 29, `800 30px ${DISP}`, COL.white, 'left', '3px', 'middle');
  ctx.restore();
}

// ---------- SAHNELER ----------
// 1) ANİ AÇILIŞ: maçın en kritik anı oynarken kelime kelime iddia, vuruşta donma + çizim
function shotHook(t, dur) {
  const H0 = RL.hook, spec = M.scen[H0.scen - 1], sim = simFor('s' + H0.scen, spec);
  const F = H0.freezeAt, frozen = t >= F;
  const simT = (H0.t0 || 0) + Math.min(t, F) * SP;
  const cam = makeCam({ ...camAt(H0.cam, Math.min(t, F)), F: 1500, oy: 80 });
  if (frozen) frozenPlay('hook', sim, cam, simT, eout(seg(t, F, F + .2)), H0.focus, 1 + .12 * eio(seg(t, F, dur)), () => (H0.draw || []).forEach(it => drawTele(cam, sim, simT, it, (t - F) / TS)));
  else drawPlay(sim, cam, simT, 0, null);
  topShade(640, .9); lowShade(1250, .75);
  freezeFlash(t, F);
  // kelime kelime iddia: her vuruşta bir satır
  H0.lines.forEach((l, i) => {
    const t0 = i * BEAT * (H0.every || 1); if (t < t0) return;
    const k = eexp(seg(t, t0, t0 + .14)), sc = 1 + .35 * (1 - k);
    const font = fitFont(trU(l), '900', 132, 960, '0px');
    ctx.save(); ctx.translate(W / 2, 270 + i * 122); ctx.scale(sc, sc); ctx.globalAlpha = clamp(k * 1.5, 0, 1);
    ctx.font = font; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round'; ctx.lineWidth = 18; ctx.strokeStyle = 'rgba(4,6,10,.85)'; ctx.strokeText(trU(l), 0, 0);
    ctx.fillStyle = i === H0.lines.length - 1 ? ACC : COL.white; ctx.fillText(trU(l), 0, 0); ctx.restore();
  });
  // maç şeridi
  const ks = eexp(seg(t, .35, .6));
  ctx.save(); ctx.globalAlpha = ks; ctx.translate((1 - ks) * -80, 0);
  const y = 1310;
  const LX = bothLogos() ? 196 : 128;
  if (bothLogos()) crest('h', 98, y + 58, 96);
  else { ctx.fillStyle = TH.h.col; ctx.fillRect(64, y, 18, 116); ctx.fillStyle = TH.a.col; ctx.fillRect(86, y, 18, 116); }
  text(`${M.intro.hBig} – ${M.intro.aSmall ? M.intro.aSmall + ' ' : ''}${M.intro.aBig}`, LX, y + 44, fitFont(`${M.intro.hBig} – ${M.intro.aBig}`, '800', 58, bothLogos() ? 700 : 880, '1px'), COL.white, 'left', '1px', 'middle');
  if (bothLogos()) crest('a', 1016 - 50, y + 58, 96);
  text(`${M.intro.strip.split('·')[0].trim()} · ${M.intro.date}`, LX, y + 96, `700 34px ${DISP}`, 'rgba(242,245,248,.8)', 'left', '3px', 'middle');
  ctx.restore();
  pausedBadge(t, F, dur, 1220);
}

// 0) KAPAK: turnuva + hafta + takımlar (Instagram kapak karesi de burası)
function shotCover(t, dur) {
  const hk = M.hook; M.hook = { top: RL.cover.top, sub: RL.cover.sub };
  sceneIntro(t, dur); M.hook = hk;
}
// 2b) PUAN DURUMU
function shotTable(t, dur) {
  const T2 = RL.table;
  ctx.fillStyle = '#06080C'; ctx.fillRect(0, 0, W, H);
  drawPitch(makeCam({ x: .5, y: .5, dist: 90, el: 30, yaw: -25 + t * 3, F: 1500, oy: 0 }), t, .12);
  headline(t, T2.kicker, T2.head, { y: 300, size: 92 });
  const list = T2.list || Array.from({ length: T2.slots || 10 }, (_, i) => i + 1), y0 = 430, rh = 74;
  const cuts = T2.cuts || (T2.cut ? [T2.cut] : []);
  let yy = y0;
  list.forEach((i, li) => {
    if (li > 0 && i - list[li - 1] > 1) { const ag = eout(seg(t, BEAT + li * .06, BEAT + li * .06 + .25)); ctx.save(); ctx.globalAlpha = ag * .6; [0, 1, 2].forEach(d => { ctx.fillStyle = COL.white; ctx.beginPath(); ctx.arc(110, yy + 8 + d * 12, 4, 0, Math.PI * 2); ctx.fill(); }); ctx.restore(); yy += 44; }
    const row = T2.rows.find(r => r.pos === i), y = yy; yy += rh;
    const a = eout(seg(t, BEAT + li * .06, BEAT + li * .06 + .25)); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    if (!row) {
      ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(64, y, 952, rh - 10);
      text(String(i), 110, y + rh / 2 - 4, `800 40px ${DISP}`, 'rgba(242,245,248,.35)', 'center', '0px', 'middle');
    } else {
      const th = TH[row.side], k = eexp(seg(t, beats(3 + T2.rows.indexOf(row) * 2), beats(3 + T2.rows.indexOf(row) * 2) + .2));
      ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(64, y, 952, rh - 10);
      ctx.save(); ctx.translate(64, y); ctx.scale(1, 1);
      ctx.fillStyle = th.col; ctx.fillRect(0, 0, 952 * k, rh - 10); ctx.restore();
      text(String(i), 110, y + rh / 2 - 4, `900 46px ${DISP}`, k > .5 ? th.ink : COL.white, 'center', '0px', 'middle');
      if (k > .3) {
        const nx = logoOK(row.side) ? 236 : 170; if (nx > 170) crest(row.side, 196, y + rh / 2 - 5, 52, { blur: 6 });
        text(trU(row.name), nx, y + rh / 2 - 4, `900 46px ${DISP}`, th.ink, 'left', '2px', 'middle');
        text(`${row.pts} PUAN`, 990, y + rh / 2 - 4, `900 46px ${DISP}`, th.ink, 'right', '2px', 'middle');
      }
    }
    ctx.restore();
    cuts.forEach(cu => { if (i !== cu.after) return;
      const a2 = eout(seg(t, BEAT * 2, BEAT * 2 + .3)), col = cu.c ? tcol3(cu.c) : ACC;
      ctx.save(); ctx.globalAlpha = a2; ctx.setLineDash([18, 10]); ctx.strokeStyle = col; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(64, y + rh - 3); ctx.lineTo(1016, y + rh - 3); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.globalAlpha = a2; markText(cu.lab, 990, y + rh - 34, 42, col, -.02, 'right'); ctx.restore();
    });
  });
  factLine(t, T2.note, beats(7), 1330);
  matchTag(t);
}

// 2) BÜYÜK RAKAM KARTI
function shotStat(i) {
  return (t, dur) => {
    const S = RL.stats[i], th = TH[S.side];
    ctx.fillStyle = '#06080C'; ctx.fillRect(0, 0, W, H);
    drawPitch(makeCam({ x: .5, y: .5 + t * .02, dist: 70, el: 30, yaw: (i ? 20 : -20) + t * 3, F: 1500, oy: 0 }), t, .16);
    // takım rengi diyagonal şerit
    const kk = eexp(seg(t, 0, .25));
    ctx.save(); ctx.globalAlpha = .9;
    ctx.beginPath(); ctx.moveTo(-200, 1150 - 300 * kk); ctx.lineTo(W + 200, 760 - 300 * kk); ctx.lineTo(W + 200, 820 - 300 * kk); ctx.lineTo(-200, 1210 - 300 * kk); ctx.closePath();
    ctx.fillStyle = th.col; ctx.fill(); ctx.restore();
    if (logoOK(S.side)) { const kc = eback(seg(t, 0, .3)); ctx.save(); ctx.translate(W / 2, 330); ctx.scale(kc, kc); crest(S.side, 0, 0, 150); ctx.restore(); }
    text(trU(S.kick), W / 2, 470, `800 44px ${DISP}`, th.textCol, 'center', '8px', 'middle');
    const k = eexp(seg(t, .05, .2)), sc = (1.4 - .4 * k) * (1 + .03 * t);
    const font = fitFont(S.big, '900', 400, 820, '0px');
    ctx.save(); ctx.translate(W / 2, 880); ctx.scale(sc, sc); ctx.globalAlpha = clamp(k * 1.4, 0, 1);
    ctx.font = font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.letterSpacing = '0px';
    ctx.lineWidth = 6; ctx.strokeStyle = rgba(th.glow, .7); ctx.strokeText(S.big, 10, 10);
    ctx.fillStyle = COL.white; ctx.fillText(S.big, 0, 0); ctx.restore();
    const a = eout(seg(t, .3, .55));
    ctx.save(); ctx.globalAlpha = a; ctx.translate(0, (1 - a) * 20);
    wrapLines(S.line, `700 50px ${BODY}`, 900).slice(0, 2).forEach((l, j) => text(l, W / 2, 1140 + j * 64, `700 50px ${BODY}`, COL.white, 'center'));
    if (S.src) text(S.src, W / 2, 1300, `500 28px ${BODY}`, 'rgba(242,245,248,.6)', 'center');
    ctx.restore();
    matchTag(t);
  };
}

// 3) 2B DİZİLİŞ + EKSİKLER (yukarıdan tahta)
function shotShape(t, dur) {
  const L = M.lineup, S = RL.shape || {}, G = S.inGame, T1 = G ? (G.at ?? beats(9)) : 1e9;
  const k2 = G ? eio(seg(t, T1 - .2, T1 + 1.8)) : 0;          // maç içi yerleşime geçiş (kamera eğilir, oyuncular kayar)
  const cam = makeCam({ x: .5, y: lerp(.5, G && G.camY || .56, k2), dist: lerp(150 - 6 * eio(seg(t, 0, T1)), G && G.dist || 112, k2), el: lerp(84, G && G.el || 58, k2), yaw: 0, F: 1420, oy: lerp(0, 40, k2) });
  drawPitch(cam, t);
  const sim = G ? simFor('_shape_ig', { base: L.kickoff, moves: Object.entries(G.pos).map(([pid, q]) => [T1, T1 + 1.8, pid, q]), ball: [[0, [.5, .5]]],
      bands: (G.bands || []).map(b => [T1 + 1.7, 999, ...b]) })
    : simFor('_shape', { base: L.kickoff, moves: [], ball: [[0, [.5, .5]]] });
  if (G) drawBands(cam, sim, t);
  const ids = Object.keys(L.kickoff);
  const appear = pid => { const own = ids.filter(p => side(p) === side(pid)); return (side(pid) === 'a' ? BEAT : beats(3)) + own.indexOf(pid) * .07; };
  MINTAG = 20;
  drawSimFrame(sim, cam, G ? t : 0, { noBall: true, big: lerp(1.6, 1.15, k2), alphaOf: pid => seg(t, appear(pid), appear(pid) + .12),
    dropZ: pid => { const k = seg(t, appear(pid), appear(pid) + .25); return (1 - eback(k)) * 8 + (k <= 0 ? 40 : 0); } });
  MINTAG = 15;
  // eksikler: kırmızı kesikli halka + el yazısı
  const fadeA = 1 - seg(t, T1 - .4, T1);
  if (fadeA > 0) (S.missing || []).forEach((m, i) => {
    const t0 = beats(6) + i * BEAT; if (t < t0) return;
    ctx.save(); ctx.globalAlpha = fadeA;
    const p = sim.pos(m.pid, 0);
    drawTele(cam, sim, 0, { k: 'circle', a: p, r: 5.5, c: 'danger', d: .4 }, t - t0);
    const q = cam.pn(p[0], p[1], 0), a = seg(t, t0 + .2, t0 + .35);
    if (a > 0) { ctx.save(); ctx.globalAlpha *= a; markText(m.lab, q.x + (m.lx || 0), q.y + (m.ly ?? 92), 54, DANGER, m.rot ?? -.06); ctx.restore(); }
    ctx.restore();
  });
  if (G && t > T1 + 1.6) {   // maç içi çizimler + iki savunma arası mesafe (otomatik hesap)
    const u = t - (T1 + 1.6);
    if (G.measure) { const yA = G.measure.a.reduce((s2, p) => s2 + G.pos[p][1], 0) / G.measure.a.length, yH = G.measure.h.reduce((s2, p) => s2 + G.pos[p][1], 0) / G.measure.h.length;
      drawTele(cam, sim, t, { k: 'measure', a: [G.measure.x ?? .06, yA], b: [G.measure.x ?? .06, yH], c: 'acc', at: .2, d: .5, lab: G.measure.lab || 'SAVUNMALAR ARASI {m} M', lx: G.measure.lx ?? 150, ly: G.measure.ly ?? 0, rot: -.04, ls: 50 }, u); }
    (G.draw || []).forEach(it => drawTele(cam, sim, t, it, u));
  }
  topShade(560, .92);
  if (k2 < .5) { ctx.save(); ctx.globalAlpha = 1 - seg(t, T1 - .3, T1); headline(t, S.kicker || "MUHTEMEL 11'LER", S.head || `${L.formH.split('·')[1].trim()} – ${L.formA.split('·')[1].trim()}`, { y: 300, size: 96 }); ctx.restore(); }
  else headline(t - T1, G.kicker || 'MAÇ İÇİ YERLEŞİM', G.head || 'SAHADA NASIL DURURLAR?', { y: 300, size: 96 });
  lowShade(1380, .9);
  if (S.note) { const a = eout(seg(t, beats(8), beats(8) + .3)) * (G ? 1 - seg(t, T1 - .4, T1) : 1); ctx.save(); ctx.globalAlpha = a; const ny = hasVO('shape') ? 1330 : 1450; if (hasVO('shape')) { ctx.fillStyle = 'rgba(4,6,10,.72)'; ctx.fillRect(40, ny - 34, W - 80, 132); } wrapLines(S.note, `500 30px ${BODY}`, 940).slice(0, 3).forEach((l, i) => text(l, 64, ny + i * 40, `500 30px ${BODY}`, 'rgba(242,245,248,.86)')); ctx.restore(); }
  matchTag(t);
}

// 4) SENARYO: oynat → DONDUR (çizim) → devam → sonuç damgası
function scenTiming(spec) {
  const Z = spec.freeze, end = (spec.ball || []).reduce((m, b) => Math.max(m, b[0]), 0);
  const FD = beats(Z.beats || 8), lead = Z.lead || 0, F = (Z.at - lead) / SP, FE = F + FD;
  const goalT = FE + (end - Z.at) / SP;
  return { FD, end, lead, F, FE, goalT, dur: snap(goalT + 1.6) };
}
function shotScen(i) {
  const spec = M.scen[i], key = 's' + (i + 1);
  return (t, dur) => {
    const sim = simFor(key, spec), Z = spec.freeze, T = scenTiming(spec);
    const F = T.F, FE = T.FE;              // çekim zamanında donma aralığı
    const sT = t < F ? T.lead + t * SP : t < FE ? Z.at : Z.at + (t - FE) * SP;
    const frozen = t >= F && t < FE;
    const c = camAt(spec.cam, Math.min(sT, Z.at + 99));
    const push = t >= FE ? .1 * (1 - eio(seg(t, FE, FE + .4))) : 0;
    let shake = 0; const goalT = T.goalT;
    if (spec.result && t > goalT && t < goalT + .3) shake = (1 - seg(t, goalT, goalT + .3)) * 14;
    ctx.save(); if (shake) ctx.translate(Math.sin(t * 90) * shake, Math.cos(t * 77) * shake);
    const cam = makeCam({ ...c, dist: c.dist * (1 - push) * 1.05, F: 1500, oy: -110 });
    const fk = frozen ? eout(seg(t, F, F + .2)) * (1 - seg(t, FE - .15, FE)) : 0;
    if (frozen) frozenPlay(key, sim, cam, sT, fk, Z.focus, 1 / (1 - .1 * eio(seg(t, F, FE))), () => { ctx.save(); ctx.globalAlpha = 1 - seg(t, FE - .15, FE); (Z.draw || []).forEach(it => drawTele(cam, sim, Z.at, it, (t - F) / TS)); ctx.restore(); });
    else drawPlay(sim, cam, sT, 0, null);
    ctx.restore();
    freezeFlash(t, F);
    topShade(560, .88); lowShade(1080, .82);
    headline(t, `${i + 1}/${M.scen.length} · ${spec.kicker2 || spec.kicker}`, spec.head || spec.title, { y: 290, size: 98, kcol: spec.side ? TH[spec.side].textCol : ACC });
    if (t < FE + .6) { ctx.save(); ctx.globalAlpha = 1 - seg(t, FE + .2, FE + .6); factLine(t, Z.note, F + .25); ctx.restore(); }
    pausedBadge(t, F, FE);
    if (spec.result && t > goalT) {
      const k = eexp(seg(t, goalT, goalT + .16)), sc = 1.5 - .5 * k;
      const col = spec.side ? TH[spec.side].col : ACC;
      const gy = (spec.ball[spec.ball.length - 1][1][1] ?? 1) < .5 ? 1120 : 600;
      ctx.save(); ctx.translate(W / 2, gy); ctx.rotate(-.07); ctx.scale(sc, sc); ctx.globalAlpha = clamp(k * 1.5, 0, 1);
      const font = `900 220px ${DISP}`; ctx.font = font; const tw = ctx.measureText(spec.result).width;
      ctx.fillStyle = col; ctx.fillRect(-tw / 2 - 40, -150, tw + 80, 190);
      ctx.fillStyle = spec.side ? TH[spec.side].ink : COL.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText(spec.result, 0, 20);
      ctx.restore();
      const fl = 1 - seg(t, goalT, goalT + .12); if (fl > 0) { ctx.fillStyle = `rgba(255,255,255,${.4 * fl})`; ctx.fillRect(0, 0, W, H); }
    }
    matchTag(t);
  };
}

// 5) DÜELLO: iki oyuncu sırttan, bölünmüş ekran
function shotDuel(t, dur) {
  const D = RL.duel;
  ctx.fillStyle = '#06080C'; ctx.fillRect(0, 0, W, H);
  const k = eexp(seg(t, 0, .25));
  [['h', 0], ['a', 1]].forEach(([sd, j]) => {
    const P2 = D[sd], th = TH[sd], x0 = j ? W / 2 : 0;
    ctx.save(); ctx.beginPath();
    if (j) { ctx.moveTo(W / 2 + 60, 0); ctx.lineTo(W, 0); ctx.lineTo(W, H); ctx.lineTo(W / 2 - 60, H); }
    else { ctx.moveTo(0, 0); ctx.lineTo(W / 2 + 60, 0); ctx.lineTo(W / 2 - 60, H); ctx.lineTo(0, H); }
    ctx.closePath(); ctx.clip();
    ctx.translate((1 - k) * (j ? 300 : -300), 0);
    const g = ctx.createLinearGradient(0, 300, 0, H); g.addColorStop(0, th.card[0]); g.addColorStop(1, '#06080C');
    ctx.fillStyle = g; ctx.fillRect(x0 - 80, 0, W / 2 + 160, H);
    ctx.save(); ctx.translate(x0 + W / 4, 470); ctx.scale(.95, .95);
    backFigure(0, 0, Object.assign({ shirt: th.shirt, shirtD: th.shirtD, trim: th.trim, rim: th.glow, numCol: th.numCol, numStroke: th.numStroke, sleeves: th.sleeves, stripes: th.stripes }, P2.fig));
    ctx.restore();
    const bg = ctx.createLinearGradient(0, 760, 0, 1000); bg.addColorStop(0, 'rgba(6,8,12,0)'); bg.addColorStop(1, 'rgba(6,8,12,.96)');
    ctx.fillStyle = bg; ctx.fillRect(x0 - 80, 760, W / 2 + 160, H - 760);
    ctx.restore();
    const a = eout(seg(t, .35 + j * .12, .6 + j * .12));
    ctx.save(); ctx.globalAlpha = a;
    const cx = j ? W * .75 - 10 : W * .25 + 10;
    text(trU(P2.name), cx, 1010, fitFont(trU(P2.name), '900', 96, 470, '0px'), COL.white, 'center');
    text(P2.big, cx, 1150, `900 120px ${DISP}`, th.textCol, 'center');
    wrapLines(P2.line, `600 32px ${BODY}`, 420).slice(0, 2).forEach((l, n) => text(l, cx, 1215 + n * 42, `600 32px ${BODY}`, 'rgba(242,245,248,.9)', 'center'));
    ctx.restore();
  });
  const kv = eback(seg(t, .25, .45));
  ctx.save(); ctx.translate(W / 2, 830); ctx.scale(kv, kv); ctx.rotate(-.08);
  ctx.fillStyle = ACC; ctx.fillRect(-90, -64, 180, 128); text('VS', 0, 34, `900 104px ${DISP}`, COL.ink, 'center'); ctx.restore();
  topShade(380, .9);
  headline(t, D.kicker, D.head, { y: 270, size: 92 });
  if (D.src) text(D.src, W / 2, 1380, `500 26px ${BODY}`, 'rgba(242,245,248,.55)', 'center');
  matchTag(t);
}

// 6) SKOR TAHMİNİ
function shotVerdict(t, dur) {
  const R = M.pred;
  ctx.fillStyle = '#06080C'; ctx.fillRect(0, 0, W, H);
  drawPitch(makeCam({ x: .5, y: .5, dist: 90, el: 25, yaw: 30 - t * 4, F: 1500, oy: 0 }), t, .14);
  headline(t, 'TAHMİNİMİZ', RL.verdictHead || 'SKOR', { y: 300, size: 96 });
  const VB = beats(2), k = eexp(seg(t, VB, VB + .15)), sc = 1.6 - .6 * k;
  let shake = 0; if (t > VB && t < VB + .3) shake = (1 - seg(t, VB, VB + .3)) * 16;
  ctx.save(); ctx.translate(W / 2 + Math.sin(t * 90) * shake, 720); ctx.scale(sc, sc); ctx.globalAlpha = clamp(k * 1.4, 0, 1);
  if (bothLogos()) { crest('h', -370, -50, 200); crest('a', 370, -50, 200); }
  else {
    ctx.fillStyle = TH.h.col; ctx.fillRect(-470, -120, 200, 150); text(TH.h.code, -370, 2, `900 84px ${DISP}`, TH.h.ink, 'center');
    ctx.fillStyle = TH.a.col; ctx.fillRect(270, -120, 200, 150); text(TH.a.code, 370, 2, `900 84px ${DISP}`, TH.a.ink, 'center');
  }
  text(R.main.score.replace(/\s/g, ''), 0, 40, `900 250px ${DISP}`, COL.white, 'center');
  ctx.restore();
  if (!R.probs && R.consensus) {
    const a = eout(seg(t, beats(6), beats(6) + .3)); ctx.save(); ctx.globalAlpha = a;
    text(R.consensusLabel || 'BASIN TAHMİNİ', 64, 940, `700 28px ${DISP}`, 'rgba(242,245,248,.7)', 'left', '3px');
    text(R.consensus, 64, 1000, fitFont(R.consensus, '800', 48, 952, '2px'), COL.white, 'left', '2px');
    ctx.restore();
  }
  if (R.probs) {
    const a = eout(seg(t, beats(6), beats(6) + .3)); ctx.save(); ctx.globalAlpha = a;
    text(R.probLabel, 64, 930, `700 28px ${DISP}`, 'rgba(242,245,248,.7)', 'left', '3px');
    let x = 64; R.probs.forEach((p, i) => {
      const w = 952 * p.v / 100 * eout(seg(t, beats(6), beats(6) + .6)); ctx.fillStyle = p.side ? TH[p.side].col : '#4A5568'; ctx.fillRect(x, 950, Math.max(0, w - 6), 26);
      text(`${p.label} %${String(p.v).replace('.', ',')}`, i === 0 ? x : i === 2 ? x + w - 6 : x + w / 2, 1016, `800 32px ${DISP}`, p.side ? TH[p.side].textCol : COL.grey, i === 0 ? 'left' : i === 2 ? 'right' : 'center', '2px');
      x += w;
    });
    ctx.restore();
  }
  const a2 = eexp(seg(t, beats(10), beats(10) + .25));
  ctx.save(); ctx.globalAlpha = a2; ctx.translate((1 - a2) * -60, 0);
  ctx.fillStyle = DANGER; ctx.fillRect(64, 1090, 300, 60); text('ALTERNATİF', 214, 1132, `900 40px ${DISP}`, COL.ink, 'center', '3px');
  text(R.alt.score.replace(/\s/g, ''), 400, 1146, `900 96px ${DISP}`, COL.white, 'left');
  wrapLines(RL.altShort || R.alt.text, `600 32px ${BODY}`, 940).slice(0, 2).forEach((l, i) => text(l, 64, 1210 + i * 42, `600 32px ${BODY}`, 'rgba(242,245,248,.88)'));
  ctx.restore();
  text('Bu bir tahmindir, bahis tavsiyesi değildir.', W / 2, 1400, `500 26px ${BODY}`, 'rgba(242,245,248,.55)', 'center');
  matchTag(t);
}

// 7) YORUM ÇAĞRISI
function shotCTA(t, dur) {
  ctx.fillStyle = ACC; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = .08; ctx.strokeStyle = COL.ink; ctx.lineWidth = 3;
  for (let x = -H; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x + t * 60, 0); ctx.lineTo(x + H + t * 60, H); ctx.stroke(); } ctx.restore();
  const k = eexp(seg(t, 0, .15));
  ctx.save(); ctx.translate(W / 2, 700); ctx.scale(1.3 - .3 * k, 1.3 - .3 * k);
  text('SENİN SKORUN?', 0, 0, fitFont('SENİN SKORUN?', '900', 190, 980, '0px'), COL.ink, 'center'); ctx.restore();
  if (bothLogos()) { const kc = eback(seg(t, .1, .4)); [['h', -1], ['a', 1]].forEach(([k, d]) => { ctx.save(); ctx.translate(W / 2 + d * 130, 450); ctx.scale(kc, kc); crest(k, 0, 0, 180, { glowCol: 'rgba(10,15,26,.35)', blur: 18 }); ctx.restore(); }); }
  const a = eout(seg(t, .3, .5));
  ctx.save(); ctx.globalAlpha = a;
  text('YORUMLARA YAZ', W / 2, 840, `800 80px ${DISP}`, COL.ink, 'center', '4px');
  const bob = Math.sin(t * 8) * 12;
  ctx.fillStyle = COL.ink; ctx.beginPath(); ctx.moveTo(W / 2 - 46, 900 + bob); ctx.lineTo(W / 2 + 46, 900 + bob); ctx.lineTo(W / 2, 958 + bob); ctx.closePath(); ctx.fill();
  text(RL.handle || '@demiralpgoals', W / 2, 1130, `800 56px ${DISP}`, COL.ink, 'center', '2px');
  text('HER MAÇTAN ÖNCE TAKTİK ÖNGÖRÜ', W / 2, 1190, `700 36px ${DISP}`, 'rgba(10,15,26,.75)', 'center', '4px');
  ctx.restore();
}

// ---------- seslendirme: sahne süresini anlatıma göre uzat (vuruşa oturarak) ----------
const voNeed = nm => hasVO(nm) ? VO_LEAD + VOS[nm].dur + .55 : 0;
const vbeats = (nm, base) => Math.max(base, Math.ceil(voNeed(nm) / BEAT - 1e-6));
if (VOS) {
  if (RL.hook && voNeed('hook') > beats(RL.hook.beats || 12)) RL.hook.beats = vbeats('hook', RL.hook.beats || 12);
  M.scen.forEach((sp, i) => { if (!sp.freeze) return; const nm = 's' + (i + 1), T = scenTiming(sp);
    if (voNeed(nm) > T.dur) sp.freeze.beats = (sp.freeze.beats || 8) + Math.ceil((voNeed(nm) - T.dur) / BEAT - 1e-6); });
}
// freeze.pad: anlatımdan sonra dondurulmuş çizimi izleme payı (vuruş); taktik sahneleri yavaşlatır
M.scen.forEach(sp => { if (sp.freeze && sp.freeze.pad) sp.freeze.beats = (sp.freeze.beats || 8) + sp.freeze.pad; });
const SUBY = { cover: 1590, hook: 1520, verdict: 1520 };
// ---------- kurgu listesi ----------
const SC3 = [];
SC3.push({ name: 'cover', dur: beats(vbeats('cover', 8)), draw: shotCover });
if (RL.hook && RL.hook.keep) SC3.push({ name: 'hook', dur: beats(RL.hook.beats || 12), draw: shotHook });   // açılış senaryoyu tekrar ettiği için varsayılan kapalı (hesap sahibinin isteği)
if (RL.table) SC3.push({ name: 'table', dur: beats(vbeats('table', RL.table.beats || 11)), draw: shotTable });
(RL.stats || []).forEach((s, i) => SC3.push({ name: 'stat' + (i + 1), dur: beats(vbeats('stat' + (i + 1), s.beats || 7)), draw: shotStat(i) }));
SC3.push({ name: 'shape', dur: beats(vbeats('shape', (RL.shape && RL.shape.beats) || 13)), draw: shotShape });
M.scen.forEach((sp, i) => { if (!sp.freeze) return; SC3.push({ name: 's' + (i + 1), dur: scenTiming(sp).dur, draw: shotScen(i), spec: sp, i }); });
if (RL.duel) SC3.push({ name: 'duel', dur: beats(vbeats('duel', RL.duel.beats || 9)), draw: shotDuel });
SC3.push({ name: 'verdict', dur: beats(vbeats('verdict', 15)), draw: shotVerdict });
SC3.push({ name: 'cta', dur: beats(vbeats('cta', 7)), draw: shotCTA });
const ST3 = []; { let a = 0; SC3.forEach(s => { ST3.push(a); a += s.dur; }); }
const TOT3 = SC3.reduce((a, s) => a + s.dur, 0);

window.renderScene = (name, t, frame) => {
  FRAME = frame || 0;
  const i = SC3.findIndex(s => s.name === name), sc = SC3[i];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0; ctx.setLineDash([]); ctx.filter = 'none';
  // kesmede zoom darbesi
  const zp = i > 0 ? 1 + .07 * (1 - eout(seg(t, 0, .22))) : 1;
  ctx.translate(W / 2, H / 2); ctx.scale(zp, zp); ctx.translate(-W / 2, -H / 2);
  sc.draw(t, sc.dur); ctx.restore();
  ctx.save(); vignette(.5); grainy(.06); ctx.restore();
  if (name !== 'cta') { ctx.save(); drawSubs(t, name, SUBY[name] || 1520); ctx.restore(); }
  if (i > 0) { const f = 1 - seg(t, 0, .1); if (f > 0) { ctx.fillStyle = `rgba(255,255,255,${.35 * f})`; ctx.fillRect(0, 0, W, H); } }
  ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(0, 0, W, 6);
  ctx.fillStyle = name === 'cta' ? COL.ink : ACC; ctx.fillRect(0, 0, W * clamp((ST3[i] + t) / TOT3, 0, 1), 6);
  return cv.toDataURL('image/jpeg', 0.92);
};
window.sceneList = () => SC3.map(s => ({ name: s.name, dur: s.dur }));
window.audioEvents = () => {
  const ev = [], drops = [];
  SC3.forEach((s, i) => {
    const t0 = ST3[i]; drops.push({ name: s.name, t: t0 });
    if (i > 0) ev.push({ t: t0, type: 'whoosh', g: .55 });
    if (s.name === 'hook') {
      RL.hook.lines.forEach((l, j) => ev.push({ t: t0 + j * BEAT * (RL.hook.every || 1), type: 'impact', g: .7 }));
      ev.push({ t: t0 + RL.hook.freezeAt, type: 'freeze', g: 1, d: s.dur - RL.hook.freezeAt });
      const sim = simFor('s' + RL.hook.scen, M.scen[RL.hook.scen - 1]);
      sim.passes.forEach(p => { const tt = (p.t0 - (RL.hook.t0 || 0)) / SP; if (tt >= 0 && tt < RL.hook.freezeAt) ev.push({ t: t0 + tt, type: 'kick', g: .7 }); });
    }
    if (/^stat/.test(s.name)) ev.push({ t: t0 + .05, type: 'impact', g: .9 });
    if (s.name === 'shape') Object.keys(M.lineup.kickoff).forEach((pid, j) => { if (j % 2 === 0) ev.push({ t: t0 + (side(pid) === 'a' ? 0 : BEAT) + (j % 11) * .045, type: 'tick', g: .6 }); });
    if (s.spec) {
      const sp = s.spec, T = scenTiming(sp), F = T.F, sim = simFor(s.name, sp);
      const map = st => st < sp.freeze.at ? (st - T.lead) / SP : T.FE + (st - sp.freeze.at) / SP;
      sim.passes.forEach(p => { const tt = map(p.t0); if (tt >= 0) ev.push({ t: t0 + tt, type: p.shot ? 'shot' : 'kick', g: p.shot ? 1 : .75 }); });
      ev.push({ t: t0 + F, type: 'freeze', g: 1, d: T.FD });
      (sp.freeze.draw || []).forEach(it => ev.push({ t: t0 + F + (it.at || 0) * TS, type: 'tick', g: .5 }));
      if (sp.result) { const gt = T.goalT; ev.push({ t: t0 + gt, type: 'impact', g: 1 }); ev.push({ t: t0 + gt - .1, type: 'roar', g: 1, d: 2.2 }); }
    }
    if (s.name === 'duel') ev.push({ t: t0 + .25, type: 'impact', g: .9 });
    if (s.name === 'verdict') { ev.push({ t: t0 + beats(2), type: 'impact', g: 1 }); ev.push({ t: t0 + beats(10), type: 'impact', g: .6 }); }
    if (s.name === 'cover') { ev.push({ t: t0 + .3, type: 'whistle', g: .9, d: .6 }); [.5, .7, 1.0].forEach(x => ev.push({ t: t0 + x, type: 'impact', g: .7 })); }
    if (s.name === 'table') [0, 1].forEach(j => ev.push({ t: t0 + beats(3 + j * 2), type: 'impact', g: .7 }));
    if (s.name === 'cta') ev.push({ t: t0, type: 'whistle', g: .8, d: .5 });
  });
  return { total: TOT3, ev, bounds: ST3, drops, bpm: BPM };
};
const _fr = window.fontsReady;
window.fontsReady = async () => { await _fr(); await document.fonts.load(`400 60px ${MARK}`, 'ŞşĞğİıÖöÜüÇç AZaz09'); await document.fonts.load(`900 60px ${DISP}`, 'ŞşĞğİı AZ09'); return true; };
