import React from 'react'
import image1 from '../assets/image1.png'
import Button from './Button'

function Navbar() {
  return (
    <div className='max-w-screen-xl  mx-auto p-3 text-white flex item-center p-4 justify-between border-b-[1px] border-zinc-700'>
      <div className="n-left flex items-center">
      <div className='flex items-center gap-2'>
        <img className="w-3 h-4" src={image1}></img>
        <h2 className='font-medium'>Refokus</h2>
      </div>      
      <div className='links flex gap-14 ml-20'>
        {["Home", "Work", "Culture", "", "News"].map((elem, index) => (
          <a key={index} href="#" className='flex text-sm items-center gap-1'>
            {elem.length === 0 ? (
              <span className='w-[2px] h-5 bg-zinc-800' />
            ) : (
              <>
                {index === 1 && (
                  <span
                    style={{ boxShadow: "0 0 0.45em #00FF19" }}
                    className='inline-block w-1 h-1 bg-green-500 rounded-full'
                  />
                )}
                <span>{elem}</span>
              </>
            )}
          </a>
        ))}
      </div>
      </div>
      <Button></Button>

    </div>
  )
}

export default Navbar
