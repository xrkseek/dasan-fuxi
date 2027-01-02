/* 全站统一「返回导航」入口：所有子页面底部左侧固定按钮
   - 页面底部有操作条 .pnav（上一题 / 下一题）时，自动抬到操作条上方，避免遮挡「上一题」 */
(function () {
  if (window.__xrkSiteNav) return;
  window.__xrkSiteNav = 1;
  var a = document.createElement('a');
  a.href = '../index.html';
  a.id = 'xrk-nav-pill';
  a.textContent = '← 返回导航';
  a.title = '返回总导航页';
  a.setAttribute('aria-label', '返回总导航页');
  var st = document.createElement('style');
  st.textContent =
    "#xrk-nav-pill{position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:2147483645;" +
    "display:inline-flex;align-items:center;padding:9px 15px;border-radius:999px;" +
    "background:rgba(12,20,16,.88);color:#dce9dc;border:1px solid rgba(127,191,106,.5);" +
    "font:600 12.5px/1 -apple-system,BlinkMacSystemFont,'Segoe UI','Microsoft YaHei',sans-serif;" +
    "letter-spacing:.02em;text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.28);" +
    "-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transition:border-color .15s,color .15s}" +
    "#xrk-nav-pill:hover{border-color:#8fd06a;color:#fff}" +
    "@media(max-width:600px){#xrk-nav-pill{left:10px;bottom:calc(10px + env(safe-area-inset-bottom));padding:8px 13px;font-size:12px}}";
  (document.head || document.documentElement).appendChild(st);
  document.body.appendChild(a);

  /* 有 .pnav 底部操作条时：默认位置如与它重叠，就抬到操作条上方 */
  var pn = document.querySelector('.pnav');
  if (pn) {
    var place = function () {
      a.style.bottom = '';
      var r = pn.getBoundingClientRect();
      if (r.height < 2) return;
      var p = a.getBoundingClientRect();
      var hit = r.left < p.right && r.right > p.left && r.top < p.bottom && r.bottom > p.top;
      if (hit) a.style.bottom = (Math.ceil(window.innerHeight - r.top) + 10) + 'px';
    };
    place();
    window.addEventListener('resize', place);
    window.addEventListener('orientationchange', place);
    if (window.ResizeObserver) { try { new ResizeObserver(place).observe(pn); } catch (e) {} }
    setTimeout(place, 400);
  }
})();
