import {useEffect,useRef} from 'react'
export function Dialog({open,onOpenChange,children}){const ref=useRef(null);useEffect(()=>{const el=ref.current;if(open&&!el.open)el.showModal();else if(!open&&el.open)el.close()},[open]);return <dialog ref={ref} onCancel={()=>onOpenChange(false)} onClose={()=>onOpenChange(false)} className="reward-dialog" onClick={e=>{if(e.target===ref.current)onOpenChange(false)}}><div><button className="button button-secondary" onClick={()=>onOpenChange(false)} aria-label="إغلاق">×</button>{children}</div></dialog>}
export function DialogContent({children,...props}){return <div {...props}>{children}</div>}
export function DialogHeader({children,...props}){return <header {...props}>{children}</header>}
export function DialogTitle({children,...props}){return <h2 {...props}>{children}</h2>}
export function DialogDescription({children,...props}){return <p {...props}>{children}</p>}
