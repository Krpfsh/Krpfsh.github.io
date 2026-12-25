const $ = id => document.getElementById(id);
let games = [], currentGame = null, settings = {}, session = null, launchGeneration = 0;
const staticMode = document.body.dataset.static === "true";
const base = new URL(".", document.currentScript.src).pathname;
const detail = !!$("game-page");
function node(tag, cls, text) {
  const el = document.createElement(tag); if (cls) el.className = cls; if (text !== undefined) el.textContent = text; return el;
}
function gameURL(game, relative) { return base+"games/" + encodeURIComponent(game.id) + "/" + relative.split("/").map(encodeURIComponent).join("/"); }
function pageURL(game) { return base+"game/" + encodeURIComponent(game.id) + (staticMode ? "/" : ""); }
async function request(path, options = {}) {
  const result = await fetch(path, options);
  const data = await result.json();
  if (!result.ok) throw new Error(t(data.error || "Ошибка сервера"));
  return data;
}
async function load() {
  const data = await request(staticMode ? base+"catalog.json" : "/api/catalog");
  games = data.games; settings = data.settings || {};
  renderLocalized();
  if (detail) {
    currentGame = games.find(g => pageURL(g).replace(/\/$/,"") === location.pathname.replace(/\/index\.html$/,"/").replace(/\/$/,""));
    if (!currentGame) throw new Error(t("Игра не найдена."));
    renderGame(); startGame();
  } else render();
  setupAds();
}
function renderLocalized(){
  $("brand-name").textContent=settings.name||"Krpfsh";
  $("brand-logo").textContent=(settings.name||"Krpfsh").slice(0,1).toUpperCase();
  $("footer-name").textContent=(settings.name||"Krpfsh")+" — "+t("игровые проекты");
  if(!detail){
    document.title=(settings.name||"Krpfsh")+" — "+t("Игровое портфолио");
    $("headline").textContent=settings.headline&&settings.headline!=="Мои игры"?settings.headline:t("Мои игры");
    $("site-intro").textContent=settings.intro==="Личное портфолио игровых проектов."?t(settings.intro):settings.intro||"";
    $("about").hidden=!(settings.about||settings.contact);
    $("about-text").textContent=settings.about||"";
    $("contact").textContent=settings.contact?t("Контакты: ")+settings.contact:"";
    const select=$("category"),selected=select.value;
    select.replaceChildren();
    const all=node("option","",t("Все жанры"));all.value="";select.append(all);
    for(const category of [...new Set(games.map(g=>g.category||"Без жанра"))].sort((a,b)=>t(a).localeCompare(t(b),portfolioLanguage()))){
      const option=node("option","",t(category));option.value=category;select.append(option);
    }
    select.value=selected;
  }
}
window.addEventListener("portfolio-language-change",()=>{
  renderLocalized();
  if(detail&&currentGame){renderGame();$("player-state").textContent=t("Игра запущена");}
  if(!detail)render();
  const ad=document.querySelector(".ad-label");if(ad)ad.textContent=t("Реклама");
});
function render() {
  const term=$("search").value.trim().toLowerCase(), category=$("category").value;
  const filtered=games.filter(g=>(g.title+" "+(g.description||"")).toLowerCase().includes(term)&&(!category||(g.category||"Без жанра")===category));
  if($("sort").value==="az")filtered.sort((a,b)=>a.title.localeCompare(b.title,portfolioLanguage()));
  $("count").textContent = filtered.length + " / " + games.length;
  const grid = $("grid"); grid.replaceChildren();
  if (!filtered.length) {
    const empty = node("div","empty");
    empty.append(node("div","empty-icon","◇"),node("h3","",games.length ? t("Ничего не найдено") : t("Пока нет игр")),node("p","",games.length ? t("Попробуй другое название.") : t("В каталоге пока нет опубликованных проектов.")));
    grid.append(empty);
  }
  for (const game of filtered) {
    const card = node("article","card"), cover = node("a","cover");
    cover.href = pageURL(game); cover.setAttribute("aria-label",t("Открыть ")+game.title);
    if (game.cover) { const img = node("img"); img.src = gameURL(game,game.cover); img.alt = t("Обложка ") + game.title; cover.append(img); }
    else cover.textContent = "WEBGL";
    const body = node("div","card-body"), actions = node("div","actions");
    const play = node("a","primary",t("▶ Играть")); play.href = pageURL(game);
    actions.append(play); body.append(node("span","genre",t(game.category||"Без жанра")),node("h3","",game.title),node("p","description",game.description || t("Без описания")),actions);
    card.append(cover,body); grid.append(card);
  }
}
function renderGame() {
  const g=currentGame;
  $("game-content").hidden=false;
  document.title=g.title+" — "+(settings.name||"Krpfsh");
  $("game-title").textContent=g.title;
  $("game-description").textContent=g.description || t("Описание пока не добавлено.");
  $("build-version").textContent=t(g.category||"Без жанра")+" · "+t("Версия сборки ")+(g.build_version || 1);
  const img=$("game-cover"); img.hidden=!g.cover;
  if(g.cover) img.src=gameURL(g,g.cover)+"?t="+Date.now();
}
function startGame() {
  const g=currentGame;
  if(!g) return;
  const frame=node("iframe");
  frame.src=gameURL(g,g.entry)+"?v="+(g.build_version||1);
  frame.title=g.title; frame.allow="fullscreen; cross-origin-isolated; autoplay; gamepad"; frame.allowFullscreen=true;
  $("screen").replaceChildren(frame);
  $("player-state").textContent=t("Игра запущена");
  if(!staticMode) recordLaunch(g.id);
}
if(detail) {
  $("restart").onclick=startGame;
  $("fullscreen").onclick=async()=>{try{await $("screen").requestFullscreen();}catch(err){alert(t("Полноэкранный режим недоступен: ")+err.message);}};
} else { $("search").oninput=render; $("category").onchange=render; $("sort").onchange=render; }
// Local-only measurement: opening the player is a launch, visible time is approximate.
function statsPost(path,obj){return fetch(path,{method:"POST",headers:{"X-Local-Request":"1","Content-Type":"application/json"},body:JSON.stringify(obj),keepalive:true}).then(r=>r.ok?r.json():null).catch(()=>null);}
function eventFor(id,action){if(id)statsPost("/api/stats/update",{session:id,action});}
async function recordLaunch(gid){
  const generation=++launchGeneration;
  eventFor(session,"end");session=null;
  const res=await statsPost("/api/stats/start",{game:gid});
  if(res&&res.session){
    if(generation!==launchGeneration){eventFor(res.session,"end");return;}
    session=res.session;if(document.hidden)eventFor(session,"pause");
  }
}
if(detail&&!staticMode){
  setInterval(()=>{if(!document.hidden)eventFor(session,"tick");},15000);
  document.addEventListener("visibilitychange",()=>eventFor(session,document.hidden?"pause":"resume"));
  window.addEventListener("pagehide",()=>{launchGeneration++;eventFor(session,"end");session=null;});
  window.addEventListener("pageshow",e=>{if(e.persisted&&currentGame)recordLaunch(currentGame.id);});
}
// Never call a live ad on localhost or from the admin panel.
function setupAds(){
  const local=["localhost","127.0.0.1","::1","[::1]"].includes(location.hostname)||location.hostname.endsWith(".local");
  if(!staticMode||local||location.protocol!=="https:"||!settings.ads_enabled)return;
  const block=detail?settings.ad_game:settings.ad_home;
  if(!block||!/^R-A-\d+-\d+$/.test(block))return;
  const section=$(detail?"ad-game":"ad-home");if(!section)return;
  const box=node("div");box.id="yandex_rtb_"+block;
  section.append(node("span","ad-label",t("Реклама")),box);section.hidden=false;
  window.yaContextCb=window.yaContextCb||[];
  window.yaContextCb.push(()=>{window.Ya.Context.AdvManager.render({blockId:block,renderTo:box.id});});
  const script=node("script");script.src="https://yandex.ru/ads/system/context.js";script.async=true;
  script.onerror=()=>{section.hidden=true;};document.head.append(script);
}
load().catch(err=>{$("status").textContent=t("Не удалось загрузить каталог: ")+err.message;});
