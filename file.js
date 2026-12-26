(function(){
var B=document.body,$=function(i){return document.getElementById(i)},reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,fine=!matchMedia("(hover:none)").matches;
var GL="01#/<>_|+*=",slug=B.dataset.slug,KEY="rdfiles",ALL=["phantom","wam-1","rasad","ab-1","vestra","rd-06"];
function scr(t){return t.replace(/[A-Za-z0-9]/g,function(){return GL[Math.random()*GL.length|0]})}
function dec(el,t,done){if(reduce){el.textContent=t;if(done)done();return}var n=0,L=t.length;clearInterval(el._t);el._t=setInterval(function(){n+=Math.max(.6,L/45);el.textContent=t.slice(0,n|0)+scr(t.slice(n|0));if(n>=L){clearInterval(el._t);el.textContent=t;if(done)done()}},38)}
function burst(el){if(reduce||!el)return;el.classList.remove("g");void el.offsetWidth;el.classList.add("g");setTimeout(function(){el.classList.remove("g")},240)}
var te=$("toast");function toast(t){te.textContent=t;te.classList.add("on");clearTimeout(te._t);te._t=setTimeout(function(){te.classList.remove("on")},4200)}
function machine(){B.classList.add("machine");clearTimeout(B._m);B._m=setTimeout(function(){B.classList.remove("machine")},6000)}
/* solved files, kept in this browser only */
var got=[];try{got=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){}got=ALL.filter(function(s){return got.indexOf(s)>=0});
function marks(){[].slice.call(document.querySelectorAll(".files a")).forEach(function(a){a.classList.toggle("done",got.indexOf(a.dataset.s)>=0)});var f=$("found");f.hidden=!got.length;f.textContent="Identified "+got.length+" / 6"}
/* access request */
var deny=$("deny"),h=document.querySelector("h1 .gl");
function locked(){var ok=got.indexOf(slug)>=0;deny.classList.toggle("ok",ok);deny.textContent=ok?"Identified. Still locked.":"File access denied"}
if(!reduce){deny.classList.add("wait");deny.textContent="Requesting access";setTimeout(function(){deny.classList.remove("wait");locked();burst(h)},1100)}else locked();
marks();
setInterval(function(){burst(h)},11000);if(h)h.addEventListener("mouseenter",function(){burst(h)});
/* countdown: end of 30 April 2027, UAE */
var LA=Date.UTC(2027,3,30,20,0,0);
function tick(){var s=Math.max(0,Math.floor((LA-Date.now())/1000));[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].forEach(function(v,i){$("cd"+i).textContent=String(v).padStart(i?2:3,"0")});setTimeout(tick,1000-Date.now()%1000+5)}tick();
/* intercepted message */
var rid=$("rid"),rt0=rid.firstElementChild.textContent,em=document.createElement("em"),open=false;
em.setAttribute("aria-hidden","true");em.textContent=scr(rt0);rid.appendChild(em);rid.classList.add("enc");
var sh=reduce?0:setInterval(function(){if(!open)em.textContent=scr(rt0)},2600);
rid.addEventListener("click",function(){if(open)return;open=true;clearInterval(sh);$("ridn").textContent="Decrypting.";dec(em,rt0,function(){em.style.opacity=1;$("ridn").textContent="Decrypted. That is all it says."})});
/* identify */
var gf=$("gf"),gi=$("gi"),miss=0,no=["No.","Still no.","Organic guess."];
gf.addEventListener("submit",function(e){e.preventDefault();var v=gi.value.toUpperCase().replace(/[^A-Z]/g,""),k=atob(B.dataset.k);if(!v)return gi.focus();
 if(v===k||v===k+"S"||v===k+"ER"||v===k+"ING"){if(got.indexOf(slug)<0){got.push(slug);try{localStorage.setItem(KEY,JSON.stringify(got))}catch(x){}}
  marks();locked();burst(h);machine();gi.value=k;gi.blur();toast(got.length===6?"Six of six. You are not entirely organic. Come and tell us.":B.dataset.reply)}
 else{gf.classList.remove("no");void gf.offsetWidth;gf.classList.add("no");miss++;toast(miss%2===0?"Hint: "+B.dataset.hint:no[(miss>>1)%3]);gi.select()}});
/* cursor */
var ret=$("ret"),rt=$("rt");
addEventListener("mousemove",function(e){if(!fine)return;ret.classList.add("on");ret.style.transform="translate("+e.clientX+"px,"+e.clientY+"px)";rt.textContent="X "+e.clientX+"  Y "+e.clientY},{passive:true});
document.addEventListener("mouseleave",function(){ret.classList.remove("on")});
/* quiet extras */
var KO="ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRightba",kb="",tb="",W={open:"No.",please:"Polite. Still no.",sudo:"This incident has been reported to nobody.",unlock:"30 April 2027."};
addEventListener("keydown",function(e){if(document.activeElement===gi||!e.key||e.key.length>10)return;kb=(kb+e.key).slice(-KO.length);if(kb===KO){machine();toast("Machine access granted. The file is still locked.");kb=""}
 if(e.key.length===1){tb=(tb+e.key.toLowerCase()).slice(-8);Object.keys(W).forEach(function(w){if(tb.slice(-w.length)===w){tb="";toast(W[w])}})}});
var dn=0;deny.addEventListener("click",function(){toast(["Knocking doesn't help.","We heard you.","The door is a countdown."][dn++%3])});
var ti=document.title;document.addEventListener("visibilitychange",function(){document.title=document.hidden?"File closed itself.":ti});
window.rd={hint:function(){return B.dataset.hint},decode:function(t){try{return atob(t)}catch(e){return"That isn't one of ours."}},open:function(){return"Not before 30 April 2027."},found:function(){return got.length+" of 6"}};
try{console.log("%cThis file is locked. rd.hint()  rd.decode(text)  rd.open()","font:12px monospace")}catch(e){}
})();
