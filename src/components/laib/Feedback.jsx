import {MessageSquareHeart,ArrowUpLeft} from 'lucide-react'
const FORM_URL='https://docs.google.com/forms/d/e/1FAIpQLScmLCBSX1hNrmi6I36bW6vfku82mNFA3dCJIzxC0QRE2bHu3g/viewform'
export function FeedbackLink({label='شاركنا رأيك',className='',source='general'}){return <a className={'laib-feedback-link '+className} href={FORM_URL} target="_blank" rel="noopener noreferrer" aria-label={label+' (يفتح نموذج التقييم في نافذة جديدة)'}><MessageSquareHeart size={18}/><span>{label}</span><ArrowUpLeft size={14}/></a>}
export function ExperienceFeedback(){return <div className="laib-feedback-invite"><strong>رأيك يصنع الفرق.</strong><FeedbackLink label="قيّم تجربتك"/></div>}
