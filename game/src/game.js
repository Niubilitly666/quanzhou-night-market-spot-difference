// Game state, marking, timer, hints and input for the spot-the-difference boards.
const diffs=[ // x,y in 800x560 scene coords, label
 {x:118,y:92,label:'月亮大小'},{x:650,y:118,label:'灯笼颜色'},{x:392,y:150,label:'招牌字'},{x:205,y:330,label:'茶壶颜色'},
 {x:548,y:348,label:'橘子数量'},{x:712,y:430,label:'小猫尾巴'},{x:92,y:472,label:'花盆花色'}];
let found=new Set(),seconds=0,hints=3,timer=null,done=false;
const boards=[document.getElementById('leftBoard'),document.getElementById('rightBoard')];
function render(){boards[0].insertAdjacentHTML('afterbegin',scene(0));boards[1].insertAdjacentHTML('afterbegin',scene(1));}
function mark(i){boards.forEach(b=>{const m=document.createElement('div');m.className='marker';m.style.left=(diffs[i].x/8)+'%';m.style.top=(diffs[i].y/5.6)+'%';b.appendChild(m)})}
function startTimer(){if(timer)return;timer=setInterval(()=>{if(!done){seconds++;document.getElementById('time').textContent=seconds}},1000)}
boards.forEach(b=>b.addEventListener('click',e=>{if(done)return;startTimer();const r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*800,y=(e.clientY-r.top)/r.height*560;
 const i=diffs.findIndex((d,j)=>!found.has(j)&&Math.hypot(d.x-x,d.y-y)<52);
 if(i>=0){found.add(i);mark(i);document.getElementById('left').textContent=7-found.size;
  document.getElementById('msg').textContent=found.size===7?`🎉 全找齐！用时 ${seconds} 秒，夜市小侦探就是你。`:`找到「${diffs[i].label}」！还剩 ${7-found.size} 处。`;
  if(found.size===7)done=true;}
 else{seconds+=5;document.getElementById('time').textContent=seconds;document.getElementById('msg').textContent='这里一样哦，+5 秒。再仔细看看。';}}));
document.getElementById('hintBtn').onclick=()=>{if(done||hints<=0)return;const i=diffs.findIndex((d,j)=>!found.has(j));if(i<0)return;hints--;document.getElementById('hints').textContent=hints;
 boards.forEach(b=>{const h=document.createElement('div');h.className='hint';h.style.left=(diffs[i].x/8)+'%';h.style.top=(diffs[i].y/5.6)+'%';b.appendChild(h);setTimeout(()=>h.remove(),2200)});};
document.getElementById('resetBtn').onclick=()=>location.reload();
render();
// Keyboard play: H = hint, R = restart.
document.addEventListener('keydown',e=>{const k=e.key.toLowerCase();
 if(k==='h')document.getElementById('hintBtn').click();
 if(k==='r')location.reload();});
// Screenshot states: ?shot=start|play|hint|end (also ?demo=1 = play).
const shot=new URLSearchParams(location.search).get('shot');
function preset(idxs,secs,msg){idxs.forEach(i=>{found.add(i);mark(i)});
 document.getElementById('left').textContent=7-found.size;seconds=secs;
 document.getElementById('time').textContent=secs;document.getElementById('msg').textContent=msg;}
if(shot==='play'||new URLSearchParams(location.search).has('demo'))
 preset([0,2,4],38,'已找到 3 处，还剩 4 处。');
else if(shot==='hint'){preset([0,2],21,'提示圈出了下一处不同。');
 document.getElementById('hintBtn').click();}
else if(shot==='end'){preset([0,1,2,3,4,5,6],64,'🎉 全找齐！用时 64 秒，夜市小侦探就是你。');done=true;}
