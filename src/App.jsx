import {TogetherScreen} from './components/laib/TogetherScreen';import {SupportScreen} from './components/laib/SupportScreen';import './components/laib/together-support.css';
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
 return <BrowserRouter><RewardsProvider><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/move" element={<MoveScreen/>}/><Route path="/classroom" element={<ClassroomScreen/>}/><Route path="/explore" element={<ExploreScreen/>}/><Route path="/together" element={<TogetherScreen/>}/><Route path="/support" element={<SupportScreen/>}/><Route path="/about" element={<main className="page-width py-12"><AboutView/></main>}/><Route path="/future" element={<main className="page-width py-12"><FutureVisionView/></main>}/><Route path="/rewards" element={<RewardsPage/>}/><Route path="/team" element={<main className="page-width py-12"><TeamView/></main>}/><Route path="*" element={<main className="page-width path-page"><h1>الصفحة غير موجودة</h1><Link to="/">العودة للرئيسية</Link></main>}/></Routes><Footer/><LaibAssistant/></RewardsProvider></BrowserRouter>
}
