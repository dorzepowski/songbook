import { expect, test, describe } from "vitest";
import { parser } from "./parser";

describe("TxtParser", () => {
  const txtParser = parser("#txt");

  test("parse simple text", () => {
    const input = `#t Cicha noc
#k Kolędy
#g G          D7
#w Cicha noc, święta noc,
#g G
#w Pokój niesie ludziom wszem,
#g C          G
#w A u żłóbka Matka święta,
#g C           G
#w Czuwa sama, uśmiechnięta,
#g C              D7
#w Nad dzieciątka snem.`;

    const song = txtParser.parse(1, input);

    expect(song).toMatchInlineSnapshot(`
      {
        "categories": [
          "Kolędy",
        ],
        "id": 1,
        "sections": [
          {
            "lines": [
              {
                "chords": [
                  {
                    "chord": "G",
                    "position": 0,
                  },
                  {
                    "chord": "D7",
                    "position": 11,
                  },
                ],
                "text": "Cicha noc, święta noc,",
              },
              {
                "chords": [
                  {
                    "chord": "G",
                    "position": 0,
                  },
                ],
                "text": "Pokój niesie ludziom wszem,",
              },
              {
                "chords": [
                  {
                    "chord": "C",
                    "position": 0,
                  },
                  {
                    "chord": "G",
                    "position": 11,
                  },
                ],
                "text": "A u żłóbka Matka święta,",
              },
              {
                "chords": [
                  {
                    "chord": "C",
                    "position": 0,
                  },
                  {
                    "chord": "G",
                    "position": 12,
                  },
                ],
                "text": "Czuwa sama, uśmiechnięta,",
              },
              {
                "chords": [
                  {
                    "chord": "C",
                    "position": 0,
                  },
                  {
                    "chord": "D7",
                    "position": 15,
                  },
                ],
                "text": "Nad dzieciątka snem.",
              },
            ],
            "type": "verse",
          },
        ],
        "title": "Cicha noc",
      }
    `)
  });

  test("should parse complex text", () => {
    const input = `#t Dzisiaj w Betlejem
#k Kolędy, Boże Narodzenie
#z
#g G          D7
#w Dzisiaj w Betlejem,
#g G
#w dzisiaj w Betlejem,
#g C          G
#w Wesoła nowina,
#g C           G
#w że Panna czysta,
#g C              D7
#w że Panna czysta.
#w Porodziła Syna.

#g G          D7
#r Chrystus się rodzi,
#r nas oswobodzi,
#r anieli grają,
#r króle witają,
#g G          C
#r Pasterze śpiewają,
#r bydlęta klękają,
#r cuda, cuda ogłaszają.

#z
#g G          D7
#w Maryja panna,
#g G
#w Maryja panna,
#g C          G
#w Dzieciątko piastuje,
#g C           G
#w I Józef święty,
#g C              D7
#w i Józef święty,
#w ono pielęgnuje.`;

    const song = txtParser.parse(2, input);

    expect(song).toMatchInlineSnapshot(`
      {
        "categories": [
          "Kolędy",
          "Boże Narodzenie",
        ],
        "id": 2,
        "sections": [
          {
            "lines": [
              {
                "chords": [
                  {
                    "chord": "G",
                    "position": 0,
                  },
                  {
                    "chord": "D7",
                    "position": 11,
                  },
                ],
                "text": "Dzisiaj w Betlejem,",
              },
              {
                "chords": [
                  {
                    "chord": "G",
                    "position": 0,
                  },
                ],
                "text": "dzisiaj w Betlejem,",
              },
              {
                "chords": [
                  {
                    "chord": "C",
                    "position": 0,
                  },
                  {
                    "chord": "G",
                    "position": 11,
                  },
                ],
                "text": "Wesoła nowina,",
              },
              {
                "chords": [
                  {
                    "chord": "C",
                    "position": 0,
                  },
                  {
                    "chord": "G",
                    "position": 12,
                  },
                ],
                "text": "że Panna czysta,",
              },
              {
                "chords": [
                  {
                    "chord": "C",
                    "position": 0,
                  },
                  {
                    "chord": "D7",
                    "position": 15,
                  },
                ],
                "text": "że Panna czysta.",
              },
              {
                "chords": undefined,
                "text": "Porodziła Syna.",
              },
            ],
            "type": "verse",
          },
          {
            "lines": [
              {
                "chords": [
                  {
                    "chord": "G",
                    "position": 0,
                  },
                  {
                    "chord": "D7",
                    "position": 11,
                  },
                ],
                "text": "Chrystus się rodzi,",
              },
              {
                "chords": undefined,
                "text": "nas oswobodzi,",
              },
              {
                "chords": undefined,
                "text": "anieli grają,",
              },
              {
                "chords": undefined,
                "text": "króle witają,",
              },
              {
                "chords": [
                  {
                    "chord": "G",
                    "position": 0,
                  },
                  {
                    "chord": "C",
                    "position": 11,
                  },
                ],
                "text": "Pasterze śpiewają,",
              },
              {
                "chords": undefined,
                "text": "bydlęta klękają,",
              },
              {
                "chords": undefined,
                "text": "cuda, cuda ogłaszają.",
              },
            ],
            "type": "chorus",
          },
          {
            "lines": [
              {
                "chords": [
                  {
                    "chord": "G",
                    "position": 0,
                  },
                  {
                    "chord": "D7",
                    "position": 11,
                  },
                ],
                "text": "Maryja panna,",
              },
              {
                "chords": [
                  {
                    "chord": "G",
                    "position": 0,
                  },
                ],
                "text": "Maryja panna,",
              },
              {
                "chords": [
                  {
                    "chord": "C",
                    "position": 0,
                  },
                  {
                    "chord": "G",
                    "position": 11,
                  },
                ],
                "text": "Dzieciątko piastuje,",
              },
              {
                "chords": [
                  {
                    "chord": "C",
                    "position": 0,
                  },
                  {
                    "chord": "G",
                    "position": 12,
                  },
                ],
                "text": "I Józef święty,",
              },
              {
                "chords": [
                  {
                    "chord": "C",
                    "position": 0,
                  },
                  {
                    "chord": "D7",
                    "position": 15,
                  },
                ],
                "text": "i Józef święty,",
              },
              {
                "chords": undefined,
                "text": "ono pielęgnuje.",
              },
            ],
            "type": "verse",
          },
        ],
        "title": "Dzisiaj w Betlejem",
      }
    `)
  });

  test("should skip lines not starting with #", () => {
    const input = `#t Title
Random line to skip
#w Verse line`;
    const song = txtParser.parse(3, input);
    expect(song.title).toBe("Title");
    expect(song.sections).toHaveLength(1);
    expect(song.sections[0].lines).toHaveLength(1);
    expect(song.sections[0].lines[0].text).toBe("Verse line");
  });

  test("should parse file 1.txt", () => {
    const filePath = "src/datasync/__tests__/public/1.txt";
    const song = txtParser.parseFile(filePath);
    expect(song.id).toBe(1);
    expect(song.title).toBe("Cicha noc");
  });
});
