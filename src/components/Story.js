import React from 'react'
import first from "./asset/as1.webp";
import second from "./asset/as2.webp";
import Footer from './Footer';
export default function Story() {
  return (
    <div>
    <div className='story'>
      <div >
       <h1>Our Heritage, Your Health</h1>
       <p>Founded by Tesfaye, our company began with a simple belief: peanut butter should be exactly that – 
        peanuts and butter-like smoothness, nothing more.</p>
        <p>We slow-roast our peanuts in small batches to preserve their natural oils and intense aroma. 
          It's a tradition of quality that you can taste in every spoonful.</p>
          <p className='years'><span className='year'>10+</span>
Years of perfecting the perfect roast for our community.</p>
</div>
<div className='gallery'>
  <img src={first} className='img-1'></img>
  <img src={second} className='img-2'></img>
</div>

    </div>
   
    </div>
  )
}
