import React, { useState, useRef } from 'react'

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/all'

import Globe from 'react-globe.gl'
import { color } from 'three/tsl'

import Button from '../components/Button';
import { specialization, focusOn, workWith} from '../constants/index.js';


gsap.registerPlugin(SplitText);


const About = () => {


    const [ hasCopied, setHasCopied ] = useState(false);
    const splitRef = useRef(null);

    useGSAP(() => {

        document.addEventListener('DOMContentLoaded',() => {

              gsap.to('.copyAni', {
                opacity: 0,

              })  

        })

        if(hasCopied) {

            if (!splitRef.current) splitRef.current = new SplitText(".copyAni", { type: "chars" });

            gsap.fromTo(splitRef.current.chars,
                {
                    opacity: 0,
                    yPercent: 150,

                },

                {

                    yPercent: -70,
                    opacity: 1,
                    ease: 'power1.inOut',

                    duration: .4,
                    delay: .01,

                    stagger: .05,
                    yoyo: true,

                    onComplete : () => {
                        gsap.to(splitRef.current.chars, {
                            opacity: 0,
                            duration: .3,
                            yPercent: 0,
                            delay: 1,
                            stagger: .3,

                        })
                        // split.revert(); 

                    },


                }
            )
        } 


    }, [hasCopied])


    const handelCopy = () => {

        navigator.clipboard.writeText('amir.kamal.28.2011@gmail.com')
        
        setHasCopied(true);

        setTimeout(() => {

            setHasCopied(false)

        }, 2000)

    }

  return (

    <section id="about" className='c-space my-20'>

        <div className="grid xl:grid-cols-3 xl:grid-rows-6 md:grid-cols-2 grid-cols-1 gap-5 h-full">

            <div className=" col-span-1 xl:row-span-3">

                <div className="grid-container">

                    <img src="/assets/grid1.png" alt="grid-1" className='w-full sm:h-[276px] h-fit object-contain' />

                    <div className="">

                        <p className='grid-headtext text-center'>Hi, I'm Mustafa </p>
                        <p className='grid-subtext'>
                            I’m a front-end developer and 3D web designer with 3+ years of experience creating interactive, animated websites using React, Three.js, and GSAP. I blend design, motion, and code to build immersive digital experiences and scalable, high-performance systems.                       
                        </p>

                    </div>

                </div>

            </div>

            <div className="col-span-1 xl:row-span-3">

                <div className="grid-container">

                    {/* <img src="/assets/grid2.png" alt="grid-2" className='w-full sm:w-[276px] h-fit object-contain'/> */}

                    <div className="">
                        
                        <p className='text-center font-semibold text-3xl mb-[.5rem] text-white font-generalsans'>Tech Stack</p>
                      
                        <p className='font-generalsans text-gray-100 text-xl font-[450] m-[.5rem]'>I specialize in :</p>

                        <ul className='grid grid-cols-2 mx-5 gap-1 '>

                            {specialization.map(({id, title}) => (

                                <li className='' key={id}>
                                    <p className='text-white text-[0.9rem]'>{title}</p>
                                </li>

                            ))}


                        </ul>

                        <p className='font-generalsans text-gray-100 text-xl font-[450] m-[0.5rem]'>with a focus on :</p>

                        
                        <ol className='grid grid-cols-1 mx-5 gap-1'>

                            {focusOn.map(({id, title}) => (

                                <li className='flex gap-1.5' key={id}>

                                    <span className="text-white">•</span>
                                    <p className='text-white '>{title}</p>

                                </li>

                            ))}


                        </ol>

                        <p className='font-generalsans text-gray-100 text-xl font-[450] m-[0.5rem]'>I work with :</p>

                        
                        <ol className='grid grid-cols-1 mx-5 gap-1'>

                            {workWith.map(({id, title}) => (

                                <li className='flex gap-1.5' key={id}>

                                    <span className="text-white">•</span>
                                    <p className='text-white '>{title}</p>

                                </li>

                            ))}


                        </ol>
                    
                    </div>

                </div>

            </div>

            <div className="col-span-1 xl:row-span-3">

                <div className="grid-container">

                    <div className="rounded-3xl w-full sm:h-[326px] h-fit flex justify-center items-center">

                        <Globe 

                        height={326}
                        width={326}
                        backgroundColor='rgba( 0,0,0,0 )'
                        backgroundImageOpacity={0.5}
                        showAtmosphere
                        showGraticules
                        globeImageUrl = "//unpkg.com/three-globe/example/img/earth-night.jpg"
                        bumpImageUrl  = "//unpkg.com/three-globe/example/img/earth-topology.png"
                        labelsData={[{
                            lat: 37.7749, lng: -122.4194,
                            text: `I'am Here !!!`,
                            color: 'white',
                            size: 20

                        }]}

                        />


                    </div>


                    <div className="">

                        <p className='grid-headtext'>I work remotely across most time zones.</p>
                        <p className='grid-subtext'>I'am Based in California, USA.</p>


                        {/* <div className="copy-container" onClick={() => handelCopy()}> */}
                        <div className="copy-container" onClick={handelCopy}>


                            {/* <p className={`${hasCopied ? 'block copyAni' : 'block'} absolute text-xl font-[500] text-gray-300 duration-300 mb-10`}>Email coped!</p> */}
                            
                            <p className={`copyAni ${hasCopied ? '' : 'opacity-0 duration-1000'} absolute text-xl font-[500] text-gray-300`}>
                                Email coped!
                            </p>

                            {hasCopied ? console.log('copy') : []}

                            <Button name={"Contact Me!"} isBeam containerClass="w-full mt-10"/>


                        </div> 
                    
                    </div>

                </div>

            </div>

            <div className="xl:col-span-2 xl:row-span-3">


                <div className="grid-container">

                    <img src="/assets/grid3.png" alt="grid-3" className="w-full sm:h-[266px] h-fit object-contain" />


                        <div className="">

                            <p className='grid-headtext'>My Passion for Coding and what i do.</p>
                            <p className='grid-subtext'>I love solving problems and building things through code. Coding isn’t just my profession it’s my passion, it's my craft, it's what i wake up eveyday and chose to do not becuase I'm forced no becuase i love it and want to do it. i learned coding was my think since i was 11 i have been coding for many year's and it's what i do.</p>

                        </div>
                </div>


            </div>

            <div className="xl:col-span-1 xl:row-span-2">

                <div className="grid-container">

                    <img src="/assets/grid4.png" alt="grid-4" className="w-full md:h-[126px] sm:h-[276px] h-fit object-cover sm:object-top" />

                        <div className="space-y-2">

                            <p className='grid-headtext text-center'>Contact Me!</p>

                            <div className="copy-container" onClick={handelCopy}>


                                <img src={hasCopied ? 'assets/tick.svg' : 'assets/copy.svg' } alt="copy" />

                                <p className="lg:text-xl md:text-lg font-medium text-gray_gradiance text-white">
                                    amir.kamal.28.2011@gmail.com
                                </p>


                            </div>

                        </div>

                </div>

            </div>

        </div>

    </section>

  )

}

export default About
