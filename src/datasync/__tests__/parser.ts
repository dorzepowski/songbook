import {ChordLine, Song, SongSection} from "@/data/types.ts";
import {songSchema} from "@/datasync/__tests__/schemas.ts";
import * as fs from "node:fs";
import path from "path";



export interface Parser {
  parseFile(file: string): Song
  parse(id: number, input: string): Song
}

export type Format = '#txt' | 'json'

export function parser(format: Format): Parser {
  switch (format) {
    case '#txt':
      return new TxtParser();
    case 'json':
      return new JsonParser();
    default:
      throw new Error(`Unsupported format: ${format}`);
  }
}

abstract class FileParser {
  parseFile(file: string): Song {
    if (!fs.existsSync(file)) {
      throw new Error(`File not found: ${file}`);
    }
    const nameWithoutExtension = path.basename(file, path.extname(file));
    const id = Number(nameWithoutExtension)
    if (isNaN(id)) {
      throw new Error(`Invalid file name: ${file}, expected the name to be id`);
    }
    const content = fs.readFileSync(file, 'utf-8');
    return this.parse(id, content);
  }

  abstract parse(id: number, input: string): Song
}

class TxtParser extends FileParser implements Parser {
  parse(id: number, input: string): Song {
    const lines = input.split("\n");
    const song: Song = {
      id,
      title: "",
      categories: [],
      sections: [],
    };

    let currentSection: SongSection | null = null;
    let lastChords: { position: number; chord: string }[] | undefined = undefined;
    let lastSectionWasZ = false;

    for (let line of lines) {
      // "if the line doesn't start with #, then skip it"
      if (!line.startsWith("#")) continue;

      const discriminator = line.substring(0, 2);
      // We use substring(3) to get content after "#x ", 
      // but for markers like #z it might be just "#z"
      const content = line.length > 3 ? line.substring(3) : "";

      switch (discriminator) {
        case "#t":
          song.title = content.trim();
          break;
        case "#k":
          song.categories = content.split(",").map((s) => s.trim()).filter(s => s.length > 0);
          break;
        case "#g":
          lastChords = this.parseChords(line.substring(3));
          break;
        case "#w":
          if (!currentSection || currentSection.type !== "verse" || lastSectionWasZ) {
            currentSection = { type: "verse", lines: [] };
            song.sections.push(currentSection);
            lastSectionWasZ = false;
          }
          currentSection.lines.push({ text: content.trimEnd(), chords: lastChords });
          lastChords = undefined;
          break;
        case "#r":
          if (!currentSection || currentSection.type !== "chorus") {
            currentSection = { type: "chorus", lines: [] };
            song.sections.push(currentSection);
            lastSectionWasZ = false;
          }
          currentSection.lines.push({ text: content.trimEnd(), chords: lastChords });
          lastChords = undefined;
          break;
        case "#z":
          lastSectionWasZ = true;
          break;
      }
    }

    return song;
  }

  private parseChords(line: string): { position: number; chord: string }[] {
    const chords: { position: number; chord: string }[] = [];
    let i = 0;
    while (i < line.length) {
      if (line[i] !== " ") {
        const start = i;
        let chord = "";
        while (i < line.length && line[i] !== " ") {
          chord += line[i];
          i++;
        }
        chords.push({ position: start, chord });
      } else {
        i++;
      }
    }
    return chords;
  }
}

class JsonParser extends FileParser implements Parser {
  parse(id:number, input: string): Song {
    const obj = JSON.parse(input);
    return songSchema.parse(obj)
  }
}
