import { BrainCircuit, MoveUpRight, Sparkles, Orbit, Compass, UsersRound, Zap, Star } from 'lucide-react';

export function Brand({ small = false }: { small?: boolean }) {
  return <span className={`brand ${small ? 'brand-small' : ''}`} dir="ltr"><span className="brand-mark">لَعِب<span className="brand-dot" /></span><span className="brand-name">LA’IB <b>AI</b></span></span>;
}
export function AtomArt() {
  return <div className="atom-art" aria-hidden="true"><div className="atom-ring ring-one"/><div className="atom-ring ring-two"/><div className="atom-ring ring-three"/><span className="atom-core">O</span><span className="atom-small atom-h1">H</span><span className="atom-small atom-h2">H</span><span className="art-spark">✦</span></div>;
}
export function BallArt() {
  return <div className="ball-art" aria-hidden="true"><div className="pitch-grid"/><svg viewBox="0 0 180 180"><defs><radialGradient id="ball-shade"><stop offset="0" stopColor="var(--foreground)"/><stop offset="1" stopColor="var(--slate)"/></radialGradient></defs><circle cx="90" cy="90" r="64" fill="url(#ball-shade)"/><path d="M90 60 118 79 107 112 73 112 62 79Z M41 57 54 32 78 28 75 47Z M123 40 140 58 139 80 119 64Z M143 105 139 132 118 145 117 123Z M61 143 38 123 37 99 59 111Z" fill="var(--background)"/><path d="M90 60 75 47M118 79 139 80M107 112 117 123M73 112 61 143M62 79 41 57" stroke="var(--background)" strokeWidth="3"/></svg><span className="ball-arrow"><MoveUpRight size={30}/></span></div>;
}
export function ChestArt({ opened = false }: { opened?: boolean }) {
  return <div className={`chest-scene ${opened ? 'opened' : ''}`} aria-hidden="true"><span className="chest-aura"/><div className="chest-3d"><div className="chest-lid"><i/><i/></div><div className="chest-front"><i/><i/><span className="chest-lock">✦</span></div><div className="chest-side"/></div><span className="chest-spark s1">✦</span><span className="chest-spark s2">✧</span><span className="chest-spark s3">✦</span></div>;
}
export function EngineArt() {
  return <div className="engine-art" aria-label="محرك تجربة واحد يربط الحركة والتعلّم والاستكشاف"><div className="orbit-line orbit-outer"/><div className="orbit-line orbit-inner"/><div className="engine-floor"/><div className="engine-center"><div className="engine-cube"><BrainCircuit size={55} strokeWidth={1.3}/><span>LA’IB ENGINE</span></div><div className="engine-platform"/></div><div className="world-tag world-move"><span className="world-icon"><Orbit/></span><div dir="ltr">LA’IB Move<small dir="rtl">حرّك يومك</small></div><span className="world-status"/></div><div className="world-tag world-class"><span className="world-icon"><Sparkles/></span><div dir="ltr">LA’IB Classroom<small dir="rtl">تعلّم بالتجربة</small></div><span className="world-status"/></div><div className="world-tag world-explore"><span className="world-icon"><Compass/></span><div dir="ltr">LA’IB Explore<small dir="rtl">اكتشف الحكاية</small></div><span className="world-status"/></div><span className="art-coordinate coord-one">01 / EXPERIENCE ENGINE</span><span className="art-coordinate coord-two">ONE ENGINE. INFINITE POSSIBILITIES.</span><span className="engine-spark">✦</span></div>;
}

export function TogetherArt() {
  return <div className="together-art" aria-hidden="true"><div className="together-art-ring"/><span className="together-art-main"><UsersRound/></span><span className="together-art-mini mini-one"><Zap/></span><span className="together-art-mini mini-two"><Star/></span><span className="together-art-spark">✦</span></div>;
}
