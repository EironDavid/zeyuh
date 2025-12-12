import React, { useState, useEffect } from 'react';
import './MusicPlayer.css';

const MusicPlayer = ({ audioRef, onMusicChange, currentTrack: propCurrentTrack }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(propCurrentTrack || 'Track1.mp3');
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isSeeking, setIsSeeking] = useState(false);

  // Sync with prop when it changes
  useEffect(() => {
    if (propCurrentTrack && propCurrentTrack !== currentTrack) {
      setCurrentTrack(propCurrentTrack);
      setCurrentTime(0);
      setDuration(0);
    }
  }, [propCurrentTrack, currentTrack]);

  // List of available music tracks
  const musicTracks = [
    { name: 'Track 1', file: 'Track1.mp3' },
    { name: 'Track 2', file: 'Track2.mp3' },
    { name: 'Track 3', file: 'Track3.mp3' },
    { name: 'Track 4', file: 'Track4.mp3' },
    { name: 'Track 5', file: 'Track5.mp3' },
  ];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Set initial volume to 20%
    audio.volume = 0.2;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => setIsPlaying(false);
    const handleTimeUpdate = () => {
      if (!isSeeking) {
        setCurrentTime(audio.currentTime);
      }
    };
    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };
    const handleDurationChange = () => {
      setDuration(audio.duration);
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('durationchange', handleDurationChange);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('durationchange', handleDurationChange);
    };
  }, [audioRef, isSeeking]);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
  };

  const handleTrackChange = (track) => {
    setCurrentTrack(track.file);
    if (onMusicChange) {
      onMusicChange(track.file);
    }
    setShowPlaylist(false);
    
    // If music was playing, continue playing the new track
    const audio = audioRef.current;
    if (isPlaying && audio) {
      setTimeout(() => {
        if (audio) {
          audio.volume = 0.2; // Ensure volume stays at 20%
          audio.play();
        }
      }, 100);
    }
  };

  const handleVolumeChange = (e) => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = e.target.value / 100;
    }
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (audio) {
      const seekTime = (e.target.value / 100) * duration;
      audio.currentTime = seekTime;
      setCurrentTime(seekTime);
    }
  };

  const handleSeekStart = () => {
    setIsSeeking(true);
  };

  const handleSeekEnd = () => {
    setIsSeeking(false);
  };

  const skipBackward = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = Math.max(0, audio.currentTime - 10);
    }
  };

  const skipForward = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = Math.min(duration, audio.currentTime + 10);
    }
  };

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="music-player">
      <div className="music-progress-section">
        <div className="progress-controls">
          <button 
            className="skip-btn" 
            onClick={skipBackward}
            aria-label="Skip backward 10 seconds"
          >
            ⏪
          </button>
          <button 
            className="play-pause-btn" 
            onClick={togglePlayPause}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? '⏸️' : '▶️'}
          </button>
          <button 
            className="skip-btn" 
            onClick={skipForward}
            aria-label="Skip forward 10 seconds"
          >
            ⏩
          </button>
        </div>
        
        <div className="progress-bar-container">
          <span className="time-display">{formatTime(currentTime)}</span>
          <input
            type="range"
            min="0"
            max="100"
            value={progressPercentage}
            onChange={handleSeek}
            onMouseDown={handleSeekStart}
            onMouseUp={handleSeekEnd}
            onTouchStart={handleSeekStart}
            onTouchEnd={handleSeekEnd}
            className="progress-slider"
          />
          <span className="time-display">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="music-controls">
        <div className="music-info">
          <button 
            className="track-selector-btn"
            onClick={() => setShowPlaylist(!showPlaylist)}
          >
            🎵 {musicTracks.find(t => t.file === currentTrack)?.name || 'Select Music'}
            <span className="dropdown-arrow">{showPlaylist ? '▲' : '▼'}</span>
          </button>
          
          {showPlaylist && (
            <div className="playlist-dropdown">
              {musicTracks.map((track, index) => (
                <button
                  key={index}
                  className={`playlist-item ${track.file === currentTrack ? 'active' : ''}`}
                  onClick={() => handleTrackChange(track)}
                >
                  {track.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="volume-control">
          <span>🔊</span>
          <input
            type="range"
            min="0"
            max="100"
            defaultValue="20"
            onChange={handleVolumeChange}
            className="volume-slider"
          />
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;

