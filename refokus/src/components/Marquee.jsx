import React from 'react'
import { motion } from 'framer-motion'

function Marquee({val,direction}) {
  return (
    <div className='flex gap-[40px] p-3 overflow-hidden mt-5'>
      <motion.div initial={{x:direction === 'left' ? '0' : '-100%'}} animate={{x:direction === 'left' ? '-100%' : '0'}} transition={{ease:'linear',duration:25,repeat:Infinity}} className='w-25 h-7 flex flex-shrink-0 gap-[40px]'>
        {val.map((img,index)=><img  src={img} key={index} className=''></img>)}
      </motion.div>
      <motion.div initial={{x:direction === 'left' ? '0' : '-100%'}} animate={{x:direction === 'left' ? '-100%' : '0'}} transition={{ease:'linear',duration:25, repeat:Infinity}} className='w-25 h-7 flex flex-shrink-0 gap-[40px]'>
        {val.map((img,index)=><img  src={img} key={index} className=''></img>)}
      </motion.div>
      {/* {val.map((img,index)=><img className='w-25 h-7' src={img} key={index}></img>)} */}
    </div>
  )
}

export default Marquee
