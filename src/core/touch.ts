import type { Game } from '../game';
export const touchDevice = () => matchMedia('(any-pointer: coarse)').matches || navigator.maxTouchPoints > 0;
export function installTouch(g: Game) {
  if (!touchDevice()) return;
  document.documentElement.classList.add('touch-game');
  const input = g.input, canvas = g.renderer.domElement;
  const root = document.createElement('div'); root.id = 'touch-controls';
  root.innerHTML = `<div class="touch-top"><button data-menu="map">Map</button><button data-menu="chars">Heroes</button><button data-menu="pause">Ⅱ</button></div><div id="joystick" aria-label="Movement joystick"><i></i></div><div class="touch-actions"><button data-key="KeyF">Use</button><button data-key="Tab">Lock</button><button data-key="KeyZ">Heal</button><button data-key="KeyX">Drop</button><button data-key="ShiftLeft">Dash</button><button data-key="Space">Jump</button><button data-key="KeyE">Skill</button><button data-key="KeyQ">Ult</button><button data-key="Mouse0" class="attack">Attack</button></div>`;
  document.getElementById('ui')!.append(root);
  const stick = root.querySelector<HTMLElement>('#joystick')!, knob = stick.querySelector<HTMLElement>('i')!;
  let joy: number | null = null;
  const resetStick = () => { joy = null; knob.style.transform = ''; for (const k of ['KeyW','KeyA','KeyS','KeyD']) input.set(k,false); };
  const move = (e: PointerEvent) => { const r=stick.getBoundingClientRect(), x=e.clientX-r.left-r.width/2, y=e.clientY-r.top-r.height/2, d=Math.hypot(x,y), max=r.width*.32, scale=Math.min(1,max/Math.max(d,1)); knob.style.transform=`translate(${x*scale}px,${y*scale}px)`; input.set('KeyW',y < -10); input.set('KeyS',y > 10); input.set('KeyA',x < -10); input.set('KeyD',x > 10); };
  stick.onpointerdown=e=>{ if(joy!==null || !g.playing)return; e.preventDefault(); joy=e.pointerId; stick.setPointerCapture(joy); move(e); };
  stick.onpointermove=e=>{if(e.pointerId===joy)move(e);};
  stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=e=>{if(e.pointerId===joy)resetStick();};
  root.querySelectorAll<HTMLButtonElement>('[data-key]').forEach(b=>{ let id:number|null=null; const key=b.dataset.key!; b.onpointerdown=e=>{if(id!==null||!g.playing)return;e.preventDefault();id=e.pointerId;b.setPointerCapture(id);input.set(key,true);}; b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{if(id===e.pointerId){id=null;input.set(key,false);}}; });
  root.querySelectorAll<HTMLButtonElement>('[data-menu]').forEach(b=>b.onclick=()=>{if(g.playing)g.setMenu(b.dataset.menu as 'map'|'chars'|'pause');});
  const points = new Map<number,{x:number;y:number}>(); let pinch=0;
  const dist=()=>{const [a,b]=Array.from(points.values());return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0;};
  canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||!g.playing)return;e.preventDefault();canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,{x:e.clientX,y:e.clientY});pinch=dist();});
  canvas.addEventListener('pointermove',e=>{const old=points.get(e.pointerId);if(!old||!g.playing)return;points.set(e.pointerId,{x:e.clientX,y:e.clientY});if(points.size===1){input.dx+=e.clientX-old.x;input.dy+=e.clientY-old.y;}else if(points.size===2){const d=dist();if(Math.abs(d-pinch)>18){input.wheel+=d>pinch?-1:1;pinch=d;}}});
  const end=(e:PointerEvent)=>{points.delete(e.pointerId);pinch=dist();};
  for(const event of ['pointerup','pointercancel','lostpointercapture'] as const)canvas.addEventListener(event,end);
  const reset=()=>{resetStick();points.clear();pinch=0;input.clearAll();};
  window.addEventListener('blur',reset); document.addEventListener('visibilitychange',()=>{if(document.hidden){reset();if(g.playing)g.setMenu('pause');}});
  new MutationObserver(()=>{root.hidden=!g.playing;if(!g.playing)reset();}).observe(document.getElementById('menu')!,{attributes:true,attributeFilter:['class']});
  root.hidden=!g.playing;
}
