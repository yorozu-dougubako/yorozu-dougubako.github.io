/* よろず道具箱 表示モード切替（seo-tools/build_theme.py 生成）
   DEF（元のデザイン）/ HUD（暗いシアン）/ RED（神道系シンプル）の三択。
   選択は localStorage ido_theme_v1（kuma/andy）と yd_theme_v1（shinto）に保持。
   既存の DEF/HUD 切替があるページでは RED ボタンを並べるだけ。
   切替が無いページでは DEF/HUD/RED の三択スイッチ自体を生成する。 */
(function(){
  var KEY="yd_theme_v1", IKEY="ido_theme_v1";
  function stored(k){try{return localStorage.getItem(k);}catch(e){return null;}}
  function save(k,v){try{
    if(v)localStorage.setItem(k,v);else localStorage.removeItem(k);
  }catch(e){}}
  function isShinto(){
    return document.documentElement.getAttribute("data-yd-theme")==="shinto";
  }
  function mode(){
    if(isShinto())return "red";
    return document.documentElement.dataset.theme==="andy"?"hud":"def";
  }
  // 描画前に保存済み選択を当てる（このスクリプトは head で同期実行）
  if(stored(KEY)==="shinto"){
    document.documentElement.setAttribute("data-yd-theme","shinto");
    document.documentElement.dataset.theme="kuma";
  }else{
    var _t=stored(IKEY);
    if(_t==="andy"||_t==="kuma")document.documentElement.dataset.theme=_t;
  }
  function sync(){
    var m=mode();
    document.querySelectorAll("[data-ido-theme]").forEach(function(b){
      var want=b.getAttribute("data-ido-theme")==="andy"?"hud":"def";
      b.setAttribute("aria-pressed",String(want===m));
    });
    var red=document.querySelector(".yd-theme-btn");
    if(red)red.setAttribute("aria-pressed",String(m==="red"));
  }
  function setMode(m){
    if(m==="red"){
      document.documentElement.setAttribute("data-yd-theme","shinto");
      document.documentElement.dataset.theme="kuma";
      save(IKEY,"kuma"); save(KEY,"shinto");
    }else{
      document.documentElement.removeAttribute("data-yd-theme");
      document.documentElement.dataset.theme=(m==="hud"?"andy":"kuma");
      save(IKEY,m==="hud"?"andy":"kuma"); save(KEY,null);
    }
    sync();
  }
  function makeSwitch(){
    // 印が無い新しいページでも共通HUD配色が効くよう、後付けで印を入れる
    document.documentElement.setAttribute("data-yd-hud","shared");
    var sw=document.createElement("div");
    sw.className="ido-theme-switch yd-shared-switch";
    sw.setAttribute("role","group");
    sw.setAttribute("aria-label","表示モード切替");
    [["kuma","DEF","標準表示に切り替え"],["andy","HUD","HUD表示に切り替え"]]
    .forEach(function(spec){
      var b=document.createElement("button");
      b.type="button";
      b.setAttribute("data-ido-theme",spec[0]);
      b.textContent=spec[1];
      b.title=spec[2];
      b.setAttribute("aria-label",spec[2]);
      b.setAttribute("aria-pressed","false");
      sw.appendChild(b);
    });
    var host=document.querySelector(".sitebar .sb-in")||
             document.querySelector(".ido-sitebar")||
             document.querySelector(".sitenav .sn-in")||
             document.querySelector(".sitebar")||
             document.querySelector(".sitenav");
    if(host){host.appendChild(sw);}
    else{sw.classList.add("yd-theme-fixed");document.body.appendChild(sw);}
    return sw;
  }
  function mount(){
    if(document.querySelector(".yd-theme-btn"))return;
    var sw=document.querySelector(".ido-theme-switch");
    var shared=false;
    if(!sw){sw=makeSwitch();shared=true;}
    var btn=document.createElement("button");
    btn.type="button";
    btn.className="yd-theme-btn";
    btn.textContent="RED";
    btn.title="RED表示に切り替え";
    btn.setAttribute("aria-label","RED表示に切り替え");
    btn.setAttribute("aria-pressed",String(isShinto()));
    btn.addEventListener("click",function(){
      setMode(isShinto()?"def":"red");
    });
    sw.appendChild(btn);
    // DEF/HUD を押したら三択として切り替える。
    // 既存スイッチではページ側ハンドラも走るため、こちらは
    // RED解除と aria 同期だけを行い、テーマ値自体はページ側に任せる。
    document.querySelectorAll("[data-ido-theme]").forEach(function(b){
      b.addEventListener("click",function(){
        var m=b.getAttribute("data-ido-theme")==="andy"?"hud":"def";
        if(shared){setMode(m);}
        else if(isShinto()){
          document.documentElement.removeAttribute("data-yd-theme");
          save(KEY,null);
          sync();
        }else{sync();}
      });
    });
    sync();
  }
  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded",mount);
  }else{mount();}
})();
