import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React from 'react'
const font_wt = {subtitle:{min:200 , max:800,default:200},title:{min:200 , max:800,default:500}}
const textHover = (container,type)=>{
    if (!container) return ()=> {};
    const letters = container.querySelectorAll('span');
    // console.log("container is ",container," type is ",type);
    // console.log("letters are ",letters);
    const {min,max,default:wt} = font_wt[type]
   // console.log("wt is ",wt,"min is ",min,"max is ",max,"default is ",wt)

    const animateLetter = (letter,wt,duration=0.35)=>{
        return gsap.to(letter,{duration,ease:'power2.out',fontVariationSettings:`"wght" ${wt}`})
    }
    const handleMouseHover = (e)=>{
       // console.log("hovering event ",container.getBoundingClientRect().left)
        const left = container.getBoundingClientRect().left;
       // console.log("left is ",left);
        // const left = container.getBoudingClientRect().left;
        const mouseX = e.clientX - left
        letters.forEach((letter)=>{
            //const {left : l,width : w} = letter.getBoudingClientRect();
            const l = letter.getBoundingClientRect().left;
            const w = letter.getBoundingClientRect().width;
            // console.log("getBoundingClientRect is",letter.getBoundingClientRect(),"l is ",l,"w is ",w);
            const distance = Math.abs(2*mouseX - (l + w));
            const intensity = Math.exp(-(distance**3)/2000);
            animateLetter(letter,2*min + (max - min) * intensity )
        })
    }
    const handlemouseLeave = ()=> letters.forEach((letter)=>animateLetter(letter,wt,0.5))
    container.addEventListener('mousemove',handleMouseHover);
    container.addEventListener('mouseleave',handlemouseLeave);
    return ()=>{
        container.removeEventListener('mousemove',handleMouseHover);
        container.removeEventListener('mouseleave',handlemouseLeave);
        letters.forEach((letter)=>animateLetter(letter,wt,0))
    }
}
const Welcome = () => {
    const titleRef = React.useRef(null)
    const subtitleRef = React.useRef(null)
    useGSAP(()=>{
        const titleCleanUp = textHover(titleRef.current,'title')
        const subtitleCleanUp = textHover(subtitleRef.current,'subtitle')

        return ()=>{
            titleCleanUp()
            subtitleCleanUp()
        }
    },[textHover,titleRef,subtitleRef])
  return (
    <section id='welcome'>
        <p ref={subtitleRef}> {[...('Hey , I am Prashant Bhati! Welcome to my')].map((char,idx)=> (<span className='text-slate-400/90  font-stretch-50% text-4xl font-georama ' key={idx}>{ (char===' ') ? '\u00A0' :char}</span>))}  </p>
        <h1 className='mt-7 ' ref={titleRef}> {[...('Portfolio')].map((char,idx)=> (<span className='text-white px-1 font-bold text-7xl italic font-georama' key={idx}>{ (char===' ') ? '\u00A0' :char}</span>))}  </h1>
        <div className='small-screen'> 
            <p> this PortFolio is Desinged for Destop/Tablets Only </p>

         </div>
    </section>
  )
}

export default Welcome
