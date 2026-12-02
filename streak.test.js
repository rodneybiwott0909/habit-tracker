const test = require("node:test");
const assert = require("node:assert");
const { currentStreak, bestStreak, shiftDay } = require("./streak");

test("shiftDay crosses month and year boundaries", () => {
  assert.strictEqual(shiftDay("2026-03-01", -1), "2026-02-28");
  assert.strictEqual(shiftDay("2026-12-31", 1), "2027-01-01");
});
test("current streak counts back from today", () => {
  assert.strictEqual(currentStreak(["2026-05-08", "2026-05-09", "2026-05-10"], "2026-05-10"), 3);
});
test("streak survives until today is ticked", () => {
  assert.strictEqual(currentStreak(["2026-05-08", "2026-05-09"], "2026-05-10"), 2);
});
test("streak resets after a missed day", () => {
  assert.strictEqual(currentStreak(["2026-05-07"], "2026-05-10"), 0);
});
test("best streak finds the longest run", () => {
  assert.strictEqual(bestStreak(["2026-01-01", "2026-01-02", "2026-01-05", "2026-01-06", "2026-01-07", "2026-01-07"]), 3);
  assert.strictEqual(bestStreak([]), 0);
});
