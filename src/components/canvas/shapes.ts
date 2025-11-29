import * as THREE from 'three'

export const COUNT = 100000

const randomPointInSphere = (r: number) => {
  const u = Math.random()
  const v = Math.random()
  const theta = 2 * Math.PI * u
  const phi = Math.acos(2 * v - 1)
  const rad = r * Math.cbrt(Math.random())
  return new THREE.Vector3(
    rad * Math.sin(phi) * Math.cos(theta),
    rad * Math.sin(phi) * Math.sin(theta),
    rad * Math.cos(phi)
  )
}

export const generateSphere = (count: number, radius: number) => {
  const data = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const p = randomPointInSphere(radius)
    data[i * 3] = p.x
    data[i * 3 + 1] = p.y
    data[i * 3 + 2] = p.z
  }
  return data
}

export const generateHeart = (count: number, scale: number) => {
  const data = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    // Random parameter t
    // We need to sample volume, but surface is easier.
    // Let's do a 3D volume rejection sampling or just mapped distribution
    // Simple Heart Curve rotated?
    // Use: (x^2+9/4y^2+z^2-1)^3 - x^2z^3 - 9/80y^2z^3 < 0
    
    // Rejection sampling
    let done = false
    while (!done) {
      const x = (Math.random() * 2 - 1) * 1.5
      const y = (Math.random() * 2 - 1) * 1.5
      const z = (Math.random() * 2 - 1) * 1.5
      
      const a = x * x + 2.25 * y * y + z * z - 1
      if (a * a * a - x * x * z * z * z - 0.1125 * y * y * z * z * z <= 0) {
        data[i * 3] = x * scale
        data[i * 3 + 1] = y * scale
        data[i * 3 + 2] = z * scale
        done = true
      }
    }
  }
  return data
}

export const generateFlower = (count: number, scale: number) => {
  const data = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const u = Math.random() * Math.PI * 2
    const v = Math.random() * Math.PI
    // Rose/Flower parametric
    // r = cos(k * theta)
    const k = 4
    const r = Math.cos(k * u) + 2
    
    const x = r * Math.sin(v) * Math.cos(u)
    const y = r * Math.sin(v) * Math.sin(u)
    const z = r * Math.cos(v) * 0.5 // Flatten a bit
    
    // Randomize radius to fill volume
    const vol = Math.random()
    
    data[i * 3] = x * scale * vol
    data[i * 3 + 1] = y * scale * vol
    data[i * 3 + 2] = z * scale * vol
  }
  return data
}

export const generateSaturn = (count: number, scale: number) => {
  const data = new Float32Array(count * 3)
  const planetCount = Math.floor(count * 0.4)
  // const ringCount = count - planetCount
  
  // Planet
  for (let i = 0; i < planetCount; i++) {
    const p = randomPointInSphere(scale * 0.8)
    data[i * 3] = p.x
    data[i * 3 + 1] = p.y
    data[i * 3 + 2] = p.z
  }
  
  // Rings
  for (let i = planetCount; i < count; i++) {
    const angle = Math.random() * Math.PI * 2
    const dist = scale * 1.2 + Math.random() * scale
    const height = (Math.random() - 0.5) * 0.1 * scale
    
    data[i * 3] = Math.cos(angle) * dist
    data[i * 3 + 1] = height // Flat rings
    data[i * 3 + 2] = Math.sin(angle) * dist
  }
  return data
}

// Proxy for Buddha (Meditating figure - simplified as a stack of spheres/cones)
export const generateBuddha = (count: number, scale: number) => {
  const data = new Float32Array(count * 3)
  // Body (Cone), Head (Sphere), Legs (Torus?)
  // Let's just do a simple structure
  for (let i = 0; i < count; i++) {
    const r = Math.random()
    if (r < 0.4) {
      // Body: Cone-ish
      const h = Math.random() * 2 - 1 // -1 to 1
      const rad = (1 - (h + 1) / 2) * 1.2 // wider at bottom
      const ang = Math.random() * Math.PI * 2
      const radR = Math.sqrt(Math.random()) * rad
      data[i * 3] = Math.cos(ang) * radR * scale
      data[i * 3 + 1] = h * scale
      data[i * 3 + 2] = Math.sin(ang) * radR * scale
    } else if (r < 0.6) {
      // Head
      const p = randomPointInSphere(0.5 * scale)
      data[i * 3] = p.x
      data[i * 3 + 1] = p.y + 1.2 * scale
      data[i * 3 + 2] = p.z
    } else {
      // Legs/Base: Oval
      const ang = Math.random() * Math.PI * 2
      const rad = 1.5 * Math.sqrt(Math.random()) * scale
      data[i * 3] = Math.cos(ang) * rad
      data[i * 3 + 1] = -1 * scale + (Math.random() * 0.2)
      data[i * 3 + 2] = Math.sin(ang) * rad * 0.6 // Flattened z
    }
  }
  return data
}

export const generateFireworks = (count: number, scale: number) => {
    // Explosion trails
    const data = new Float32Array(count * 3)
    for(let i=0; i<count; i++) {
        // Random direction
        const u = Math.random() * Math.PI * 2
        const v = Math.random() * Math.PI
        const r = Math.pow(Math.random(), 0.5) * scale * 2 // concentrate near center but spread out
        
        data[i*3] = r * Math.sin(v) * Math.cos(u)
        data[i*3+1] = r * Math.sin(v) * Math.sin(u)
        data[i*3+2] = r * Math.cos(v)
    }
    return data
}
