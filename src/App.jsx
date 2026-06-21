import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './components/pages/home/Home'
import About from './components/pages/about/About'
import Services from './components/pages/services/Services' 
import Contact from './components/pages/contact/Contact' 
import Navbar from './components/navbar/Navbar'
import Footer from './components/footer/footer'

const App = () => {
  return (
    <>
    
   <BrowserRouter>
   <Navbar/>
   <Routes>

    <Route path='/' element={<Home/>} />
    <Route path="/about" element = {<About/>}/>
    <Route path="/service" element = {<Services/>}/>
    <Route path="/contact" element = {<Contact/>}/>

   </Routes>
   <Footer/>
   
   </BrowserRouter>
    
    
    
    </>
  )
}

export default App

