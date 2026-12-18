function group(text) {
  const [header, ...rows] = text.trim().split(/\r?\n/);
  if (header !== "date,minutes") throw Error("Проверь заголовок date,minutes");
  const days = new Map();
  let skipped = 0;
  for (const row of rows) {
    const match = /^(\d{4}-\d{2}-\d{2}),(\d+)$/.exec(row.trim());
    if (!match) { skipped++; continue; }
    const [, date, value] = match;
    const time = Date.parse(date);
    const minutes = Number(value);
    if (!Number.isFinite(time) ||
        new Date(time).toISOString().slice(0, 10) !== date ||
        minutes < 1 || minutes > 90) {
      skipped++;
      continue;
    }
    days.set(date, (days.get(date) || 0) + minutes);
  }
  return { days, skipped };
}

const el = id => document.getElementById(id);
function show(text) {
  el("chart").replaceChildren();
  el("summary").textContent = "";
  try {
    const { days, skipped } = group(text);
    const values = [...days.values()];
    const sum = values.reduce((a, b) => a + b, 0);
    const peak = values.reduce((a, b) => Math.max(a, b), 0);
    el("status").textContent = "Пропущено строк с ошибками — " + skipped;
    el("summary").textContent = days.size
      ? sum + " мин за весь период · максимум за день " + peak + " мин"
      : "Нет подходящих записей";
    for (const date of [...days.keys()].sort()) {
      const row = document.createElement("div");
      const bar = document.createElement("i");
      const n = days.get(date);
      bar.style.width = n / peak * 100 + "%";
      row.append(date, bar, n + " мин");
      el("chart").append(row);
    }
  } catch (error) {
    el("status").textContent = error.message;
  }
}
el("file").onchange = async e => {
  const file = e.target.files[0];
  if (!file) return;
  if (file.size > 100000) {
    el("status").textContent = "Выбери файл до 100 КБ";
    return;
  }
  show(await file.text());
};
el("demo").onclick = () => show(`
date,minutes
2026-12-14,25
2026-12-14,15
2026-12-15,30
2026-12-16,45
2026-12-16,25
2026-12-17,20
2026-12-18,25
`);
