import { useEffect, useId, useRef, useState } from "react";
import { AudioLines, FolderOpen, Pause, Play } from "lucide-react";
import { tracks, type Track } from "../data/tracks";
import AudioSpectrum from "./AudioSpectrum";
import SectionHeading from "./SectionHeading";

const timeLabel = (seconds: number) => {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
};

const MusicSection = () => {
  const [localTracks, setLocalTracks] = useState<Track[]>([]);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState("");
  const fileInputId = useId();
  const audio = useRef<HTMLAudioElement>(null);
  const context = useRef<AudioContext | null>(null);
  const analyser = useRef<AnalyserNode | null>(null);
  const fileUrls = useRef<string[]>([]);
  const playlist = [...tracks, ...localTracks];
  const track = playlist[active];

  useEffect(() => {
    const urls = fileUrls.current;
    return () => {
      void context.current?.close().catch(() => {});
      for (const url of urls) URL.revokeObjectURL(url);
    };
  }, []);

  const resetPlayback = () => {
    setPlaying(false);
    setElapsed(0);
    setDuration(0);
    setError("");
  };

  const select = (index: number) => {
    if (index === active) return;
    audio.current?.pause();
    resetPlayback();
    setActive(index);
  };

  const addFiles = (files: FileList | null) => {
    if (!files?.length) return;
    const added = Array.from(files, (file) => {
      const src = URL.createObjectURL(file);
      fileUrls.current.push(src);
      return { title: file.name.replace(/\.[^.]+$/, ""), artist: "Local file", src };
    });
    setLocalTracks([...localTracks, ...added]);
    select(playlist.length);
  };

  const togglePlayback = async () => {
    const element = audio.current;
    if (!element || !track) return;
    if (!element.paused) {
      element.pause();
      return;
    }

    setError("");
    if (!context.current && window.AudioContext) {
      try {
        const graph = new AudioContext();
        const meter = graph.createAnalyser();
        meter.fftSize = 1024;
        meter.smoothingTimeConstant = 0.82;
        graph.createMediaElementSource(element).connect(meter);
        meter.connect(graph.destination);
        context.current = graph;
        analyser.current = meter;
      } catch {
        analyser.current = null;
      }
    }
    void context.current?.resume().catch(() => {});

    const source = element.src;
    try {
      await element.play();
    } catch (problem) {
      if (element.src === source && !(problem instanceof DOMException && problem.name === "AbortError")) {
        setError("This track couldn’t play. Choose another track or add an audio file.");
      }
    }
  };

  return (
    <section className="music" id="music" aria-labelledby="music-title">
      <div className="container">
        <SectionHeading id="music-title" title="Music" />
        <div className="music-grid">
          <div className="music-visual" data-playing={playing}>
            <AudioSpectrum analyser={analyser} playing={playing} />
            <button
              type="button"
              className="playback-control"
              aria-label={playing ? "Pause track" : "Play track"}
              disabled={!track}
              onClick={() => void togglePlayback()}
            >
              {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            </button>
          </div>
          <div className="music-controls">
            <div className="current-track" aria-live="polite">
              <h3>{track?.title ?? "Choose a track"}</h3>
              {track && <p>{track.artist}</p>}
            </div>
            <div className="seek-control">
              <input
                type="range"
                min={0}
                max={duration || 1}
                step={0.01}
                value={Math.min(elapsed, duration)}
                aria-label="Playback position"
                aria-valuetext={`${timeLabel(elapsed)} of ${timeLabel(duration)}`}
                disabled={!duration}
                onChange={(event) => {
                  const time = Number(event.currentTarget.value);
                  if (audio.current) audio.current.currentTime = time;
                  setElapsed(time);
                }}
              />
              <div><span>{timeLabel(elapsed)}</span><span>{timeLabel(duration)}</span></div>
            </div>
            <ul className="playlist" role="list" aria-label="Playlist">
              {playlist.map(({ src, title, artist }, index) => (
                <li key={src}>
                  <button type="button" aria-pressed={index === active} onClick={() => select(index)}>
                    <AudioLines size={17} aria-hidden="true" />
                    <span>{title}</span>
                    <span>{artist}</span>
                  </button>
                </li>
              ))}
            </ul>
            <label className="add-files" htmlFor={fileInputId}>
              <FolderOpen size={17} aria-hidden="true" />
              Add audio files
              <input
                id={fileInputId}
                type="file"
                accept="audio/*,.flac,.m4a,.mp3,.ogg,.wav"
                multiple
                aria-label="Add audio files for this session"
                onChange={(event) => {
                  addFiles(event.currentTarget.files);
                  event.currentTarget.value = "";
                }}
              />
            </label>
            {error && <p className="music-error" role="status">{error}</p>}
          </div>
          <audio
            ref={audio}
            src={track?.src}
            crossOrigin="anonymous"
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onTimeUpdate={(event) => setElapsed(event.currentTarget.currentTime)}
            onDurationChange={(event) => {
              const length = event.currentTarget.duration;
              setDuration(Number.isFinite(length) ? length : 0);
            }}
            onError={() => {
              setPlaying(false);
              setError("This track couldn’t load. Choose another track or add an audio file.");
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default MusicSection;
