const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const teams = ["Arsenal","Chelsea","Liverpool","Manchester City","Manchester United","Tottenham","Barcelona","Real Madrid","Atletico Madrid","Bayern Munich","Borussia Dortmund","Inter Milan","Juventus","AC Milan","Paris Saint-Germain","Napoli"];
let fixtures = [];
let currentView = "scores";
const savedTeams = new Set(JSON.parse(localStorage.getItem("touchline-teams") || "[]"));
const savedMatches = new Set(JSON.parse(localStorage.getItem("touchline-matches") || "[]"));
const esc = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
function dateValue(){const d=new Date();if($("#dateSelect").value==="tomorrow")d.setDate(d.getDate()+1);return d.toISOString().slice(0,10)}
function timeLabel(f){if(f.status?.short==="FT")return "Full time";if(f.status?.short==="LIVE"||f.status?.short==="1H"||f.status?.short==="2H"||f.status?.short==="HT")return f.status.elapsed?`${f.status.elapsed}'`:"Live";return new Date(f.date).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}
function renderMatches(){
 const q=$("#searchInput").value.toLowerCase(), league=$("#leagueSelect").value;
 const filtered=fixtures.filter(f=>(!q||`${f.home} ${f.away} ${f.league}`.toLowerCase().includes(q))&&(!league||String(f.leagueId)===league));
 if(!filtered.length){$("#matchList").innerHTML=`<div class="empty-state"><span>⚽</span><h3>No fixtures found</h3><p>Try another date or competition. If this is a demo setup, add your football API key to enable live data.</p></div>`;return}
 $("#matchList").innerHTML=filtered.map(f=>`<article class="match-card"><div class="match-meta"><span>${esc(f.league)} · ${esc(f.country||"")}</span><span class="match-status">${esc(timeLabel(f))}</span></div><div class="teams"><div class="team">${esc(f.home)}</div><div class="score">${f.goalsHome==null?"–":f.goalsHome} : ${f.goalsAway==null?"–":f.goalsAway}</div><div class="team">${esc(f.away)}</div></div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:15px"><span class="match-time">${new Date(f.date).toLocaleDateString([], {day:"numeric",month:"short"})}</span><button class="text-btn save-match" data-id="${f.id}">${savedMatches.has(String(f.id))?"★ Saved":"☆ Save"}</button></div></article>`).join("");
 $$(".save-match").forEach(b=>b.addEventListener("click",()=>{const id=b.dataset.id;savedMatches.has(id)?savedMatches.delete(id):savedMatches.add(id);localStorage.setItem("touchline-matches",JSON.stringify([...savedMatches]));renderMatches()}));
}
async function loadFixtures(){
 $("#dataStatus").textContent="Loading fixtures…";
 $("#refreshBtn").disabled=true;
 try{
  const r=await fetch(`/api/fixtures?date=${dateValue()}${$("#leagueSelect").value?"&league="+encodeURIComponent($("#leagueSelect").value):""}`);
  if(!r.ok)throw new Error("Football data service is not configured yet.");
  const data=await r.json();
  fixtures=data.fixtures||[];
  $("#dataStatus").textContent=data.demo?"Demo mode":"Data connected";
  $("#dataNote").textContent=data.demo?"Demo mode: connect an API key to show real fixtures. No scores are being presented as live.":`Source: ${data.source||"Football data provider"} · Results last retrieved ${new Date().toLocaleTimeString()}.`;
  $("#updatedAt").textContent=`Updated ${new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}`;
  renderMatches();
 }catch(e){
  fixtures=[];
  $("#dataStatus").textContent="Setup required";
  $("#dataNote").textContent="Live scores are not connected yet. Follow SETUP.md to add your football data API key.";
  $("#matchList").innerHTML=`<div class="empty-state"><span>⚽</span><h3>Your match centre is ready</h3><p>${esc(e.message)} Follow the setup guide to connect verified football data.</p></div>`;
 }finally{$("#refreshBtn").disabled=false}
}
function showView(view){
 currentView=view;
 $$(".nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 const sec=$("#secondaryView");
 if(view==="scores"){sec.hidden=true;$("#match-centre").hidden=false;return}
 $("#match-centre").hidden=true;sec.hidden=false;
 if(view==="news")sec.innerHTML=`<p class="eyebrow">AROUND THE GAME</p><h2>Football stories</h2><article class="story-card"><strong>Welcome to the Touchline newsroom</strong><p>This section is ready for licensed news feeds and original editorial content. Add your own verified reporting, transfer updates and match analysis before publishing.</p><span class="fineprint">Editorial placeholder · Not a current news report</span></article><article class="story-card"><strong>Build your football voice</strong><p>Publish match previews, explainers and interviews. Always verify facts and respect image and article copyrights.</p></article>`;
 if(view==="leagues")sec.innerHTML=`<p class="eyebrow">COMPETITIONS</p><h2>Follow the leagues</h2><p>Choose a competition in the match centre to filter fixtures. Competition coverage depends on your data provider subscription.</p><div class="team-pick">${["Premier League","La Liga","Serie A","Bundesliga","Ligue 1","Champions League","AFCON","MLS"].map(x=>`<span class="team-chip">${x}</span>`).join("")}</div>`;
 if(view==="saved")sec.innerHTML=`<p class="eyebrow">MAKE IT YOURS</p><h2>Your teams</h2><p>Select clubs to personalise your Touchline experience. Your choices are stored on this device.</p><div class="team-pick">${teams.map(x=>`<button class="team-chip ${savedTeams.has(x)?"selected":""}" data-team="${x}">${x}</button>`).join("")}</div><p class="fineprint">${savedTeams.size} teams selected</p>`;
 $$(".team-chip[data-team]").forEach(b=>b.addEventListener("click",()=>{const n=b.dataset.team;savedTeams.has(n)?savedTeams.delete(n):savedTeams.add(n);localStorage.setItem("touchline-teams",JSON.stringify([...savedTeams]));showView("saved")}));
}
$$("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
$("#refreshBtn").addEventListener("click",loadFixtures);
$("#searchInput").addEventListener("input",renderMatches);
$("#dateSelect").addEventListener("change",loadFixtures);
$("#leagueSelect").addEventListener("change",loadFixtures);
$("#year").textContent=new Date().getFullYear();
loadFixtures();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));
let deferredPrompt;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("#installBtn").hidden=false});
$("#installBtn").addEventListener("click",async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("#installBtn").hidden=true});
