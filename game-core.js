export const GROUP_ORDER = ["gaga", "kok", "kot", "kop", "kon", "kong", "kom", "koei", "koew"];

export const GROUPS = {
  gaga: {
    label: "แม่ ก กา",
    shortLabel: "ก กา",
    clue: "ไม่มีตัวสะกด",
    sound: "ไม่มีตัวสะกด",
    letters: [],
    icon: "🌤️",
    colors: ["#ffe08a", "#fff7ce"],
  },
  kok: {
    label: "แม่ กก",
    shortLabel: "กก",
    clue: "ออกเสียงท้าย ก",
    sound: "ก",
    letters: ["ก", "ข", "ค", "ฆ"],
    icon: "🪨",
    colors: ["#7fc7ff", "#e5f5ff"],
  },
  kot: {
    label: "แม่ กด",
    shortLabel: "กด",
    clue: "ออกเสียงท้าย ด",
    sound: "ด",
    letters: ["จ", "ด", "ต", "ถ", "ท", "ธ", "ฎ", "ฏ", "ฑ", "ฒ", "ช", "ซ", "ศ", "ษ", "ส"],
    icon: "🧱",
    colors: ["#ff9b8a", "#ffe7df"],
  },
  kop: {
    label: "แม่ กบ",
    shortLabel: "กบ",
    clue: "ออกเสียงท้าย บ",
    sound: "บ",
    letters: ["บ", "ป", "พ", "ภ", "ฟ"],
    icon: "🐸",
    colors: ["#8fdc8a", "#eaffdf"],
  },
  kon: {
    label: "แม่ กน",
    shortLabel: "กน",
    clue: "ออกเสียงท้าย น",
    sound: "น",
    letters: ["น", "ณ", "ญ", "ร", "ล", "ฬ"],
    icon: "🍽️",
    colors: ["#c7a0ff", "#f1e7ff"],
  },
  kong: {
    label: "แม่ กง",
    shortLabel: "กง",
    clue: "ออกเสียงท้าย ง",
    sound: "ง",
    letters: ["ง"],
    icon: "🐘",
    colors: ["#6ed6c6", "#dffbf5"],
  },
  kom: {
    label: "แม่ กม",
    shortLabel: "กม",
    clue: "ออกเสียงท้าย ม",
    sound: "ม",
    letters: ["ม"],
    icon: "🍊",
    colors: ["#ffbd66", "#fff0d2"],
  },
  koei: {
    label: "แม่ เกย",
    shortLabel: "เกย",
    clue: "ออกเสียงท้าย ย",
    sound: "ย",
    letters: ["ย"],
    icon: "🍌",
    colors: ["#f6dc59", "#fff8bf"],
  },
  koew: {
    label: "แม่ เกอว",
    shortLabel: "เกอว",
    clue: "ออกเสียงท้าย ว",
    sound: "ว",
    letters: ["ว"],
    icon: "🐱",
    colors: ["#75b9ff", "#e7f1ff"],
  },
};

export const DEFAULT_QUESTION_COUNT = 12;
export const QUESTION_COUNT_OPTIONS = [5, 10, 12, 15, 20];

export function allLetters() {
  const noFinalItem = {
    letter: "ไม่มีตัวสะกด",
    display: "ไม่มีตัวสะกด",
    group: "gaga",
    note: GROUPS.gaga.clue,
  };

  const finalLetters = GROUP_ORDER.flatMap((group) =>
    GROUPS[group].letters.map((letter) => ({
      letter,
      display: letter,
      group,
      note: GROUPS[group].clue,
    })),
  );

  return [noFinalItem, ...finalLetters];
}

export function groupItems() {
  return GROUP_ORDER.map((id) => ({ id, ...GROUPS[id] }));
}

export function groupForLetter(letter) {
  return GROUP_ORDER.find((group) => GROUPS[group].letters.includes(letter)) ?? null;
}

export function shuffled(items, random = Math.random) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

export function scoreDelta(isCorrect) {
  return isCorrect ? 1 : -1;
}

export function formatElapsedTime(milliseconds) {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const paddedMinutes = String(minutes).padStart(2, "0");
  const paddedSeconds = String(seconds).padStart(2, "0");

  if (hours > 0) {
    return `${hours}:${paddedMinutes}:${paddedSeconds}`;
  }

  return `${paddedMinutes}:${paddedSeconds}`;
}
