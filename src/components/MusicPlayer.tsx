import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { SiSpotify } from "react-icons/si";
import type { Track } from "../data/currentTrack";
import SpotifyPlayback from "./SpotifyPlayback";
import WindowDots from "./WindowDots";

const MusicPlayer = ({ track }: { track: Track }) => {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const trackName = `${track.title} by ${track.artist}`;
  const listenUrl = `https://open.spotify.com/track/${track.spotifyId}`;

  const copyTrackLink = async () => {
    try {
      await navigator.clipboard.writeText(listenUrl);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };

  return (
    <div className="music-player" role="group" aria-label={`Now playing ${trackName}`}>
      <div className="window-bar music-bar">
        <WindowDots />
        <span className="music-title">Now Playing</span>
        <p className="music-status" role="status">
          {copyStatus === "copied" && "Copied"}
          {copyStatus === "failed" && "Copy failed"}
        </p>
        <a
          className="music-action"
          href={listenUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${track.title} in Spotify`}
          title="Open in Spotify"
        >
          <SiSpotify aria-hidden="true" />
        </a>
        <button
          className="music-action"
          type="button"
          aria-label="Copy song link"
          title="Copy song link"
          onClick={copyTrackLink}
        >
          {copyStatus === "copied" ? <Check aria-hidden="true" /> : <Link2 aria-hidden="true" />}
        </button>
      </div>
      <SpotifyPlayback key={track.spotifyId} track={track} />
    </div>
  );
};

export default MusicPlayer;
