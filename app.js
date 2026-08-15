const channels=[
 {name:"BhenzFlix Demo",cat:"Featured",url:"",desc:"Add your authorized stream"},
 {name:"News Channel",cat:"News",url:"",desc:"Your HLS stream"},
 {name:"Sports Live",cat:"Sports",url:"",desc:"Your authorized stream"},
 {name:"Entertainment",cat:"Entertainment",url:"",desc:"Your HLS/MP4 stream"},
 {name:"Music TV",cat:"Music",url:"",desc:"Your music stream"},
 {name:"Movies",cat:"Movies",url:"",desc:"Your authorized stream"},
 {name:"Kids",cat:"Kids",url:"",desc:"Your family channel"},
 {name:"Local TV",cat:"Local",url:"",desc:"Your local stream"}
];

const grid=document.getElementById("channels"), chips=document.getElementById("chips"), search=document.getElementById("search"), count=document.getElementById("count");
let active="All";
const cats=["All",...new Set(channels.map(x=>x.cat))];

function renderChips(){
 chips.innerHTML=cats.map(c=>`<button class="chip ${c===active?"active":""}" onclick="setCat('${c.replaceAll("'","\\'")}')">${c}</button>`).join("");
}
function setCat(c){active=c;render();renderChips()}
function render(){
 const q=search.value.toLowerCase();
 const list=channels.filter(x=>(active==="All"||x.cat===active)&&x.name.toLowerCase().includes(q));
 count.textContent=`${list.length} channels`;
 grid.innerHTML=list.map((x,i)=>`<article class="channel" onclick="openPlayer(${channels.indexOf(x)})">
   <div class="thumb"><span class="badge">LIVE</span><span class="letter">${x.name.charAt(0)}</span></div>
   <div class="channel-info"><b>${x.name}</b><small>${x.cat} • ${x.desc}</small></div>
 </article>`).join("");
}
function openPlayer(i){
 const c=channels[i], overlay=document.getElementById("player"), video=document.getElementById("video"), fallback=document.getElementById("fallback");
 document.getElementById("nowTitle").textContent=c.name;
 document.getElementById("nowMeta").textContent=c.cat;
 document.getElementById("fallbackTitle").textContent=c.name;
 overlay.classList.remove("hidden");

 if(window.currentHls){ window.currentHls.destroy(); window.currentHls=null; }
 video.pause(); video.removeAttribute("src"); video.load();

 if(!c.url){
   video.style.display="none"; fallback.style.display="grid"; return;
 }

 video.style.display="block"; fallback.style.display="none";

 if(c.url.includes(".m3u8") && window.Hls && Hls.isSupported()){
   window.currentHls = new Hls({enableWorker:true, lowLatencyMode:true});
   window.currentHls.loadSource(c.url);
   window.currentHls.attachMedia(video);
   window.currentHls.on(Hls.Events.MANIFEST_PARSED,()=>video.play().catch(()=>{}));
   window.currentHls.on(Hls.Events.ERROR,(event,data)=>{
     if(data.fatal){
       fallback.style.display="grid";
       fallback.querySelector("p").textContent="Stream could not be played. Check the URL, CORS, or authorization.";
       video.style.display="none";
     }
   });
 }else{
   video.src=c.url;
   video.play().catch(()=>{});
 }
}

document.getElementById("closePlayer").onclick=()=>document.getElementById("player").classList.add("hidden");
document.getElementById("startBtn").onclick=()=>document.querySelector(".section").scrollIntoView({behavior:"smooth"});
document.getElementById("infoBtn").onclick=()=>alert("BhenzFlix TV is a front-end template. Add only streams you own or are authorized to use in app.js.");
document.getElementById("premiumBtn").onclick=()=>alert("BHENZFLIX PREMIUM • Custom branding, categories, player and your authorized streams.");
search.addEventListener("input",render);
renderChips(); render();