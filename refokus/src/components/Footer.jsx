import React from 'react'
import footer from '../assets/footer.png'

function Footer() {
  return (
    <div className='max-w-screen-xl mx-auto mt-[80px] pb-40 '>
        <div className='container flex items-center'>
            <h1 className='text-[150px] font-medium'>refokus.</h1>
            <div className='container-2 flex gap-20 ml-[120px] mr-20'>
                <div className='info-1 text-zinc-600'>
                    <h3 className='mb-7'>Socials</h3>
                    {["Instagram","Twitter","Linkedin"].map((item,index)=><a className='block mt-3 text' key={index}>{item}</a>)}
                    {/* <div className='mt-8'>
                        <h3 className='mb-2'>Instagram</h3>
                        <h3 className='mb-2'>Twitter</h3>
                        <h3>Linkedin</h3>
                    </div> */}
                </div>
                <div className='info-2 '>
                    <h3 className='text-zinc-600 mb-7'>Sitemap</h3>
                    {["Home","Work","Career","Contact"].map((item,index)=><a className='block mt-3 text-zinc-300' key={index}>{item}</a>)}
                    {/* <div className='mt-8 text-zinc-300'>
                        <h3 className='mb-2'>Home</h3>
                        <h3 className='mb-2'>Work</h3>
                        <h3 className='mb-2'>Career</h3>
                        <h3 className='mb-2'>Contact</h3>
                    </div> */}
                </div>            
            </div>
            <div className='container-3 ml-[50px] '>
                <p className='text-right ml-8 font-semibold'>Refokus is a pioneering digital<br></br> agency driven by design and<br></br> empowered by technology.</p>
                <span className='bg-blue-600 px-3 py-2 mt-9 text-xs ml-32 font-medium flex flex-row gap-4 items-center min-w-40'>
                    <div>
                        <img src={footer} className='w-3'></img>
                    </div>
                    <h4>Enterprise Partner </h4>
                    
                </span>
                {/* <button className='bg-blue-600 px-3 py-2 mt-9 text-xs ml-32 font-medium flex flex-row'><img src={footer} className='w-3'></img>Enterprise Partner</button> */}
            </div>
        </div>
    </div>
  )
}

export default Footer
