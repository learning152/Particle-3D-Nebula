import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '@/store/useStore'
import { generateHeart, generateFlower, generateSaturn, generateBuddha, generateFireworks, COUNT } from './shapes'
import { vertexShader, fragmentShader } from '@/shaders/particleShader'

export const InteractiveParticles: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null)
  const geometryRef = useRef<THREE.BufferGeometry>(null)
  
  // Do not subscribe to state updates to avoid re-renders
  // We will read state directly in useFrame
  // const spreadFactor = useStore((state) => state.spreadFactor) 
  
  // Generate all shapes once
  const shapes = useMemo(() => ({
    heart: generateHeart(COUNT, 1.5),
    flower: generateFlower(COUNT, 1.2),
    saturn: generateSaturn(COUNT, 1.5),
    buddha: generateBuddha(COUNT, 1.2),
    fireworks: generateFireworks(COUNT, 2.0)
  }), [])

  // Current positions buffer (mutable)
  const currentPositions = useMemo(() => {
    const arr = new Float32Array(COUNT * 3)
    // Initialize with Heart
    arr.set(shapes.heart)
    return arr
  }, [shapes])

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uSize: { value: 0.8 }, // Smaller particles for higher count
    uSpread: { value: 0 },
    uColor: { value: new THREE.Color('#ff6b6b') }
  }), [])

  // Lerped values for smoothness
  const targetSpread = useRef(0)
  
  useFrame((state, delta) => {
    if (!pointsRef.current || !geometryRef.current) return

    // Read latest state directly
    const { spreadFactor, morphTarget, baseColor } = useStore.getState()

    // 1. Update Uniforms
    uniforms.uTime.value = state.clock.elapsedTime
    uniforms.uColor.value.set(baseColor)
    
    // Smooth spread
    // Slower lerp for smoother transition
    const lerpSpeed = 2.0
    targetSpread.current = THREE.MathUtils.lerp(targetSpread.current, spreadFactor, delta * lerpSpeed)
    uniforms.uSpread.value = targetSpread.current

    // 2. CPU Morphing
    const targetData = shapes[morphTarget] || shapes.heart
    const morphSpeed = delta * 2.0 
    
    let needsUpdate = false
    
    for (let i = 0; i < COUNT * 3; i++) {
        const current = currentPositions[i]
        const target = targetData[i]
        const diff = target - current
        
        if (Math.abs(diff) > 0.005) {
            currentPositions[i] += diff * morphSpeed
            needsUpdate = true
        } else {
            currentPositions[i] = target
        }
    }
    
    if (needsUpdate) {
        geometryRef.current.attributes.position.needsUpdate = true
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry ref={geometryRef}>
        <bufferAttribute
          attach="attributes-position"
          count={COUNT}
          array={currentPositions}
          itemSize={3}
          args={[currentPositions, 3]}
        />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
