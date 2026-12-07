import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { Header, Footer } from './components/laib/Layout'
import Home from './pages/Home'
import { MoveScreen } from './components/laib/MoveScreen'
import { ClassroomScreen } from './components/laib/ClassroomScreen'
import { ExploreScreen } from './components/laib/ExploreScreen'

import { AboutView } from './components/laib/about/AboutView'
import { FutureVisionView } from './components/laib/vision/FutureVisionView'
export default function App() {
 return <BrowserRouter><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/move" element={<MoveScreen/>}/><Route path="/classroom" element={<ClassroomScreen/>}/><Route path="/explore" element={<ExploreScreen/>}/><Route path="/about" element={<main className="page-width py-12"><AboutView/></main>}/><Route path="/future" element={<main className="page-width py-12"><FutureVisionView/></main>}/><Route path="*" element={<main className="page-width path-page"><h1>الصفحة غير موجودة</h1><Link to="/">العودة للرئيسية</Link></main>}/></Routes><Footer/></BrowserRouter>
}
