import React from 'react'
import './NewsLetter.css'

export const NewsLetter = () => {
  return (
    <div className='newsletter'>
      <h1>Get Exclusive Offer On Your Email</h1>
      <p>Subscribe to our newsletter and stay Updated</p>
      <div>
        <input type="Email" placeholder='Your Email id'/>
        <button>Subscribe</button>
      </div>
    </div>
  )
}

