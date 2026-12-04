export type Track = {
  title: string;
  artist: string;
  src: string;
};

export const tracks: Track[] = [
  {
    title: "Soft Chords",
    artist: "Synth demo",
    src: `${import.meta.env.BASE_URL}audio/soft-chords.wav`,
  },
  {
    title: "Glass Arpeggio",
    artist: "Synth demo",
    src: `${import.meta.env.BASE_URL}audio/glass-arpeggio.wav`,
  },
];
