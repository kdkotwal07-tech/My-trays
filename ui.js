const root=document.documentElement,navs=[...document.querySelectorAll('body>nav button')];
const mark=t=>navs.forEach(b=>{b.classList.toggle('on',b.dataset.t===t);b.setAttribute('aria-current',b.dataset.t===t)});
navs.forEach(b=>b.addEventListener('click',()=>{mark(b.dataset.t);scrollTo(0,0)}));mark('p0');
if(localStorage.getItem('theme')==='day')root.classList.add('day');
const sw=document.createElement('button');sw.textContent='Switch day / night look';sw.onclick=()=>localStorage.setItem('theme',root.classList.toggle('day')?'day':'night');$('p3').prepend(sw);
document.querySelector('h1').insertAdjacentHTML('afterend','<div id="hud"></div>');
function hud(){const live=data.filter(t=>!t.done);$('hud').innerHTML=[[live.length,'growing'],[live.filter(t=>add(t.d,t.h)<=today()).length,'ready'],[F.orders.filter(o=>!o.done).length,'open orders']].map(([n,l])=>`<div class="card"><b>${n}</b><small>${l}</small></div>`).join('')}
const watch=new MutationObserver(()=>{watch.disconnect();
const big=[...$('p5').querySelectorAll('.card>.big')].find(e=>e.textContent.includes('/100'));
if(big){const[g,n]=big.textContent.split(', ');big.className='ring';big.style.setProperty('--p',parseInt(n));big.textContent=g+' '+parseInt(n);
const m=[5,4,3,2,1,0].map(i=>{const k=mon(i),x=pl(d=>d.startsWith(k)&&d<=today());return{k,r:x.rev,c:x.cost}}),top=Math.max(1,...m.flatMap(x=>[x.r,x.c]));
big.closest('.card').insertAdjacentHTML('afterend',`<div class="card"><small>6 months: green is revenue, pink is costs</small><div class="bars">${m.map(x=>`<div><i style="height:${x.r/top*90}px"></i><i style="height:${x.c/top*90}px"></i><br>${label(x.k).split(' ')[0]}</div>`).join('')}</div></div>`)}
watch.observe($('p5'),{childList:true})});
watch.observe($('p5'),{childList:true});
const before=window.drawBiz;window.drawBiz=()=>{before();hud()};
draw();
