import { useRef, useState } from "react";
import { Headphones, Pause, Play } from "lucide-react";
import type { Track } from "../data/currentTrack";

const meterHeights = [7, 13, 9, 21, 16, 26, 11, 17, 7];

function formatTime(seconds: number) {
  const wholeSeconds = Math.floor(seconds);
  const minutes = Math.floor(wholeSeconds / 60);
  return `${minutes}:${String(wholeSeconds % 60).padStart(2, "0")}`;
}

const MusicPlayer = ({ track }: { track: Track }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [position, setPosition] = useState(0);
  const [playbackError, setPlaybackError] = useState(false);

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }

    setPlaybackError(false);
    if (audio.error) audio.load();
    try {
      await audio.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setPlaybackError(true);
      }
    }
  };

  const seek = (seconds: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = seconds;
    setPosition(seconds);
  };

  return (
    <div className="music-player" role="group" aria-labelledby="music-title">
      <div className="window-bar music-bar">
        <Headphones size={16} aria-hidden="true" />
        <h3 id="music-title">On repeat</h3>
        {track.sample && <span>Sample track</span>}
      </div>
      <div className="music-screen graph-paper">
        <div className="music-track">
          <div>
            <p className="track-title">{track.title}</p>
            <p className="track-artist">{track.artist}</p>
          </div>
          <div className="music-meter" data-playing={playing} aria-hidden="true">
            {meterHeights.map((height, index) => (
              <span key={index} style={{ height, animationDelay: `${index * -95}ms` }} />
            ))}
          </div>
        </div>
        {track.audioUrl && (
          <>
            <audio
              ref={audioRef}
              src={track.audioUrl}
              preload="none"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
              onError={() => {
                setPlaying(false);
                setPlaybackError(true);
              }}
              onDurationChange={({ currentTarget }) => {
                setDuration(Number.isFinite(currentTarget.duration) ? currentTarget.duration : 0);
              }}
              onTimeUpdate={({ currentTarget }) => setPosition(currentTarget.currentTime)}
            />
            <div className="music-controls">
              <button
                className="music-play"
                type="button"
                aria-label={playing ? "Pause track" : "Play track"}
                onClick={togglePlayback}
              >
                {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
              </button>
              <div className="music-timeline">
                <input
                  className="music-seek"
                  type="range"
                  min={0}
                  max={duration}
                  step="any"
                  value={Math.min(position, duration)}
                  disabled={!duration || playbackError}
                  aria-label="Playback position"
                  aria-valuetext={duration ? `${formatTime(position)} of ${formatTime(duration)}` : undefined}
                  onChange={({ currentTarget }) => seek(currentTarget.valueAsNumber)}
                />
                <div className="music-time" aria-hidden="true">
                  <span>{formatTime(position)}</span>
                  <span>{duration ? formatTime(duration) : "–:––"}</span>
                </div>
              </div>
            </div>
            {playbackError && <p className="music-error" role="status">Playback is unavailable.</p>}
          </>
        )}
        <a className="music-link" href={track.listenUrl} target="_blank" rel="noopener noreferrer">
          Open track
        </a>
      </div>
    </div>
  );
};

export default MusicPlayer;
