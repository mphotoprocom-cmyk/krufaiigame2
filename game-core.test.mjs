import assert from "node:assert/strict";
import {
  DEFAULT_QUESTION_COUNT,
  GROUPS,
  GROUP_ORDER,
  QUESTION_COUNT_OPTIONS,
  allLetters,
  formatElapsedTime,
  groupForLetter,
  groupItems,
  scoreDelta,
  shuffled,
} from "./game-core.js";
import { VOCAB_WORDS } from "./vocab-data.js";

const letters = allLetters();
const finalLetters = letters.filter((item) => item.group !== "gaga");
const uniqueLetters = new Set(finalLetters.map(({ letter }) => letter));
const expectedLetters = [
  "ก",
  "ข",
  "ค",
  "ฆ",
  "จ",
  "ด",
  "ต",
  "ถ",
  "ท",
  "ธ",
  "ฎ",
  "ฏ",
  "ฑ",
  "ฒ",
  "ช",
  "ซ",
  "ศ",
  "ษ",
  "ส",
  "บ",
  "ป",
  "พ",
  "ภ",
  "ฟ",
  "น",
  "ณ",
  "ญ",
  "ร",
  "ล",
  "ฬ",
  "ง",
  "ม",
  "ย",
  "ว",
];

assert.equal(GROUP_ORDER.length, 9, "ต้องมีมาตราตัวสะกด 9 มาตรา รวมแม่ ก กา");
assert.deepEqual(
  GROUP_ORDER.map((group) => GROUPS[group].label),
  ["แม่ ก กา", "แม่ กก", "แม่ กด", "แม่ กบ", "แม่ กน", "แม่ กง", "แม่ กม", "แม่ เกย", "แม่ เกอว"],
  "ลำดับมาตราต้องตรงกับบทเรียน",
);
assert.equal(GROUPS.gaga.letters.length, 0, "แม่ ก กา ต้องไม่มีตัวสะกด");
assert.deepEqual(GROUPS.kok.letters, ["ก", "ข", "ค", "ฆ"], "แม่ กก ต้องมี ก ข ค ฆ");
assert.deepEqual(
  GROUPS.kot.letters,
  ["จ", "ด", "ต", "ถ", "ท", "ธ", "ฎ", "ฏ", "ฑ", "ฒ", "ช", "ซ", "ศ", "ษ", "ส"],
  "แม่ กด ต้องมีชุดตัวสะกดถูกต้อง",
);
assert.deepEqual(GROUPS.kop.letters, ["บ", "ป", "พ", "ภ", "ฟ"], "แม่ กบ ต้องมี บ ป พ ภ ฟ");
assert.deepEqual(GROUPS.kon.letters, ["น", "ณ", "ญ", "ร", "ล", "ฬ"], "แม่ กน ต้องมี น ณ ญ ร ล ฬ");
assert.deepEqual(GROUPS.kong.letters, ["ง"], "แม่ กง ต้องมี ง");
assert.deepEqual(GROUPS.kom.letters, ["ม"], "แม่ กม ต้องมี ม");
assert.deepEqual(GROUPS.koei.letters, ["ย"], "แม่ เกย ต้องมี ย");
assert.deepEqual(GROUPS.koew.letters, ["ว"], "แม่ เกอว ต้องมี ว");

assert.equal(letters.length, 35, "คำถามตัวอักษรต้องมี 34 ตัวสะกด และ 1 รายการไม่มีตัวสะกด");
assert.equal(uniqueLetters.size, expectedLetters.length, "ตัวสะกดต้องไม่ซ้ำกัน");
assert.deepEqual([...uniqueLetters].sort(), expectedLetters.sort(), "ตัวสะกดทั้งหมดต้องครบตามบทเรียน");
assert.equal(DEFAULT_QUESTION_COUNT, 12, "ค่าเริ่มต้นของหนึ่งรอบต้องมี 12 ข้อ");
assert.deepEqual(QUESTION_COUNT_OPTIONS, [5, 10, 12, 15, 20], "ตัวเลือกจำนวนข้อต้องตรงตามที่กำหนด");
assert.equal(scoreDelta(true), 1, "ตอบถูกต้องได้ 1 คะแนน");
assert.equal(scoreDelta(false), -1, "ตอบผิดต้องลบ 1 คะแนน");
assert.equal(formatElapsedTime(0), "00:00", "เวลาเริ่มต้นต้องเป็น 00:00");
assert.equal(formatElapsedTime(5_900), "00:05", "เวลาน้อยกว่าหนึ่งนาทีต้องเติมศูนย์นำหน้า");
assert.equal(formatElapsedTime(65_000), "01:05", "เวลาระดับนาทีต้องแสดง MM:SS");
assert.equal(formatElapsedTime(3_723_000), "1:02:03", "เวลามากกว่าหนึ่งชั่วโมงต้องแสดง H:MM:SS");
assert.equal(groupItems().length, 9, "ตัวเลือกคำตอบต้องสร้างได้ครบ 9 มาตรา");

assert.equal(VOCAB_WORDS.length, 180, "คำศัพท์ต้องมี 180 คำ หรือมาตราละ 20 คำ");
GROUP_ORDER.forEach((group) => {
  const words = VOCAB_WORDS.filter((item) => item.group === group);
  assert.equal(words.length, 20, `${GROUPS[group].label} ต้องมีคำศัพท์ 20 คำ`);
});
VOCAB_WORDS.forEach((item) => {
  assert.ok(GROUPS[item.group], `คำว่า ${item.word} ต้องอ้างอิงมาตราที่มีอยู่จริง`);
  assert.equal(item.final, GROUPS[item.group].sound, `คำว่า ${item.word} ต้องมีเสียงท้ายตรงกับมาตรา`);
  assert.ok(item.emoji, `คำว่า ${item.word} ต้องมีภาพประกอบแบบอีโมจิ`);
});

assert.equal(groupForLetter("ก"), "kok");
assert.equal(groupForLetter("ส"), "kot");
assert.equal(groupForLetter("ภ"), "kop");
assert.equal(groupForLetter("ฬ"), "kon");
assert.equal(groupForLetter("ง"), "kong");
assert.equal(groupForLetter("ม"), "kom");
assert.equal(groupForLetter("ย"), "koei");
assert.equal(groupForLetter("ว"), "koew");

const deterministicShuffle = shuffled([1, 2, 3, 4], () => 0);
assert.deepEqual(deterministicShuffle, [2, 3, 4, 1]);

console.log("✓ ผ่านการทดสอบข้อมูลมาตราตัวสะกด 9 มาตรา คำศัพท์ และกติกาคะแนนทั้งหมด");
