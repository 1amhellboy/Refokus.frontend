import React from 'react'
import { IoIosArrowRoundForward } from "react-icons/io";
import {motion} from 'framer-motion'

function Card({width,color,start,para,hover,text}) {
  return (
    <motion.div whileHover={{padding:'25px'}} className={`${color} p-3 rounded-md ${width} ${hover} min-h-[50vh] flex flex-col justify-between`}>
        <div className='w-full'>
            <div className='w-full flex items-center justify-between'>
                <h3>one heading</h3>
                <IoIosArrowRoundForward />
            </div>
            <h1 className='mt-7 font-medium text-3xl'>Whatever heading.</h1>
        </div>
        <div className='down w-full '>
          {start === true ? (
            <>
            <h1 className='text-6xl font-medium tracking-tight leading-none py-2 tracking-tighter'>start a project</h1>
            <button className='rounded-full py-2 px-3 border-[1px] mt-2 border-zinc-600 '>Contact us</button>
            </>
          ) : null}
          {para === true ? (
            <p className={`text-sm ${text} font-medium`}>Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
          ) : null}
        </div>
    </motion.div>
  )
}

export default Card
