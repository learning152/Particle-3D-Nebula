import React, { useEffect, useRef, useState } from 'react'
import { HandLandmarker, FilesetResolver } from '@mediapipe/tasks-vision'
import { useStore } from '@/store/useStore'

export const VisionController: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const setHandDetected = useStore((state) => state.setHandDetected)
  const setSpreadFactor = useStore((state) => state.setSpreadFactor)
  const [status, setStatus] = useState<string>('Initializing AI...')
  const prevFactor = useRef(0)

  useEffect(() => {
    let handLandmarker: HandLandmarker | null = null
    let animationFrameId: number
    let stream: MediaStream | null = null

    const setup = async () => {
      try {
        const vision = await FilesetResolver.forVisionTasks(
          'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm'
        )
        handLandmarker = await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
            delegate: 'GPU',
          },
          runningMode: 'VIDEO',
          numHands: 2,
        })
        setStatus('AI Loaded. Starting Camera...')
        startCamera()
      } catch (error) {
        console.error('MediaPipe Init Error:', error)
        setStatus('Error initializing AI.')
      }
    }

    const startCamera = async () => {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: {
              width: 640,
              height: 480,
              facingMode: 'user',
            },
          })
          if (videoRef.current) {
            videoRef.current.srcObject = stream
            videoRef.current.addEventListener('loadeddata', predictWebcam)
            setStatus('Running')
          }
        } catch (err) {
          console.error('Camera Error:', err)
          setStatus('Camera Denied/Error')
        }
      } else {
        setStatus('Camera not supported')
      }
    }

    const predictWebcam = () => {
      if (!handLandmarker || !videoRef.current) return

      // Need to keep calling this to process video frames
      const now = performance.now()
      if (videoRef.current.currentTime > 0 && !videoRef.current.paused && !videoRef.current.ended) {
        const results = handLandmarker.detectForVideo(videoRef.current, now)

        if (results.landmarks && results.landmarks.length === 2) {
          setHandDetected(true)
          // Logic for 2 hands distance
          // Landmark 9 is Middle Finger MCP (Knuckle) - stable center point
          const hand1 = results.landmarks[0][9]
          const hand2 = results.landmarks[1][9]

          const dx = hand1.x - hand2.x
          const dy = hand1.y - hand2.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          // Normalize: dist usually ranges from ~0.1 (hands touching) to ~0.8 (arms spread)
          // We map 0.1->0.0 and 0.7->1.0
          const minD = 0.1
          const maxD = 0.7
          const rawFactor = Math.max(0, Math.min(1, (dist - minD) / (maxD - minD)))
          
          // Simple smoothing to reduce jitter
          // If change is small, ignore it? No, that causes stepping.
          // Weighted average
          const smoothedFactor = prevFactor.current * 0.7 + rawFactor * 0.3
          prevFactor.current = smoothedFactor

          setSpreadFactor(smoothedFactor)
          setStatus(`Hands: 2 | Dist: ${dist.toFixed(2)} | Factor: ${smoothedFactor.toFixed(2)}`)
        } else {
          // If < 2 hands, we can either set detected=false or keep last state
          // For now, strict 2-hands requirement
          setHandDetected(false)
          // Optionally slowly decay spreadFactor or keep it?
          // Let's set to 0 to indicate "no control"
          setSpreadFactor(0)
          setStatus(results.landmarks ? `Hands: ${results.landmarks.length} (Need 2)` : 'No hands detected')
        }
      }
      animationFrameId = requestAnimationFrame(predictWebcam)
    }

    setup()

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId)
      if (handLandmarker) handLandmarker.close()
      if (stream) {
        stream.getTracks().forEach((track) => track.stop())
      }
    }
  }, [setHandDetected, setSpreadFactor])

  return (
    <div style={{ position: 'absolute', bottom: 10, left: 10, zIndex: 9999 }}>
      <div style={{ color: 'white', fontSize: '12px', background: 'rgba(0,0,0,0.5)', padding: '4px' }}>
        Vision: {status}
      </div>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        style={{
          width: '160px',
          height: '120px',
          opacity: 0.8,
          transform: 'scaleX(-1)', // Mirror effect
          borderRadius: '8px',
          display: 'block'
        }}
      />
    </div>
  )
}
