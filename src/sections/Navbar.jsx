import React, { useState } from 'react'
import { navLinks } from '../constants/index.js'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { SplitText } from 'gsap/all'



const NavItems = () => {
    return(
        <ul className="nav-ul">
            {navLinks.map(({ id, href, name}) => (

                <li key={id} className='nav-li'>
                    <a href={href} className="nav-li-a" onClick={() => {}}>
                        {name}
                    </a>
                </li>

            ))}
        </ul>
    ) 
}

const Navbar = () => {

    const [ isOpen, setIsOpen ] = useState(false)

    const toggleMenu = () => setIsOpen((p) => !p );

    useGSAP(() => {

        const splitName = new SplitText("#name-nav", { type: "chars" })

        gsap.fromTo(splitName.chars, 

            {
                opacity: 0,
                yPercent: -150,
            }, 
            {
                yPercent: 0,
                opacity: 1,

                ease: 'power1.inOut',
                duration: .4,
                delay: .01,
                stagger: .05,
                yoyo: true,

            }

        )

        gsap.fromTo('#nav-links', 

            {
                opacity: 0,
                yPercent: 150,
            }, 
            {
                yPercent: 0,
                opacity: 1,

                ease: 'power1.inOut',
                duration: .4,

            }

        )

    }, [])
    

  return (

    <header id='header' className="fixed top-0 left-0 right-0 z-50 bg-[black]/90">

        <div className="max-w-7xl mx-auto ">

            <div className="flex justify-between items-center py-5 mx-auto c-space">


                <a id='name-nav' href="/" className="text-neutral-400 font-bold text-xl hover:text-white transition-colors" >
                    Mustafa Amir Kamal
                </a>

                <button onClick={toggleMenu} className="text-neutral-400 hover:text-white focus:outline-none sm:hidden flex" aria-label="Toggle Mune">

                    <img src={isOpen ? "assets/close.svg" : "assets/menu.svg"} alt="toggle" className="w-6 h-6"/>

                </button>

                <nav id='nav-links' className="md:flex hidden">

                    <NavItems />

                </nav>


            </div>

        </div>

        <div className={`nav-sidebar ${isOpen ? 'max-h-screen' : 'max-h-0'}`}>

            <nav className='p-5'>

                <NavItems />

            </nav>

        </div>

    </header>

  )
  
}

export default Navbar