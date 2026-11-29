import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { REAL_PROJECT_VIDEO } from '@constants/brand';
import { useApp } from '@context/AppContext';

export default function ProjectVideoShowcase({ className = '' }) {
  const { language } = useApp();
  const isTe = language === 'te';
  
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.warn('Playback error:', err);
      });
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const dur = videoRef.current.duration || 1;
    setCurrentTime(current);
    setProgress((current / dur) * 100);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration || 0);
  };

  const handleSeek = (e) => {
    if (!videoRef.current || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    videoRef.current.currentTime = pos * duration;
    setProgress(pos * 100);
  };

  const handleFullscreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    } else if (videoRef.current.webkitRequestFullscreen) {
      videoRef.current.webkitRequestFullscreen();
    }
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className={`w-full ${className}`}>
      <div className="bg-[#1C1A17] border border-[#3E3830] overflow-hidden shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          
          {/* Video Player Display (7 Cols) */}
          <div className="lg:col-span-7 relative bg-black aspect-[16/10] sm:aspect-[16/9] flex items-center justify-center group overflow-hidden">
            <video
              ref={videoRef}
              src={REAL_PROJECT_VIDEO.src}
              poster={REAL_PROJECT_VIDEO.poster}
              playsInline
              muted={isMuted}
              loop
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onClick={togglePlay}
              className="w-full h-full object-cover cursor-pointer"
            />

            {/* Floating Play/Pause Action Overlay */}
            <button
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause walkthrough video' : 'Play walkthrough video'}
              className={`absolute inset-0 m-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#06102B]/85 border border-[#C2A477]/60 flex items-center justify-center text-[#F5F1E9] transition-all duration-300 shadow-xl ${
                isPlaying ? 'opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100' : 'opacity-100 scale-100'
              }`}
            >
              {isPlaying ? (
                <svg className="w-6 h-6 text-[#C2A477]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                </svg>
              ) : (
                <svg className="w-8 h-8 text-[#C2A477] ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              )}
            </button>

            {/* Video Watermark Badge */}
            <div className="absolute top-4 left-4 pointer-events-none flex items-center gap-2 bg-[#06102B]/80 backdrop-blur-xs border border-[#C2A477]/40 px-3 py-1 text-[0.62rem] uppercase tracking-[0.16em] text-[#F5F1E9]">
              <span className="w-2 h-2 rounded-full bg-[#00D2FF] animate-pulse" />
              <span>{REAL_PROJECT_VIDEO.badge}</span>
            </div>

            {/* Bottom Controls Bar */}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3 sm:p-4 flex flex-col gap-2 opacity-95 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {/* Scrub line */}
              <div
                onClick={handleSeek}
                className="w-full h-1.5 bg-white/20 hover:h-2 cursor-pointer transition-all duration-150 relative rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-[#C2A477] rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Controls row */}
              <div className="flex items-center justify-between text-white text-xs">
                <div className="flex items-center gap-3">
                  <button onClick={togglePlay} className="hover:text-[#C2A477] transition-colors focus:outline-none">
                    {isPlaying ? 'Pause' : 'Play'}
                  </button>
                  <span className="text-white/40">|</span>
                  <button onClick={toggleMute} className="hover:text-[#C2A477] transition-colors focus:outline-none">
                    {isMuted ? 'Unmute 🔇' : 'Mute 🔊'}
                  </button>
                  <span className="text-[0.68rem] text-white/60 tabular-nums">
                    {formatTime(currentTime)} / {formatTime(duration || 25)}
                  </span>
                </div>

                <button
                  onClick={handleFullscreen}
                  className="hover:text-[#C2A477] transition-colors focus:outline-none text-[0.7rem] uppercase tracking-wider"
                >
                  Fullscreen ⛶
                </button>
              </div>
            </div>
          </div>

          {/* Video Description & Site Narrative (5 Cols) */}
          <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between bg-[#24211D]">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-6 h-px bg-[#C2A477]" />
                <span className="text-[0.68rem] uppercase tracking-[0.2em] text-[#C2A477] font-semibold">
                  {isTe ? 'వాస్తవ ప్రాజెక్ట్ వీడియో' : 'Authentic Site Footage'}
                </span>
              </div>

              <h3
                className="font-serif text-2xl sm:text-3xl text-[#F5F1E9] font-medium leading-snug mb-4"
                style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
              >
                {isTe ? REAL_PROJECT_VIDEO.titleTe : REAL_PROJECT_VIDEO.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#C4BBB0] leading-relaxed mb-6 font-normal">
                {isTe ? REAL_PROJECT_VIDEO.descriptionTe : REAL_PROJECT_VIDEO.description}
              </p>

              {/* Verified Features Checklist */}
              <div className="space-y-2.5 pt-4 border-t border-[#3E3830]">
                <div className="flex items-center gap-2 text-xs text-[#E8E2D7]">
                  <span className="text-[#00D2FF]">✦</span>
                  <span>Fluted arched media alcove with warm 3000K LED glow</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#E8E2D7]">
                  <span className="text-[#00D2FF]">✦</span>
                  <span>Integrated soft-close storage joinery and display niches</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#E8E2D7]">
                  <span className="text-[#00D2FF]">✦</span>
                  <span>Executed by SRI SANA Interior specialists in Hyderabad</span>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-6 border-t border-[#3E3830] flex items-center justify-between">
              <span className="text-[0.7rem] uppercase tracking-[0.16em] text-[#A69B8D]">
                📍 {REAL_PROJECT_VIDEO.location}
              </span>
              <button
                onClick={togglePlay}
                className="text-xs uppercase tracking-widest text-[#C2A477] hover:text-white transition-colors font-medium flex items-center gap-1.5"
              >
                <span>{isPlaying ? 'Pause Video' : 'Watch Walkthrough'}</span>
                <span>{isPlaying ? '⏸' : '▶'}</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
