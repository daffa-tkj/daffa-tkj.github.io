const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

// animasi jaringan dengan paket data
const c=$('#net'),x=c.getContext('2d');let W,H,N=[],m={x:-999,y:-999},t=0;
function size(){W=c.width=c.offsetWidth;H=c.height=c.offsetHeight;
  N=Array.from({length:Math.min(70,W/16|0)},()=>({x:Math.random()*W,y:Math.random()*H,u:Math.random()-.5,v:Math.random()-.5}));}
function draw(){
  x.clearRect(0,0,W,H);t+=.008;
  N.forEach((a,i)=>{
    a.x+=a.u*.5;a.y+=a.v*.5;if(a.x<0||a.x>W)a.u*=-1;if(a.y<0||a.y>H)a.v*=-1;
    [...N.slice(i+1),m].forEach((b,j)=>{const d=Math.hypot(a.x-b.x,a.y-b.y);if(d>130)return;
      x.strokeStyle=`rgba(34,211,238,${(1-d/130)*.4})`;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();
      if((i+j)%9==0){const k=(t+i*.13)%1;x.fillStyle='#34d399';x.fillRect(a.x+(b.x-a.x)*k-2,a.y+(b.y-a.y)*k-2,4,4)}});
    x.fillStyle='#8b5cf6';x.beginPath();x.arc(a.x,a.y,2.5,0,7);x.fill();
  });
  if(!calm)requestAnimationFrame(draw);
}
$('.hero').onpointermove=e=>{const r=c.getBoundingClientRect();m={x:e.clientX-r.left,y:e.clientY-r.top}};
addEventListener('resize',size);size();draw();

// teks mengetik dan terminal
const roles=['IT Support','Helpdesk Engineer','SOC Analyst','Network Support'],role=$('.role');
let r=0,n=0,del=false;
(function type(){
  if(calm){role.textContent=roles.join(', ');return}
  const w=roles[r];n+=del?-1:1;role.textContent=w.slice(0,n);let wait=del?40:90;
  if(!del&&n==w.length){del=true;wait=1400}else if(del&&!n){del=false;r=(r+1)%roles.length}
  setTimeout(type,wait);
})();
const text=`daffa@noc:~$ whoami
Muhammad Daffa, Jakarta
daffa@noc:~$ show job
Helpdesk & Engineer On Site, PLN Icon Plus
daffa@noc:~$ show skills
Cisco, Mikrotik, GNU/Linux, SOC monitoring
daffa@noc:~$ status
Siap bekerja secepatnya`,term=$('.term');
let p=0;(function out(){p=calm?text.length:p+2;term.textContent=text.slice(0,p);if(p<text.length)setTimeout(out,40)})();

// filter keahlian
$$('.tabs button').forEach(b=>b.onclick=()=>{
  $$('.tabs button').forEach(o=>o.setAttribute('aria-pressed',o==b));
  $$('.skills li').forEach(li=>li.classList.toggle('off',b.dataset.f!='all'&&!new RegExp(b.dataset.f,'i').test(li.textContent)));
});

// perbesar sertifikat
const d=$('dialog');
$$('figure a').forEach(a=>a.onclick=e=>{e.preventDefault();const i=a.querySelector('img');
  d.querySelector('img').src=i.src;d.querySelector('img').alt=i.alt;d.querySelector('a').href=a.href;d.showModal()});
d.onclick=e=>{if(e.target.tagName!='A')d.close()};

// progres gulir dan animasi muncul
addEventListener('scroll',()=>$('#bar').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%');
const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');o.unobserve(e.target)}}));
$$('main h2,.job,figure,.skills li').forEach(el=>{el.classList.add('reveal');o.observe(el)});
