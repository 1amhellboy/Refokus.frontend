import React from 'react'
import Card from './Card'

function Cards() {
  return (
    <div className='max-w-screen-xl mx-auto flex gap-3 py-10'>
      <Card width={"basis-1/3"} color={"bg-zinc-800"} hover={""} text={"text-zinc-500 "} start={false} para={true}/>
      <Card width={"basis-2/3"} color={"bg-[#7542ff]"} hover={"hover:bg-white hover:text-black "} text={"text-white"} start={true} para={false}/>
    </div>
  )
}

export default Cards
