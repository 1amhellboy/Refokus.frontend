import {React, useState} from 'react'
import {useScroll,motion, useMotionValueEvent} from 'framer-motion'

function Work() {

    const {scrollY,scrollYProgress} = useScroll()


    const [images,setImages] = useState([
        {url:"https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/67b4a7b8633ad1695a1091c9_Cula-thumbnail_B-4_3.webp",top:"40%",left:"47%",isActive:false},
        {url:"https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/67ac955ccc4d14e4e387f64f_Lavender-thumbnail_B-4_3.webp",top:"45%",left:"52%",isActive:false},
        {url:"https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/6697d713cb10965e8dbdee18_YIR%202021%20-%204%203.webp",top:"52%",left:"45%",isActive:false},
        {url:"https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/67ac977131a3e7e657eb8d96_LayoutLand-thumbnail_B-4_3.webp",top:"43%",left:"52%",isActive:false},
        // {url:"https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/67ac9580ad43e0c779cc9346_BrightwaveV1-thumbnail_B-4_3.webp",top:"51%",left:"45%",isActive:false},
        {url:"https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/67ac9777beb31afce6bc2a08_Intenseye-thumbnail_B-4_3.webp",top:"56%",left:"53%",isActive:false},

    ])

    scrollYProgress.on("change",(data)=>{
        function imagesShow(arr){
            setImages(prev=>(
                prev.map((item,index)=>(
                    arr.indexOf(index) === -1 ? (
                        {...item, isActive:false}
                    ) : (
                        {...item,isActive:true}
                    )
                ))
            ))
        }

        switch(Math.floor(100*data)){
            case 0:
                imagesShow([]);
            break;
            case 1:
                imagesShow([0]);
            break;
            case 2:
                imagesShow([0,1]);
            break;   
            case 3:
                imagesShow([0,1,2]);
            break;
            case 4:
                imagesShow([0,1,2,3]);
            break;  
            case 8:
                imagesShow([0,1,2,3,4]);
            break;
            case 10:
                imagesShow([0,1,2,3,4,5]);
            break;                                           
        }
    })

  return (
    <div className='w-full'>
        <div className='relative max-w-screen-xl mx-auto  text-center'>
            <h1 className='text-[30vw] text-white font-medium select-none leading-none'>work</h1>
            <div className=' absolute w-full h-full top-0 '>
                {images.map((elem,index)=>(elem.isActive && <img className='w-[230px] absolute rounded-lg -translate-x-[50%] -translate-y-[50%]' src={elem.url} key={index} style={{top:elem.top, left:elem.left}}></img> ))}
            </div>
        </div>

    </div>
  )
}

export default Work
