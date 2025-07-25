const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<div class="grid" id="g"></div><button id="clear">Clear Walls</button><button id="solve">Solve BFS</button>';
const g=document.getElementById('g');const w=8,h=8;let walls=new Set();const key=(x,y)=>`${x},${y}`;
for(let y=0;y<h;y++)for(let x=0;x<w;x++){const b=document.createElement('button');b.className='cell';b.dataset.x=x;b.dataset.y=y;if(x===0&&y===0)b.textContent='S';if(x===w-1&&y===h-1)b.textContent='E';g.appendChild(b)}
function paint(pathSet=new Set()){for(const c of g.children){const x=+c.dataset.x,y=+c.dataset.y,k=key(x,y);c.classList.toggle('on',pathSet.has(k));c.style.opacity=walls.has(k)?0.35:1;}}
function bfs(){const q=[[0,0]],seen=new Set([key(0,0)]),prev=new Map();const dirs=[[1,0],[-1,0],[0,1],[0,-1]];while(q.length){const [x,y]=q.shift();if(x===w-1&&y===h-1){let cur=key(x,y),path=new Set([cur]);while(prev.has(cur)){cur=prev.get(cur);path.add(cur);}return path;}for(const[dX,dY]of dirs){const nx=x+dX,ny=y+dY,k=key(nx,ny);if(nx<0||ny<0||nx>=w||ny>=h||walls.has(k)||seen.has(k))continue;seen.add(k);prev.set(k,key(x,y));q.push([nx,ny]);}}return new Set();}
ui.onclick=e=>{const c=e.target.closest('.cell');if(c){const x=+c.dataset.x,y=+c.dataset.y;if((x===0&&y===0)||(x===w-1&&y===h-1))return;const k=key(x,y);walls.has(k)?walls.delete(k):walls.add(k);paint();}
if(e.target.id==='clear'){walls.clear();paint();}
if(e.target.id==='solve'){const p=bfs();paint(p);out.textContent=p.size?`Path length: ${p.size-1}`:'No path';}};paint();
