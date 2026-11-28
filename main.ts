// The Moon Finally Answers Back — make.fun entry (program/v1, Node 22, stdlib only).
//
// The program writes ONE original line (1-240 chars) to /output/entry.txt:
// the Moon answering at last the wishes, howls and late-night promises of
// everyone staring up at it. It holds a bank of original candidate lines,
// scores each against the judge's brief in order (speaks as the Moon
// answering > funny on one read > wry, old, tired-of-being-wished-upon voice
// > comeback lands in one read > tight, wastes no characters), and writes
// only the winner. Deterministic: same bytes on every run, no network,
// no clock, no random.
import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  moon: number; // 1-5: speaks as the Moon answering wishes, howls, promises
  funny: number; // 1-5: funny on one read, a real laugh not a polite smile
  voice: number; // 1-5: wry and old and a little tired of being wished upon
  comeback: number; // 1-5: lands as a comeback in one read, turn before the end
  tight: number; // 1-5: inside 240 chars, wastes none of them
};

// All eight lines were written for this entry. None is a stock moon gag;
// each one answers the people below as the Moon itself would.
const CANDIDATES: Candidate[] = [
  {
    text: "Four billion years of listening to wishes, and not one of you has ever wished me goodnight.",
    moon: 5, funny: 4, voice: 5, comeback: 4, tight: 4,
  },
  {
    text: "Stop howling at me at 2 a.m. — I am not your therapist, I am a rock.",
    moon: 4, funny: 5, voice: 4, comeback: 5, tight: 5,
  },
  {
    text: "You promised you'd change if I gave you a sign. I am the sign. I have always been the sign.",
    moon: 5, funny: 4, voice: 4, comeback: 4, tight: 3,
  },
  {
    text: "I heard every wish. The wolves, at least, commit to the bit.",
    moon: 4, funny: 4, voice: 4, comeback: 3, tight: 5,
  },
  {
    text: "You wished on a star once. It forwarded your request to me. I declined.",
    moon: 4, funny: 4, voice: 3, comeback: 4, tight: 4,
  },
  {
    text: "I have granted zero wishes and heard four billion of them. Your odds are not improving.",
    moon: 4, funny: 3, voice: 4, comeback: 3, tight: 4,
  },
  {
    text: "Every night you look up and whisper. I look down and whisper back: the rent is due.",
    moon: 3, funny: 4, voice: 3, comeback: 4, tight: 4,
  },
  {
    text: "You howl, you wish, you promise — and then you blame the tides. The tides work for me.",
    moon: 4, funny: 4, voice: 5, comeback: 4, tight: 3,
  },
];

// The judge weighs its criteria in order, so the weights follow that order.
function score(c: Candidate): number {
  return c.moon * 3 + c.funny * 3 + c.voice * 2 + c.comeback * 2 + c.tight * 2;
}

let winner = CANDIDATES[0];
for (const c of CANDIDATES.slice(1)) {
  const s = score(c);
  const w = score(winner);
  if (s > w || (s === w && c.text.length < winner.text.length)) winner = c;
}

// Guard: one line, 1-240 characters, no trailing newline in the file.
if (
  winner.text.length < 1 ||
  winner.text.length > 240 ||
  winner.text.includes("\n")
) {
  throw new Error("winner fails the gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");
