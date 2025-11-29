export const vertexShader = `
uniform float uTime;
uniform float uSize;
uniform float uSpread;
uniform vec3 uColor;
varying vec3 vColor;
varying float vAlpha;

// Psuedo-random function
float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
}

void main() {
  // Variation based on position
  float noise = random(position.xy);
  
  // Mix base color with subtle variation
  // Reduce white mixing to avoid "blob" look
  vec3 colorVar = mix(uColor, vec3(1.0), noise * 0.1);
  vColor = colorVar;
  
  vec3 pos = position;
  
  // Spread effect: explode outwards from center
  float dist = length(pos);
  vec3 dir = normalize(pos);
  
  // Non-linear spread
  // Add some randomness to spread so it looks more organic
  pos = pos + dir * uSpread * 8.0 * (0.5 + dist * 0.5 + noise * 0.2);
  
  // Breathing/Noise
  pos.x += sin(uTime * 1.5 + pos.y * 0.5) * 0.05;
  pos.y += cos(uTime * 1.2 + pos.x * 0.5) * 0.05;
  pos.z += sin(uTime * 1.8 + pos.z * 0.5) * 0.05;
  
  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  
  // Size attenuation with random variation
  // Randomize size: 0.5 to 1.5 of base size
  float sizeVar = 0.5 + noise; 
  gl_PointSize = uSize * sizeVar * (300.0 / -mvPosition.z);
  
  gl_Position = projectionMatrix * mvPosition;
  
  // Alpha based on depth or noise
  // Much lower alpha to allow layering without over-exposure
  vAlpha = 0.3 + noise * 0.4;
}
`

export const fragmentShader = `
uniform vec3 uColor;
varying vec3 vColor;
varying float vAlpha;

void main() {
  // Circular particle with nice glow
  vec2 coord = gl_PointCoord - vec2(0.5);
  float dist = length(coord);
  
  if (dist > 0.5) discard;
  
  // Harder core for "point cloud" look
  // Less glow, more point
  float strength = 1.0 - (dist * 2.0);
  strength = pow(strength, 3.0); // Sharper falloff
  
  gl_FragColor = vec4(vColor, vAlpha * strength);
}
`
