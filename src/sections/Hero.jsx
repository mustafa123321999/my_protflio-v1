import React, { useState, useRef } from 'react'
import { PerspectiveCamera } from "@react-three/drei"
import { Canvas } from "@react-three/fiber"
import { Suspense } from "react"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { SplitText } from 'gsap/all'

import { Leva, useControls } from "leva"

import HackerRoom from "../components/HackerRoom.jsx"
import Target from "../components/Target.jsx"
import ReactLogo from "../components/ReactLogo.jsx"
import Rings from "../components/Rings.jsx"
import Cube from "../components/Cube.jsx"
import Trash from "../components/Trash.jsx"
import Button from "../components/Button.jsx"
import CanvasLoader from "../components/CanvasLoader.jsx"

import { useMediaQuery } from "react-responsive"
import { calculateSizes } from "../constants/index.js"
import HeroCamra from "../components/HeroCamra.jsx"


const Hero = () => {

    // const x = useControls('HackerRoom', {
    //     positionX: { value: 2.5, min: -10, max: 10 },
    //     positionY: { value: 2.5, min: -10, max: 10 },
    //     positionZ: { value: 2.5, min: -10, max: 10 },

    //     rotationX: { value: 0.1, min: -10, max: 10 },
    //     rotationY: { value: -3.25, min: -10, max: 10 },
    //     rotationZ: { value: 0, min: -10, max: 10 },

    //     scale: { value: 0.1, min: 0.01, max: 10 },

        

    // });

    const isSm = useMediaQuery({ maxWidth: 448 });
    const isMob = useMediaQuery({ maxWidth: 768 });
    const isTab = useMediaQuery({ minWidth: 768, maxWidth: 1024 });


    const sizes = calculateSizes( isSm, isMob, isTab );



    useGSAP(() => {

        const splitName = new SplitText("#name-hero", { type: "chars" })
        const splitTitle = new SplitText("#title", { type: "chars" })


        gsap.fromTo(splitName.chars, 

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

            }

        )

        gsap.fromTo(splitTitle.chars, 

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

            }

        )

    }, [])



  return (

    <section id="hero" className="min-h-screen border-2 w-full flex flex-col relative">


        <div className="w-full mx-auto flex flex-col sm:mt-36 mt-20 c-space gap-3">

            <p id="name-hero" className="sm:text-3xl text-2xl font-medium text-[white] text-center font-generalsans">        
                Hi, I'm Mustafa <span className="waving-hand">👋</span>
            </p>

            <p id="title" className="hero_tag-t">
                Building 3d, modern Web's      
            </p>

            <div className="w-full h-full absolute inset-0">

                {/* <Leva /> */}

                <Canvas className="w-full h-full">

                    <Suspense fallback={<CanvasLoader />}>


                        <PerspectiveCamera makeDefault position={[ 0, 0, 22.5 ]}/>

                        <HeroCamra isMob={isMob}>
                            <HackerRoom 
    
                                position={sizes.deskPosition} 
                                rotation={[0, -Math.PI, 0]}
                                scale={sizes.deskScale} 
                            />
                        </HeroCamra>

                        <group>

                            <Target 
 
                                position={sizes.targetPosition} 
 
                            />

                            <ReactLogo 

                                position={sizes.reactLogoPosition}
 
                                
 
                            />

                            <Cube 

                                position={sizes.cubePosition}
                            
                            />

                            <Trash 

                                position={sizes.trashPosition}
                            
                            />

                            <Rings 

                                position={sizes.ringPosition}
                            
                            />


                        </group>

                        <ambientLight intensity={1}/>
                        <directionalLight position={[ 10, 10, 10 ]} intensity={0.5} />

                    </Suspense>

                </Canvas>



            </div>

            <div className="absolute bottom-7 left-0 right-0 w-full z-10 c-space">

                <a href="#about" className="w-fit">

                    <Button name="Let's work together." isBeam containerClass="sm-w-fit w-full sm:min-w-96" />

                </a>
                
            </div>

        </div>

    </section>

    
  )

}

export default Hero