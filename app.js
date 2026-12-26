(function(){
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,B=document.body,root=document.documentElement;
function go(){B.classList.add("ready");decAll(secs[cur<0?0:cur])}
var intro=document.getElementById("intro"),seen=false;
try{seen=sessionStorage.getItem("rdskip")==="1"}catch(e){}
function endIntro(){if(!intro||intro.classList.contains("out"))return;intro.classList.add("out");B.classList.remove("intro-on");setTimeout(go,300);setTimeout(function(){intro.remove();if(window.__hudLog)window.__hudLog("ORGANIC ACQUIRED")},900)}
/* decode: scramble resolves into the real text */
var GL="01#/<>_|+*=";
function dec(el){if(reduce)return;var t=el.dataset.d||(el.dataset.d=el.textContent),n=0,L=t.length;clearInterval(el._t);el._t=setInterval(function(){n+=Math.max(1,L/22);var o="";for(var i=0;i<L;i++){var c=t[i];o+=(i<n||c===" "||c==="."||c===",")?c:GL[Math.random()*GL.length|0]}el.textContent=o;if(n>=L){clearInterval(el._t);el.textContent=t}},38)}
function decAll(sec){if(!sec)return;[].slice.call(sec.querySelectorAll("[data-dec]")).forEach(dec)}
/* glitch bursts */
function burst(el){if(reduce||!el)return;el.classList.remove("g");void el.offsetWidth;el.classList.add("g");setTimeout(function(){el.classList.remove("g")},240)}
function randGlitch(){var vis=document.querySelectorAll(".ch.on .gl");if(vis.length)burst(vis[Math.random()*vis.length|0]);setTimeout(randGlitch,8000+Math.random()*8000)}
setTimeout(randGlitch,8000);
/* the hook: the page detects the visitor, reads what the browser already shows it, and classifies them. All local. */
function hook(){
 var acts=[].slice.call(intro.querySelectorAll(".act")),dl=document.getElementById("scan"),tz="UNKNOWN",touch=matchMedia("(hover:none)").matches;
 try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||tz;
  var city=tz.split("/").pop().replace(/_/g," "),m=("|"+(window.RD_ZONES||"")).split("|").filter(function(g){return(","+g.slice(3)+",").indexOf(","+tz+",")>=0})[0],land=m&&new Intl.DisplayNames(["en"],{type:"region"}).of(m.slice(0,2));
  tz=land||city;
  if(land){var ld=document.getElementById("land"),nm0=new Intl.DisplayNames(["en"],{type:"region",style:"short"}).of(m.slice(0,2))||land;if(nm0==="United Arab Emirates")nm0="UAE";ld.textContent=nm0+".";ld.dataset.t=nm0+".";ld.style.setProperty("--fit",Math.min(17,170/(nm0.length+1)).toFixed(1)+"vw")}}catch(e){}
 var hr=new Date().getHours(),visits=0;try{visits=+localStorage.getItem("rdn")||0;localStorage.setItem("rdn",visits+1)}catch(e){}
 /* returning visitors: 2nd and 3rd visits are fixed, then it rotates, and regulars (10+) are sometimes let in */
 if(visits){var vn=visits+1,mix=["Welcome back.\nWe noticed.","Back so soon?\nGood.","Signal\nreacquired.","Welcome\nback."],
  hi=vn===2?"Signal\nreacquired.":vn===3?"Third contact\nlogged.":(vn>=10&&(vn%10===0||Math.random()<.35))?"You're one\nof us now.":mix[vn%4],w1=acts[0].firstElementChild;
  w1.textContent=hi;w1.dataset.t=hi;w1.classList.add("back");w1.style.setProperty("--fit",Math.min(15,165/(Math.max.apply(null,hi.split("\n").map(function(l){return l.length}))+1)).toFixed(1)+"vw")}
 var rows=[["Local time",new Date().toLocaleTimeString("en-GB")+(hr<5?". Go to sleep":"")],["Position",tz],["Display",innerWidth+" x "+innerHeight+" px"],[touch?"Input":"Cursor",touch?"Touch. Skin contact":"Searching"],visits?["Visits",String(visits+1)]:["Pulse","Assumed"]],cv;
 rows.forEach(function(r){var d=document.createElement("div"),t=document.createElement("dt"),v=document.createElement("dd");t.textContent=r[0];v.textContent=r[1];d.appendChild(t);d.appendChild(v);dl.appendChild(d);if(r[0]==="Cursor")cv=v});
 intro.addEventListener("mousemove",function(e){if(touch||!(e.clientX||e.clientY))return;intro.style.setProperty("--mx",e.clientX+"px");intro.style.setProperty("--my",e.clientY+"px");if(cv){clearInterval(cv._t);cv.textContent="X "+e.clientX+"  Y "+e.clientY}},{passive:true});
 function show(i){acts.forEach(function(x,j){x.classList.toggle("on",i===j)});burst(acts[i].querySelector(".gl"))}
 setTimeout(function(){show(0)},350);
 setTimeout(function(){var l=document.getElementById("land");if(l.textContent){l.classList.add("in");burst(l)}else burst(acts[0].querySelector(".gl"))},1150);
 setTimeout(function(){show(1);[].slice.call(dl.children).forEach(function(d,i){setTimeout(function(){d.classList.add("in");dec(d.lastChild)},i*230)})},2500);
 setTimeout(function(){show(2);intro.classList.add("hit")},5000);
 setTimeout(function(){burst(acts[2].querySelector(".gl"))},5600);
 setTimeout(endIntro,6600);
 ["click","wheel","touchmove"].forEach(function(n){intro.addEventListener(n,endIntro,{passive:true})});addEventListener("keydown",endIntro,{once:true})}
if(seen||reduce){intro.remove();B.classList.remove("intro-on");setTimeout(go,50)}
else hook();

var secs=[].slice.call(document.querySelectorAll(".ch")),N=secs.length,navs=[].slice.call(document.querySelectorAll(".idx a")),cnt=document.getElementById("cnt"),cur=-1;
var bps=[].slice.call(document.querySelectorAll(".bp")),doc=document.querySelector(".c2 .doc");
function span(){return Math.max(1,document.documentElement.scrollHeight-innerHeight)}
function prog(){return Math.min(1,Math.max(0,scrollY/span()))}
function typing(){var x=document.activeElement;return x&&x.tagName==="INPUT"}
function setCh(i){if(i===cur||(typing()&&cur>=0))return;var first=cur<0;cur=i;secs.forEach(function(s,j){s.classList.toggle("on",j===i)});navs.forEach(function(a,j){a.classList.toggle("on",j===i)});if(cnt)cnt.textContent="0"+(i+1)+" / 0"+N;
 if(!first&&B.classList.contains("ready")){decAll(secs[i]);[].slice.call(secs[i].querySelectorAll(".gl")).forEach(function(e,k){setTimeout(function(){burst(e)},120+k*120)})}}
/* fit: on phones and foldables, shrink a chapter's headlines until it clears the menu and the bottom edge */
var HS="h1,.hd,.big,.bp h2,.doc,.fld h3,.c3 h2,.cd,.memo";
function fit(s){var small=innerWidth<=1000||innerHeight<=520,hs=[].slice.call(s.querySelectorAll(HS)),kids=[].slice.call(s.children).filter(function(e){return getComputedStyle(e).position!=="absolute"});
 hs.concat(kids).forEach(function(e){e.style.zoom=""});var fin=s.querySelector(".fin");if(fin){fin.style.cssText=""}
 if(!small)return;var top=innerWidth<=700&&innerHeight>520?80:innerHeight<=520?64:78;
 if(fin){var lim=kids.filter(function(e){return e!==fin})[0].offsetTop-10,b=0;[].slice.call(fin.children).forEach(function(e){b=Math.max(b,e.offsetTop+e.offsetHeight)});if(b>lim||fin.firstElementChild.offsetTop<top){fin.style.top=top-20+"px";fin.style.bottom=s.clientHeight-lim+"px";var ih=0;[].slice.call(fin.children).forEach(function(e){ih+=e.offsetHeight+18});if(ih>lim-top+20)fin.style.zoom=Math.max(.5,(lim-top+20)/ih)}return}
 function bad(){var a=1e9,b=-1e9;kids.forEach(function(e){var z=+e.style.zoom||1,r=e.offsetTop,h=e.offsetHeight;if(!h)return;a=Math.min(a,r);b=Math.max(b,r+h)});return a<top||b>s.clientHeight-8}
 for(var k=1;k>.5&&bad();k-=.05)hs.forEach(function(e){e.style.zoom=k});
 if(bad()&&!s.classList.contains("c3")){hs.forEach(function(e){e.style.zoom=""});var j=.95;for(;j>.6;j-=.05){kids.forEach(function(e){e.style.zoom=j});if(!bad())break}}}
function fitAll(){secs.forEach(fit)}
fitAll();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitAll);
var lw=innerWidth,ft;addEventListener("resize",function(){var c=cur,turn=innerWidth!==lw;lw=innerWidth;clearTimeout(ft);ft=setTimeout(function(){if(typing())return;fitAll();if(turn&&c>=0)scrollTo(0,(c+.5)*span()/N)},120)});
/* chapter-local scrub (chapter 2: Build, Protect, Serve, then the doctrine) */
function scrub(lp){var k=lp<.16?0:lp<.34?1:lp<.52?2:3;
 bps.forEach(function(b,j){b.classList.toggle("lit",j===k||(k===3&&false));b.classList.toggle("past",j<k&&k<3)});
 if(k===3){bps.forEach(function(b){b.classList.add("lit")});bps.forEach(function(b,j){b.classList.remove("past")})}
 doc.classList.toggle("lit",lp>.6);}
var r1=document.getElementById("r1"),r2=document.getElementById("r2"),r3=document.getElementById("r3"),r4=document.getElementById("r4"),bar=document.getElementById("bar");
var clk=document.getElementById("clk");function tick(){if(clk)try{clk.textContent=new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Dubai"})}catch(e){}}tick();setInterval(tick,1000);
var ret=document.getElementById("ret"),rt=document.getElementById("rt");
addEventListener("mousemove",function(e){if(!ret||!(e.clientX||e.clientY))return;if(fine)ret.classList.add("on");ret.style.transform="translate("+e.clientX+"px,"+e.clientY+"px)";rt.textContent="X "+e.clientX+"  Y "+e.clientY},{passive:true});
document.addEventListener("mouseleave",function(){if(ret)ret.classList.remove("on")});

/* tactical layer: radar scope, tracked targets, cursor lock, sonar ping, target log, altimeter */
var hudOn=false,fine=!matchMedia("(hover:none)").matches;
function initHud(){
var cv=document.getElementById("hud");if(!cv||reduce)return function(){};
var cx=cv.getContext("2d"),W=0,H=0,dpr=1,wide=true,scoped=true,KS=1;
function size(){W=cv.clientWidth||innerWidth;H=cv.clientHeight||innerHeight;KS=W>=3400?2.5:W>=2560?1.8:W>=1921?1.35:1;dpr=W>2560?1:Math.min(devicePixelRatio||1,1.5);cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);scoped=false;wide=true}
size();addEventListener("resize",size);
var cream="236,232,221",TY=["AIR","SEA","SUB"],T=[],WORD="UAE";
for(var i=0;i<TY.length;i++){var sp0=.004+Math.random()*.01,an=Math.random()*6.283;T.push({id:"TGT-"+String(WORD.charCodeAt(i)-64).padStart(3,"0"),ty:TY[i],x:Math.random(),y:.12+Math.random()*.8,vx:Math.cos(an)*sp0*(TY[i]==="AIR"?3:1),vy:Math.sin(an)*sp0*(TY[i]==="AIR"?3:1),seen:0,fl:0,kt:TY[i]==="AIR"?280+Math.random()*320|0:TY[i]==="SEA"?14+Math.random()*20|0:4+Math.random()*10|0})}
var m={x:-999,y:-999,on:false,lx:-999,ly:-999},lock=null,lk=0,pings=[],sw=0,last=performance.now(),idle=0;
addEventListener("mousemove",function(e){if(!(e.clientX||e.clientY))return;m.x=e.clientX;m.y=e.clientY;m.on=true},{passive:true});
document.addEventListener("mouseleave",function(){m.on=false});
addEventListener("mousedown",function(e){pings.push({x:e.clientX,y:e.clientY,r:6,a:1});if(lock){lock.fl=1;log(lock.id+" LOCK ACQUIRED")}else log("PING "+e.clientX+"/"+e.clientY+" NO RETURN")});
var tl=document.getElementById("tl");
function ts(){try{return new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Dubai"})}catch(e){return"--:--:--"}}
function log(t){if(!tl)return;var d=document.createElement("div");d.innerHTML="<b>"+ts()+"</b>";var s=document.createElement("span");s.textContent=t;d.appendChild(s);tl.appendChild(d);dec(s);while(tl.children.length>3)tl.removeChild(tl.firstChild)}
window.__hudLog=log;
var MC={A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",0:"-----",1:".----",2:"..---",3:"...--",4:"....-",5:".....",6:"-....",7:"--...",8:"---..",9:"----."};
function mo(s){return s.toUpperCase().split("").map(function(c){return c===" "?"/":MC[c]||""}).join(" ")}
var eggs=["BUILD","PROTECT","SERVE","ORGANIC","RD UAE","SOON"],ei=0;
var msgs=["SWEEP CLEAR","LINK STABLE","SIGNAL HASH OK","NOISE FLOOR -92 DB","DEPTH SOUNDING OK","BEARING LOCK HELD","COMMS SCRAMBLED"];
function contact(){var t=T[Math.random()*T.length|0],dx=t.x-.5,dy=t.y-.5,b=(Math.atan2(dx,-dy)*180/Math.PI+360)%360|0,r=(Math.hypot(dx,dy)*24*.92).toFixed(1);t.seen=1;t.fl=1;pings.push({x:t.x*W,y:t.y*H,r:6,a:.7});log("CONTACT BRG "+String(b).padStart(3,"0")+" "+r+"KM "+t.ty);setTimeout(function(){log(t.id+" NOT ORGANIC")},1600)}
function auto(){if(wide){var r=Math.random();if(r<.22){log((mo(eggs[ei++%eggs.length])))}else log(msgs[Math.random()*msgs.length|0])}setTimeout(auto,16000+Math.random()*10000)}
function cloop(){if(wide)contact();setTimeout(cloop,75000+Math.random()*45000)}
setTimeout(auto,2500);setTimeout(cloop,40000);
function bracket(x,y,s,al){cx.strokeStyle="rgba("+cream+","+al+")";cx.lineWidth=1;var k=s*.45;cx.beginPath();[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(q){cx.moveTo(x+q[0]*s,y+q[1]*(s-k));cx.lineTo(x+q[0]*s,y+q[1]*s);cx.lineTo(x+q[0]*(s-k),y+q[1]*s)});cx.stroke()}
function glyph(t,x,y,al){cx.strokeStyle="rgba("+cream+","+al+")";cx.lineWidth=1.2;cx.beginPath();
 if(t.ty==="AIR"){var a=Math.atan2(t.vy,t.vx);cx.moveTo(x+Math.cos(a)*7,y+Math.sin(a)*7);cx.lineTo(x+Math.cos(a+2.5)*6,y+Math.sin(a+2.5)*6);cx.lineTo(x+Math.cos(a-2.5)*6,y+Math.sin(a-2.5)*6);cx.closePath()}
 else if(t.ty==="SEA"){cx.moveTo(x,y-6);cx.lineTo(x+6,y);cx.lineTo(x,y+6);cx.lineTo(x-6,y);cx.closePath()}
 else{cx.arc(x,y,5,0,6.283);cx.moveTo(x+9,y);cx.arc(x,y,9,0,6.283)}cx.stroke()}
var G="0123456789ABCDEF#<>/";
function enc(s,k){var o="";for(var i=0;i<s.length;i++)o+=(i<k*s.length||s[i]===" ")?s[i]:G[Math.random()*G.length|0];return o}
function scope(R,x,y){
 cx.save();cx.translate(x,y);
 var g=cx.createRadialGradient(0,0,0,0,0,R);g.addColorStop(0,"rgba(5,5,5,.55)");g.addColorStop(1,"rgba(5,5,5,.25)");cx.fillStyle=g;cx.beginPath();cx.arc(0,0,R,0,6.283);cx.fill();
 cx.lineWidth=1;cx.strokeStyle="rgba("+cream+",.5)";[1,.66,.33].forEach(function(k,i){cx.globalAlpha=i?.55:1;cx.beginPath();cx.arc(0,0,R*k,0,6.283);cx.stroke()});cx.globalAlpha=1;
 cx.strokeStyle="rgba("+cream+",.3)";cx.beginPath();cx.moveTo(-R,0);cx.lineTo(R,0);cx.moveTo(0,-R);cx.lineTo(0,R);cx.stroke();
 for(var d=0;d<360;d+=10){var an=d*Math.PI/180,l=d%30?4:9;cx.strokeStyle="rgba("+cream+","+(d%30?.4:.8)+")";cx.beginPath();cx.moveTo(Math.sin(an)*R,-Math.cos(an)*R);cx.lineTo(Math.sin(an)*(R+l),-Math.cos(an)*(R+l));cx.stroke()}
 cx.fillStyle="rgba("+cream+",.8)";cx.font="600 "+9*KS+"px Archivo,sans-serif";cx.textAlign="center";cx.textBaseline="middle";cx.fillText("N",0,-R-17*KS);cx.fillText("S",0,R+17*KS);cx.fillText("E",R+17*KS,0);cx.fillText("W",-R-17*KS,0);
 for(var i=0;i<34;i++){var a0=sw-i*.035;cx.fillStyle="rgba("+cream+","+(.32*(1-i/34))+")";cx.beginPath();cx.moveTo(0,0);cx.arc(0,0,R,a0-.035-Math.PI/2,a0-Math.PI/2);cx.closePath();cx.fill()}
 cx.strokeStyle="rgba(255,255,255,.95)";cx.lineWidth=1.4;cx.beginPath();cx.moveTo(0,0);cx.lineTo(Math.sin(sw)*R,-Math.cos(sw)*R);cx.stroke();
 T.forEach(function(t){var px=(t.x-.5)*2*R*.92,py=(t.y-.5)*2*R*.92;if(px*px+py*py>R*R)return;var al=.12+.9*t.seen;cx.fillStyle="rgba("+cream+","+al+")";cx.beginPath();cx.arc(px,py,t===lock?3.5:2.2,0,6.283);cx.fill();if(t===lock){cx.strokeStyle="#fff";cx.beginPath();cx.arc(px,py,7,0,6.283);cx.stroke()}});
 cx.fillStyle="rgba("+cream+",.9)";cx.beginPath();cx.arc(0,0,2,0,6.283);cx.fill();
 cx.textAlign="left";cx.font="600 "+9*KS+"px Archivo,sans-serif";cx.fillStyle="rgba("+cream+",.7)";cx.fillText("SCAN 360   RNG 12 KM",-R,R+34*KS);
 cx.restore()}
return function(dt,p,px,py){
 cx.clearRect(0,0,W,H);
 var R=Math.max(64,Math.min(84,H*.11))*KS*(W<1280?.74:1),sx=W-40*KS-R-2,sy=(72+14)*KS+R;
 if(!scoped){sx=W/2;sy=H/2}
 var prev=sw;sw=(sw+dt*.9)%6.2832;
 T.forEach(function(t){t.x+=t.vx*dt;t.y+=t.vy*dt;if(t.x<-.03)t.x=1.03;if(t.x>1.03)t.x=-.03;if(t.y<.08)t.y=.98;if(t.y>.99)t.y=.08;
  var a=Math.atan2(t.x*W-sx,-(t.y*H-sy));if(a<0)a+=6.2832;var hit=prev<=sw?(a>prev&&a<=sw):(a>prev||a<=sw);if(hit)t.seen=1;t.seen*=Math.exp(-dt/2.4);t.fl*=Math.exp(-dt*3)});
 /* nearest target to cursor => lock */
 var best=null,bd=120;if(m.on)T.forEach(function(t){var d=Math.hypot(t.x*W-m.x,t.y*H-m.y);if(d<bd){bd=d;best=t}});
 if(best!==lock){lock=best;lk=0;if(lock){lock.seen=1;log(lock.id+" TRACKING "+lock.ty)}}
 lk=lock?Math.min(1,lk+dt*3.2):0;
 T.forEach(function(t,k){if(W<900&&k>1)return;var x=t.x*W,y=t.y*H,al=Math.min(1,.1+.3*t.seen+t.fl);glyph(t,x,y,al);if(t.fl<.04&&t!==lock)return;bracket(x,y,13,t===lock?.9:Math.min(1,t.fl));cx.fillStyle="rgba("+cream+","+(al*.8)+")";cx.font="600 "+9*KS+"px Archivo,sans-serif";cx.textAlign="left";cx.textBaseline="alphabetic";cx.fillText(t.id,x+14,y-10)});
 /* cursor follower ring */
 m.lx=m.x;m.ly=m.y;
 if(m.on&&fine){cx.save();cx.translate(m.lx,m.ly);cx.rotate(performance.now()/1400);cx.strokeStyle="rgba("+cream+","+(lock?.95:.5)+")";cx.lineWidth=1;cx.setLineDash([5,7]);cx.beginPath();cx.arc(0,0,(lock?30-lk*8:26)*KS,0,6.283);cx.stroke();cx.restore()}
 /* lock card */
 if(lock&&m.on){var t=lock,x=t.x*W,y=t.y*H,s=26-lk*6;cx.save();cx.translate(x,y);cx.rotate(-lk*.5+.5);bracket(0,0,s,1);cx.restore();
  var brg=(Math.atan2(t.x-.5,-(t.y-.5))*180/Math.PI+360)%360|0,rng=(Math.hypot(t.x-.5,t.y-.5)*22.08).toFixed(1);
  var L=[t.id+"   ["+t.ty+"]","BRG "+String(brg).padStart(3,"0")+"   RNG "+rng+" KM","SPD "+t.kt+" KT   HDG "+String(((Math.atan2(t.vx,-t.vy)*180/Math.PI)+360)%360|0).padStart(3,"0"),"IFF ######  UNKNOWN",lk<1?"DECRYPTING...":"TRACK STABLE"];
  var bx=Math.min(x+34,W-230),by=Math.min(y+22,H-110);cx.strokeStyle="rgba("+cream+",.6)";cx.beginPath();cx.moveTo(x+s*.7,y+s*.7);cx.lineTo(bx-6,by-4);cx.lineTo(bx-6,by+L.length*13);cx.stroke();
  cx.fillStyle="rgba(5,5,5,.7)";cx.fillRect(bx-3,by-12,196,L.length*13+8);cx.font="600 10px Archivo,sans-serif";cx.fillStyle="rgb("+cream+")";cx.textAlign="left";
  L.forEach(function(s2,i){cx.fillText(enc(s2,lk),bx+4,by+i*13)})}
 /* sonar pings */
 for(var i=pings.length-1;i>=0;i--){var q=pings[i];q.r+=dt*(q.big?260:200);q.a-=dt*(q.big?.28:.7);if(q.a<=0){pings.splice(i,1);continue}cx.strokeStyle="rgba("+cream+","+q.a*.6+")";cx.lineWidth=1.2;cx.beginPath();cx.arc(q.x,q.y,q.r,0,6.283);cx.stroke();if(!q.big){cx.beginPath();cx.arc(q.x,q.y,q.r*.6,0,6.283);cx.stroke()}}
}}
var hudF=initHud();
var tp=0,sp=0,t0=performance.now(),hudT=performance.now(),rings=document.getElementById("rings");addEventListener("mousemove",function(e){window._mx=e.clientX/innerWidth;window._my=e.clientY/innerHeight;var el=document.elementFromPoint(e.clientX,e.clientY);if(el&&el.classList&&el.classList.contains("gl")&&!el._gt){el._gt=1;burst(el);setTimeout(function(){el._gt=0},500)}},{passive:true});
function frame(){var p=prog();tp=p;sp+=(tp-sp)*.07;
 var i=Math.min(N-1,Math.floor(p*N));setCh(i);
 if(i===1)scrub(p*N-1);
 var sc=1+sp*1.4,a=sp*360;
 r1.setAttribute("transform","rotate("+(a*.25)+") scale("+sc+")");
 r2.setAttribute("transform","rotate("+(-a*.9+(performance.now()-t0)/160)+") scale("+(1+sp*.9)+")");
 r3.setAttribute("transform","rotate("+(a*.5)+") scale("+(1+sp*.6)+")");
 r4.setAttribute("transform","rotate("+(a*1.6)+") scale("+(1+sp*.3)+")");
 root.style.setProperty("--sx",((sp*260+(performance.now()-t0)/90)%320).toFixed(1));
 root.style.setProperty("--p",sp.toFixed(4));
 var now=performance.now(),dt=Math.min(.05,(now-hudT)/1000);hudT=now;hudF(dt,sp);
 var al=document.getElementById("alt");if(al){var v=12000-sp*12300;al.textContent=(v>=0?"ALT "+String(Math.round(v)).padStart(5,"0")+" M":"DEPTH "+String(Math.round(-v)).padStart(4,"0")+" M")+(v>=0?"  \u25B2":"  \u25BC")}
 var px=((window._mx||.5)-.5)*-26,py=((window._my||.5)-.5)*-18;rings.style.transform="translate("+px.toFixed(1)+"px,"+py.toFixed(1)+"px)";
 requestAnimationFrame(frame)}
if(!reduce)requestAnimationFrame(frame);else{addEventListener("scroll",function(){var i=Math.min(N-1,Math.floor(prog()*N));setCh(i)},{passive:true});setCh(0);bps.forEach(function(b){b.classList.add("lit")});doc.classList.add("lit")}
[].slice.call(document.querySelectorAll("[data-go]")).forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();scrollTo({top:(+a.dataset.go+.04)*span()/N,behavior:reduce?"auto":"smooth"})})});

var tot=document.getElementById("tot"),T0=Date.now();if(tot)setInterval(function(){var s=(Date.now()-T0)/1000|0;tot.textContent=String(s/60|0).padStart(2,"0")+":"+String(s%60).padStart(2,"0")},1000);
/* typing holds the chapter still (phone keyboards resize the page); a real scroll lets go */
["wheel","touchmove"].forEach(function(n){addEventListener(n,function(){if(typing())document.activeElement.blur()},{passive:true})});
/* torch: finds the blurred workshop photo behind the "more coming" section. Drifts by itself until you take over. */
var torch=document.getElementById("torch"),tx=0,ty=0,held=0;
if(torch){var aim=function(e){held=performance.now();tx=e.clientX;ty=e.clientY;lit()},lit=function(){torch.style.setProperty("--tx",tx.toFixed(0)+"px");torch.style.setProperty("--ty",ty.toFixed(0)+"px")};
 addEventListener("pointermove",aim,{passive:true});addEventListener("pointerdown",aim,{passive:true});
 var drift=function(){if(torch.parentNode.classList.contains("on")&&performance.now()-held>4000){var t=performance.now()/1000,gx=innerWidth*(.5+.36*Math.sin(t*.5)),gy=innerHeight*(.5+.32*Math.sin(t*.83));tx+=(gx-tx)*.04;ty+=(gy-ty)*.04;lit()}requestAnimationFrame(drift)};
 if(reduce){tx=innerWidth*.7;ty=innerHeight*.4;lit()}else drift()}
/* redacted memo */
[].slice.call(document.querySelectorAll(".rx")).forEach(function(b){function op(){if(b.classList.contains("op"))return;b.classList.add("op");b.style.minWidth=b.offsetWidth+"px";dec(b);clearTimeout(b._c);b._c=setTimeout(function(){b.classList.remove("op")},2200)}b.addEventListener("mouseenter",op);b.addEventListener("click",op);b.addEventListener("focus",op)});
/* newsletter: Google Sheet on the live site, private database in the Claude preview */
var nl=document.getElementById("nl");
if(nl){var nm=document.getElementById("nm"),nb=document.getElementById("nb"),busy=false;
 var say=function(t,bad){nm.textContent=t;nm.classList.toggle("bad",!!bad)};
 var preview=async function(name,email){
  if(!window.claude||!claude.use)return null;
  var db=await Promise.race([claude.use("db"),new Promise(function(r){setTimeout(function(){r(null)},10000)})]);if(!db)return null;
  var bytes=new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(email))),id="";for(var i=0;i<16;i++)id+=bytes[i].toString(16).padStart(2,"0");
  await db.doc("signups/"+id).set({name:name,email:email,joined:new Date().toISOString()});return true};
 nl.addEventListener("submit",async function(e){e.preventDefault();if(busy)return;
  var name=nl.elements.name.value.trim(),email=nl.elements.email.value.trim().toLowerCase();
  if(!name){say("Add your name first.",1);nl.elements.name.focus();return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){say("That email doesn't look right. Check it and try again.",1);nl.elements.email.focus();return}
  if(nl.elements.website.value)return;
  busy=true;nb.disabled=true;nb.textContent="Sending";say("");
  var ok=false,closed=false;
  try{var u=window.RD_SIGNUP_URL;
   if(u){var r=await fetch(u,{method:"POST",body:new URLSearchParams({name:name,email:email})});ok=(await r.json()).ok===true}
   else{var w=await preview(name,email);ok=w===true;closed=w===null}
  }catch(x){ok=false}
  busy=false;nb.disabled=false;nb.textContent="Subscribe";
  if(ok){nl.classList.add("done");say("You're on the list, "+name.split(/\s+/)[0]+".");if(window.__hudLog)window.__hudLog("ORGANIC ENLISTED")}
  else say(closed?"Signups aren't open yet. Try again soon.":"That didn't go through. Try again in a minute.",1)})}
/* launch countdown: end of 30 April 2027, UAE. Click it: decimal, hex, binary, Morse. */
var LA=Date.UTC(2027,3,30,20,0,0),cd=document.getElementById("cd"),cds=[0,1,2,3].map(function(i){return document.getElementById("cd"+i)}),cmode=0;
var MD=["-----",".----","..---","...--","....-",".....","-....","--...","---..","----."];
function cfmt(v,i){return cmode===1?v.toString(16).toUpperCase().padStart(2,"0"):cmode===2?v.toString(2).padStart(i?6:7,"0"):cmode===3?String(v).padStart(2,"0").split("").map(function(c){return MD[c]}).join(" "):String(v).padStart(i?2:3,"0")}
function left(){return Math.max(0,Math.floor((LA-Date.now())/1000))}
function paint(s){[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].forEach(function(v,i){var t=cfmt(v,i);if(cds[i].textContent!==t)cds[i].textContent=t})}
function cdt(){if(!cd)return;var s=left();if(!s){cd.previousElementSibling.textContent="We are live";cd.hidden=true;return}paint(s);setTimeout(cdt,1000-Date.now()%1000+5)}
cdt();
/* Easter eggs. All quiet until found. */
var toastEl=document.getElementById("toast");
function toast(t){if(!toastEl)return;toastEl.textContent=t;toastEl.classList.add("on");clearTimeout(toastEl._t);toastEl._t=setTimeout(function(){toastEl.classList.remove("on")},3600)}
if(cd)cd.addEventListener("click",function(){cmode=(cmode+1)%4;["m1","m2","m3"].forEach(function(k,i){cd.classList.toggle(k,cmode===i+1)});paint(left());toast(["Back to organic numbers.","Hexadecimal. Better.","Binary. Now we're talking.","Morse. Good luck."][cmode])});
function machine(){B.classList.add("machine");toast("Machine access granted. You are still organic.");clearTimeout(B._m);B._m=setTimeout(function(){B.classList.remove("machine")},9000)}
var KO="ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRightba",kb="",tb="";
var words={organic:"That's you.",phantom:"It flew.",rasad:"Arabic for observation. It is watching the water.",vestra:"Ask again on 30 April.",sharjah:"Home.",machine:"Correct.",hello:"Hello, organic.",human:"We prefer organic.",jarvis:"Wrong building.",radar:"It already saw you type that."};
addEventListener("keydown",function(e){if(typing()||!e.key||e.key.length>10)return;kb=(kb+e.key).slice(-KO.length);if(kb===KO){machine();kb=""}
 if(e.key.length===1){tb=(tb+e.key.toLowerCase()).slice(-12);Object.keys(words).forEach(function(w){if(tb.slice(-w.length)===w){tb="";toast(words[w])}})}});
[].slice.call(document.querySelectorAll(".logo.huge,.mark")).forEach(function(l){var n=0,t;l.addEventListener("click",function(){n++;clearTimeout(t);t=setTimeout(function(){n=0},1400);if(n===5){n=0;machine()}})});
var sx0=document.querySelector("h1 s"),sn=0;if(sx0)sx0.addEventListener("click",function(){toast(["You can't uncross that.","Still crossed out.","It's nothing personal. That's the point."][sn++%3])});
var ti=document.title;document.addEventListener("visibilitychange",function(){document.title=document.hidden?"Signal lost. Come back, organic.":ti});
var idT,idN=0;function wake(){clearTimeout(idT);if(idN<1)idT=setTimeout(function(){idN++;toast("Still there, organic?")},75000)}["pointermove","scroll","keydown","touchstart"].forEach(function(n){addEventListener(n,wake,{passive:true})});wake();
setTimeout(function(){toast("Five minutes on target. We're flattered.")},300000);
window.rd={help:function(){return"rd.launch()  rd.status()  rd.decode(text)  rd.machine()  rd.whoami()"},launch:function(){var s=left();return Math.floor(s/86400)+" days and "+s%86400+" seconds. Not early. Never early."},status:function(){return"Phantom: flown. WAM-1: in build. Rasad: in design. AB-1: simulation. Vestra: in development. RD-06: nice try."},decode:function(t){try{return atob(t)}catch(e){return"That isn't one of ours."}},machine:function(){machine();return"Granted, for nine seconds."},whoami:function(){return"organic"}};
var hx=document.getElementById("hx");
if(hx){var HA=hx.dataset.a,HB=hx.dataset.b,tm;hx.addEventListener("click",function(){hx.dispatchEvent(new Event("mouseenter"))});hx.addEventListener("mouseenter",function(){var n=0;clearInterval(tm);tm=setInterval(function(){n++;var o="";for(var i=0;i<HB.length;i++)o+=i<n?HB[i]:"0123456789ABCDEF"[Math.random()*16|0];hx.textContent=o;if(n>HB.length){clearInterval(tm);hx.textContent=HB}},45)});hx.addEventListener("mouseleave",function(){clearInterval(tm);hx.textContent=HA})}
var enc=["RG9uJ3Qgc2Vu","ZCBhbiBvcmdhbmlj","IHRvIGRvIGEgbWFj","aGluZSdzIHdvcmsu"].join("");
var ec=document.getElementById("enc");if(ec)ec.textContent=enc;
try{console.log("%c"+enc,"font:12px monospace");console.log("%cLooking under the hood? rd.help()","font:12px monospace")}catch(e){}

})();
