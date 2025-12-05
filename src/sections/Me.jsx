import React, { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber';
import { workExperiences } from '../constants/index.js';
import { OrbitControls } from '@react-three/drei';
import CanvasLoader from '../components/CanvasLoader.jsx';
import Developer from '../components/Developer.jsx';

const Me = () => {

    const [ animationName, setAnimationName ] = useState('idle')
    
  return (

        <div cclassName='c-space my-20 ' id='me'>

            <p className='font-semibold text-white min-lg:text-3xl text-2xl mb-2.5'> Me Animated <span className="waving-hand">👋</span> </p> 
            


            <div className="me-canvas">

                
                <Canvas> 

                        <ambientLight intensity={7} />
                        <spotLight position={[ 10, 10, 10 ]} angle={0.15} penumbra={1} />

                        <directionalLight position={[ 10, 10, 10 ]} intensity={1} />
                        <OrbitControls enableZoom={false} maxPolarAngle={ Math.PI / 2 } />

                        <Suspense fallback={<CanvasLoader />}>

                            <Developer animationName={animationName} position-y={-3} scale={2.25} />

                        </Suspense>


                </Canvas>



            </div>

            
                <div className="me-btn font-semibold min-lg:text-2xl text-1xl"                                 

                >

                    <button 
                        onClick={() => {setAnimationName('victory')}} 
                        className='me-btn btn n'
                    >
                        victory
                    </button>

                    <button 
                        onClick={() => {setAnimationName('salute')}} 
                        className='me-btn btn n'
                    >
                        salute
                    </button>

                    <button 
                        onClick={() => {setAnimationName('clapping')}} 
                        className='me-btn btn n'
                    >
                        clapping
                    </button>



                </div>

        </div>  
    )
}

export default Me