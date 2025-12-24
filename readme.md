# 🎄 圣诞照片魔法工坊 (Christmas Photo Magic Workshop)

[English Version](#english-version)

一个纯前端的圣诞氛围照片编辑器，利用 AI 技术自动为人脸添加圣诞帽，让您的头像瞬间充满节日气息！

A pure frontend web application that adds Christmas atmosphere to your photos using AI face detection.

![Project Preview](preview.png)

## ✨ 主要功能 (Features)

*   **🤖 智能识别 (Smart Detection)**: 集成 `face-api.js`，自动识别照片中的人脸并智能佩戴圣诞帽。
*   **🎨 矢量素材库 (Vector Library)**:
    *   内置高质量矢量绘图（绿帽、鹿角、礼帽），任意缩放不失真。
    *   支持导入外部高清矢量素材，保持边缘清晰。
*   **🛠️ 交互式编辑 (Interactive Editing)**:
    *   **自由调整**: 支持拖拽移动、缩放大小、旋转角度。
    *   **翻转功能**: 新增水平翻转功能，适配不同朝向的人脸。
    *   **快捷键支持**: 选中素材后按 `Backspace` 或 `Delete` 键即可快速删除。
*   **❄️ 氛围特效 (Atmosphere)**: 一键生成唯美飘雪效果。
*   **🔒 隐私安全 (Privacy First)**: 所有图片处理均在浏览器本地完成，无需上传服务器，保障您的隐私安全。

## 🛠️ 技术栈 (Tech Stack)

*   **Core**: HTML5, JavaScript (ES6+)
*   **Framework**: React 18 (Browser-based via Babel)
*   **Styling**: Tailwind CSS
*   **AI/CV**: face-api.js
*   **Graphics**: HTML5 Canvas, ImageTracer.js

## 🚀 快速开始 (Quick Start)

本项目为纯静态网页应用，无需复杂的构建流程。

1.  **克隆项目**
    ```bash
    git clone https://github.com/your-username/christmas-photo-workshop.git
    ```

2.  **启动本地服务**
    由于浏览器安全策略（CORS及Canvas跨域限制），请务必使用本地服务器运行，不要直接双击打开 `.html` 文件。

    **Python**:
    ```bash
    python -m http.server 3000
    ```
    
    **Node.js (http-server)**:
    ```bash
    npx http-server .
    ```

3.  **访问应用**
    在浏览器中打开: `http://localhost:3000`

## 📝 操作指南 (User Guide)

1.  **上传图片**: 点击左侧区域或直接拖拽图片上传。
2.  **选择素材**: 点击左侧素材库中的圣诞帽或装饰。
3.  **调整位置**:
    *   **移动**: 拖拽素材。
    *   **缩放/旋转**: 使用素材周边的控制点。
    *   **翻转**: 点击右侧控制栏的 "水平翻转" 按钮。
    *   **删除**: 选中素材后按 `Backspace` 键或点击 "删除" 按钮。
4.  **保存结果**: 调整满意后，点击 "下载图片" 保存到本地。

---

<a name="english-version"></a>
# 🎅 Christmas Photo Magic Workshop

A delightful web-based tool to add Christmas flair to your photos instantly using AI technology.

## ✨ Key Features

*   **🤖 Smart Face Detection**: Powered by `face-api.js`, it automatically detects faces in your uploaded photos and positions Christmas hats perfectly.
*   **🎨 Vector Quality Assets**: 
    *   Built-in procedural vector drawings (Elf Hat, Antlers, Top Hat) that remain crisp at any zoom level.
    *   Support for high-quality imported vector assets.
*   **🛠️ Powerful Editor**:
    *   **Full Control**: Drag, resize, and rotate accessories with ease.
    *   **Flip Support**: Horizontally flip items to match face orientation.
    *   **Shortcuts**: Select an item and press `Backspace` or `Delete` to remove it instantly.
*   **❄️ Snow Effect**: Add a magical falling snow overlay with a single click.
*   **🔒 Privacy Focused**: Everything runs locally in your browser. No images are ever uploaded to a server.

## 🛠️ Tech Stack

*   **Frontend**: React 18 (Standalone)
*   **Styling**: Tailwind CSS
*   **AI Engine**: face-api.js
*   **Rendering**: HTML5 Canvas API

## 🚀 Getting Started

This is a static web application. No build step is required, but a local server is needed due to browser security policies regarding Canvas operations.

1.  **Clone the repository**
    ```bash
    git clone https://github.com/your-username/christmas-photo-workshop.git
    ```

2.  **Run a local server**
    
    **Using Python**:
    ```bash
    python -m http.server 3000
    ```
    
    **Using Node.js**:
    ```bash
    npx http-server .
    ```

3.  **Open in Browser**
    Navigate to `http://localhost:3000`

## 📝 How to Use

1.  **Upload Photo**: Click the upload area or drag & drop your photo.
2.  **Add Accessories**: Click on any hat or accessory from the library on the left.
3.  **Customize**:
    *   **Move**: Drag the item around.
    *   **Transform**: Use the corner handles to resize or rotate.
    *   **Flip**: Use the "Flip Horizontally" button in the right control panel.
    *   **Delete**: Press `Backspace` or click the trash icon.
4.  **Export**: Click "Download" to save your festive creation!

---
*Created with ❤️ for the Holiday Season.*