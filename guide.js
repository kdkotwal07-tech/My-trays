const GUIDE=[['Seeds','Buy untreated, food-safe seed meant for eating as greens. Test germination on one tray before buying in bulk.',[['OrganicBazar','organicbazar.net','Microgreen seed packs'],['Nurserylive','nurserylive.com','Seeds and starter kits'],['AllThatGrows','allthatgrows.in','Microgreen seed range'],['MyBageecha','mybageecha.com','Microgreen seed range']]],
['Tools','Start with trays (with and without holes), cocopeat or mats, a spray bottle, scissors, a scale and grow lights.',[['TrustBasket','trustbasket.com','Microgreen kits and trays'],['Ugaoo','ugaoo.com','Trays and cocopeat']]],
['Infra','Set up a sturdy rack with good airflow and light on each shelf. Pack greens dry in food-grade boxes and keep them chilled.',[['IndiaMART, Mumbai','m.indiamart.com/city/mumbai/clamshell-boxes.html','Clamshell box sellers. Compare and check food grade']]]];
document.head.insertAdjacentHTML('beforeend',`<style>#guide{position:fixed;inset:0;z-index:30;background:var(--bg);display:flex;flex-direction:column;padding:calc(12px + env(safe-area-inset-top)) 0 calc(12px + env(safe-area-inset-bottom))}#guide[hidden]{display:none}
#gs{flex:1;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;min-height:0}#gs>article{flex:0 0 100%;box-sizing:border-box;padding:0 14px;overflow-y:auto;scroll-snap-align:start;scroll-snap-stop:always}#guide footer{display:flex;justify-content:space-between;align-items:center;padding:0 14px}#gd{letter-spacing:6px;color:var(--leaf)}#guide a{color:var(--cy)}</style>`);
document.body.insertAdjacentHTML('beforeend',`<div id="guide" hidden role="dialog" aria-label="Quick setup guide"><footer><b>Quick setup</b><button id="gx">Skip</button></footer><div id="gs">${GUIDE.map(([t,tip,list],i)=>`<article><h2>${i+1} of 3</h2><h1>${t}</h1><p>${tip}</p>${list.map(([n,url,d])=>`<div class="card"><b>${n}</b><br><small>${d}</small><br><a href="https://${url}" target="_blank" rel="noopener">${url.split('/')[0]}</a></div>`).join('')}</article>`).join('')}</div>
<label style="padding:0 14px"><input type="checkbox" id="gh" style="width:auto;min-height:0"> Don’t show at startup</label><footer><span id="gd"></span><button class="main" id="gn">Next</button></footer></div>`);
const gs=$('gs'),page=()=>Math.round(gs.scrollLeft/(gs.clientWidth||1));let at=0;
const paint=()=>{$('gd').textContent=GUIDE.map((_,i)=>i===at?'●':'○').join('');$('gn').textContent=at===2?'Start':'Next'};
const openGuide=()=>{$('gh').checked=localStorage.getItem('guide-off')==='1';$('guide').hidden=false;gs.scrollLeft=0;at=0;paint()};
const shut=()=>{localStorage.setItem('guide-off',$('gh').checked?'1':'0');$('guide').hidden=true};
gs.onscroll=()=>{at=page();paint()};$('gx').onclick=shut;
$('gn').onclick=()=>{if(at===2)return shut();at++;gs.scrollLeft=at*gs.clientWidth;paint()};
const again=document.createElement('button');again.textContent='Open quick setup guide';again.onclick=openGuide;$('p3').prepend(again);
if(localStorage.getItem('guide-off')!=='1')openGuide();
