import React, { useEffect, useRef, useState } from 'react';
import './App.css';
import Intro from './components/Intro';
import Photos from './components/Photos';
import MessageBoard from './components/MessageBoard';
import MusicPlayer from './components/MusicPlayer';

function App() {
  const audioRef = useRef(null);
  const [currentTrack, setCurrentTrack] = useState('Track1.mp3');

  useEffect(() => {
    // Auto-play music when website opens
    const playMusic = async () => {
      try {
        if (audioRef.current) {
          audioRef.current.volume = 0.2; // Set volume to 20%
          await audioRef.current.play();
        }
      } catch (error) {
        // Some browsers may block autoplay, but we try anyway
        console.log('Autoplay prevented:', error);
      }
    };

    // Try to play immediately
    playMusic();

    // Also try after a short delay in case browser blocks initial autoplay
    const timeout = setTimeout(() => {
      playMusic();
    }, 500);

    return () => clearTimeout(timeout);
  }, []);

  const handleMusicChange = (trackFile) => {
    setCurrentTrack(trackFile);
    if (audioRef.current) {
      const wasPlaying = !audioRef.current.paused;
      const currentVolume = audioRef.current.volume;
      audioRef.current.pause();
      audioRef.current.src = `/music/${trackFile}`;
      audioRef.current.volume = currentVolume || 0.2; // Maintain volume or set to 20%
      audioRef.current.load();
      if (wasPlaying) {
        setTimeout(() => {
          if (audioRef.current) {
            audioRef.current.play().catch(err => {
              console.log('Play error:', err);
            });
          }
        }, 100);
      }
    }
  };

  return (
    <div className="App">
      {/* Audio element that auto-plays */}
      <audio
        ref={audioRef}
        loop
        preload="auto"
        volume={0.2}
      >
        <source src={`/music/${currentTrack}`} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      <MusicPlayer 
        audioRef={audioRef} 
        onMusicChange={handleMusicChange}
        currentTrack={currentTrack}
      />
      
      <Intro />
      <Photos />
      <MessageBoard />
    </div>
  );
}

export default App;

