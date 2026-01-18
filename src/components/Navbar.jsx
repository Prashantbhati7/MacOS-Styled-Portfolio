import React from 'react'
import { navLinks ,navIcons} from '#constant/index.js'
import dayjs from 'dayjs'
const Navbar = () => {
  return (
    <nav>
        <div>
            <img src="/images/logo.svg" className='invert-100' alt="logo" />
            <p className='font-bold text-white text-sm'>Prashant's Portfolio</p>
            <ul>
                {navLinks.map((item)=>{
                    return <li className='text-white text-sm' key={item.id}>{item.name}</li>
                })}
            </ul>
        </div>
        <div>
            <ul>
            {navIcons.map(({id,img})=>{
                return <li className='text-white icon text-sm invert-100' key={id}><img src={img} alt={img}></img></li>
            }
                )}
                <li className='text-white text-sm'>{ dayjs().format("ddd MMM D h:mm A")}</li>
            </ul>
        </div>
    </nav>
  )
}

export default Navbar
