import React from 'react'
import { IoIosReturnRight } from "react-icons/io";

function Button({data='Get Started'}) {
  return (
    <div className='min-w-40 max-w-40 px-3 py-2 bg-zinc-100 text-black rounded-full flex gap-3 items-center justify-between'>
        <span className='text-sm font-medium'>{data}</span>
        <IoIosReturnRight/>
    </div>
  )
}

export default Button
