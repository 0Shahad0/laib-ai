import {FeedbackLink} from './Feedback';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpLeft, Menu, X, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useRewards } from './Rewards';
import { Brand } from './Artwork';
export function Header() {
 const {points}=useRewards(); const [open,setOpen] = useState(false); const hydrated = true;
 return <header className="site-header"><div className="header-inner"><Link to="/" aria-label="LA’IB AI الرئيسية"><Brand/></Link><nav className={open ? 'nav-links nav-open' : 'nav-links'} aria-label="التنقل الرئيسي"><NavLink to="/" end onClick={()=>setOpen(false)}>الرئيسية</NavLink><Link to="/move" onClick={()=>setOpen(false)}><span className="nav-dot move-dot"/>LA’IB Move</Link><Link to="/classroom" onClick={()=>setOpen(false)}><span className="nav-dot class-dot"/>LA’IB Classroom</Link><Link to="/explore" onClick={()=>setOpen(false)}><span className="nav-dot explore-dot"/>LA’IB Explore</Link><Link to="/together" onClick={()=>setOpen(false)}><span className="nav-dot together-dot"/>LA’IB Together</Link><NavLink to="/about" onClick={()=>setOpen(false)}>عن لَعِب</NavLink><NavLink to="/future" onClick={()=>setOpen(false)}>المستقبل</NavLink><NavLink to="/support" onClick={()=>setOpen(false)}>خدمة العملاء</NavLink></nav><Link to="/rewards" className="laib-points-link" onClick={()=>setOpen(false)} aria-label={`المكافآت: ${points} نقطة`}>✦ {points} نقطة</Link><a className="button button-primary header-cta" href="/#experiences">ابدأ تجربتك <ArrowUpLeft size={17}/></a>{hydrated && <button className="menu-button" aria-expanded={open} aria-label={open?'إغلاق القائمة':'فتح القائمة'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>}</div></header>;
}
export function Footer(){return <footer className="site-footer"><div><Brand small/><p>كل لحظة، فرصة لتجربة جديدة.</p></div><span className="footer-note"><Sparkles size={15}/> صُنع بشغف، لتجارب تستحق أن تُعاش.</span><Link to="/support">خدمة العملاء</Link><FeedbackLink/><span dir="ltr">© 2026 LA’IB AI</span></footer>}
export function RouteHeading({eyebrow,title,description,tone='move'}:{eyebrow:string;title:string;description:string;tone?:string}){return <div className={`route-heading tone-${tone}`}><span className="eyebrow" dir="ltr"><span className="status-dot"/>{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>}
export function DemoLabel(){return <span className="demo-label"><Sparkles size={13}/> تجربة توضيحية · محتوى تجريبي</span>}
