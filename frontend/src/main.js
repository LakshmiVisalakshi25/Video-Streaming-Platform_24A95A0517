import './style.css'
import Hls from 'hls.js'

document.querySelector('#app').innerHTML = `
<div class="video-container">

    <video
        id="video-player"
    ></video>

    <div class="controls-container">

        <button
            data-testid="play-pause-button"
            id="playPauseBtn"
        >
            Play
        </button>

        <input
            type="range"
            min="0"
            max="100"
            value="0"
            id="progressBar"
            data-testid="progress-bar"
        >

        <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value="1"
            id="volumeSlider"
            data-testid="volume-slider"
        >

        <button
            id="muteBtn"
            data-testid="mute-button"
        >
            Mute
        </button>

        <button
            id="fullscreenBtn"
            data-testid="fullscreen-button"
        >
            Fullscreen
        </button>

        <select
            id="qualitySelector"
            data-testid="quality-selector"
        >
            <option value="-1">Auto</option>
        </select>

        <div
            id="bitrateDisplay"
            data-testid="current-bitrate-display"
        >
            Bitrate: Auto
        </div>

        <select
            id="speedSelector"
            data-testid="playback-speed-selector"
        >
            <option value="0.5">0.5x</option>
            <option value="1" selected>1x</option>
            <option value="1.5">1.5x</option>
            <option value="2">2x</option>
        </select>

    </div>
</div>
`

const video =
document.getElementById('video-player')

const manifestUrl =
'https://cdn.jsdelivr.net/gh/LakshmiVisalakshi25/video-streaming-hls@main/master.m3u8'

let hls

if(Hls.isSupported()){

    hls = new Hls()

    hls.loadSource(manifestUrl)

    hls.attachMedia(video)

    hls.on(Hls.Events.MANIFEST_PARSED, () => {

        console.log('HLS Loaded')

        const qualitySelector =
        document.getElementById(
            'qualitySelector'
        )

        hls.levels.forEach((level, index) => {

            const option =
            document.createElement('option')

            option.value = index

            option.textContent =
            `${level.height}p`

            qualitySelector.appendChild(option)
        })

        video.play()

        hls.on(
            Hls.Events.LEVEL_SWITCHED,
            (_, data) => {

                const level =
                hls.levels[data.level]

                document.getElementById(
                    'bitrateDisplay'
                ).textContent =

                `Bitrate: ${
                    Math.round(
                        level.bitrate / 1000
                    )
                } kbps`
            }
        )
    })

}else if(
    video.canPlayType(
        'application/vnd.apple.mpegurl'
    )
){

    video.src = manifestUrl

    video.addEventListener(
        'loadedmetadata',
        () => {

            video.play()
        }
    )
}

const qualitySelector =
document.getElementById(
    'qualitySelector'
)

qualitySelector.addEventListener(
    'change',
    () => {

        hls.currentLevel =
        Number(qualitySelector.value)
    }
)

const playPauseBtn =
document.getElementById('playPauseBtn')

playPauseBtn.addEventListener('click', () => {

    if(video.paused){

        video.play()

        playPauseBtn.textContent = 'Pause'

    }else{

        video.pause()

        playPauseBtn.textContent = 'Play'
    }
})

const progressBar =
document.getElementById('progressBar')

video.addEventListener('timeupdate', () => {

    const progress =
    (video.currentTime / video.duration) * 100

    progressBar.value = progress

    localStorage.setItem(
        'video-progress',
        video.currentTime
    )

    if(
        (video.currentTime / video.duration) >= 0.95
    ){

        localStorage.setItem(
            'video-completed',
            'true'
        )
    }
})

progressBar.addEventListener('input', () => {

    const seekTime =
    (progressBar.value / 100) * video.duration

    video.currentTime = seekTime
})

const volumeSlider =
document.getElementById('volumeSlider')

volumeSlider.addEventListener('input', () => {

    video.volume = volumeSlider.value
})

const muteBtn =
document.getElementById('muteBtn')

muteBtn.addEventListener('click', () => {

    video.muted = !video.muted

    if(video.muted){

        muteBtn.textContent = 'Unmute'

    }else{

        muteBtn.textContent = 'Mute'
    }
})

const fullscreenBtn =
document.getElementById('fullscreenBtn')

const videoContainer =
document.querySelector('.video-container')

fullscreenBtn.addEventListener('click', () => {

    if(document.fullscreenElement){

        document.exitFullscreen()

    }else{

        videoContainer.requestFullscreen()
    }
})

const speedSelector =
document.getElementById('speedSelector')

speedSelector.addEventListener('change', () => {

    video.playbackRate =
    speedSelector.value
})

window.addEventListener('load', () => {

    const savedProgress =
    localStorage.getItem('video-progress')

    if(savedProgress){

        video.currentTime = savedProgress
    }
})

document.addEventListener('keydown', (e) => {

    switch(e.key){

        case ' ':

            e.preventDefault()

            if(video.paused){

                video.play()

                playPauseBtn.textContent = 'Pause'

            }else{

                video.pause()

                playPauseBtn.textContent = 'Play'
            }

            break

        case 'ArrowRight':

            video.currentTime += 5

            break

        case 'ArrowLeft':

            video.currentTime -= 5

            break

        case 'ArrowUp':

            video.volume =
            Math.min(video.volume + 0.1, 1)

            break

        case 'ArrowDown':

            video.volume =
            Math.max(video.volume - 0.1, 0)

            break

        case 'm':

        case 'M':

            video.muted = !video.muted

            break

        case 'f':

        case 'F':

            if(document.fullscreenElement){

                document.exitFullscreen()

            }else{

                videoContainer.requestFullscreen()
            }

            break
    }
})