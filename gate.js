/* xrkseek · 全站口令门禁（client-side）
   - 口令只以 PBKDF2 派生 hash 形式存在（无明文）
   - 通过后写入 localStorage → 同源所有页面共享：任意一页输入，全站放行
   - 未通过前隐藏页面内容
*/
(function () {
  'use strict';
  var SALT = 'xrk-gate-2027';
  var ITER = 100000;
  var HASH = '00d01edc23448184e0f7b99944fdc53f303c176f07cef63a9ccfc5ac0d0e98f9';
  var KEY = 'xrk_gate_v1';

  try {
    if (window.top !== window.self) { window.top.location = window.self.location.href; return; }
  } catch (e) {
    try { document.documentElement.innerHTML = ''; } catch (e2) {}
    return;
  }

  var passed = false;
  try { passed = localStorage.getItem(KEY) === HASH; } catch (e) {}
  if (passed) { window.__xrkGate = true; return; }

  var root = document.documentElement;
  root.style.visibility = 'hidden';

  function enc(s) { return new TextEncoder().encode(s); }
  function hex(buf) {
    var u = new Uint8Array(buf), s = '', i;
    for (i = 0; i < u.length; i++) s += (u[i] < 16 ? '0' : '') + u[i].toString(16);
    return s;
  }
  function derive(pin) {
    if (!window.crypto || !crypto.subtle) return Promise.reject();
    return crypto.subtle.importKey('raw', enc(pin), 'PBKDF2', false, ['deriveBits']).then(function (k) {
      return crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc(SALT), iterations: ITER, hash: 'SHA-256' }, k, 256);
    }).then(hex);
  }

  function build() {
    var st = document.createElement('style');
    st.textContent =
      '#xrk-gate{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:#0a0f0c;color:#dce7d8;font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif}' +
      '#xrk-gate .bx{width:min(88vw,330px);padding:26px 22px;border:1px solid rgba(127,191,106,.35);border-radius:16px;background:#101713;text-align:center;box-shadow:0 24px 70px rgba(0,0,0,.55)}' +
      '#xrk-gate h1{font-size:16px;margin:0 0 14px;font-weight:600;letter-spacing:.04em}' +
      '#xrk-gate input{width:100%;box-sizing:border-box;padding:11px 12px;border-radius:10px;border:1px solid rgba(127,191,106,.45);background:#0a120c;color:#e9f1e3;font-size:16px;outline:none;text-align:center;letter-spacing:.12em}' +
      '#xrk-gate input:focus{border-color:#8fd06a}' +
      '#xrk-gate button{width:100%;margin-top:10px;padding:11px;border-radius:10px;border:0;background:#6fae4e;color:#0a120c;font-size:15px;font-weight:700;cursor:pointer}' +
      '#xrk-gate button:disabled{opacity:.5;cursor:default}' +
      '#xrk-gate .msg{min-height:18px;margin-top:10px;font-size:12.5px;color:#e2705c}';
    document.head.appendChild(st);

    var w = document.createElement('div');
    w.id = 'xrk-gate';
    w.innerHTML =
      '<div class="bx"><h1>访问口令</h1>' +
      '<form autocomplete="off"><input id="xrk-gate-in" type="password" autocomplete="off" autocapitalize="off" spellcheck="false">' +
      '<button type="submit">进入</button></form>' +
      '<div class="msg" id="xrk-gate-msg"></div></div>';
    document.body.appendChild(w);
    root.style.visibility = 'visible';
    var form = w.querySelector('form'), inp = w.querySelector('#xrk-gate-in'), msg = w.querySelector('#xrk-gate-msg'), btn = w.querySelector('button');
    try { inp.focus(); } catch (e) {}

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (btn.disabled) return;
      var v = inp.value || '';
      if (!v) { msg.textContent = '请输入口令'; return; }
      btn.disabled = true; msg.textContent = '';
      derive(v).then(function (h) {
        if (h === HASH) {
          try { localStorage.setItem(KEY, HASH); } catch (e) {}
          w.remove();
        } else {
          msg.textContent = '口令不对';
          inp.value = ''; inp.focus(); btn.disabled = false;
        }
      }).catch(function () { msg.textContent = '当前环境无法校验口令（需 https）'; btn.disabled = false; });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
