/* よろず道具箱 全ツール横断プルダウン ローダー（自動生成: seo-tools/build_all_tools.py）
   全592件。手で編集しないこと。再生成で上書きされる。
   データ本体は all-tools-data.js に分け、ボタンに触れた時に読み込む（表示速度対策）。 */
(function(){
"use strict";
/* 独自アクセスカウンター（表示なし・匿名集計のみ。詳細はプライバシーポリシー） */
try{
 if(location.hostname==="yorozu-dougubako.com"&&!navigator.doNotTrack){
  var ydHit=JSON.stringify({p:location.pathname});
  if(navigator.sendBeacon){navigator.sendBeacon("https://yorozu-counter.wankodo01.workers.dev/hit",new Blob([ydHit],{type:"text/plain"}));}
  else{fetch("https://yorozu-counter.wankodo01.workers.dev/hit",{method:"POST",headers:{"Content-Type":"text/plain"},body:ydHit,keepalive:true}).catch(function(){});}
 }
}catch(e){}
/* リロード復元（全ページ共通・神名録出典書庫と同じ構造）:
   ページのスクロール位置をsessionStorageに保存し、リロード／戻る・進むの時に
   元の位置へ戻す（タブを閉じたら消える）。遅延読み込みで後から高さが伸びる
   ページ（神社神名録等）でも底へ飛ばないよう、届くまで短く再試行し、
   復元中はスクロールアンカリングと位置保存を止める。利用者が触れたら即やめる。 */
try{
 var ydStateKey="yd-view-state:"+location.pathname;
 var ydSavedY=0;
 try{var ydSaved=JSON.parse(sessionStorage.getItem(ydStateKey)||"null");if(ydSaved&&typeof ydSaved.y==="number")ydSavedY=ydSaved.y;}catch(e){}
 if("scrollRestoration" in history)history.scrollRestoration="manual";
 var ydNavType="";
 try{var ydNav=performance.getEntriesByType("navigation")[0];if(ydNav)ydNavType=ydNav.type;}catch(e){}
 var ydHashAnchor=false;
 try{if(location.hash.length>1&&document.getElementById(decodeURIComponent(location.hash.slice(1))))ydHashAnchor=true;}catch(e){}
 var ydRestoring=ydSavedY>0&&(ydNavType==="reload"||ydNavType==="back_forward"||(ydNavType===""&&!ydHashAnchor));
 var ydSaveTimer=null;
 function ydSave(){
  if(ydRestoring)return;
  try{sessionStorage.setItem(ydStateKey,JSON.stringify({y:window.scrollY}));}catch(e){}
 }
 function ydSaveSoon(){if(ydSaveTimer)return;ydSaveTimer=setTimeout(function(){ydSaveTimer=null;ydSave();},200);}
 window.addEventListener("scroll",ydSaveSoon,{passive:true});
 window.addEventListener("pagehide",ydSave);
 if(ydRestoring){
  var ydAnchorStyle=document.createElement("style");
  ydAnchorStyle.textContent="html{overflow-anchor:none!important}";
  document.head.appendChild(ydAnchorStyle);
  var ydDeadline=Date.now()+10000,ydTimer=null;
  function ydFinishRestore(){
   if(!ydRestoring)return;
   ydRestoring=false;
   if(ydTimer)clearInterval(ydTimer);
   if(ydAnchorStyle.parentNode)ydAnchorStyle.parentNode.removeChild(ydAnchorStyle);
   ["wheel","touchstart","keydown","pointerdown"].forEach(function(ev){
    window.removeEventListener(ev,ydFinishRestore,{passive:true});});
   ydSave();
  }
  function ydAttemptRestore(){
   window.scrollTo({top:ydSavedY,behavior:"instant"});
   var ydMax=document.documentElement.scrollHeight-window.innerHeight;
   if(Math.abs(window.scrollY-ydSavedY)<=2&&ydMax>=ydSavedY-2)ydFinishRestore();
   else if(Date.now()>ydDeadline)ydFinishRestore();
  }
  ["wheel","touchstart","keydown","pointerdown"].forEach(function(ev){
   window.addEventListener(ev,ydFinishRestore,{passive:true});});
  ydAttemptRestore();
  ydTimer=setInterval(ydAttemptRestore,100);
  window.addEventListener("load",ydAttemptRestore);
 }
}catch(e){}
var TOOLS=null,COUNT=592,DATA_URL="https://yorozu-dougubako.com/all-tools-data.js?v=d6921e5071",loading=false,loadFailed=false;
var css=".yd-at-btn{font:inherit;font-size:13px;font-weight:700;color:#12283f;background:#f2a81d;border:0;border-radius:999px;padding:5px 14px;cursor:pointer;white-space:nowrap}"
+".yd-at-btn:hover{background:#ffc14d}"
+".yd-at-bar{background:#12283f;padding:7px 12px;display:flex;justify-content:flex-end}"
+".yd-at-panel{position:fixed;z-index:99999;top:8px;right:8px;width:min(430px,calc(100vw - 16px));max-height:calc(100vh - 16px);display:flex;flex-direction:column;background:#fff;color:#1c2733;border:2px solid #12283f;border-radius:14px;box-shadow:0 18px 48px rgba(18,40,63,.35);font-family:system-ui,-apple-system,'Hiragino Sans','Noto Sans JP',sans-serif}"
+".yd-at-panel[hidden]{display:none}"
+".yd-at-head{padding:12px 14px 8px;border-bottom:1px solid #e3e9f0}"
+".yd-at-title{font-weight:800;color:#12283f;font-size:15px;margin:0 0 8px;display:flex;justify-content:space-between;align-items:center}"
+".yd-at-close{font:inherit;border:0;background:#eef2f7;border-radius:8px;padding:3px 10px;cursor:pointer}"
+".yd-at-search{width:100%;box-sizing:border-box;padding:11px 12px;font-size:16px;border:2px solid #12283f;border-radius:10px}"
+".yd-at-count{font-size:12.5px;color:#5b6b7c;margin:7px 2px 0}"
+".yd-at-list{overflow-y:auto;padding:6px 8px 12px}"
+".yd-at-corner{font-size:12px;font-weight:800;letter-spacing:.06em;color:#8a5a00;margin:12px 6px 4px}"
+".yd-at-item{display:block;padding:8px 9px;border-radius:8px;color:#1c2733;text-decoration:none;font-size:14.5px;line-height:1.45}"
+".yd-at-item:hover,.yd-at-item:focus{background:#fdf3dd}"
+".yd-at-none{padding:16px 10px;color:#5b6b7c;font-size:14px}";
function init(){
 if(document.querySelector(".yd-at-btn"))return;
 var style=document.createElement("style");style.textContent=css;document.head.appendChild(style);
 var btn=document.createElement("button");
 btn.type="button";btn.className="yd-at-btn";btn.textContent="全ツール検索 ▾";
 btn.setAttribute("aria-haspopup","true");btn.setAttribute("aria-expanded","false");
 btn.title="よろず道具箱の全サイト・全ツール（"+COUNT+"件）から探す";
 var host=document.querySelector(".sitenav .sn-in")||document.querySelector(".sitebar .sb-in")||document.querySelector(".ido-sitebar");
 if(host){host.appendChild(btn);}
 else{var bar=document.createElement("div");bar.className="yd-at-bar";bar.appendChild(btn);
      document.body.insertBefore(bar,document.body.firstChild);}
 var panel=document.createElement("div");panel.className="yd-at-panel";panel.hidden=true;
 panel.setAttribute("role","dialog");panel.setAttribute("aria-label","全ツール検索");
 panel.innerHTML='<div class="yd-at-head"><p class="yd-at-title">全サイト・全ツールから探す'
  +'<button type="button" class="yd-at-close" aria-label="閉じる">閉じる</button></p>'
  +'<input type="search" class="yd-at-search" placeholder="例：素因数分解、帳簿、タロット、神社" aria-label="全ツールを検索">'
  +'<p class="yd-at-count"></p></div><div class="yd-at-list"></div>';
 document.body.appendChild(panel);
 var input=panel.querySelector(".yd-at-search"),list=panel.querySelector(".yd-at-list"),
     count=panel.querySelector(".yd-at-count");
 function loadData(done){
  if(TOOLS){if(done)done();return;}
  if(loading)return;
  loading=true;loadFailed=false;
  var s=document.createElement("script");s.src=DATA_URL;s.async=true;
  s.onload=function(){loading=false;TOOLS=window.__ydAllToolsData||[];
   render(input.value);if(done)done();};
  s.onerror=function(){loading=false;loadFailed=true;
   list.innerHTML='<div class="yd-at-none">読み込めませんでした。通信環境を確認して、もう一度開いてください。</div>';
   count.textContent="";};
  document.head.appendChild(s);
 }
 function render(q){
  if(!TOOLS){list.innerHTML='<div class="yd-at-none">読み込み中…</div>';
   count.textContent="";return;}
  var toks=q.trim().toLowerCase().split(/[\s　]+/).filter(Boolean);
  var html="",shown=0,lastCorner=null;
  for(var i=0;i<TOOLS.length;i++){
   var t=TOOLS[i],hay=(t[0]+" "+t[1]+" "+t[3]).toLowerCase(),ok=true;
   for(var j=0;j<toks.length;j++){if(hay.indexOf(toks[j])<0){ok=false;break;}}
   if(!ok)continue;
   if(t[0]!==lastCorner){html+='<div class="yd-at-corner">'+t[0]+'</div>';lastCorner=t[0];}
   html+='<a class="yd-at-item" href="https://yorozu-dougubako.com/'+t[2]+'">'+t[1].replace(/</g,"&lt;")+'</a>';shown++;
  }
  list.innerHTML=shown?html:'<div class="yd-at-none">見つかりませんでした。別の言葉で探してみてください。</div>';
  count.textContent=shown+" / "+TOOLS.length+" 件";
 }
 input.addEventListener("input",function(){render(input.value);});
 function toggle(open){
  panel.hidden=!open;btn.setAttribute("aria-expanded",open?"true":"false");
  if(open){loadData();render(input.value);input.focus();}
 }
 /* 触れた時点で先読みして、開く時の待ちを消す */
 ["pointerenter","focus","touchstart","pointerdown"].forEach(function(ev){
  btn.addEventListener(ev,function(){loadData();},{passive:true});});
 btn.addEventListener("click",function(){toggle(panel.hidden);});
 panel.querySelector(".yd-at-close").addEventListener("click",function(){toggle(false);btn.focus();});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!panel.hidden)toggle(false);});
 document.addEventListener("click",function(e){
  if(!panel.hidden&&!panel.contains(e.target)&&e.target!==btn)toggle(false);});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
