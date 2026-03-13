import React from 'react'
import image from "./asset/tesfayeLogo.png";
  import Button from './Button';

import { useState } from 'react';
import Story from './Story';
import Products from './Products';
import Benefits from './Benefits';
import Footer from './Footer';
export default function Home() {
   const [hover, setHover] = useState(false);
  return (
    <div>
    <div className='home-container'>
    <div className='home-title' >
      <h1>
Pure Roasted <span>Perfection</span> in Every jar.</h1>
<p>Experience the rich, authentic taste of Tesfaye Peanut Butter. Small-batch roasted, zero additives, just pure energy for your lifestyle.</p>
 <button
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        backgroundColor: hover ? "#8e0000" : "#c62828",
        color: "white",
        padding: "12px 30px",
        borderRadius: "8px",
        border: "none",
        fontSize: "16px",
        cursor: "pointer",
         boxShadow: "0px 5px 15px rgba(0,0,0,0.35)",
        transition: "0.3s"
      }}
    >
      Shop Now
    </button>

    </div>
    <div>
      <img src={image} alt="Tesfaye Peanut Butter" className='home-image'/>
    </div>
   
</div>
<Story/>
<Products/>
<Benefits/>
<Footer/>
    </div>
  )
}
