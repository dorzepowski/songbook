export interface ChordLine {
  text: string;
  chords?: { position: number; chord: string }[];
}

export interface SongSection {
  type: 'verse' | 'chorus' | 'bridge';
  number?: number;
  lines: ChordLine[];
}

export interface Song {
  id: number;
  title: string;
  categories: string[];
  sections: SongSection[];
}
