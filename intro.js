(()=>{
const d=document, q=s=>d.querySelector(s), root=d.documentElement,film=location.search==='?film';
let elapsed=0,introActive=false;
const music=new Audio('music.mp3'),sound=d.createElement('button');
const ambient=new Audio('ambient.mp3');
ambient.loop=true;ambient.volume=0;
music.volume=.72;
let fadeId;
function mixTracks(u){
 const x=Math.min(1,Math.max(0,u));
 ambient.volume=.39*Math.sin(x*Math.PI/2);
 music.volume=.72*Math.cos(x*Math.PI/2);
}
function fadeToSite(){
 const start=performance.now(),from=Math.asin(ambient.volume/.39)*2/Math.PI;
 cancelAnimationFrame(fadeId);
 function fade(now){
  const u=from+(now-start)/1500;
  mixTracks(u);
  if(u<1)fadeId=requestAnimationFrame(fade);
  else music.pause();
 }
 fadeId=requestAnimationFrame(fade);
}
sound.id='soundtrack';sound.className='mono';
sound.style.cssText='position:fixed;left:3vw;bottom:max(4vh,env(safe-area-inset-bottom));background:#ffffffeb;color:#101014;padding:12px 14px;border:1px solid #10101422;border-radius:60px;z-index:10000;font-size:clamp(10px,1vw,14px)';
function silent(){return music.paused && ambient.paused}
function label(){
 sound.textContent=silent()?'♪ Включить звук':'♪ Выключить звук';
 sound.setAttribute('aria-pressed',String(!silent()));
}
async function playMusic(){
 const tracks=[ambient];
 if(introActive){
  ambient.currentTime=music.currentTime=Math.max(0,elapsed);
  mixTracks((elapsed-12.65)/2.35);
  tracks.push(music);
 }else fadeToSite();
 await Promise.allSettled(tracks.map(track=>track.play()));
 label();
}
for(const track of [ambient,music])track.onplaying=track.onpause=label;
sound.onclick=()=>{
 if(silent())return playMusic();
 ambient.pause();music.pause();label();
};
if(!film){label();d.body.append(sound)}
if(location.hash && location.hash!=='#featured'){if(!film)playMusic();return}
root.style.scrollBehavior='auto';
if(location.hash==='#featured')history.replaceState(null,'',location.pathname+location.search);
const land=()=>scrollTo(0,0);
land();
if(matchMedia('(prefers-reduced-motion: reduce)').matches){root.style.scrollBehavior='';if(!film)playMusic();return}
root.style.overflow='hidden';
const layer=d.createElement('div');
layer.innerHTML=`<style>
#reel{position:fixed;inset:0;z-index:9999;overflow:hidden;color:#0c0c10}
#reel *{transition:none!important}
#field,.wash{position:absolute;inset:0}
#field{background:radial-gradient(ellipse at 2% 48%,#ffdfeeca,transparent 58%),radial-gradient(ellipse at 88% 40%,#aecaff,transparent 59%),linear-gradient(158deg,#eeeeff,#d6dbff 70%,#f8eaf9)}
#field:after{content:'';position:absolute;inset:0;background:radial-gradient(#39306822 .7px,transparent 1px) 0 0/5px 5px}
#reel .line{position:absolute;white-space:nowrap;line-height:1;text-align:center}
#reel .line span{display:inline-block;white-space:pre}
#reel .ring{position:absolute;border:1px solid #20144355;border-radius:50%}
#skip{position:fixed;right:3vw;bottom:4vh;padding:12px 19px;background:#ffffffaf;border-radius:60px;z-index:10000}
</style><div id="reel"><div id="field"><div class="wash" style="background:radial-gradient(circle at 26% 50%,#fff,#c8afff 51%,#a389ff)"></div><div class="wash" style="background:radial-gradient(circle at 74% 50%,#fff,#ffbedf 51%,#ffa6d3)"></div></div></div><button id="skip" class="mono">Пропустить ↗</button>`;
d.body.append(layer);
const stage=q('#reel'),skip=q('#skip'),field=q('#field'),[blue,pink]=field.children;
const add=(cls,tag='div')=>{let e=d.createElement(tag);e.className=cls;stage.append(e);return e};
const rings=[0,1,2].map(()=>add('ring'));
const line=(s,font)=>{let l=add('line');l.style.font=font;for(let ch of s){let c=d.createElement('span');c.textContent=ch;l.append(c)}return l};
let title=line('LASTLOFTY','20vw anton'),sub=line('Full stack developer','500 3vw manrope');
let names=['JARVIS','CITY CODE'].map((s,i)=>line(s,(i?10.3:13.6)+'vw anton'));
let caps=[...d.querySelectorAll('.work .caption small')].slice(0,2).map(c=>line(c.textContent,'500 1.65vw manrope'));
let nums=['01   /   04','02   /   04'].map(s=>line(s,'bold 1.15vw monospace'));
const originals=[...d.querySelectorAll('.wall .illus')].slice(0,4);
const icons=originals.map(x=>stage.appendChild(x.cloneNode()));
const tag=line('SELECTED WORKS','bold 1.25vw monospace');
let W,H,mobile,targets,done=false;
function setup(){
land();W=innerWidth;H=innerHeight;mobile=W/H<1.22;
targets=originals.map((x,i)=>{
let b=x.getBoundingClientRect(),size=x.offsetWidth;
icons[i].style.cssText+=';left:0;top:0;width:'+size+'px;height:'+size+'px;max-width:none;';
return [b.x+b.width/2,b.y+b.height/2,size]});
for(let l of stage.querySelectorAll('.line'))l.w=l.offsetWidth;
}
const mix=(a,b,u)=>a+(b-a)*u;
function draw(t){
const f=(a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),s=(a,b)=>{let u=f(a,b);return u*u*(3-2*u)},out=(a,b)=>1-(1-f(a,b))**4;
let A=s(3.05,4.65),B=s(6.6,8.15),C=s(9.95,11.55),D=s(11.9,14.55);
field.style.opacity=1-s(12,13.95);
const reveal=out(12.48,14.45);
q('.identity h1').style.transform='translateY('+((1-reveal)*H*.12)+'px) scale('+(0.78+.22*reveal)+')';
q('.identity h1').style.opacity=s(12.42,13.5);
q('.identity p').style.opacity=s(13,14.15);
q('.identity p').style.transform='translateY('+(1-out(13,14.45))*48+'px)';
skip.style.opacity=1-s(12,13);

blue.style.opacity=A*(1-C);pink.style.opacity=B*(1-C);
function type(l,x,y,width,a,b,zoom=1){
l.style.transform='translate('+x*W+'px,'+y*H+'px) translate(-50%,-50%) scale('+width*W/l.w*zoom+')';
for(let i=0;i<l.children.length;i++){
let j=i/l.children.length,u=out(a+j*.52,a+.95+j*.52),v=s(b+j*.28,b+.6+j*.28),c=l.children[i];
c.style.opacity=Math.min(1,u*2)*(1-v);c.style.transform='translateY('+((1-u)*85-v*86)+'%) rotate('+((1-u)*12-v*8)+'deg)';
}}
type(title,.5,.46,mobile?.94:.87,.12,3, .92+.08*s(0,3.8));
type(sub,.5,mobile?.57:.715,mobile?.57:.31,.87,2.95);
type(tag,.5,.16,mobile?.39:.145,10.36,11.99);
let M=Math.min(W,H);
for(let i=0;i<2;i++){
let a=i?7.04:3.58,b=i?9.94:6.56,x=mobile?.5:i?.266:.737,y=mobile?.738:.5;
type(names[i],x,y,mobile?.79:.424,a,b,1+.03*f(a,b));
type(caps[i],x,y+(mobile?.115:.172),mobile?.59:i?.286:.2,a+.32,b);
type(nums[i],x,y-(mobile?.11:.18),mobile?.23:.09,a-.12,b);
}
rings.forEach((e,i)=>{
let w=mix(W*1.27,M*.91,A),h=mix(H*.68,M*(.54+i*.12),A);
e.style.width=w+'px';e.style.height=h+'px';
e.style.opacity=(1-C)*(.75-.25*i);
e.style.transform='translate('+(W*(mobile?.5:.5-.24*A+.48*B))+'px,'+H*(mobile?.5-A*.15:.5)+'px) translate(-50%,-50%) rotate('+(-22+i*23+t*5+80*B)+'deg) scale('+(1+.5*(1-out(0,1.9)))+')';
});
icons.forEach((e,i)=>{
let [tx,ty,z]=targets[i],r=t*.35+i*Math.PI/2+.63,u=out(i*.09,1.55+i*.09);
let x=W*(.5+.424*Math.cos(r)),y=H*(.5+.385*Math.sin(r)),size=M*(.155+.04*Math.cos(r))*u,rot=24*Math.sin(r);
let alpha=u;
if(i>1){alpha*=1-s(2.87,3.88);y+=A*H*(i===2?1:-1)}
else{
let left=mobile?.5:.258,right=mobile?.5:.742,mid=mobile?.35:.5;
x=mix(x,W*(i?1.26:left),A);y=mix(y,H*mid,A);
x+=W*(i?right-1.26:-.32-left)*B;
size=mix(size,M*(mobile?.91:.76)*(1+.045*Math.sin(t*2)),A);
y+=A*H*.019*Math.sin(t*2);
rot=mix(rot,9*Math.sin(t*1.45)+32*(1-A)-26*Math.sin(B*Math.PI),A);
x=mix(x,W*(i?.708:.292),C);y=mix(y,H*.515,C);size=mix(size,M*(mobile?.46:.53),C);
let v=s(11.8+i*.09,13.62+i*.09);
x=mix(x,W*(i?1.26:-.26),v);y-=H*.16*Math.sin(v*Math.PI);
rot+=(i?1:-1)*60*v;
alpha=1-s(13,13.65);
}
e.style.opacity=alpha;e.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%) rotate('+rot+'deg) scale('+Math.max(.001,size/z)+')';
});
}
function finish(){
introActive=false;
if(elapsed<12.65)ambient.currentTime=13;
fadeToSite();
for(const el of d.querySelectorAll('.identity h1,.identity p')){el.style.transform='';el.style.opacity=''}
done=true;layer.remove();for(let x of originals)x.style.visibility='';
root.style.overflow='';land();root.style.scrollBehavior='';removeEventListener('resize',setup);removeEventListener('keydown',key);
}
function key(e){if(e.key==='Escape'||e.key==='Tab')finish()}
skip.onclick=finish;addEventListener('keydown',key);addEventListener('resize',setup);
if(film)skip.hidden=true;
setup();draw(0);
d.fonts.ready.then(()=>{
if(done)return;setup();
if(film){window.seek=t=>{if(!t)setup();draw(t)};return}
introActive=true;music.volume=.72;playMusic();
let start=performance.now();
function frame(now){if(done)return;let t=elapsed=(now-start)/1000;if(t>=15)return finish();mixTracks((t-12.65)/2.35);draw(t);requestAnimationFrame(frame)}requestAnimationFrame(frame)
})
})();
