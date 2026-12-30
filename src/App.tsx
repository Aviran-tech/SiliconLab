import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Html, OrbitControls, RoundedBox, Sparkles } from '@react-three/drei'
import type { Group, MeshStandardMaterial } from 'three'
import { Activity, ArrowLeft, ArrowRight, Box, Camera, CircleHelp, Cpu, Expand, Layers3, Pause, Play, RotateCcw, ZoomIn } from 'lucide-react'
import { stages } from './data/stages'
import './App.css'

function Wafer({ stage, exploded, microscope }: { stage: number; exploded: boolean; microscope: boolean }) {
  const dies = useMemo(() => Array.from({ length: 49 }, (_, i) => [((i % 7) - 3) * .38, Math.floor(i / 7) * .38 - 1.14] as const), [])
  const film = stage >= 1, pattern = stage >= 2, etched = stage >= 3, doped = stage >= 4, wired = stage >= 5
  return <group rotation={[-.24, .12, 0]} scale={microscope ? 1.45 : 1}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -.26, 0]}><cylinderGeometry args={[2.05, 2.05, .16, 96, 1, false, .13, Math.PI * 2 - .26]} /><meshPhysicalMaterial color="#777f8b" metalness={.86} roughness={.22} clearcoat={.9} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -.15, 0]}><cylinderGeometry args={[2, 2, .08, 96, 1, false, .13, Math.PI * 2 - .26]} /><meshPhysicalMaterial color={film ? '#7596a9' : '#b8dce8'} metalness={.62} roughness={.18} iridescence={.9} iridescenceIOR={1.38} clearcoat={1} /></mesh>
    {pattern && <group position={[0, -.09, 0]}>{dies.map(([x, z], i) => <mesh key={i} position={[x, 0, z]}><boxGeometry args={[.32, .025, .32]} /><meshStandardMaterial color={doped && i % 3 === 0 ? '#40d9c4' : '#d7e0e7'} metalness={.4} roughness={.3} emissive={doped && i % 3 === 0 ? '#056557' : '#000'} /></mesh>)}</group>}
    {etched && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -.06, 0]}><ringGeometry args={[1.5, 1.52, 64]} /><meshBasicMaterial color="#17232e" /></mesh>}
    {wired && <group>{Array.from({ length: 7 }, (_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, -.015 + (i % 3) * (exploded ? .22 : .025), 0]}><ringGeometry args={[1.48 - i * .12, 1.5 - i * .12, 64]} /><meshStandardMaterial color={i % 2 ? '#d2a765' : '#59d7d3'} metalness={.7} emissive="#06434b" /></mesh>)}</group>}
    {stage === 6 && <group position={[.5, .08, .2]}><RoundedBox args={[.8, .16, .8]} radius={.04}><meshStandardMaterial color="#394351" metalness={.6} /></RoundedBox></group>}
    {stage >= 7 && <group position={[0, .13, 0]}>
      <RoundedBox args={[2.2, .12, 1.8]} radius={.14}><meshStandardMaterial color="#18232e" metalness={.65} roughness={.25} /></RoundedBox>
      <RoundedBox args={[1.9, .08, 1.5]} position={[0, .1, 0]} radius={.09}><meshPhysicalMaterial color="#c1cbd4" metalness={.88} roughness={.2} /></RoundedBox>
      {stage === 8 && <group>
        <RoundedBox args={[.6, .07, .6]} position={[-.53, .16, 0]} radius={.04}><meshStandardMaterial color="#23b8bc" metalness={.55} emissive="#064b4c" /></RoundedBox>
        <RoundedBox args={[.6, .07, .6]} position={[.53, .16, 0]} radius={.04}><meshStandardMaterial color="#335d88" metalness={.45} emissive="#0b1a35" /></RoundedBox>
        <mesh position={[0,.18,0]}><boxGeometry args={[.3,.06,.3]}/><meshStandardMaterial color="#d7a852" metalness={.7}/></mesh>
      </group>}
    </group>}
    {microscope && <Html position={[0, .8, 0]} center><div className="scene-tag">{exploded ? 'LAYER STACK · EXPLODED' : 'MICROSCOPE VIEW'}</div></Html>}
  </group>
}

function Accelerator({ selected, microscope }: { selected: string; microscope: boolean }) {
  const lid = useRef<Group>(null!)
  const routeGlow = useRef<MeshStandardMaterial>(null!)
  const traces = useMemo(() => Array.from({ length: 15 }, (_, i) => ({ z: -.91 + i * .13, x: -.99 + (i % 4) * .09, tone: i % 3 })), [])
  const balls = useMemo(() => Array.from({ length: 84 }, (_, i) => [((i % 14) - 6.5) * .24, Math.floor(i / 14) * .24 - .6] as const), [])
  useFrame((state, delta) => {
    if (lid.current) {
      const target = selected === 'heat' ? .55 : 1.03
      lid.current.position.y += (target - lid.current.position.y) * (1 - Math.exp(-delta * 3.2))
    }
    if (routeGlow.current) routeGlow.current.emissiveIntensity = selected === 'routing' ? .62 + (Math.sin(state.clock.elapsedTime * 1.5) + 1) * .18 : .12
  })
  const is = (name: string) => selected === name
  return <group position={[0, -.1, 0]} rotation={[-.12, .16, .01]} scale={microscope ? 1.22 : 1}>
    {/* Organic package substrate and its dense perimeter contact field. */}
    <RoundedBox args={[4.05, .27, 3.12]} radius={.16} smoothness={6} position={[0, -.15, 0]}><meshPhysicalMaterial color="#18242b" metalness={.48} roughness={.28} clearcoat={.5} /></RoundedBox>
    <RoundedBox args={[3.82, .055, 2.9]} radius={.12} smoothness={5} position={[0, .015, 0]}><meshPhysicalMaterial color="#bf9b62" metalness={.78} roughness={.25} /></RoundedBox>
    {balls.map(([x, z], i) => <mesh key={`ball-${i}`} position={[x, -.335, z]}><sphereGeometry args={[.052, 12, 8]} /><meshStandardMaterial color="#b8a47d" metalness={.82} roughness={.22} /></mesh>)}
    {/* Copper routing fan-out and peripheral connector fingers. */}
    <group position={[0, .052, 0]}>{traces.map((t, i) => <group key={`trace-${i}`}>
      <mesh position={[0, .012, t.z]}><boxGeometry args={[3.56, .018, .018]} /><meshStandardMaterial color={['#d5a65f','#ba7650','#55c8c3'][t.tone]} metalness={.83} roughness={.24} /></mesh>
      <mesh position={[t.x, .023, t.z]}><boxGeometry args={[.035, .016, .035]} /><meshStandardMaterial color="#d7bc7e" metalness={.8} roughness={.2} /></mesh>
    </group>)}</group>
    <RoundedBox args={[2.18, .12, 1.72]} radius={.1} smoothness={5} position={[0, .115, 0]}><meshPhysicalMaterial color="#293c43" metalness={.55} roughness={.27} clearcoat={.45} /></RoundedBox>
    {/* Fine interposer lanes, via fields, and a softly pulsing signal spine. */}
    <group position={[0, .184, 0]}>{Array.from({ length: 13 }, (_, i) => <mesh key={`lane-${i}`} position={[0, .002, -.69 + i * .115]}><boxGeometry args={[2.04, .012, .012]} /><meshStandardMaterial color={i % 2 ? '#bd8b4e' : '#5f9997'} metalness={.85} roughness={.25} /></mesh>)}
      {Array.from({ length: 12 }, (_, i) => <mesh key={`via-${i}`} position={[-.9 + (i % 6) * .36, .013, Math.floor(i / 6) * 1.12 - .56]}><cylinderGeometry args={[.025,.025,.018,12]}/><meshStandardMaterial color="#e5c786" metalness={.9} roughness={.17}/></mesh>)}
      <mesh position={[0, .024, 0]}><boxGeometry args={[1.72, .012, .022]} /><meshStandardMaterial ref={routeGlow} color="#7bcac5" emissive="#23d2ca" emissiveIntensity={.55} metalness={.5} roughness={.25} /></mesh>
    </group>
    {/* Four individually patterned compute tiles in a silicon reticle. */}
    <group position={[0, .3, 0]}>
      <RoundedBox args={[1.62, .12, 1.36]} radius={.07} smoothness={4}><meshPhysicalMaterial color={is('compute') ? '#3e6468' : '#26383d'} metalness={.5} roughness={.25} emissive={is('compute') ? '#0b302e' : '#000'} clearcoat={.6} /></RoundedBox>
      {[-.38,.38].flatMap((x, xi) => [-.31,.31].map((z, zi) => <group key={`tile-${xi}-${zi}`} position={[x, .077, z]}>
        <RoundedBox args={[.68,.035,.54]} radius={.035} smoothness={3}><meshStandardMaterial color={is('compute') ? '#58c8bd' : '#418b88'} metalness={.52} roughness={.29} emissive="#063f3a" emissiveIntensity={is('compute') ? .45 : .2}/></RoundedBox>
        {Array.from({length: 12},(_,k)=><mesh key={k} position={[(k%4-.5)*.13,.022,(Math.floor(k/4)-1)*.12]}><boxGeometry args={[.075,.012,.07]}/><meshStandardMaterial color={k%3===0?'#d6bb7d':'#91c9c1'} metalness={.5} roughness={.3}/></mesh>)}
      </group>))}
      <mesh position={[0,.095,0]}><boxGeometry args={[.17,.025,.11]}/><meshStandardMaterial color="#d9bd7b" metalness={.84} roughness={.2}/></mesh>
    </group>
    {/* Four exposed high bandwidth memory stacks flanking the compute die. */}
    {[-1,1].flatMap((side) => [-.48,.48].map((z, index) => <group key={`hbm-${side}-${index}`} position={[side*1.38,.29,z]}>
      <RoundedBox args={[.5,.12,.62]} radius={.05} smoothness={4}><meshPhysicalMaterial color={is('memory') ? '#44658b' : '#2b3e55'} metalness={.5} roughness={.27} emissive={is('memory') ? '#102645' : '#050b12'} clearcoat={.4}/></RoundedBox>
      {[0,1,2].map(k=><mesh key={k} position={[0,.071+k*.032,0]}><boxGeometry args={[.44,.018,.55]}/><meshStandardMaterial color={k%2?'#819ab5':'#465f7d'} metalness={.62} roughness={.26}/></mesh>)}
      <mesh position={[0,.137,0]}><boxGeometry args={[.32,.012,.36]}/><meshStandardMaterial color="#b6c7d5" metalness={.5} roughness={.28}/></mesh>
    </group>))}
    {/* Shield frame and floating machined nickel heat spreader. */}
    <group position={[0,.37,0]}>
      {[[0,-.77,2.08,.1],[0,.77,2.08,.1],[-.99,0,.1,1.44],[.99,0,.1,1.44]].map(([x,z,w,d],i)=><mesh key={`seal-${i}`} position={[x,0,z]}><boxGeometry args={[w,.075,d]}/><meshStandardMaterial color={is('heat')?'#aebbc2':'#74838a'} metalness={.8} roughness={.23}/></mesh>)}
    </group>
    <group ref={lid} position={[0,1.03,0]}>
      <RoundedBox args={[2.42,.22,1.98]} radius={.16} smoothness={8}><meshPhysicalMaterial color={is('heat')?'#e2e8eb':'#aebbc2'} metalness={.88} roughness={.2} clearcoat={1} clearcoatRoughness={.12}/></RoundedBox>
      <RoundedBox args={[2.12,.025,1.68]} radius={.13} smoothness={6} position={[0,.124,0]}><meshStandardMaterial color="#d6dde0" metalness={.84} roughness={.18}/></RoundedBox>
      {Array.from({length:9},(_,i)=><mesh key={`fin-${i}`} position={[-.88+i*.22,.153,0]}><boxGeometry args={[.035,.035,1.28]}/><meshStandardMaterial color="#bbc7cb" metalness={.9} roughness={.19}/></mesh>)}
      <mesh position={[0,.144,0]}><boxGeometry args={[.42,.012,.09]}/><meshStandardMaterial color="#70838a" metalness={.8} roughness={.2}/></mesh>
    </group>
    <Html position={[0,1.38,0]} center><div className="scene-tag">SILICONLAB · XPU-01 / PACKAGE EXPLORER</div></Html>
  </group>
}

function Scene({ stage, exploded, microscope, selected }: { stage: number; exploded: boolean; microscope: boolean; selected: string }) {
 return <Canvas camera={{ position: [5.2, 4.3, 6.7], fov: 38 }} dpr={[1, 1.6]} gl={{ antialias: true }}>
   <color attach="background" args={['#0e141a']} /><ambientLight intensity={.62}/><directionalLight position={[3,7,4]} intensity={2.8} color="#f1f7ff"/><directionalLight position={[-4,3,-2]} intensity={1.7} color="#65d9dc"/><pointLight position={[1,3,3]} intensity={12} color="#e4f4ff"/><Environment preset="studio" />
   <Suspense fallback={null}>{stage === 8 ? <Accelerator selected={selected} microscope={microscope}/> : <Wafer stage={stage} exploded={exploded} microscope={microscope}/>}<Sparkles count={28} scale={5} size={.8} speed={.12} color="#b8dbe2"/></Suspense>
   <gridHelper args={[12, 24, '#29333e', '#1a232d']} position={[0,-.48,0]}/><OrbitControls makeDefault enableDamping dampingFactor={.075} minDistance={3.2} maxDistance={14} target={[0,0,0]}/>
 </Canvas>
}

function App() {
 const [stage, setStage] = useState(0), [playing, setPlaying] = useState(false), [exploded, setExploded] = useState(false), [microscope, setMicroscope] = useState(false), [hotspots, setHotspots] = useState(false), [fullscreen, setFullscreen] = useState(false), [part, setPart] = useState('compute')
 useEffect(() => { if (!playing) return; const timer = window.setInterval(() => setStage(s => { if (s >= stages.length - 1) { window.clearInterval(timer); setPlaying(false); return s } return s + 1 }), 2400); return () => window.clearInterval(timer) }, [playing])
 const next = () => { setStage(s => (s + 1) % stages.length); setPlaying(false) }
 const prev = () => { setStage(s => (s + stages.length - 1) % stages.length); setPlaying(false) }
 const togglePlay = () => { if (stage === stages.length - 1 && !playing) setStage(0); setPlaying(!playing) }
 return <main className={fullscreen ? 'app fullscreen' : 'app'}>
  <header className="topbar"><div className="brand"><div className="brand-mark"><Activity size={19}/></div><span>Silicon<span className="brand-light">Lab</span></span></div><div className="top-meta"><span className="live-dot"/> CONCEPTUAL PROCESS SIMULATOR <span className="top-divider"/> v1.0</div><button className="icon-button help" title="About this simulator"><CircleHelp size={18}/></button></header>
  <section className="intro"><div><div className="eyebrow">FROM RAW SILICON TO AI</div><h1>Inside the <em>silicon</em> journey.</h1><p>Follow a wafer through fabrication, then inspect the fictional accelerator it becomes.</p></div><div className="intro-note"><span className="note-icon"><Activity size={16}/></span><span>FABRICATION IS A LOOP<br/><b>Real fabs repeat many steps across layers.</b></span></div></section>
  <section className="workspace">
   <aside className="stage-rail"><div className="panel-head"><span>PROCESS FLOW</span><span className="stage-count">{String(stage+1).padStart(2,'0')} / 09</span></div><div className="stage-list">{stages.map(([name,,tag],i)=><button key={name} onClick={()=>{setStage(i);setPlaying(false)}} className={`stage-item ${i===stage?'active':''} ${i<stage?'done':''}`}><span className="stage-index">{i<stage?'✓':String(i+1).padStart(2,'0')}</span><span className="stage-copy"><b>{name}</b><small>{tag}</small></span>{i===stage&&<span className="active-caret"/>}</button>)}</div><div className="rail-foot"><span className="live-dot"/> CONCEPTUAL · SCALE SIMPLIFIED</div></aside>
   <section className="viewport-panel"><div className="viewport-toolbar"><div className="view-label"><span className="view-pip"/> FABRICATION LAB <span className="slash">/</span> <b>{stages[stage][2]}</b></div><div className="tool-actions"><button className={microscope?'tool active-tool':'tool'} onClick={()=>setMicroscope(!microscope)} title="Toggle microscope scale"><ZoomIn size={15}/><span>{microscope?'MICROSCOPE':'WAFER SCALE'}</span></button><button className={hotspots?'tool active-tool':'tool'} onClick={()=>setHotspots(!hotspots)} title="Toggle equipment hotspots"><Activity size={15}/><span>HOTSPOTS</span></button><button className="tool" onClick={()=>setFullscreen(!fullscreen)} title="Toggle fullscreen"><Expand size={15}/></button></div></div>
    <div className="scene-wrap"><Scene stage={stage} exploded={exploded} microscope={microscope} selected={part}/>{hotspots&&<><button className="hotspot h1" title="Wafer handler"><span/>WAFER HANDLER</button><button className="hotspot h2" title="Process chamber"><span/>PROCESS CHAMBER</button><button className="hotspot h3" title="Chuck"><span/>CHUCK</button></>}<div className="scene-hint"><Camera size={13}/> DRAG TO ORBIT <i/> SCROLL TO ZOOM <i/> RIGHT DRAG TO PAN</div><div className="scene-stamp">{String(stage+1).padStart(2,'0')} <span>/</span> 09</div></div>
    <div className="transport"><button className="transport-icon" onClick={()=>{setStage(0);setPlaying(false)}} title="Restart"><RotateCcw size={16}/></button><button className="transport-icon" onClick={prev} title="Previous stage"><ArrowLeft size={17}/></button><button className="play-button" onClick={togglePlay}>{playing?<Pause size={15} fill="currentColor"/>:<Play size={15} fill="currentColor"/>}<span>{playing?'PAUSE':'PLAY SEQUENCE'}</span></button><button className="transport-icon" onClick={next} title="Next stage"><ArrowRight size={17}/></button><div className="timeline">{stages.map((s,i)=><button key={s[0]} className={i===stage?'tick selected':i<stage?'tick passed':'tick'} onClick={()=>{setStage(i);setPlaying(false)}} title={s[0]}><span/></button>)}</div><span className="progress-text">{Math.round((stage+1)/9*100)}%</span></div>
   </section>
   <aside className="details"><div className="detail-top"><span>PROCESS NOTE</span><span className="detail-num">STEP {String(stage+1).padStart(2,'0')}</span></div><div className="detail-content"><div className="detail-icon">{stage===8?<Cpu size={20}/>:stage===5?<Layers3 size={20}/>:<Box size={20}/>}</div><h2>{stages[stage][0]}</h2><p>{stages[stage][1]}</p>{stage===5&&<button className="outline-action" onClick={()=>setExploded(!exploded)}><Layers3 size={14}/>{exploded?'COLLAPSE LAYERS':'EXPLODE LAYERS'}</button>}{stage===8&&<><div className="part-list">{[['compute','Compute tiles'],['memory','Memory'],['routing','Interconnect'],['heat','Heat spreader']].map(([id,label])=><button key={id} onClick={()=>setPart(id)} className={part===id?'part selected-part':'part'}><span className={`part-dot ${id}`}/>{label}<ArrowRight size={13}/></button>)}</div><div className="part-explain">{part==='compute'?'Parallel processing blocks handle matrix and vector work.':part==='memory'?'Nearby memory keeps data close to the compute tiles.':part==='routing'?'Package interconnect carries power and signals between parts.':'The heat spreader moves heat away from the silicon die.'}</div></>}</div><div className="detail-foot"><span>LEARN BY EXPLORING</span><span>↗ DRAG THE SCENE</span></div></aside>
  </section><footer className="footer"><span><span className="footer-dot"/> EDUCATIONAL MODEL <b>·</b> Geometry, scale, and timing are simplified.</span><span>SILICONLAB <b>·</b> INTERACTIVE SYSTEMS</span></footer>
 </main>
}
export default App
