import Hls from 'hls.js'

document.querySelector('#app').innerHTML = `
<div class="video-container">
    <video id="video-player"></video>

    <div class="controls-container">

        <button data-testid="play-pause-button" id="playPause">
            Play
        </button>

        <input
            type="range"
            data-testid="progress-bar"
            id="progressBar"
            min="0"
            max="100"
            value="0"
        >

        <input
            type="range"
            data-testid="volume-slider"
            id="volumeSlider"
            min="0"
            max="1"
            step="0.1"
            value="1"
        >

        <button data-testid="mute-button" id="muteBtn">
            Mute
        </button>

        <select data-testid="quality-selector" id="qualitySelector">
            <option>Auto</option>
        </select>

        <select
            data-testid="playback-speed-selector"
            id="speedSelector"
        >
            <option value="0.5">0.5x</option>
            <option value="1" selected>1x</option>
            <option value="1.5">1.5x</option>
            <option value="2">2x</option>
        </select>

        <button data-testid="fullscreen-button" id="fullscreenBtn">
            Fullscreen
        </button>

        <div data-testid="current-bitrate-display" id="bitrateDisplay">
            Bitrate
        </div>

    </div>
</div>
`

const video = document.getElementById('video-player')

const manifestUrl =
'PASTE_YOUR_MASTER_M3U8_URL_HERE'

if (Hls.isSupported()) {

    const hls = new Hls()

    hls.loadSource(manifestUrl)

    hls.attachMedia(video)

    hls.on(Hls.Events.MANIFEST_PARSED, () => {

        const qualitySelector =
        document.getElementById('qualitySelector')

        hls.levels.forEach((level, index) => {

            const option = document.createElement('option')

            option.value = index

            option.text =
            `${level.height}p`

            qualitySelector.appendChild(option)
        })

        video.play()
    })

    document
    .getElementById('qualitySelector')
    .addEventListener('change', (e) => {

        if (e.target.value === 'Auto') {
            hls.currentLevel = -1
        } else {
            hls.currentLevel = Number(e.target.value)
        }
    })

    hls.on(Hls.Events.LEVEL_SWITCHED, (_, data) => {

        const level = hls.levels[data.level]

        document.getElementById('bitrateDisplay')
        .textContent =
        `${Math.round(level.bitrate / 1000)} kbps`
    })
}

const playPause =
document.getElementById('playPause')

playPause.addEventListener('click', () => {

    if (video.paused) {
        video.play()
        playPause.textContent = 'Pause'
    } else {
        video.pause()
        playPause.textContent = 'Play'
    }
})

const progressBar =
document.getElementById('progressBar')

video.addEventListener('timeupdate', () => {

    progressBar.value =
    (video.currentTime / video.duration) * 100

    localStorage.setItem(
        'video-progress',
        video.currentTime
    )

    if (
        (video.currentTime / video.duration) >= 0.95
    ) {
        localStorage.setItem(
            'video-completed',
            'true'
        )
    }
})

progressBar.addEventListener('input', () => {

    video.currentTime =
    (progressBar.value / 100) * video.duration
})

const volumeSlider =
document.getElementById('volumeSlider')

volumeSlider.addEventListener('input', () => {

    video.volume = volumeSlider.value
})

document
.getElementById('muteBtn')
.addEventListener('click', () => {

    video.muted = !video.muted
})

document
.getElementById('speedSelector')
.addEventListener('change', (e) => {

    video.playbackRate = e.target.value
})

document
.getElementById('fullscreenBtn')
.addEventListener('click', () => {

    document
    .querySelector('.video-container')
    .requestFullscreen()
})

window.addEventListener('load', () => {

    const savedProgress =
    localStorage.getItem('video-progress')

    if (savedProgress) {
        video.currentTime = savedProgress
    }
})

document.addEventListener('keydown', (e) => {

    switch (e.key) {

        case ' ':
            e.preventDefault()

            if (video.paused) {
                video.play()
            } else {
                video.pause()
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
            document
            .querySelector('.video-container')
            .requestFullscreen()
            break
    }
})