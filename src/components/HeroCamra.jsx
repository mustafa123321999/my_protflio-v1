import { useFrame } from '@react-three/fiber'
import { easing } from 'maath'
import React, { useRef } from 'react'

const HeroCamra = ({ children, isMob }) => {

    const groupRef = useRef()

    useFrame(( state, delta ) => {

        easing.damp3(state.camera.position, [ 0, 0, 25 ], 0.25, delta)


        if(!isMob) {
            
            easing.dampE(

                groupRef.current.rotation, 
                [ -state.pointer.y /3 , -state.pointer.x /5 , 0 ], 
                0.25, 
                delta

            )

        }

    })



  return (

    <group ref={groupRef}>{ children }</group>

  )
}

export default HeroCamra