import React from 'react'
import { useState,useEffect } from 'react';
import { BrowserRouter, Routes, Route,Link } from "react-router-dom";
import Home from './components/Home';
import Products from './components/Products';
import Story from './components/Story';
import Benefits from './components/Benefits';
import Contact from './components/Contact';
import logo from "./components/asset/tesf-log.png";
import Footer from './components/Footer';

export default function App() {
   const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div>
    <div>
      <BrowserRouter>
      <nav className={scrolled ? "navbar scrolled" : "navbar"}>
  <img src={logo} className='logo' alt="logo" />

  <div className='navlinks'>
    <Link to='/'>Home</Link>
    <Link to='/products'>Products</Link>
    <Link to='/story'>Our Story</Link>
    <Link to='/benefits'>Benefits</Link>
    <Link to='/contact'>Contact</Link>
  </div>
</nav>
         <Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/products" element={<Products/>}/>
  <Route path="/story" element={<Story/>}/>
  <Route path="/benefits" element={<Benefits/>}/>
  <Route path="/contact" element={<Contact/>}/>
</Routes>
          
      </BrowserRouter>
    
    </div>
   
    </div>
  )
}
