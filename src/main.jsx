 
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { createRoot } from 'react-dom/client'

import './App.css'
import Contact from './pages/Contact'
import Home from './pages/Home'
import About from './pages/About'
import Jobs from "./pages/Jobs";
import SingleJob from "./pages/SingleJob";

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/about" element={<About />} />
      <Route path="/jobs" element={<Jobs />} />
      <Route path="/jobs/:specialUniqeId" element={<SingleJob />} />
    </Routes>
  </BrowserRouter>
)
