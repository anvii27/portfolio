import {useEffect,useRef,useState} from 'react'
// Keyboard platformer. Positions are measured once (and on resize), so each frame stays cheap.
type Box={l:number,r:number,t:number}
export default function Game(){
const me=useRef<HTMLDivElement>(null),[got,setGot]=useState(0)
useEffect(()=>{
 const keys=new Set<string>(),found=new Set<number>()
 let x=30,y=scrollY+100,vy=0,ground=false,id=0,last=performance.now(),scrolled=0,solids:Box[]=[],orbs:{x:number,y:number,el:HTMLElement}[]=[],made:HTMLElement[]=[]
 const add=(css:string)=>{const e=document.createElement('i');e.style.cssText='position:absolute;pointer-events:none;z-index:25;'+css;document.body.append(e);made.push(e);return e}
 const build=()=>{made.forEach(e=>e.remove());made=[];solids=[];orbs=[]
  // dashes live only in the empty side margins, scattered, never over text
  const W=document.documentElement.clientWidth,H=document.body.scrollHeight,g=(W-856)/2,dash:Box[]=[]
  const rand=(n:number)=>Math.abs(Math.sin(n*91.7)*43758.5)%1
  if(g>=90)for(let t=200,i=0;t<H-100;t+=65,i++){const l=(i%2?W-g:8)+rand(i)*(g-86),top=t+rand(i+7)*30;dash.push({l,r:l+70,t:top});add(`left:${l}px;top:${top}px;width:70px;height:5px;background:#2f6f78;border-radius:2px`)}
  solids.push(...dash)
  document.querySelectorAll('[data-solid]').forEach(e=>{const r=e.getBoundingClientRect();solids.push({l:r.left,r:r.right,t:r.top+scrollY})})
  const spots=dash.length>=5?dash:[...solids].sort((p,q)=>p.t-q.t)
  for(let k=0;k<5;k++){const s=spots[Math.floor((k+.6)*spots.length/5)];if(!s||found.has(k))continue;const ox=s.l+27,oy=s.t-22;orbs[k]={x:ox,y:oy,el:add(`left:${ox}px;top:${oy}px;width:16px;height:16px;border-radius:50%;background:#c9a7ff`)}}}
 let follow=true
 const free=()=>{follow=false}
 addEventListener('wheel',free,{passive:true});addEventListener('pointerdown',free)
 const down=(e:KeyboardEvent)=>{if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD'].includes(e.code)){e.preventDefault();keys.add(e.code);follow=true}}
 const up=(e:KeyboardEvent)=>keys.delete(e.code)
 addEventListener('keydown',down);addEventListener('keyup',up);addEventListener('resize',build);build()
 const loop=(now:number)=>{const d=Math.min(2,(now-last)/16.7);last=now
  const has=(...c:string[])=>c.some(k=>keys.has(k))
  x=Math.max(0,Math.min(innerWidth-40,x+(Number(has('ArrowRight','KeyD'))-Number(has('ArrowLeft','KeyA')))*5*d))
  if(ground&&has('Space','ArrowUp','KeyW'))vy=-13
  const feet=y+32;vy=Math.min(11,vy+.6*d);y+=vy*d;ground=false
  if(vy>=0&&!has('ArrowDown','KeyS'))for(const s of solids)if(feet<=s.t+2&&y+32>=s.t&&x+22>s.l&&x+6<s.r){y=s.t-32;vy=0;ground=true;break}
  const floor=document.body.scrollHeight-40;if(y>floor){y=floor;vy=0;ground=true}
  orbs.forEach((o,k)=>{if(!found.has(k)&&Math.hypot(x+14-o.x-8,y+16-o.y-8)<26){found.add(k);o.el.remove();setGot(found.size)}})
  if(me.current)me.current.style.transform=`translate3d(${Math.round(x)}px,${Math.round(y)}px,0)`
  const sy=y-scrollY;if(follow&&now-scrolled>450&&(sy<innerHeight*.2||sy>innerHeight*.75)){scrolled=now;scrollTo({top:y-innerHeight*.45,behavior:'smooth'})}
  id=requestAnimationFrame(loop)}
 id=requestAnimationFrame(loop)
 return()=>{cancelAnimationFrame(id);removeEventListener('wheel',free);removeEventListener('pointerdown',free);made.forEach(e=>e.remove());removeEventListener('keydown',down);removeEventListener('keyup',up);removeEventListener('resize',build)}},[])
return <>
<div ref={me} className="absolute left-0 top-0 z-30" style={{willChange:'transform'}} aria-hidden><svg width="28" height="32" viewBox="0 0 7 8" shapeRendering="crispEdges"><path fill="#D9DCF7" d="M1 0h5v1h1v4H6v1H5v2H4V6H3v2H2V6H1V5H0V1h1z"/><path fill="#08182D" d="M2 2h1v2H2zM4 2h1v2H4z"/></svg></div>
<div role="status" className="fixed right-4 top-24 z-40 rounded-full border border-mint/40 bg-navy px-4 py-2 text-sm text-lav">{got===5?'all 5 found ✓':`● ${got} / 5`}</div>
<div className="fixed bottom-4 right-4 z-40 rounded-lg bg-card px-4 py-2 text-sm">space to jump · ← → or A D to move · ↓ to drop</div></>}
