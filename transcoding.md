# HLS Video Transcoding using FFmpeg

## 360p HLS Stream

```bash
ffmpeg -i videos/input.mp4 ^
-vf "scale=w=640:h=360:force_original_aspect_ratio=decrease" ^
-c:a aac ^
-ar 48000 ^
-c:v h264 ^
-profile:v main ^
-crf 23 ^
-sc_threshold 0 ^
-g 48 ^
-keyint_min 48 ^
-hls_time 4 ^
-hls_playlist_type vod ^
-b:v 800k ^
-maxrate 856k ^
-bufsize 1200k ^
-b:a 96k ^
-hls_segment_filename hls_output/360p_%03d.ts ^
hls_output/360p.m3u8
```

## 480p HLS Stream

```bash
ffmpeg -i videos/input.mp4 ^
-vf "scale=w=842:h=480:force_original_aspect_ratio=decrease" ^
-c:a aac ^
-ar 48000 ^
-c:v h264 ^
-profile:v main ^
-crf 23 ^
-sc_threshold 0 ^
-g 48 ^
-keyint_min 48 ^
-hls_time 4 ^
-hls_playlist_type vod ^
-b:v 1400k ^
-maxrate 1498k ^
-bufsize 2100k ^
-b:a 128k ^
-hls_segment_filename hls_output/480p_%03d.ts ^
hls_output/480p.m3u8
```

## 720p HLS Stream

```bash
ffmpeg -i videos/input.mp4 ^
-vf "scale=w=1280:h=720:force_original_aspect_ratio=decrease" ^
-c:a aac ^
-ar 48000 ^
-c:v h264 ^
-profile:v main ^
-crf 23 ^
-sc_threshold 0 ^
-g 48 ^
-keyint_min 48 ^
-hls_time 4 ^
-hls_playlist_type vod ^
-b:v 2800k ^
-maxrate 2996k ^
-bufsize 4200k ^
-b:a 128k ^
-hls_segment_filename hls_output/720p_%03d.ts ^
hls_output/720p.m3u8
```

# Important FFmpeg Flags

## -vf
Used for video filters like scaling resolution.

## -c:v h264
Uses H.264 codec for video compression.

## -c:a aac
Uses AAC codec for audio compression.

## -b:v
Sets video bitrate.

## -hls_time
Defines segment duration in seconds.

## -hls_playlist_type vod
Creates Video-On-Demand playlist.

## -hls_segment_filename
Defines naming format for `.ts` segments.

## -g
Controls keyframe interval.

## -crf
Controls video quality level.