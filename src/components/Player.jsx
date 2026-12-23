import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX, Maximize } from 'lucide-react';
import DemoReel, { DEMO_DURATION } from './DemoReel';
import './Player.css';

const fmt = (s) => {
  if (!isFinite(s)) s = 0;
  const m = Math.floor(s / 60), sec = Math.floor(s % 60), f = Math.floor((s % 1) * 24);
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}:${String(f).padStart(2, '0')}`;
};

/**
 * Premium player with custom controls.
 * - `src` set   → real <video> playback.
 * - `src` empty → labelled DemoReel placeholder with the same controls.
 */
export default function Player({ src = '', poster = '', title = 'FILMFORGE', autoPlay = true }) {
  const box = useRef(null);
  const video = useRef(null);
  const [playing, setPlaying] = useState(autoPlay);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(src ? 0 : DEMO_DURATION);
  const [muted, setMuted] = useState(false);
  const [failed, setFailed] = useState(false);
  const isDemo = !src || failed;

  useEffect(() => {
    const v = video.current;
    if (!v || isDemo) return;
    if (playing) v.play().catch(() => setPlaying(false));
    else v.pause();
  }, [playing, isDemo]);

  const toggle = () => setPlaying((p) => !p);
  const seek = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const pct = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    if (!isDemo && video.current) video.current.currentTime = pct * dur;
  };
  const keySeek = (e) => {
    if (isDemo || !video.current) return;
    if (e.key === 'ArrowRight') video.current.currentTime += 5;
    if (e.key === 'ArrowLeft') video.current.currentTime -= 5;
  };
  const fullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else box.current?.requestFullscreen?.().catch(() => {});
  };

  return (
    <div ref={box} className={`player ${playing ? 'is-playing' : ''}`}>
      <div className="player__stage" onClick={toggle} data-cursor={playing ? 'PAUSE' : 'PLAY'}>
        {isDemo ? (
          <DemoReel playing={playing} title={title} onTime={setTime} />
        ) : (
          <video
            ref={video} src={src} poster={poster || undefined} playsInline muted={muted} preload="metadata"
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
            onEnded={() => setPlaying(false)}
            onError={() => setFailed(true)}
          />
        )}
        {isDemo && (
          <span className="player__notice demo-badge">
            {failed ? 'Video file not found — showing placeholder' : 'Demo placeholder · not client work'}
          </span>
        )}
      </div>

      <div className="player__bar">
        <button className="player__btn" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <span className="player__tc mono">{fmt(time)}</span>
        <div
          className="player__track" onClick={seek} onKeyDown={keySeek} role="slider" tabIndex={0}
          aria-label="Seek" aria-valuemin={0} aria-valuemax={Math.round(dur)} aria-valuenow={Math.round(time)}
          aria-valuetext={fmt(time)}
        >
          <span className="player__fill" style={{ transform: `scaleX(${dur ? time / dur : 0})` }} />
        </div>
        <span className="player__tc mono player__tc--dim">{fmt(dur)}</span>
        {!isDemo && (
          <button className="player__btn" onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Unmute' : 'Mute'}>
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        )}
        <button className="player__btn" onClick={fullscreen} aria-label="Toggle fullscreen"><Maximize size={18} /></button>
      </div>
    </div>
  );
}
