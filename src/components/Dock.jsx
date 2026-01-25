import { useGSAP } from '@gsap/react'
import { dockApps } from '../constant/index.js'
import React from 'react'
import { Tooltip } from 'react-tooltip'
import gsap from 'gsap'
import useWindowStore from '../store/window.js'
const Dock = () => {
  const {openWindow,closeWindow,windows} = useWindowStore();
  const dockRef = React.useRef(null)
  useGSAP(()=>{
    const dock = dockRef.current;
    if (!dock) return;
    const icons = document.querySelectorAll('.dock-icon');
    const animateIcon = (mousX)=>{
      const {left} = dock.getBoundingClientRect();         // left of the dock 
      icons.forEach((icon)=> {
        const {left : l,width : w} = icon.getBoundingClientRect();    // left and width of the icons
        const center = l - left + w/2;                 // center of icon
        const distance = Math.abs(mousX - center);    // distance of mouse from center if icon
        const intensity = Math.exp(-(distance**2)/1500);
        gsap.to(icon,{scale:1+0.25*intensity,ease:'power2.out',y:-15*intensity,duration:0.5})
      })
    }
    const handlemouseMove = (e)=>{
      const {left} = dock.getBoundingClientRect();
      animateIcon(e.clientX - left)
    }
    const resetIcon = ()=>{
      icons.forEach((icon)=>gsap.to(icon,{scale:1,ease:'power2.out',y:0,duration:0.5}))
    }
    dock.addEventListener('mousemove',handlemouseMove);
    dock.addEventListener('mouseleave',resetIcon);
    return ()=>{
      dock.removeEventListener('mousemove',handlemouseMove);
      dock.removeEventListener('mouseleave',resetIcon);
      resetIcon()
    }
  },[])
  const toggleApp = (item)=>{
    if (!item.canOpen) return;
    const window = windows[item.id]
  if (!window){

    console.log("window not found")
    return;
  }
    if (window.isOpen){
      closeWindow(item.id)
    }else{
      openWindow(item.id)
    }
    console.log(windows);
  }
  return (
    <div ref={dockRef}   className='bg-transparent gap-0.5 justify-center items-center flex border-2 rounded-3xl border-slate-100/10  text-white px-5 py-2 h-17 text-center ml-[50%] translate-x-[-50%]  absolute bottom-0'>
       {dockApps.map((item,idx)=>{
          return <div key={item.id || idx} className='relative  justify-center'>
              <button type='button' data-tooltip-id="dock-tool-tip" data-tooltip-content={item.name} data-tooltip-show={80}  onClick={()=> toggleApp(item)}  disabled={!item.canOpen}  className='size-3xl dock-icon cursor-pointer' aria-label={item.name}>
                 <img  loading='lazy' className={`h-15 ${item.canOpen ? "" : "opacity-40"}   w-15 object-cover cursor-pointer`} src={`/images/${item.icon}`} alt={`${item.name}`}>
                 </img> 
                </button>
                <Tooltip id={`dock-tool-tip`} place='top' className='tooltip' />
             </div>
        })
      }
    </div>
  )
}

export default Dock
