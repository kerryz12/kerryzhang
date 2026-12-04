import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { SiApplemusic } from "react-icons/si";
import type { Track } from "../data/currentTrack";
import WindowDots from "./WindowDots";

const MusicPlayer = ({ track }: { track: Track }) => {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const trackName = `${track.title} by ${track.artist}`;

  const copyTrackLink = async () => {
    try {
      await navigator.clipboard.writeText(track.listenUrl);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };

  return (
    <div className="music-player" role="group" aria-label={trackName}>
      <div className="window-bar music-bar">
        <WindowDots />
        <p className="music-status" role="status">
          {copyStatus === "copied" && "Link copied"}
          {copyStatus === "failed" && "Copy unavailable"}
        </p>
        <a
          className="music-action"
          href={track.listenUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${track.title} in Apple Music`}
          title="Open in Apple Music"
        >
          <SiApplemusic aria-hidden="true" />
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
      <iframe
        className="music-screen"
        title={`Apple Music player for ${trackName}`}
        src={track.embedUrl}
        loading="lazy"
        allow="autoplay *; encrypted-media *"
        sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
      />
    </div>
  );
};

export default MusicPlayer;
