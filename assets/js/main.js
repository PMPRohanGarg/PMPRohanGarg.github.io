/* Rohan Garg portfolio: behaviour */
(function(){
var d=document,root=d.documentElement;
root.classList.add("js");
var still=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function all(s){return Array.prototype.slice.call(d.querySelectorAll(s));}

/* reveal on scroll and animated counters */
var rv=all(".rv");
function count(el){
var to=+el.getAttribute("data-to"),t0=null;
if(still){el.textContent=to.toLocaleString("en-GB");return;}
function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1600,1);var e=1-Math.pow(1-p,3);el.textContent=Math.round(to*e).toLocaleString("en-GB");if(p<1)requestAnimationFrame(step);}
requestAnimationFrame(step);
}
if("IntersectionObserver" in window){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");all(".num").forEach(function(n){if(e.target.contains(n)&&!n.done){n.done=1;count(n);}});io.unobserve(e.target);}});},{threshold:.12});
rv.forEach(function(el){io.observe(el);});
}else{rv.forEach(function(el){el.classList.add("in");});}

/* typed roles */
var roles=["Project and Operations Manager","Sustainability Project Manager","Waste to Energy Project Manager","Circular Economy Consultant","PMO and Programme Coordinator"];
var out=d.getElementById("typed"),ri=0,ci=roles[0].length,del=true;
function type(){
var w=roles[ri];
if(del){ci--;if(ci<=0){del=false;ri=(ri+1)%roles.length;}}
else{ci++;if(ci>=roles[ri].length){del=true;out.textContent=roles[ri];setTimeout(type,1900);return;}}
out.textContent=roles[ri].slice(0,Math.max(ci,0));
setTimeout(type,del?32:62);
}
if(!still)setTimeout(type,2200);

/* progress bar, back to top, active link */
var bar=d.getElementById("bar"),up=d.getElementById("up"),links=all("#links a");
var secs=links.map(function(a){return d.querySelector(a.getAttribute("href"));});
function onScroll(){
var h=root.scrollHeight-window.innerHeight,y=window.scrollY||root.scrollTop;
bar.style.width=(h>0?y/h*100:0)+"%";
up.classList.toggle("show",y>600);
var cur=-1;
secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<140)cur=i;});
links.forEach(function(a,i){a.classList.toggle("on",i===cur);});
}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
up.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});

/* theme and menu */
d.getElementById("theme").addEventListener("click",function(){root.classList.toggle("light");});
var ul=d.getElementById("links");
d.getElementById("menu").addEventListener("click",function(){ul.classList.toggle("open");});
links.forEach(function(a){a.addEventListener("click",function(){ul.classList.remove("open");});});

/* case study filter */
var tabs=all(".tab"),cases=all(".case");
tabs.forEach(function(t){t.addEventListener("click",function(){
tabs.forEach(function(x){x.classList.toggle("on",x===t);});
var f=t.getAttribute("data-f");
cases.forEach(function(c){c.classList.toggle("hide",f!=="all"&&c.getAttribute("data-c")!==f);c.classList.add("in");});
});});

/* quotes */
var qs=all(".q"),dots=d.getElementById("dots"),qi=0,timer;
function show(i){qi=i;qs.forEach(function(q,k){q.classList.toggle("on",k===i);});all("#dots button").forEach(function(b,k){b.classList.toggle("on",k===i);});}
qs.forEach(function(q,i){var b=d.createElement("button");b.setAttribute("aria-label","Show quote "+(i+1));b.addEventListener("click",function(){show(i);start();});dots.appendChild(b);});
function start(){clearInterval(timer);if(!still)timer=setInterval(function(){show((qi+1)%qs.length);},6000);}
show(0);start();

/* card tilt */
if(!still)cases.forEach(function(c){
c.addEventListener("mousemove",function(e){var r=c.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform="translateY(-6px) perspective(900px) rotateX("+(-y*4)+"deg) rotateY("+(x*4)+"deg)";});
c.addEventListener("mouseleave",function(){c.style.transform="";});
});
})();
