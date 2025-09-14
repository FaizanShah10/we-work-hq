import React from 'react'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Services from './pages/Services'
import HowitWorks from './pages/HowitWorks'
import ResultAndCaseStudies from './pages/ResultAndCaseStudies'
import WhoWeWorkWith from './pages/WhoWeWorkWith'
import Audit from './pages/Audit'

const App = () => {
  return (
    <>
    <BrowserRouter>
      <Navbar/>
      <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/services' element={<Services/>}/>
      <Route path='/how-it-works' element={<HowitWorks/>}/>
      <Route path='/resuls-and-case-studies' element={<ResultAndCaseStudies/>}/>
      <Route path='/who-we-work-with' element={<WhoWeWorkWith/>}/>
      <Route path='/audit' element={<Audit/>}/>
      
      </Routes>
    </BrowserRouter>
      {/* <Footer/> */}
    </>
  )
}

export default App