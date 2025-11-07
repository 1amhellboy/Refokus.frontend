import React from 'react'
import Button from './Button'

function product({val,slideWindow,index}) {
  return (
    <div className='text-white w-full py-[70px] h-[23rem]'>
      <div onMouseEnter={()=>{slideWindow(index)}} className='mx-auto max-w-screen-xl flex justify-between items-center'>
        <h1 className='text-6xl font-medium'>{val.title}</h1>
        <div className='w-1/3'>
          <p className='mb-5'>{val.description}</p>
          <div className='flex gap-4'>
          <Button></Button>
          {val.case === true && <Button data="Case Study"></Button>}
          </div>
        </div>
      </div>

    </div>
  )
}

export default product
