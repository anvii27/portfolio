import {StrictMode,useRef,useState,type ReactNode} from 'react'
import {createRoot} from 'react-dom/client'
import {motion,MotionConfig} from 'framer-motion'
import {Mail,Github,Linkedin,FileText} from 'lucide-react'
import {links,photo,skills,certs,wins,jobs,projects,type Project} from './data'
import Portrait from './Portrait'
import aboutPhoto from './about.jpg' // replace src/about.jpg to change it
import Game from './Game'
import './index.css'
const nav=['Home','About','Experience','Software','Writing']
const contacts=[['Email',links.email&&'mailto:'+links.email,Mail],['GitHub',links.github,Github],['LinkedIn',links.linkedin,Linkedin],['Resume',links.resume,FileText]] as const
const Icons=()=><div className="flex flex-wrap gap-4">{contacts.map(([n,u,I])=>u?<a key={n} href={u} aria-label={n}><I/></a>:<span key={n} title={n+' coming soon'} aria-label={n+' coming soon'} className="opacity-40"><I/></span>)}</div>
const Section=({id,title,children}:{id:string,title:string,children:ReactNode})=><motion.section id={id} className="py-24" initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}}><h2 data-solid className="mb-8 border-b border-card pb-3 text-3xl">/ {title}</h2>{children}</motion.section>
const Card=({p}:{p:Project})=><motion.article whileHover={{y:-4}} className="w-[85%] shrink-0 snap-start sm:w-[420px] rounded-2xl bg-card p-6">
<div className="mb-4 grid aspect-video place-items-center overflow-hidden rounded-lg border border-mint/30">{p.image?<img src={p.image} alt={p.name} loading="lazy"/>:<span className="text-sm">Screenshot coming soon</span>}</div>
<h3 className="text-xl">{p.name}</h3><p>{p.text}</p><p className="my-2 text-sm text-mint">{p.stack}</p>
<details><summary className="cursor-pointer">Case study</summary><p className="my-2">{p.problem}</p><ul className="list-disc pl-5">{p.features.map(f=><li key={f}>{f}</li>)}</ul></details>
<p className="mt-3 flex gap-4 text-sm">{p.github?<a href={p.github}>GitHub</a>:<span>GitHub coming soon</span>}{p.demo?<a href={p.demo}>Live demo</a>:<span>Demo coming soon</span>}</p></motion.article>
function Slider(){const r=useRef<HTMLDivElement>(null),go=(d:number)=>r.current?.scrollBy({left:d*440,behavior:'smooth'})
return <><div ref={r} className="flex snap-x snap-mandatory items-start gap-5 overflow-x-auto pb-4">{projects.map(p=><Card key={p.name} p={p}/>)}</div>
<div className="flex justify-end gap-3">{[[-1,'←','Previous project'],[1,'→','Next project']].map(([d,l,n])=><button key={l} aria-label={String(n)} onClick={()=>go(Number(d))} className="rounded-full border border-mint px-4 py-2 text-mint">{l}</button>)}</div></>}
function App(){const [game,setGame]=useState(false),[job,setJob]=useState(0),j=jobs[job]
return <MotionConfig reducedMotion="user">
<header className="sticky top-0 z-20 border-b border-card bg-navy"><nav className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-4 gap-y-2 p-3 md:p-5"><b className="mr-auto text-lav">Anvi Chauhan</b>{nav.map(n=><a key={n} href={'#'+n.toLowerCase()} onClick={()=>setGame(false)} className="!text-lav text-sm">{n}</a>)}<Icons/></nav></header>
<main className="mx-auto max-w-4xl px-5 pb-32">
<button aria-pressed={game} onClick={e=>{setGame(!game);e.currentTarget.blur()}} className="sticky top-24 z-40 mt-5 pointer-coarse:hidden bg-navy rounded-full border border-mint px-5 py-2 text-sm text-mint">● GAME MODE {game?'ON':'OFF'}</button>
<section id="home" className="grid min-h-[75vh] items-center gap-10 md:grid-cols-2">
<Portrait src={photo}/>
<div><h1 data-solid className="text-4xl sm:text-5xl md:text-7xl">hi, <span className="text-mint">anvi</span> here.</h1>
<p className="my-5">I'm an IT student interested in building intelligent systems, solving real-world problems and exploring the intersection of software engineering, AI and cybersecurity. I enjoy turning ideas into functional products and making technology a little more interesting.</p>
<a data-solid href="#contact" className="inline-block rounded border border-mint px-8 py-3">Say hi!</a></div></section>
<Section id="about" title="about me"><div className="grid items-start gap-8 md:grid-cols-[1fr_280px]"><div><p>B.Tech Information Technology, Manipal University Jaipur, class of 2027.</p>
<dl className="my-6 grid gap-4 sm:grid-cols-2">{Object.entries(skills).map(([k,v])=><div key={k}><dt data-solid className="text-mint">{k}</dt><dd>{v}</dd></div>)}</dl>
<h3 className="text-xl">Certifications</h3><ul className="mb-5">{certs.map(c=><li key={c}>▹ {c}</li>)}</ul>
<h3 className="text-xl">Achievements and leadership</h3><ul className="mb-5">{wins.map(c=><li key={c}>▹ {c}</li>)}</ul></div><img src={aboutPhoto} alt="Anvi at a café" loading="lazy" className="w-full max-w-[280px] justify-self-center rounded-2xl"/></div></Section>
<Section id="experience" title="experience"><div className="flex flex-col gap-6 md:flex-row"><div>{jobs.map((x,i)=><button key={x.tab} aria-pressed={i===job} onClick={()=>setJob(i)} className="block border-l-2 border-mint px-4 py-2">{x.tab}</button>)}</div>
<div><h3 data-solid className="text-2xl">{j.title} <span className="text-mint">@ {j.tab}</span></h3><p>{j.when}</p><ul className="mt-4">{j.points.map(p=><li key={p}>▹ {p}</li>)}</ul></div></div></Section>
<Section id="software" title="software"><Slider/></Section>
<Section id="contact" title="say hi"><h3 className="mb-4 text-2xl">Have something interesting in mind?</h3><Icons/></Section>
<Section id="writing" title="writing"><p>I also write on Substack.</p>{links.substack?<a href={links.substack}>Read and subscribe</a>:<p>Link coming soon.</p>}</Section>
</main>{game&&<Game/>}</MotionConfig>}
createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>)
