import { useGLTF } from '@react-three/drei'
import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

const Target = (props) => {

    const trashRef = useRef()

    const { scene } = useGLTF('/models/Trash.glb')




    useGSAP( () => {

        if (!trashRef.current) return


        gsap.to(trashRef.current.position, {

            y: trashRef.current.position.y + .5,
            duration: 1.5,
            repeat: -1,
            yoyo: true,

        })

    }, { scope: trashRef } )

  return (


    <primitive 

      object={scene}  
      {...props} 
      ref={trashRef}
      rotation={[6.3, Math.PI / 5, 0]} 
      scale={.5}

    />


  )

}

export default Target




