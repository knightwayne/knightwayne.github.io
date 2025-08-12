import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei' 
import { AnimationMixer, MathUtils } from 'three'

import { useRef, useEffect } from 'react' 

function Model({ scrollRef }) {
  const ref = useRef() // Reference to the 3D object in the scene (to manipulate position, rotation, scale)
  const { scene, animations } = useGLTF('/model.glb') 
  const mixerRef = useRef() 

  useEffect(() => {
    if (animations.length > 0) { 
      mixerRef.current = new AnimationMixer(scene) 
      animations.forEach((clip) => {
        const action = mixerRef.current.clipAction(clip) 
        action.play() 
      })
    }
  }, [scene, animations])

  useFrame((_, delta) => { // Called on every frame; delta = time since last frame (for smooth animation)
    //scrollRef is the passed prop from parent, use it to modify animation
    const y = scrollRef.current 
    const totalScroll = document.body.scrollHeight - window.innerHeight 
    const scrollProgress = Math.min(y / totalScroll, 1) 

    // Smooth downward motion based on scroll progress
    const verticalOffset = (-scrollProgress * 1.0)+.25 // Moves model downwards as scroll increases

    // Rotate model around Y axis and Z axis proportional to scroll progress (for spinning effect)
    ref.current.rotation.y = scrollProgress * Math.PI * 1.12
    ref.current.rotation.z = MathUtils.degToRad(23.5)

    // Scale model from 0.3 to 1.1 as you scroll (makes it grow)
    const scale = 0.3 + scrollProgress * 0.8
    ref.current.scale.set(scale, scale, scale) // Set scale uniformly on all axes

    // Update model position: fixed X (-0.15), Y moves down by verticalOffset, fixed Z (0)
    ref.current.position.set(-0.15, verticalOffset, 0)

    // Update animations based on delta time, speeding up by factor 1.95
    mixerRef.current?.update(delta * 1.95)
  })

  return <primitive ref={ref} object={scene} /> // Render the loaded 3D model in the scene, attach ref to control it
}

export default function Scene({ scrollRef }) {
  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 0, 3], fov: 50 }} // Setup camera position and field of view
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight /> {/* Basic light that lights all objects evenly */}
        <directionalLight position={[2, 2, 2]} /> {/* Directional light (like sun), positioned at (2,2,2) */}
        <Model scrollRef={scrollRef} /> {/* Render Model, passing scrollRef to control animation */}
      </Canvas>
    </div>
  )
}
