import { Song, SongSection, ChordLine } from '@/data/songs';
import { Music } from 'lucide-react';

interface LyricsDisplayProps {
  song: Song;
  showChords?: boolean;
}

function ChordLineDisplay({ line, showChords }: { line: ChordLine; showChords: boolean }) {
  if (!showChords || !line.chords || line.chords.length === 0) {
    return <div className="lyrics-text">{line.text}</div>;
  }

  // Build chord line by inserting chords at their positions
  const sortedChords = [...line.chords].sort((a, b) => a.position - b.position);
  
  // Calculate how much extra space each chord adds
  let chordLine = '';
  let currentPos = 0;
  
  sortedChords.forEach((chord) => {
    // Pad with spaces to reach the chord position
    while (currentPos < chord.position) {
      chordLine += ' ';
      currentPos++;
    }
    chordLine += chord.chord;
    currentPos += chord.chord.length;
  });

  return (
    <div className="font-mono">
      <div className="chord text-sm font-semibold whitespace-pre leading-relaxed">{chordLine}</div>
      <div className="lyrics-text">{line.text}</div>
    </div>
  );
}

function SectionDisplay({ section, showChords }: { section: SongSection; showChords: boolean }) {
  const isChorus = section.type === 'chorus';
  const sectionLabel = section.type === 'verse' 
    ? `Zwrotka ${section.number}` 
    : section.type === 'chorus' 
    ? 'Refren' 
    : 'Most';

  return (
    <div className={`${isChorus ? 'bg-card rounded-xl p-4 border' : ''}`}>
      <div className={`flex items-center gap-2 mb-3 text-xs uppercase tracking-wider font-semibold ${isChorus ? 'text-primary' : 'text-muted-foreground'}`}>
        {isChorus && <Music className="w-4 h-4" />}
        {sectionLabel}
      </div>
      <div className={`space-y-1 ${isChorus ? 'refrain-block' : ''}`}>
        {section.lines.map((line, index) => (
          <ChordLineDisplay key={index} line={line} showChords={showChords} />
        ))}
      </div>
    </div>
  );
}

export function LyricsDisplay({ song, showChords = true }: LyricsDisplayProps) {
  return (
    <div className="space-y-6">
      {song.sections.map((section, index) => (
        <SectionDisplay key={index} section={section} showChords={showChords} />
      ))}
    </div>
  );
}
