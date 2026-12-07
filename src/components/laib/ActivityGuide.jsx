import './ActivityGuide.css'

const instructions = {
 feet: ['ثبّت مقدمة القدم على الأرض', 'ارفع الكعبين برفق ثم اخفضهما'],
 shoulders: ['أبقِ الرأس والرقبة في وضع مريح', 'ارفع الكتفين برفق ثم أرخِهما'],
 stand: ['ثبّت قدميك أمام كرسي ثابت', 'قف ببطء ثم عد للجلوس بتحكم'],
 stretch: ['اجلس باستقامة مريحة', 'مدّ الذراعين للأمام ثم أرخِهما'],
}

export default function ActivityGuide({ kind, paused }) {
 const steps = instructions[kind] || instructions.feet
 return <figure className={'exercise-guide guide-'+kind+(paused?' guide-paused':'')} aria-label={steps.join('، ')}>
 <div className="guide-heading"><span className="guide-live-dot"/> {paused?'العرض متوقف':'عرض إرشادي متكرر'} <span>اتبع الحركة بوتيرتك</span></div>
 <svg viewBox="0 0 360 230" role="img" aria-label={steps.join('، ')}>
 <defs><pattern id="guide-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#aab5c5" strokeOpacity=".06"/></pattern></defs>
 <rect width="360" height="230" fill="url(#guide-grid)"/>
 <path d="M36 206H324" stroke="#637083" strokeWidth="2"/>
 <ellipse cx="180" cy="207" rx="82" ry="7" fill="#000" opacity=".22"/>
 <g stroke="#758398" strokeWidth="7" strokeLinecap="round" fill="none"><path d="M115 84V147H180M123 148L116 204M171 148L181 204"/><path d="M111 87H119" strokeWidth="18"/></g>
 {kind==='stand'?<g className="guide-stand-person">
 <g className="guide-stand-upper"><circle cx="154" cy="48" r="18" fill="#e9edfa"/><path d="M153 70L149 133" stroke="#c4f82a" strokeWidth="22" strokeLinecap="round"/><path d="M151 83L181 110L216 111" className="guide-limb"/><circle cx="217" cy="111" r="6" fill="#e9edfa"/></g>
 <path className="guide-stand-leg guide-limb" d="M149 133L202 145L209 199"/><path d="M209 199H233" className="guide-limb"/>
 </g>:<>
 <circle cx="152" cy="49" r="18" fill="#e9edfa"/>
 <path d="M152 72L150 134" stroke="#c4f82a" strokeWidth="23" strokeLinecap="round"/>
 <g className={kind==='shoulders'?'guide-shrug':''}>
 <path d="M151 84L177 88" className="guide-limb"/>
 {kind==='stretch'?<g className="guide-reach"><path d="M172 88L201 112L230 128" className="guide-limb"/><circle cx="230" cy="128" r="6" fill="#e9edfa"/></g>:<path d="M175 89L178 122L202 136" className="guide-limb"/>}
 </g>
 <path d="M150 134L203 144L209 190" className="guide-limb"/>
 <g className={kind==='feet'?'guide-heel':''}><path d="M209 190L211 201L238 201" className="guide-limb"/></g>
 </>}
 {kind==='feet'&&<path d="M190 200V178m-5 5 5-6 5 6" className="guide-arrow"/>}
 {kind==='shoulders'&&<path d="M202 100V76m-5 5 5-6 5 6" className="guide-arrow"/>}
 {kind==='stand'&&<path d="M257 145V80m-5 5 5-6 5 6" className="guide-arrow"/>}
 {kind==='stretch'&&<path d="M238 75H269m-5-5 6 5-6 5" className="guide-arrow"/>}
 </svg>
 <figcaption>{steps.map((step,i)=><span key={step}><b>{i+1}</b>{step}</span>)}</figcaption>
 </figure>
}
