Video Streaming Platform with HLS.js, FFmpeg, CDN & Docker

A production-style adaptive video streaming platform built using HLS.js, FFmpeg, JavaScript, Docker, and Nginx.
This project demonstrates how modern streaming platforms like Netflix and YouTube deliver video efficiently using HLS adaptive bitrate streaming.

Features
Adaptive Bitrate Streaming (HLS)
Custom Video Player Controls
Manual Quality Switching
Automatic Quality Selection
Current Bitrate Display
Playback Speed Control
Fullscreen Support
Volume & Mute Controls
Seekable Progress Bar
Watch Progress Persistence using localStorage
Resume Playback
Video Completion Tracking
Keyboard Accessibility Shortcuts
CDN-based HLS Delivery
Dockerized Deployment
Nginx Production Server
Tech Stack
Frontend
HTML
CSS
JavaScript
HLS.js
Video Processing
FFmpeg
Deployment
Docker
Docker Compose
Nginx
CDN
jsDelivr CDN (GitHub Hosted HLS Files)
Project Structure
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
HLS Streaming Workflow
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
Installation & Setup
1. Clone Repository
git clone https://github.com/LakshmiVisalakshi25/Video-Streaming-Platform_24A95A0517.git

cd Video-Streaming-Platform_24A95A0517
Install Frontend Dependencies
cd frontend

npm install
Run Frontend Development Server
npm run dev

Open:

http://localhost:5173
FFmpeg HLS Transcoding

Example command:

ffmpeg -i videos/input.mp4 ^
-vf "scale=w=1280:h=720:force_original_aspect_ratio=decrease" ^
-c:a aac ^
-c:v h264 ^
-hls_time 4 ^
-hls_playlist_type vod ^
-b:v 2800k ^
-hls_segment_filename hls_output/720p_%03d.ts ^
hls_output/720p.m3u8

More commands available in:

transcoding.md
Docker Deployment
Build Frontend
cd frontend

npm run build
Run Docker Container
docker compose up --build

Open:

http://localhost:8080
Keyboard Shortcuts
Key	Action
Space	Play/Pause
Arrow Right	Forward 5 Seconds
Arrow Left	Backward 5 Seconds
Arrow Up	Increase Volume
Arrow Down	Decrease Volume
M	Mute/Unmute
F	Fullscreen
CDN Integration

HLS files are hosted using:

GitHub Repository
jsDelivr CDN

Example CDN URL:

https://cdn.jsdelivr.net/gh/USERNAME/video-streaming-hls@main/master.m3u8
Core Features Implemented
Adaptive Streaming
Automatic bitrate switching
Manual quality selection
Custom Controls
Play/Pause
Progress tracking
Seeking
Fullscreen
Speed Control
Persistence
Save watch progress
Resume playback
Completion tracking
Accessibility
Keyboard shortcuts
WCAG-friendly interaction
