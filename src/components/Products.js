import React from 'react'
import one from "./asset/1kg.avif";
import half from "./asset/500gm.avif";
import selit from "./asset/selit1.png";
import selitt from "./asset/selit2.png";
import Footer from './Footer';

export default function Products() {
  const products=[{id:1,image:one,title:"Tesfaye Beanut Butter 1kg"}
    ,{id:2,image:half,title:"Tesfaye peanut butter 500gm"},
    {id:3,image:selit,title:"Tesfaye Tahini Sesame seed Paste 1kg"},
   {id:4,image:selitt,title:"Tesfaye Tahini Sesame seed Paste 500gm"}]
  return (
    <div className='products-container'>
      <div >
       <h1>Our Signature Collection</h1>
       <p>Each jar of Tesfaye peanut butter is crafted with precision, using only the finest ethically sourced peanuts.</p>
    </div>
    <div className='products'>
      <div className='box'>
        {products.map((product)=>(
  <div key={product.id} className='product'>
    <img src={product.image} />
    <h3 className='title'>{product.title}</h3>
    
    <button className='buy-btn'>Buy Now</button>
  </div>
))}
      </div>
    </div>
   
    </div>
  )
}
