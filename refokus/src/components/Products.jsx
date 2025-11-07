import React, { useState } from 'react'
import Product from './Product'
import { motion } from 'framer-motion'

function Products() {

  var products = [
    {title:"Arqitel",description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium quis et necessitatibus ea explicabo quo, illum accusantium, nobis id, odio suscipit. Autem optio earum libero dolorum ipsa nisi qui fuga.",live: true, case: false},
    {title:"TTR",description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium quis et necessitatibus ea explicabo quo, illum accusantium, nobis id, odio suscipit. Autem optio earum libero dolorum ipsa nisi qui fuga.",live: true, case: false},
    {title:"YIR2022",description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium quis et necessitatibus ea explicabo quo, illum accusantium, nobis id, odio suscipit. Autem optio earum libero dolorum ipsa nisi qui fuga.",live: true, case: false},
    {title:"Bright",description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium quis et necessitatibus ea explicabo quo, illum accusantium, nobis id, odio suscipit. Autem optio earum libero dolorum ipsa nisi qui fuga.",live: true, case: true},
    {title:"Cula",description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium quis et necessitatibus ea explicabo quo, illum accusantium, nobis id, odio suscipit. Autem optio earum libero dolorum ipsa nisi qui fuga.",live: true, case: false},

  ]

  const [pos,setPos] = useState(0);

  const slideWindow = (val) =>{
    setPos(val*23)
  }


  return (
    <div className='w-full mt-32 relative'>
      {products.map((elem,index)=>(
        <Product val={elem} key={index} index={index} slideWindow={slideWindow}></Product>
      ))}
      <div className='w-full h-full pointer-events-none absolute top-0'>
          <motion.div initial={{ y: pos + 'rem' }} animate={{ y: pos + 'rem' }} className='window w-[23rem] h-[23rem] absolute left-[32%] overflow-hidden rounded-full'>
            <motion.div animate={{ y: -pos + 'rem' }} className='w-full h-full'><img className='w-full h-full object-cover' src='https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/67ac9580ad43e0c779cc9346_BrightwaveV1-thumbnail_B-4_3.webp'></img></motion.div>
            <motion.div animate={{ y: -pos + 'rem' }} className='w-full h-full'><img className='w-full h-full object-cover' src='https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/67ac9580ad43e0c779cc9346_BrightwaveV1-thumbnail_B-4_3.webp'></img></motion.div>
            <motion.div animate={{ y: -pos + 'rem' }} className='w-full h-full'><img className='w-full h-full object-cover' src='https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/67ac9580ad43e0c779cc9346_BrightwaveV1-thumbnail_B-4_3.webp'></img></motion.div>
            <motion.div animate={{ y: -pos + 'rem' }} className='w-full h-full'><img className='w-full h-full object-cover' src='https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/67ac9580ad43e0c779cc9346_BrightwaveV1-thumbnail_B-4_3.webp'></img></motion.div>
            <motion.div animate={{ y: -pos + 'rem' }} className='w-full h-full'><img className='w-full h-full object-cover' src='https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/67ac9580ad43e0c779cc9346_BrightwaveV1-thumbnail_B-4_3.webp'></img></motion.div>
            <motion.div animate={{ y: -pos + 'rem' }} className='w-full h-full'><img className='w-full h-full object-cover' src='https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/67ac9777beb31afce6bc2a08_Intenseye-thumbnail_B-4_3.webp'></img></motion.div>
          </motion.div>
      </div>
    </div>
  )
}

export default Products
