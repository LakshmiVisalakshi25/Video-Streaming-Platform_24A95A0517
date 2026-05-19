# 🎬 Video Streaming Platform with HLS.js, FFmpeg, CDN & Docker

A production-style adaptive video streaming platform built using **HLS.js**, **FFmpeg**, **JavaScript**, **Docker**, and **Nginx**.

This project demonstrates how modern streaming platforms like **Netflix** and **YouTube** deliver video efficiently using **HLS Adaptive Bitrate Streaming**.

---

# 🚀 Features

## 📺 Video Streaming

* ✅ Adaptive Bitrate Streaming (HLS)
* ✅ Manual Quality Switching
* ✅ Automatic Quality Selection
* ✅ Current Bitrate Display

## 🎮 Custom Video Controls

* ▶️ Play / Pause
* ⏩ Seekable Progress Bar
* 🔊 Volume Control
* 🔇 Mute / Unmute
* 🖥️ Fullscreen Support
* ⚡ Playback Speed Control

## 💾 Persistence Features

* ✅ Watch Progress Saving using localStorage
* ✅ Resume Playback
* ✅ Video Completion Tracking

## ♿ Accessibility Features

* ⌨️ Keyboard Shortcuts
* ✅ WCAG-Friendly Controls

## 🌐 Deployment Features

* ✅ CDN-Based HLS Delivery
* ✅ Dockerized Deployment
* ✅ Nginx Production Server

---

# 🛠️ Tech Stack

## 🎨 Frontend

* HTML
* CSS
* JavaScript
* HLS.js

## 🎥 Video Processing

* FFmpeg

## 🐳 Deployment

* Docker
* Docker Compose
* Nginx

## ☁️ CDN

* GitHub + jsDelivr CDN

---

# 📁 Project Structure

```text
video-streaming-platform/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── dist/
│   └── package.json
│
├── hls_output/
│   ├── master.m3u8
│   ├── 360p.m3u8
│   ├── 480p.m3u8
│   ├── 720p.m3u8
│   └── .ts segments
│
├── videos/
│   └── input.mp4
│
├── transcoding.md
├── Dockerfile
├── docker-compose.yml
└── README.md
```

---

# 🔄 HLS Streaming Workflow

```text
Input Video (.mp4)
        ↓
FFmpeg Transcoding
        ↓
HLS Segments (.ts)
        ↓
HLS Playlists (.m3u8)
        ↓
CDN Delivery
        ↓
HLS.js Player
        ↓
Custom Video Controls
```

---

# ⚙️ Installation & Setup

## 1️⃣ Clone Repository

```bash
git clone https://github.com/LakshmiVisalakshi25/Video-Streaming-Platform_24A95A0517.git

cd Video-Streaming-Platform_24A95A0517
```

---

# 📦 Install Frontend Dependencies

```bash
cd frontend

npm install
```

---

# ▶️ Run Frontend Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

---

# 🎞️ FFmpeg HLS Transcoding

## Example Command

```bash
ffmpeg -i videos/input.mp4 ^
-vf "scale=w=1280:h=720:force_original_aspect_ratio=decrease" ^
-c:a aac ^
-c:v h264 ^
-hls_time 4 ^
-hls_playlist_type vod ^
-b:v 2800k ^
-hls_segment_filename hls_output/720p_%03d.ts ^
hls_output/720p.m3u8
```

📄 More commands available in:

```text
transcoding.md
```

---

# 🐳 Docker Deployment

## 🔨 Build Frontend

```bash
cd frontend

npm run build
```

---

# 🚀 Run Docker Container

```bash
docker compose up --build
```

Open:

```text
http://localhost:8080
```

---

# ⌨️ Keyboard Shortcuts

| Key            | Action             |
| -------------- | ------------------ |
| ␣ Space        | Play / Pause       |
| ➡️ Arrow Right | Forward 5 Seconds  |
| ⬅️ Arrow Left  | Backward 5 Seconds |
| ⬆️ Arrow Up    | Increase Volume    |
| ⬇️ Arrow Down  | Decrease Volume    |
| 🔇 M           | Mute / Unmute      |
| 🖥️ F          | Fullscreen         |

---

# 🌐 CDN Integration

HLS files are hosted using:

* ✅ GitHub Repository
* ✅ jsDelivr CDN

## Example CDN URL

```text
(https://cdn.jsdelivr.net/gh/LakshmiVisalakshi25/video-streaming-hls@main/master.m3u8)
```

---

# ✨ Core Features Implemented

## 📡 Adaptive Streaming

* ✅ Automatic Bitrate Switching
* ✅ Manual Quality Selection

## 🎛️ Custom Controls

* ▶️ Play / Pause
* ⏩ Progress Tracking
* 🔍 Seeking
* 🖥️ Fullscreen
* ⚡ Speed Control

## 💾 Persistence

* ✅ Save Watch Progress
* ✅ Resume Playback
* ✅ Completion Tracking

## ♿ Accessibility

* ⌨️ Keyboard Shortcuts
* ✅ WCAG-Friendly Interaction

---



# 📚 Learning Outcomes

This project helped in understanding:

* ✅ HLS Streaming Architecture
* ✅ Adaptive Bitrate Streaming
* ✅ FFmpeg Transcoding
* ✅ HTML5 Media APIs
* ✅ HLS.js Integration
* ✅ Docker Deployment
* ✅ CDN-Based Content Delivery

---

# 👩‍💻 Author

## Lakshmi Visalakshi

🎓 B.Tech CSE Student
💻 Frontend & Full Stack Developer
🚀 Passionate about Streaming Systems and Modern Web Development

---

# 📜 License

This project is created for educational and learning purposes.
