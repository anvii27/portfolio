import {useEffect,useRef} from 'react'
// Draws your photo in text characters; they move away from the cursor. Redraws only when the mouse moves.
export default function Portrait({src}:{src:string}){
const ref=useRef<HTMLCanvasElement>(null)
useEffect(()=>{const c=ref.current!,g=c.getContext('2d')!,N=70,S=6,off=document.createElement('canvas');off.width=off.height=N
 const o=off.getContext('2d',{willReadFrequently:true})!;let px:Uint8ClampedArray,raf=0,mx=-999,my=-999
 const draw=()=>{raf=0;g.clearRect(0,0,N*S,N*S);g.font='8px monospace';g.fillStyle='#55F5D5'
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=(y*N+x)*4;if(px[i+3]<20)continue
   const ch='.:-=+*#'[Math.min(6,(px[i]*.3+px[i+1]*.59+px[i+2]*.11)/37|0)]
   let X=x*S,Y=y*S;const dx=X-mx,dy=Y-my,d=Math.hypot(dx,dy);if(d<45&&d>0){const f=(45-d)/d*.6;X+=dx*f;Y+=dy*f}
   g.fillText(ch,X,Y+S)}}
 const ready=()=>{px=o.getImageData(0,0,N,N).data;draw()}
 if(src){const im=new Image();im.onload=()=>{const m=Math.min(im.width,im.height);o.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,N,N);ready()};im.src=src}
 else{const gr=o.createRadialGradient(28,18,2,28,34,34);gr.addColorStop(0,'#fff');gr.addColorStop(1,'#222');o.fillStyle=gr;o.beginPath();o.arc(28,19,13,0,7);o.ellipse(28,58,26,24,0,0,7);o.fill();ready()}
 const move=(e:PointerEvent)=>{const r=c.getBoundingClientRect();mx=(e.clientX-r.left)*c.width/r.width;my=(e.clientY-r.top)*c.height/r.height;raf||=requestAnimationFrame(draw)}
 const leave=()=>{mx=my=-999;raf||=requestAnimationFrame(draw)}
 c.addEventListener('pointermove',move);c.addEventListener('pointerleave',leave)
 return()=>{cancelAnimationFrame(raf);c.removeEventListener('pointermove',move);c.removeEventListener('pointerleave',leave)}},[src])
return <canvas ref={ref} width={420} height={420} className="mx-auto w-full max-w-[420px]" role="img" aria-label="Portrait of Anvi drawn in text characters"/>}
