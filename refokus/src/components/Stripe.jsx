import React from 'react'

function Stripe({val}) {
  return (
    <div className='text-white w-72 py-2 px-4 border-t-[1px] border-b-[1px] border-r-[1px] border-zinc-600 flex justify-between items-center'>
      <img className='w-[120px]' src={val.image}></img>
      <h4>{val.number}</h4>
    </div>
  )
}

export default Stripe
