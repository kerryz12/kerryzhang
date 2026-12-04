import sampleAudioUrl from "../assets/gymnopedie-no-1.mp3";

export interface Track {
  title: string;
  artist: string;
  listenUrl: string;
  audioUrl?: string;
  sample?: boolean;
}

export const currentTrack: Track = {
  title: "Gymnopédie No. 1",
  artist: "Erik Satie · Robin Alciatore",
  listenUrl: "https://commons.wikimedia.org/wiki/File:Erik_Satie_-_gymnopedies_-_la_1_ere._lent_et_douloureux.ogg",
  audioUrl: sampleAudioUrl,
  sample: true,
};
