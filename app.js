const KEY = "habits:v1";
let habits = load();

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(habits)); } catch {}
}

function toggle(habit, day) {
  const i = habit.days.indexOf(day);
  if (i === -1) habit.days.push(day); else habit.days.splice(i, 1);
  save(); render();
}

function lastSevenDays() {
  const today = dayKey();
  return Array.from({ length: 7 }, (_, i) => shiftDay(today, i - 6));
}

function render() {
  const list = document.getElementById("habits");
  list.innerHTML = "";
  document.getElementById("empty").hidden = habits.length > 0;
  habits.forEach((habit) => {
    const li = document.createElement("li");
    const row = document.createElement("div");
    row.className = "row";
    const title = document.createElement("strong");
    title.textContent = habit.name;
    const meta = document.createElement("span");
    meta.className = "meta";
    meta.textContent = `🔥 ${currentStreak(habit.days)} day streak · best ${bestStreak(habit.days)}`;
    const del = document.createElement("button");
    del.className = "del";
    del.textContent = "✕";
    del.setAttribute("aria-label", "Delete " + habit.name);
    del.onclick = () => { habits = habits.filter((h) => h !== habit); save(); render(); };
    row.append(title, meta, del);

    const week = document.createElement("div");
    week.className = "week";
    lastSevenDays().forEach((day) => {
      const cell = document.createElement("div");
      cell.className = "day";
      cell.textContent = new Date(day + "T00:00").toLocaleDateString(undefined, { weekday: "short" });
      const b = document.createElement("button");
      b.textContent = habit.days.includes(day) ? "✓" : "";
      b.className = habit.days.includes(day) ? "done" : "";
      b.setAttribute("aria-label", `${habit.name} on ${day}`);
      b.onclick = () => toggle(habit, day);
      cell.appendChild(b);
      week.appendChild(cell);
    });
    li.append(row, week);
    list.appendChild(li);
  });
}

document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("name");
  habits.push({ id: Date.now(), name: input.value.trim(), days: [] });
  input.value = "";
  save(); render();
});
render();
