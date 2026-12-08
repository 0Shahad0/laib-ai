import {Component,lazy,Suspense} from 'react';
const TogetherScreen=lazy(()=>import('./components/laib/TogetherScreen').then(m=>({default:m.TogetherScreen})));const SupportScreen=lazy(()=>import('./components/laib/SupportScreen').then(m=>({default:m.SupportScreen})));
class PageBoundary extends Component{constructor(props){super(props);this.state={error:false}}static getDerivedStateFromError(){return {error:true}}componentDidCatch(error){console.error('LAIB page error',error)}render(){return this.state.error?<main className="page-width path-page"><h2>تعذّر فتح الصفحة</h2><p>حاول تحديث الصفحة أو العودة للرئيسية.</p><a className="button button-primary" href="/">الرئيسية</a></main>:this.props.children}}function NewPage({children}){return <PageBoundary><Suspense fallback={<main className="page-width path-page">جارٍ تحميل الصفحة…</main>}>{children}</Suspense></PageBoundary>}
import './components/laib/together-support.css';
import { LaibAssistant } from './components/laib/assistant/LaibAssistant'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { Header, Footer } from './components/laib/Layout'
import Home from './pages/Home'
import { MoveScreen } from './components/laib/MoveScreen'
import { ClassroomScreen } from './components/laib/ClassroomScreen'
import { ExploreScreen } from './components/laib/ExploreScreen'

import { AboutView } from './components/laib/about/AboutView'
import { FutureVisionView } from './components/laib/vision/FutureVisionView'
import { RewardsProvider,useRewards } from './components/laib/Rewards'
import { RewardsView } from './components/laib/rewards/RewardsView'
import { TeamView } from './components/laib/team/TeamView'
function RewardsPage(){const {points}=useRewards();return <main className="page-width py-12"><RewardsView points={points}/></main>}
export default function App() {
 return <BrowserRouter><RewardsProvider><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/move" element={<MoveScreen/>}/><Route path="/classroom" element={<ClassroomScreen/>}/><Route path="/explore" element={<ExploreScreen/>}/><Route path="/together" element={<NewPage key="together"><TogetherScreen/></NewPage>}/><Route path="/support" element={<NewPage key="support"><SupportScreen/></NewPage>}/><Route path="/about" element={<main className="page-width py-12"><AboutView/></main>}/><Route path="/future" element={<main className="page-width py-12"><FutureVisionView/></main>}/><Route path="/rewards" element={<RewardsPage/>}/><Route path="/team" element={<main className="page-width py-12"><TeamView/></main>}/><Route path="*" element={<main className="page-width path-page"><h1>الصفحة غير موجودة</h1><Link to="/">العودة للرئيسية</Link></main>}/></Routes><Footer/><LaibAssistant/></RewardsProvider></BrowserRouter>
}
