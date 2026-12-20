// Λογική συστάσεων, συνδυασμών και λίστας αγορών
export const GOALS = [
  { id: "Ύπνος & Χαλάρωση", emoji: "😴" },
  { id: "Φούσκωμα & Πέψη", emoji: "🫖" },
  { id: "Κρυολόγημα & Αναπνευστικό", emoji: "🤧" },
  { id: "Ενέργεια & Τόνωση", emoji: "⚡" },
  { id: "Κατακράτηση & Αποτοξίνωση", emoji: "💧" },
  { id: "Δυσκοιλιότητα", emoji: "🌀" },
  { id: "Διάθεση & Μνήμη", emoji: "🧠" },
];
export const TIMES = [
  { id: "Πρωί", emoji: "🌅" },
  { id: "Μεσημέρι", emoji: "☀️" },
  { id: "Απόγευμα", emoji: "🌇" },
  { id: "Βράδυ", emoji: "🌙" },
];

export function currentTimeOfDay(d = new Date()) {
  const h = d.getHours();
  if (h >= 5 && h < 11) return "Πρωί";
  if (h >= 11 && h < 15) return "Μεσημέρι";
  if (h >= 15 && h < 19) return "Απόγευμα";
  return "Βράδυ";
}

const firstNum = (s) => { const m = String(s ?? "").match(/\d+/); return m ? Number(m[0]) : Infinity; };
const fitsTime = (h, time) => (h.bestTime || []).includes(time);
const hasGoal = (h, goal) => (h.goals || []).includes(goal);
const pairs = (a, b) => (a.pairsWellWith || []).includes(b.id) || (b.pairsWellWith || []).includes(a.id);

function scoreOption(list, goal, time) {
  let s = 0;
  list.forEach((h, i) => {
    if (hasGoal(h, goal)) s += i === 0 ? 10 : 8; else s += 1;
    s += fitsTime(h, time) ? 5 : -12;
  });
  if (list.length === 2) s += 4; // ο συνδυασμός ενισχύει το αποτέλεσμα
  return s;
}

// Όλες οι πιθανές επιλογές (μονό βότανο ή συνδυασμός 2) για στόχο & ώρα
export function buildOptions(herbs, goal, time) {
  const goalHerbs = herbs.filter((h) => hasGoal(h, goal));
  const out = [];
  const seen = new Set();
  goalHerbs.forEach((a) => {
    out.push({ key: a.id, herbs: [a] });
    herbs.forEach((b) => {
      if (a.id === b.id || !pairs(a, b)) return;
      const [x, y] = hasGoal(b, goal) && b.id < a.id ? [b, a] : [a, b];
      const key = [x.id, y.id].sort().join("+");
      if (seen.has(key)) return;
      seen.add(key);
      out.push({ key, herbs: [x, y] });
    });
  });
  return out
    .map((o) => ({
      ...o,
      score: scoreOption(o.herbs, goal, time),
      timeOk: o.herbs.every((h) => fitsTime(h, time)),
      available: o.herbs.every((h) => h.inStock),
      missing: o.herbs.filter((h) => !h.inStock),
    }))
    .sort((p, q) => q.score - p.score || p.herbs.length - q.herbs.length);
}

export function recommend(herbs, goal, time) {
  const all = buildOptions(herbs, goal, time);
  const ok = all.filter((o) => o.available && o.timeOk);
  const offTime = all.filter((o) => o.available && !o.timeOk);
  const main = ok[0] || null;
  const alternatives = ok.slice(1, 3);
  const fallback = !main && offTime.length ? offTime[0] : null;
  // Λίστα αγορών: βότανα που λείπουν από τους ιδανικούς συνδυασμούς
  const ideal = all.filter((o) => o.timeOk).slice(0, 4);
  const toBuy = new Map();
  ideal.forEach((o) => o.missing.forEach((h) => {
    if (!toBuy.has(h.id)) toBuy.set(h.id, { herb: h, combo: o.herbs });
  }));
  const idealBest = all.find((o) => o.timeOk) || null;
  return { main, alternatives, fallback, toBuy: [...toBuy.values()], idealBest, hasGoalHerbs: all.length > 0 };
}

// Συνδυασμένες οδηγίες παρασκευής
export function brewPlan(list) {
  if (list.length === 1) {
    const h = list[0];
    const min = Number(h.steepMinutesMin) || 5, max = Number(h.steepMinutesMax) || min;
    return {
      temp: h.waterTemp, minutes: max, range: min === max ? `${min}'` : `${min}-${max}'`,
      cover: !!h.coverCup, room: h.roomTempHours, fridge: h.fridgeHours,
      cups: h.maxCupsPerDay, notes: [],
    };
  }
  const lo = Math.max(...list.map((h) => Number(h.steepMinutesMin) || 5));
  const hi = Math.min(...list.map((h) => Number(h.steepMinutesMax) || Number(h.steepMinutesMin) || 5));
  const minutes = Math.min(lo, hi);
  const notes = [];
  if (lo > hi) {
    const slow = list.reduce((a, b) => ((Number(a.steepMinutesMin) || 0) > (Number(b.steepMinutesMin) || 0) ? a : b));
    notes.push(`Βάλε πρώτο το «${slow.name}» και πρόσθεσε το δεύτερο βότανο ${lo - hi}' αργότερα.`);
  }
  const coolest = list.reduce((a, b) => (firstNum(a.waterTemp) <= firstNum(b.waterTemp) ? a : b));
  if (list.some((h) => firstNum(h.waterTemp) !== firstNum(coolest.waterTemp)))
    notes.push(`Χρησιμοποίησε τη χαμηλότερη θερμοκρασία (${coolest.waterTemp}) για να μην πικρίσει το «${coolest.name}».`);
  const shortest = (field) => list.reduce((a, b) => (firstNum(a[field]) <= firstNum(b[field]) ? a : b))[field];
  return {
    temp: coolest.waterTemp, minutes, range: `${minutes}'`, cover: list.some((h) => h.coverCup),
    room: shortest("roomTempHours"), fridge: shortest("fridgeHours"),
    cups: Math.min(...list.map((h) => Number(h.maxCupsPerDay) || 1)), notes,
  };
}

export function slugify(name) {
  return "custom_" + Date.now().toString(36) + "_" + name.trim().toLowerCase().replace(/\s+/g, "_").replace(/[^\p{L}\p{N}_]/gu, "").slice(0, 20);
}
