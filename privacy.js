// 個資同意書（團員專區註冊、舊團員補同意、新人入團申請表共用）
(function () {
  const VER = '2026-12';
  const ORG = '白沙屯慈昕醫護文化協會';
  const HTML = `<p>${ORG}（以下稱本會）依《個人資料保護法》第 8 條，向您告知下列事項：</p><ol>
    <li><b>蒐集目的：</b>會員管理、進香活動醫護人員排班與聯繫、保險投保、出勤及救護紀錄、物資借用管理。</li>
    <li><b>個資類別：</b>姓名、身分證字號、出生年月日、電話、地址、緊急聯絡人、證照類別、LINE 顯示名稱與大頭貼、活動期間位置（僅值勤時）。</li>
    <li><b>利用期間：</b>會員資格存續期間；退會後依法令或保險需要保存，期滿刪除。</li>
    <li><b>利用地區：</b>中華民國境內，以及本會使用之雲端服務主機所在地。</li>
    <li><b>利用對象及方式：</b>本會幹部於前述目的範圍內使用；投保時提供保險公司；發生緊急事件時提供醫療或救援單位。不會出售或做其他用途。</li>
    <li><b>您的權利：</b>可向本會請求查詢、閱覽、複製、補充或更正、停止蒐集處理利用、刪除您的個資。</li>
    <li><b>不提供的影響：</b>您可以選擇不提供，但本會將無法為您辦理入團、排班及投保。</li></ol>
    <p>聯絡窗口：醫護團官方 LINE 帳號</p>`;
  const CSS = `.pv-ov{position:fixed;inset:0;z-index:99990;background:rgba(31,36,48,.5);display:flex;align-items:flex-end;justify-content:center}
    .pv-sh{background:#fff;width:100%;max-width:560px;max-height:90vh;border-radius:22px 22px 0 0;padding:16px 18px calc(16px + env(safe-area-inset-bottom));display:flex;flex-direction:column;font-family:inherit;color:#1f2937;box-sizing:border-box}
    .pv-sh h3{margin:0 0 8px;font-size:18px;line-height:1.35}.pv-sh .pv-sub{font-size:14px;color:#374151;line-height:1.6;margin:0 0 10px}
    .pv-tx{overflow-y:auto;-webkit-overflow-scrolling:touch;font-size:14px;line-height:1.7;color:#374151;border:1px solid #f0e6e3;border-radius:14px;padding:4px 14px;flex:1;min-height:0}
    .pv-tx ol{padding-left:20px;margin:6px 0}.pv-tx li{margin-bottom:6px}.pv-tx b{color:#1f2937}
    .pv-ok{all:unset;box-sizing:border-box;display:block;width:100%;text-align:center;margin-top:12px;padding:14px;border-radius:14px;color:#fff;font-weight:900;font-size:16px;background:linear-gradient(90deg,#D65A68,#F08339);cursor:pointer}
    .pv-no{all:unset;display:block;width:100%;text-align:center;margin-top:10px;font-size:13.5px;font-weight:700;color:#6b7280;cursor:pointer}
    .pv-link{all:unset;display:block;margin:0 0 6px;padding:10px 12px;border-radius:12px;background:#f3f4f6;font-size:14px;font-weight:800;color:#c2410c;cursor:pointer}`;
  function css() { if (!document.getElementById('pv-css')) { const s = document.createElement('style'); s.id = 'pv-css'; s.textContent = CSS; document.head.appendChild(s); } }
  // full：完整同意書（按同意回 true）；update：舊團員補同意（短說明＋看全文＋同意／不同意）
  function sheet(mode) {
    css();
    return new Promise(res => {
      const ov = document.createElement('div'); ov.className = 'pv-ov';
      const done = v => { ov.remove(); res(v); };
      const full = () => { ov.innerHTML = `<div class="pv-sh"><h3>📄 個人資料蒐集、處理及利用告知暨同意書</h3><div class="pv-tx">${HTML}</div>
          <button class="pv-ok" type="button">✅ 我已閱讀並同意</button>${mode === 'update' ? '<button class="pv-no" type="button">不同意（將無法使用團員功能）</button>' : '<button class="pv-no" type="button">關閉</button>'}</div>`;
        ov.querySelector('.pv-ok').onclick = () => done(true); ov.querySelector('.pv-no').onclick = () => done(false); };
      if (mode === 'update') {
        ov.innerHTML = `<div class="pv-sh"><h3>📄 個資使用同意</h3><p class="pv-sub">為了符合個資法，請大家按一次同意。內容就是你入團時提供的資料，只是讓你清楚知道我們怎麼使用。</p>
          <button class="pv-link" type="button">📄 看完整同意書 ›</button><button class="pv-ok" type="button">✅ 我同意，繼續使用</button><button class="pv-no" type="button">不同意（將無法使用團員功能）</button></div>`;
        ov.querySelector('.pv-link').onclick = full; ov.querySelector('.pv-ok').onclick = () => done(true); ov.querySelector('.pv-no').onclick = () => done(false);
      } else { full(); ov.onclick = e => { if (e.target === ov) done(false); }; }
      document.body.appendChild(ov);
    });
  }
  window.bstPrivacy = { VER, sheet, title: '《個人資料蒐集、處理及利用告知暨同意書》' };
})();
