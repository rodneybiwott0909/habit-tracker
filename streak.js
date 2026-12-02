// Pure date/streak logic (no DOM) so it can be unit-tested in Node.
function dayKey(date = new Date()) {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function shiftDay(key, delta) {
  const [y, m, d] = key.split("-").map(Number);
  return dayKey(new Date(y, m - 1, d + delta));
}

// Current streak: consecutive days ending today (or yesterday, so the streak
// isn't lost before you've had the chance to tick today).
function currentStreak(doneDays, today = dayKey()) {
  const set = new Set(doneDays);
  let cursor = set.has(today) ? today : shiftDay(today, -1);
  let count = 0;
  while (set.has(cursor)) {
    count++;
    cursor = shiftDay(cursor, -1);
  }
  return count;
}

function bestStreak(doneDays) {
  const sorted = [...new Set(doneDays)].sort();
  let best = 0, run = 0, prev = null;
  for (const day of sorted) {
    run = prev && shiftDay(prev, 1) === day ? run + 1 : 1;
    best = Math.max(best, run);
    prev = day;
  }
  return best;
}

if (typeof module !== "undefined") module.exports = { dayKey, shiftDay, currentStreak, bestStreak };
