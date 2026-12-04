import { useEffect, useRef, useState } from "react";
import { Pause, Play, Repeat, Shuffle, SkipBack, SkipForward } from "lucide-react";
import type { Track } from "../data/currentTrack";

interface SpotifyController {
  addListener(event: "ready", listener: () => void): void;
  addListener(event: "playback_update", listener: (event: { data: { isPaused: boolean } }) => void): void;
  resume(): void;
  pause(): void;
  restart(): void;
  destroy(): void;
}

interface SpotifyIframeApi {
  createController(
    element: HTMLElement,
    options: { uri: string; width: string; height: number },
    onCreate: (controller: SpotifyController) => void,
  ): void;
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIframeApi) => void;
  }
}

let iframeApi: Promise<SpotifyIframeApi> | undefined;

const loadSpotifyIframeApi = () => {
  iframeApi ??= new Promise<SpotifyIframeApi>((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => {
      window.clearTimeout(timeout);
      delete window.onSpotifyIframeApiReady;
      script.remove();
      iframeApi = undefined;
      reject(new Error("Spotify iFrame API unavailable"));
    };
    const timeout = window.setTimeout(fail, 5000);

    window.onSpotifyIframeApiReady = (api) => {
      window.clearTimeout(timeout);
      script.removeEventListener("error", fail);
      delete window.onSpotifyIframeApiReady;
      resolve(api);
    };

    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.async = true;
    script.addEventListener("error", fail, { once: true });
    document.head.append(script);
  });

  return iframeApi;
};

const SpotifyPlayback = ({ track }: { track: Track }) => {
  const embedRef = useRef<HTMLDivElement>(null);
  const [controller, setController] = useState<SpotifyController>();
  const [isPaused, setIsPaused] = useState(true);
  const [showFallback, setShowFallback] = useState(false);
  const { spotifyId, title, artist } = track;
  const embedTitle = `Spotify player for ${title} by ${artist}`;

  useEffect(() => {
    const host = embedRef.current;
    if (!host) return;

    let active = true;
    let embed: SpotifyController | undefined;

    loadSpotifyIframeApi().then((api) => {
      if (!active) return;

      const placeholder = document.createElement("div");
      host.append(placeholder);
      api.createController(placeholder, { uri: `spotify:track:${spotifyId}`, width: "100%", height: 152 }, (created) => {
        if (!active) {
          created.destroy();
          return;
        }

        embed = created;
        host.querySelector("iframe")?.setAttribute("title", embedTitle);
        created.addListener("ready", () => {
          if (active) setController(created);
        });
        created.addListener("playback_update", ({ data }) => {
          if (active) setIsPaused(data.isPaused);
        });
      });
    }).catch(() => {
      if (active) setShowFallback(true);
    });

    return () => {
      active = false;
      embed?.destroy();
      host.replaceChildren();
    };
  }, [spotifyId, embedTitle]);

  const playLabel = isPaused ? "Play track" : "Pause track";

  return (
    <>
      <div className="music-screen">
        <div className="music-embed" ref={embedRef} hidden={showFallback} />
        {showFallback && (
          <iframe
            title={embedTitle}
            src={`https://open.spotify.com/embed/track/${spotifyId}`}
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
      <div className="music-controls" role="group" aria-label="Playback controls">
        <button className="music-action" type="button" aria-label="Shuffle" title="Shuffle needs multiple tracks" disabled>
          <Shuffle aria-hidden="true" />
        </button>
        <button
          className="music-action"
          type="button"
          aria-label="Restart track"
          title="Restart track"
          disabled={!controller}
          onClick={() => controller?.restart()}
        >
          <SkipBack aria-hidden="true" />
        </button>
        <button
          className="music-action music-play"
          type="button"
          aria-label={playLabel}
          title={playLabel}
          disabled={!controller}
          onClick={() => isPaused ? controller?.resume() : controller?.pause()}
        >
          {isPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </button>
        <button className="music-action" type="button" aria-label="Next track" title="No next track" disabled>
          <SkipForward aria-hidden="true" />
        </button>
        <button className="music-action" type="button" aria-label="Repeat" title="Repeat unavailable" disabled>
          <Repeat aria-hidden="true" />
        </button>
      </div>
    </>
  );
};

export default SpotifyPlayback;
