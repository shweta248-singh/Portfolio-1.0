
import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Portfolio from './components/Portfolio'

import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Qualification from './components/Qualification'
import Skill from './components/Skill'
import Certificate from './components/Certificate'
import Contact from './components/Contact'
import Service from './components/Service'
import Footer from './components/Footer'
import Project from './components/Project'


function App() {

  

  return (
    <>
    
      <BrowserRouter>
        <Navbar />
        
        
        <Routes>
          <Route path="/" element={<h3><Portfolio /></h3>} />
          <Route path="/home" element={<h3><Home /></h3>} />
          <Route path="/about" element={<h3><About /></h3>} />
          <Route path="/qualification" element={<h3><Qualification /> </h3>} />
          <Route path="/skills" element={<h3><Skill /></h3>} />
          <Route path="/project" element={<h3><Project /></h3>} />
          <Route path="/service" element={<h3><Service /></h3>} />
          <Route path="/certificate" element={<h3><Certificate /></h3>} />
          <Route path="/contact" element={<h3><Contact /></h3>} />
           
          
         
        </Routes>
         <Footer/>
        
      </BrowserRouter>


    </>
  )
}

export default App
