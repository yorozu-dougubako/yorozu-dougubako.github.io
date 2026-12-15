/* よろず道具箱 アプリ化ボタン（seo-tools/build_pwa.py が生成・注入）
   Android/PC Chrome・Edge: beforeinstallprompt で本物のインストール画面を呼ぶ。
   iPhone/iPad Safari: 共有→ホーム画面に追加 の案内を出す（仕様上ワンタップ不可）。
   Mac Safari: 共有→Dockに追加 の案内。追加済み（standalone）と埋め込み時は出さない。 */
(function () {
  "use strict";
  if (window.top !== window.self) return;
  var standalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches)
    || window.navigator.standalone === true;
  if (standalone) return;
  var deferred = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
  });
  window.addEventListener("appinstalled", function () {
    deferred = null;
    var b = document.querySelector(".yd-app-btn");
    if (b) b.remove();
  });

  var css = ".yd-app-btn{font:inherit;font-size:13px;font-weight:700;color:#12283f;"
    + "background:#fff;border:2px solid #f2a81d;border-radius:999px;padding:3px 12px;"
    + "cursor:pointer;white-space:nowrap;margin-left:8px}"
    + ".yd-app-btn:hover{background:#fdf3dd}"
    + ".yd-app-modal{position:fixed;inset:0;z-index:100000;background:rgba(10,22,36,.55);"
    + "display:flex;align-items:center;justify-content:center;padding:16px}"
    + ".yd-app-card{background:#fff;color:#1c2733;border-radius:14px;max-width:420px;width:100%;"
    + "padding:20px;font-family:system-ui,-apple-system,'Hiragino Sans','Noto Sans JP',sans-serif;"
    + "box-shadow:0 18px 48px rgba(18,40,63,.35)}"
    + ".yd-app-card h2{margin:0 0 10px;font-size:17px;color:#12283f}"
    + ".yd-app-card p,.yd-app-card li{font-size:14.5px;line-height:1.7}"
    + ".yd-app-card ol{margin:8px 0;padding-left:22px}"
    + ".yd-app-close{font:inherit;font-weight:700;border:0;border-radius:999px;cursor:pointer;"
    + "background:#12283f;color:#fff;padding:8px 22px;margin-top:12px}"
    /* スマホ崩壊対策（2026-12-14 andy指摘）: 上部バーは折り返し、
       子要素は縮ませない（サイト名の縦割れ・ボタンはみ出し防止） */
    + ".yd-app-btn{flex:0 0 auto}"
    + ".sitebar .sb-in,.sitenav .sn-in,.ido-sitebar,.yd-at-bar{flex-wrap:wrap}"
    + ".sitebar .sb-in>*,.sitenav .sn-in>*,.ido-sitebar>*{flex:0 0 auto}"
    + "@media(max-width:640px){.sitebar .sb-in{justify-content:flex-start;gap:6px 10px}"
    + ".ido-sitebar{flex-direction:row;flex-wrap:wrap;align-items:center;gap:8px 10px}"
    + ".yd-app-btn{margin-left:0;padding:2px 10px;font-size:12.5px}}";

  function guide() {
    var ua = navigator.userAgent || "";
    var isIPad = /iPad/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    var isIOS = /iPhone|iPod/.test(ua) || isIPad;
    var isMac = /Macintosh/.test(ua) && !isIPad;
    var isAndroid = /Android/.test(ua);
    var name = (document.title || "このツール").split("｜")[0].trim();
    var steps;
    if (isIOS) {
      steps = ["画面下（iPadは上）の共有ボタン（□に↑）をタップ",
               "「ホーム画面に追加」を選ぶ",
               "右上の「追加」をタップ"];
    } else if (isMac) {
      steps = ["Safariの共有ボタン（□に↑）をクリック",
               "「Dockに追加」を選ぶ",
               "名前を確認して「追加」をクリック"];
    } else if (isAndroid) {
      steps = ["ブラウザ右上のメニュー（︙）をタップ",
               "「アプリをインストール」または「ホーム画面に追加」を選ぶ"];
    } else {
      steps = ["アドレスバー右側のインストールアイコンをクリック",
               "出ていない時はメニュー（︙）→「保存と共有」→「ページをアプリとしてインストール」"];
    }
    var opener = document.activeElement;
    var modal = document.createElement("div");
    modal.className = "yd-app-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "アプリ化の手順");
    var card = document.createElement("div"); card.className = "yd-app-card";
    var h = document.createElement("h2"); h.textContent = "「" + name + "」をアプリ化";
    var p = document.createElement("p"); p.textContent = "ホーム画面やDockに追加すると、アプリのように直接開けます。";
    var ol = document.createElement("ol");
    steps.forEach(function (s) { var li = document.createElement("li"); li.textContent = s; ol.appendChild(li); });
    var closeBtn = document.createElement("button");
    closeBtn.type = "button"; closeBtn.className = "yd-app-close"; closeBtn.textContent = "閉じる";
    card.appendChild(h); card.appendChild(p); card.appendChild(ol); card.appendChild(closeBtn);
    modal.appendChild(card);
    function close() {
      modal.remove(); document.removeEventListener("keydown", onKey);
      if (opener && opener.focus) opener.focus();
    }
    function onKey(e) {
      if (e.key === "Escape") close();
      if (e.key === "Tab") { e.preventDefault(); closeBtn.focus(); }
    }
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
    closeBtn.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    document.body.appendChild(modal);
    closeBtn.focus();
  }

  function init() {
    if (document.querySelector(".yd-app-btn")) return;
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "yd-app-btn";
    btn.textContent = "アプリ化";
    btn.title = "このツールをホーム画面・Dock・デスクトップに追加する";
    btn.addEventListener("click", function () {
      if (deferred) {
        var p = deferred;
        deferred = null;
        p.prompt();
        if (p.userChoice) p.userChoice.then(function (c) {
          if (c && c.outcome === "accepted") btn.remove();
        });
      } else {
        guide();
      }
    });
    var host = document.querySelector(".sitenav .sn-in")
      || document.querySelector(".sitebar .sb-in")
      || document.querySelector(".ido-sitebar")
      || document.querySelector(".yd-at-bar");
    if (host) { host.appendChild(btn); }
    else {
      var bar = document.createElement("div");
      bar.style.cssText = "background:#12283f;padding:7px 12px;display:flex;justify-content:flex-end;flex-wrap:wrap;gap:8px";
      bar.appendChild(btn);
      document.body.insertBefore(bar, document.body.firstChild);
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else { init(); }
})();
