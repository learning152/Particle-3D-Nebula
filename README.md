# Particle - Gesture Controlled 3D Particle System

基于计算机视觉的实时交互式 3D 粒子系统。通过摄像头捕捉手势，实时控制 10 万颗粒子的流动与形态变换。

## ✨ 核心特性

*   **实时手势交互**：集成 MediaPipe Hands，通过双手距离精准控制粒子扩散与聚合。
*   **高性能渲染**：基于 Three.js ShaderMaterial 实现 GPU 加速渲染，流畅驱动 100,000+ 粒子。
*   **动态形态变换**：支持爱心、花朵、土星、佛像、烟花等多种 3D 模型的平滑插值变换 (Morphing)。
*   **现代 UI 设计**：内置悬浮控制面板，支持全屏切换、颜色自定义及模型选择。

## 🛠 技术栈

*   **Core**: React 18, TypeScript, Vite
*   **3D Engine**: Three.js, @react-three/fiber, @react-three/drei
*   **Computer Vision**: MediaPipe Hands, TensorFlow.js
*   **State Management**: Zustand

## 🚀 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 🎮 操作指南

1.  **启动摄像头**：允许浏览器访问摄像头权限。
2.  **手势控制**：
    *   举起**双手**进入画面。
    *   **张开/合拢双手**：控制粒子群的扩散范围（双手距离越近，粒子越发散）。
3.  **UI 控制**：
    *   **Shape**：点击切换不同的 3D 模型形态。
    *   **Color**：实时调整粒子颜色。
    *   **Fullscreen**：沉浸式全屏体验。

## 📂 目录结构

```
src/
├── components/
│   ├── canvas/    # 3D 场景、粒子系统、Shader 实现
│   ├── ui/        # 2D 控制面板组件
│   └── vision/    # MediaPipe 视觉识别逻辑
├── shaders/       # GLSL 顶点与片段着色器
├── store/         # Zustand 全局状态管理
└── App.tsx        # 应用入口
```
