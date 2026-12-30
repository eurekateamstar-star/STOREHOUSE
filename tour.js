/* 新手教學（第一次進來才會出現）
 * 用法：bstTour({ key: 'member', ready: '#v-member:not(.hidden)', hello: '…', steps: [{ sel: '#x', t: '標題', d: '說明' }] })
 * 看過會記在這台手機；網址加 ?tour=1 可以再看一次。找不到（沒顯示）的項目會自動略過。 */
(function () {
  const VER = 'v1', NAME = '小護';
  const vis = el => { if (!el) return false; const r = el.getBoundingClientRect(); if (r.width < 4 || r.height < 4) return false; const s = getComputedStyle(el); return s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05; };
  const CSS = `
  #bt-ov{position:fixed;inset:0;z-index:2147483000;font-family:"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif;-webkit-tap-highlight-color:transparent}
  #bt-ov .bt-hole{position:fixed;border-radius:16px;box-shadow:0 0 0 200vmax rgba(12,22,44,.66);transition:all .35s cubic-bezier(.4,0,.2,1);pointer-events:none}
  #bt-ov .bt-hole.none{left:50%!important;top:50%!important;width:0!important;height:0!important}
  #bt-ov .bt-hole:after{content:'';position:absolute;inset:-6px;border:3px solid #FFD45C;border-radius:20px;animation:btPulse 1.4s ease-out infinite}
  #bt-ov .bt-hole.none:after{display:none}
  @keyframes btPulse{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.12)}}
  #bt-ov .bt-arr{position:fixed;width:46px;height:56px;transition:left .35s,top .35s;pointer-events:none;filter:drop-shadow(0 3px 3px rgba(0,0,0,.35))}
  #bt-ov .bt-arr.dn{animation:btBobD .8s ease-in-out infinite}#bt-ov .bt-arr.up{animation:btBobU .8s ease-in-out infinite}
  @keyframes btBobD{50%{transform:translateY(8px)}}@keyframes btBobU{0%,100%{transform:rotate(180deg)}50%{transform:rotate(180deg) translateY(8px)}}
  #bt-ov .bt-bub{position:fixed;left:12px;right:12px;margin:0 auto;max-width:380px;background:#fffdf7;border:3px solid #22335A;border-radius:18px;box-shadow:6px 6px 0 #F28C28;padding:14px 16px 12px 16px;transition:top .35s;animation:btIn .35s both}
  @keyframes btIn{from{opacity:0;transform:translateY(10px) scale(.96)}}
  #bt-ov .bt-hd{display:flex;align-items:center;gap:10px;margin-bottom:6px}
  #bt-ov .bt-av{width:54px;height:54px;border-radius:50%;border:3px solid #22335A;background:#fff center/cover no-repeat;flex:none;margin:-30px 0 0 -6px;box-shadow:0 3px 0 #22335A}
  #bt-ov .bt-nm{font-size:12px;font-weight:900;color:#fff;background:#E43B4E;border-radius:8px;padding:2px 8px}
  #bt-ov .bt-t{font-size:18px;font-weight:900;color:#22335A;line-height:1.3}
  #bt-ov .bt-d{font-size:15.5px;line-height:1.6;color:#33415c;margin:4px 0 10px}
  #bt-ov .bt-ft{display:flex;align-items:center;gap:8px}
  #bt-ov .bt-dots{flex:1;display:flex;gap:5px}#bt-ov .bt-dots i{width:7px;height:7px;border-radius:4px;background:#d9cfbf;transition:all .3s}#bt-ov .bt-dots i.on{width:18px;background:#F28C28}
  #bt-ov .bt-cnt{font-size:13px;color:#F28C28;font-weight:900}
  #bt-ov button{font:inherit;border:0;cursor:pointer;border-radius:12px;font-weight:800}
  #bt-ov .bt-skip{background:none;color:#8a8f9c;font-size:13.5px;padding:8px 6px}
  #bt-ov .bt-skip,#bt-ov .bt-next{white-space:nowrap}
  #bt-ov .bt-next{background:#22335A;color:#fff;font-size:15.5px;padding:10px 18px;box-shadow:0 3px 0 #0e1830}
  #bt-ov .bt-next:active{transform:translateY(2px);box-shadow:none}`;
  const ARROW = '<svg viewBox="0 0 46 56"><path d="M15 2h16v28h13L23 54 2 30h13z" fill="#E43B4E" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>';

  const REG = {};
  window.bstTour = function (cfg, now) {
    const k = 'bstTour:' + cfg.key + ':' + VER, force = now || /[?&]tour=1/.test(location.search);
    REG[cfg.key] = cfg;
    try { if (!force && localStorage.getItem(k)) return; } catch (e) {}
    let tries = 0;   // watch：一直等（例如排班公布、打開小組長檢查時才出現）
    const ok = () => !document.getElementById('bt-ov') && (typeof cfg.ready === 'function' ? cfg.ready(vis) : vis(document.querySelector(cfg.ready)));
    const wait = () => { if (ok()) setTimeout(() => ok() ? start() : wait(), cfg.delay || 900); else if (cfg.watch || ++tries < 240) setTimeout(wait, cfg.watch ? 900 : 500); };
    if (now) { if (ok()) return start(); tries = 200; }   // 按「新手教學」：馬上開始
    wait();
    function start() {
      if (document.getElementById('bt-ov')) return wait();
      const steps = [{ hello: 1, t: cfg.helloT || `嗨！我是${NAME} 👋`, d: cfg.hello }].concat(cfg.steps.filter(s => s.go !== undefined || vis(document.querySelector(s.sel))));
      if (steps.length < 2) return;
      if (!document.getElementById('bt-css')) { const st = document.createElement('style'); st.id = 'bt-css'; st.textContent = CSS; document.head.appendChild(st); }
      const ov = document.createElement('div'); ov.id = 'bt-ov';
      ov.innerHTML = `<div class="bt-hole none"></div><div class="bt-arr">${ARROW}</div><div class="bt-bub"></div>`;
      document.body.appendChild(ov);
      const hole = ov.querySelector('.bt-hole'), arr = ov.querySelector('.bt-arr'), bub = ov.querySelector('.bt-bub');
      let i = 0, curGo;
      const done = () => { try { localStorage.setItem(k, Date.now()); } catch (e) {} ov.remove(); try { cfg.end && cfg.end(); } catch (e) {} removeEventListener('resize', place); removeEventListener('scroll', place, true); };
      function place() {
        const s = steps[i], el = s.sel && document.querySelector(s.sel), vh = innerHeight, bh = bub.offsetHeight;
        if (!el) { hole.className = 'bt-hole none'; arr.style.display = 'none'; bub.style.top = Math.max(40, (vh - bh) / 2) + 'px'; return; }
        let r = el.getBoundingClientRect(); const p = s.pad ?? 8;
        for (let n = el.nextElementSibling, c = 1; n && c < (s.span || 1); n = n.nextElementSibling) { if (!vis(n)) continue; c++; const q = n.getBoundingClientRect(); r = { left: Math.min(r.left, q.left), top: Math.min(r.top, q.top), right: Math.max(r.right, q.right), bottom: Math.max(r.bottom, q.bottom) }; r.width = r.right - r.left; r.height = r.bottom - r.top; }
        hole.className = 'bt-hole'; Object.assign(hole.style, { left: r.left - p + 'px', top: r.top - p + 'px', width: r.width + p * 2 + 'px', height: r.height + p * 2 + 'px' });
        const below = r.top + r.height / 2 < vh * 0.5;   // 目標在上半部 → 說明放下面
        const ax = Math.min(innerWidth - 56, Math.max(10, r.left + r.width / 2 - 23));
        arr.style.display = ''; arr.style.left = ax + 'px';
        if (below) { arr.className = 'bt-arr up'; arr.style.top = Math.min(vh - 60, r.bottom + p + 6) + 'px'; bub.style.top = Math.min(vh - bh - 10, r.bottom + p + 72) + 'px'; }
        else { arr.className = 'bt-arr dn'; arr.style.top = Math.max(4, r.top - p - 62) + 'px'; bub.style.top = Math.max(10, r.top - p - 72 - bh) + 'px'; }
      }
      function show() {   // 需要先切頁（go）的步驟：切過去、等一下再找目標，找不到就跳過
        const s = steps[i];
        if (s.go !== undefined && cfg.go && s.go !== curGo) { curGo = s.go; try { cfg.go(s.go); } catch (e) {} bub.style.visibility = 'hidden'; return setTimeout(() => { bub.style.visibility = ''; show(); }, 380); }
        if (!s.hello && s.sel && !vis(document.querySelector(s.sel))) return i < steps.length - 1 ? (i++, show()) : done();
        const last = i === steps.length - 1;
        bub.innerHTML = `<div class="bt-hd"><div class="bt-av" style="background-image:url(/img/guide.jpg)"></div><span class="bt-nm">${NAME}</span><span class="bt-t">${s.t}</span></div>
          <div class="bt-d">${s.d}</div>
          <div class="bt-ft"><div class="bt-dots">${steps.length > 8 ? `<b class="bt-cnt">${i + 1} / ${steps.length}</b>` : steps.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>${last ? '' : '<button class="bt-skip">略過教學</button>'}<button class="bt-next">${i === 0 ? '開始看 ▸' : last ? '我知道了 ✓' : '下一步 ▸'}</button></div>`;
        bub.style.animation = 'none'; void bub.offsetWidth; bub.style.animation = '';
        const el = s.sel && document.querySelector(s.sel);
        if (el) { const r = el.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 220) { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); setTimeout(place, 420); } }
        place();
        const sk = bub.querySelector('.bt-skip'); if (sk) sk.onclick = e => { e.stopPropagation(); done(); };
        bub.querySelector('.bt-next').onclick = e => { e.stopPropagation(); next(); };
      }
      const next = () => { if (i >= steps.length - 1) return done(); i++; show(); };
      ov.addEventListener('click', e => { if (!bub.contains(e.target)) next(); });   // 點畫面任何地方也會下一步
      addEventListener('resize', place); addEventListener('scroll', place, true);
      show();
    }
  };
  // 「❓ 新手教學」按鈕：再看一次
  window.bstTour.replay = key => { const c = REG[key]; if (!c) return; const o = document.getElementById('bt-ov'); if (o) o.remove(); window.bstTour(Object.assign({}, c, { watch: 0 }), 1); };
  window.bstTour.btn = (key, st, lb) => `<button type="button" class="bt-help" style="${st || ''}" onclick="event.stopPropagation();bstTour.replay('${key}')">${lb || '❓ 新手教學'}</button>`;
  const hs = document.createElement('style');
  hs.textContent = '.bt-help{display:inline-flex;align-items:center;gap:3px;border:1.5px solid #f1d5c7;background:#fff7f2;color:#c2410c;border-radius:999px;padding:4px 10px;font:inherit;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;line-height:1.3}.bt-help:active{transform:scale(.95)}';
  (document.head || document.documentElement).appendChild(hs);
})();
