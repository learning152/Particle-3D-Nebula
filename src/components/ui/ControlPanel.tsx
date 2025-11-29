import React from 'react'
import { useStore, type MorphTarget } from '@/store/useStore'

const shapes: { id: MorphTarget; label: string; icon: string }[] = [
  { id: 'heart', label: '爱心', icon: '❤️' },
  { id: 'flower', label: '花朵', icon: '🌸' },
  { id: 'saturn', label: '土星', icon: '🪐' },
  { id: 'buddha', label: '佛像', icon: '🧘' },
  { id: 'fireworks', label: '烟花', icon: '🎆' },
]

export const ControlPanel: React.FC = () => {
  const morphTarget = useStore((state) => state.morphTarget)
  const setMorphTarget = useStore((state) => state.setMorphTarget)
  const baseColor = useStore((state) => state.baseColor)
  const setBaseColor = useStore((state) => state.setBaseColor)
  const toggleFullscreen = useStore((state) => state.toggleFullscreen)
  
  return (
    <div style={{
      position: 'absolute',
      top: '20px',
      right: '20px',
      padding: '20px',
      background: 'rgba(20, 20, 30, 0.6)',
      backdropFilter: 'blur(12px)',
      borderRadius: '16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      color: 'white',
      zIndex: 10,
      width: '220px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
      border: '1px solid rgba(255,255,255,0.1)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>控制面板</h3>
        <span style={{ fontSize: '10px', opacity: 0.5 }}>v1.0</span>
      </div>
      
      {/* Shape Selector */}
      <div>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', opacity: 0.7 }}>模型切换</label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
          {shapes.map(shape => (
            <button
              key={shape.id}
              onClick={() => setMorphTarget(shape.id)}
              style={{
                background: morphTarget === shape.id ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.05)',
                border: morphTarget === shape.id ? '1px solid rgba(255,255,255,0.5)' : '1px solid transparent',
                borderRadius: '8px',
                padding: '10px',
                cursor: 'pointer',
                fontSize: '24px',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              title={shape.label}
            >
              {shape.icon}
            </button>
          ))}
        </div>
      </div>
      
      {/* Color Picker */}
      <div>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', opacity: 0.7 }}>粒子基色</label>
        <div style={{ display: 'flex', gap: '8px' }}>
          <input 
            type="color" 
            value={baseColor} 
            onChange={(e) => setBaseColor(e.target.value)}
            style={{ 
              width: '40px', 
              height: '40px', 
              border: 'none', 
              borderRadius: '8px', 
              cursor: 'pointer',
              background: 'none',
              padding: 0
            }}
          />
          <div style={{ fontSize: '12px', lineHeight: '40px', opacity: 0.8 }}>
            {baseColor.toUpperCase()}
          </div>
        </div>
      </div>
      
      <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)' }} />

      {/* Fullscreen */}
      <button 
        onClick={() => {
            toggleFullscreen()
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen().catch(console.error)
            } else {
                document.exitFullscreen().catch(console.error)
            }
        }}
        style={{
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: 'white',
            padding: '10px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 500,
            transition: 'background 0.2s'
        }}
        onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
        onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
      >
        全屏沉浸模式
      </button>
      
      <div style={{ fontSize: '12px', color: '#88ccff', background: 'rgba(0,100,255,0.1)', padding: '8px', borderRadius: '6px' }}>
        👐 <b>交互指南</b><br/>
        请在摄像头前<b>同时举起双手</b>。<br/>
        双手距离越远，粒子越扩散。
      </div>
    </div>
  )
}
