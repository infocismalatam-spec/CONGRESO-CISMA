import {useEffect} from 'react'
import {HashRouter, Routes, Route, Navigate, useLocation} from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Inicio from './pages/Inicio.jsx'
import Congreso from './pages/Congreso.jsx'
const Top = () => { const {pathname} = useLocation(); useEffect(() => { window.scrollTo(0, 0) }, [pathname]); return null }
export default () => (
  <HashRouter><Top/><Header/>
    <Routes>
      <Route path="/" element={<Inicio/>}/>
      <Route path="/congreso/:anio" element={<Congreso/>}/>
      <Route path="*" element={<Navigate to="/"/>}/>
    </Routes>
    <Footer/>
  </HashRouter>)
