import React, { useState, useEffect, useRef } from 'react';
import SplashScreen from './components/SplashScreen';
import XWingCursor from './components/XWingCursor';
import StarfieldBackground from './components/StarfieldBackground';
import LiquidNavbar from './components/LiquidNavbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import PortfolioSection from './components/PortfolioSection';
import ProjectDetailView from './components/ProjectDetailView';
import ContactSection from './components/ContactSection';
import { PLAYLIST_TRACKS, PROFILE } from './data/portfolioData';

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [dropLanyard, setDropLanyard] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [portfolioTab, setPortfolioTab] = useState('projects');
  const [selectedProject, setSelectedProject] = useState(null);

  // Shared Audio Player State (Navbar button + Spotify-style card)
  const audioRef = useRef(null);
  const [currentTrackIdx, setCurrentTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const [currentTimeLabel, setCurrentTimeLabel] = useState('00:00');
  const [durationLabel, setDurationLabel] = useState(
    PLAYLIST_TRACKS[0].durationLabel
  );

  useEffect(() => {
    const audio = new Audio(PLAYLIST_TRACKS[0].src);
    audio.volume = 0.45;
    audioRef.current = audio;

    const onTimeUpdate = () => {
      const cur = audio.currentTime || 0;
      const dur = audio.duration || 0;
      setCurrentTimeLabel(formatTime(cur));
      if (dur > 0) {
        setDurationLabel(formatTime(dur));
        setProgressPct((cur / dur) * 100);
      }
    };

    const onLoadedMetadata = () => {
      if (audio.duration > 0) {
        setDurationLabel(formatTime(audio.duration));
      }
    };

    const onEnded = () => {
      setCurrentTrackIdx((prev) => {
        const nextIdx = (prev + 1) % PLAYLIST_TRACKS.length;
        audio.src = PLAYLIST_TRACKS[nextIdx].src;
        audio.play().catch(() => {});
        return nextIdx;
      });
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  // Scroll Spy for Active Section when on Main Page
  useEffect(() => {
    if (selectedProject) return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + 220;
      const sections = ['home', 'about', 'portfolio', 'contact'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [selectedProject]);

  const handleToggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const handleSelectTrack = (idx) => {
    const audio = audioRef.current;
    if (!audio) return;
    setCurrentTrackIdx(idx);
    audio.src = PLAYLIST_TRACKS[idx].src;
    setDurationLabel(PLAYLIST_TRACKS[idx].durationLabel);
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {});
  };

  const handleNextTrack = () => {
    const next = (currentTrackIdx + 1) % PLAYLIST_TRACKS.length;
    handleSelectTrack(next);
  };

  const handlePrevTrack = () => {
    const prev =
      (currentTrackIdx - 1 + PLAYLIST_TRACKS.length) % PLAYLIST_TRACKS.length;
    handleSelectTrack(prev);
  };

  const handleSeekPct = (pct) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    audio.currentTime = (pct / 100) * audio.duration;
    setProgressPct(pct);
  };

  const handleNavigate = (sectionId) => {
    if (selectedProject) {
      setSelectedProject(null);
      setActiveSection(sectionId);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }

    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectPortfolioTab = (tabId) => {
    setPortfolioTab(tabId);
    handleNavigate('portfolio');
  };

  return (
    <div className="app-shell">
      <XWingCursor />

      {showSplash && (
        <SplashScreen
          onReleaseDrop={() => setDropLanyard(true)}
          onFinish={() => setShowSplash(false)}
        />
      )}

      <StarfieldBackground />

      <LiquidNavbar
        activeSection={selectedProject ? 'portfolio' : activeSection}
        onNavigate={handleNavigate}
        isPlaying={isPlaying}
        onToggleAudio={handleToggleAudio}
      />

      <main className="main-content">
        {selectedProject ? (
          <ProjectDetailView
            project={selectedProject}
            onBack={() => setSelectedProject(null)}
          />
        ) : (
          <>
            <HeroSection
              onNavigate={handleNavigate}
              dropLanyard={dropLanyard}
            />

            <AboutSection
              onSelectPortfolioTab={handleSelectPortfolioTab}
              audioState={{
                isPlaying,
                currentTrackIdx,
                progressPct,
                currentTimeLabel,
                durationLabel,
                onTogglePlay: handleToggleAudio,
                onSelectTrack: handleSelectTrack,
                onNextTrack: handleNextTrack,
                onPrevTrack: handlePrevTrack,
                onSeekPct: handleSeekPct,
              }}
            />

            <PortfolioSection
              activeTab={portfolioTab}
              onTabChange={setPortfolioTab}
              onOpenProject={(proj) => setSelectedProject(proj)}
            />

            <ContactSection />
          </>
        )}
      </main>

      <footer className="cyber-footer">
        <div className="section-container footer-inner">
          <div className="footer-brand">
            <img
              src="./images/logo-light.png"
              alt="RAS Logo"
              className="footer-logo-img"
            />
            <span className="footer-ras">RAS</span>
            <span className="footer-quote">"{PROFILE.quote}"</span>
          </div>
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} {PROFILE.fullName}. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
