import React from 'react'
import './VideoPlayer.css'

const VideoPlayer = ({ playState, setPlayState }) => {
 
  return (
    <div
      className={`video-player ${playState ? '' : 'hide'}`}
      onClick={() => setPlayState(false)}
    >
      <video
        src="/college-video.mp4.mp4"
        controls
        autoPlay
        muted
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  )
}

export default VideoPlayer
