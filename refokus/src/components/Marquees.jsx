import React from 'react'
import m17 from '../assets/marquee/m17.png'
import m16 from '../assets/marquee/m16.png'
import m15 from '../assets/marquee/m15.png'
import m14 from '../assets/marquee/m14.png'
import m13 from '../assets/marquee/m13.png'
import m12 from '../assets/marquee/m12.png'
import m8 from '../assets/marquee/m8.png'
import m9 from '../assets/marquee/m9.png'
import m18 from '../assets/marquee/m18.png'

import Marquee from './Marquee'


function Marquees() {
    var images = [[m17,m16,m15,m14,m13,m9,m8,m18,m12,m16],[m17,m16,m15,m14,m13,m9,m8,m18,m12,m16]]
  return (
    <div className=' py-10 mt-20 mb-20'>
      {images.map((item,index)=>(
        <Marquee val={item} key={index} direction={index === 0? "left" : "right"}/>
      ))}
    </div>
  )
}

export default Marquees
