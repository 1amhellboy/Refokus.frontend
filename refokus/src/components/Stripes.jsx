import React from 'react'
import Stripe from './Stripe'
import Lavender from '../assets/Lavender.png'
import notion from '../assets/notion.png'
import logo from '../assets/logo.png'
import spotify from '../assets/spotify1.png'
import webflow from '../assets/Webflow.png'
import yahoo from '../assets/yahoo.png'


function Stripes() {
    var data = [
        {image:Lavender,number:2},
        {image:notion,number:11},
        {image:logo,number:42},
        {image:spotify,number:15},
        {image:webflow,number:51},
        {image:yahoo,number:22}
    ]
  return (
    <div className='mt-[100px] flex '>
        {data.map((elem,index)=>(
            <Stripe val={elem} key={index}></Stripe>
        ))}
    </div>
  )
}

export default Stripes
