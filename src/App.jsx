import { useEffect, useMemo, useRef, useState } from "react";
import { DEFAULT_HERBS } from "./herbs.js";
import { GOALS, TIMES, currentTimeOfDay, recommend, brewPlan, slugify } from "./logic.js";

const LS_HERBS = "votanologos.herbs.v1";
const LS_GOAL = "votanologos.goal.v1";
const LS_TIMER = "votanologos.timer.v1";

const load = (k, fb) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } };

const goalEmoji = (g) => GOALS.find((x) => x.id === g)?.emoji || "🌿";

export default function App() {
  const [herbs, setHerbs] = useState(() => load(LS_HERBS, DEFAULT_HERBS));
  const [tab, setTab] = useState("today");
  const [goal, setGoal] = useState(() => load(LS_GOAL, GOALS[0].id));
  const [time, setTime] = useState(() => currentTimeOfDay());
  const [timer, setTimer] = useState(() => load(LS_TIMER, null));
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => save(LS_HERBS, herbs), [herbs]);
  useEffect(() => save(LS_GOAL, goal), [goal]);
  useEffect(() => save(LS_TIMER, timer), [timer]);

  const rec = useMemo(() => recommend(herbs, goal, time), [herbs, goal, time]);
  const toggleStock = (id) => setHerbs((hs) => hs.map((h) => (h.id === id ? { ...h, inStock: !h.inStock } : h)));
  const setStock = (id, v) => setHerbs((hs) => hs.map((h) => (h.id === id ? { ...h, inStock: v } : h)));

  const startTimer = (label, minutes) => {
    unlockAudio();
    if ("Notification" in window && Notification.permission === "default") Notification.requestPermission().catch(() => {});
    setTimer({ label, total: minutes * 60, endAt: Date.now() + minutes * 60 * 1000, done: false });
  };

  const outCount = herbs.filter((h) => !h.inStock).length;

  return (
    <div className="min-h-screen bg-cream text-leaf-900 flex flex-col">
      <header className="safe-top bg-leaf-700 text-white px-4 pb-4 shadow-md sticky top-0 z-20">
        <div className="flex items-center justify-between max-w-xl mx-auto">
          <div className="flex items-center gap-2">
            <img src="./icons/icon-192.png" alt="" className="w-9 h-9 rounded-xl" />
            <div>
              <h1 className="text-lg font-bold leading-tight">Ο Βοτανολόγος Μου</h1>
              <p className="text-xs text-leaf-100">{herbs.filter((h) => h.inStock).length} βότανα στο ντουλάπι</p>
            </div>
          </div>
          <button onClick={() => setShowInfo(true)} className="w-9 h-9 rounded-full bg-white/15 text-lg" aria-label="Ρυθμίσεις">⚙️</button>
        </div>
      </header>

      <main className={`flex-1 w-full max-w-xl mx-auto px-4 pt-4 ${timer ? "pb-44" : "pb-28"}`}>
        {tab === "today" && <Today {...{ goal, setGoal, time, setTime, rec, startTimer, setTab }} />}
        {tab === "cabinet" && <Cabinet {...{ herbs, setHerbs, toggleStock }} />}
        {tab === "shop" && <Shop {...{ herbs, rec, goal, time, setStock }} />}
      </main>

      {timer && <TimerBar timer={timer} setTimer={setTimer} />}

      <nav className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur border-t border-leaf-100 safe-bottom z-30">
        <div className="max-w-xl mx-auto grid grid-cols-3">
          {[
            ["today", "✨", "Σήμερα"],
            ["cabinet", "🌱", "Ντουλάπι"],
            ["shop", "🛒", "Αγορές"],
          ].map(([id, ic, label]) => (
            <button key={id} onClick={() => setTab(id)} className={`relative py-2 flex flex-col items-center text-xs font-medium ${tab === id ? "text-leaf-700" : "text-stone-400"}`}>
              <span className={`text-xl ${tab === id ? "" : "grayscale opacity-70"}`}>{ic}</span>
              {label}
              {id === "shop" && outCount > 0 && (
                <span className="absolute top-1 right-[30%] bg-clay text-white rounded-full text-[10px] min-w-4 h-4 px-1 flex items-center justify-center">{outCount}</span>
              )}
            </button>
          ))}
        </div>
      </nav>

      {showInfo && <InfoSheet {...{ herbs, setHerbs, onClose: () => setShowInfo(false) }} />}
    </div>
  );
}

/* ---------------- Σήμερα: Έξυπνες Συστάσεις ---------------- */
function Today({ goal, setGoal, time, setTime, rec, startTimer, setTab }) {
  return (
    <div className="space-y-5">
      <section>
        <h2 className="text-xl font-bold mb-1">Τι χρειάζομαι σήμερα;</h2>
        <p className="text-sm text-stone-500 mb-3">Διάλεξε στόχο και ώρα. Προτείνω μόνο από όσα <b>έχεις</b> στο ντουλάπι.</p>
        <div className="grid grid-cols-2 gap-2">
          {GOALS.map((g) => (
            <button key={g.id} onClick={() => setGoal(g.id)}
              className={`text-left rounded-2xl px-3 py-2.5 text-sm border transition ${goal === g.id ? "bg-leaf-700 text-white border-leaf-700 shadow" : "bg-white border-leaf-100"}`}>
              <span className="mr-1">{g.emoji}</span>{g.id}
            </button>
          ))}
        </div>
      </section>
      <section>
        <div className="grid grid-cols-4 gap-1 bg-white rounded-2xl p-1 border border-leaf-100">
          {TIMES.map((t) => (
            <button key={t.id} onClick={() => setTime(t.id)}
              className={`rounded-xl py-2 text-xs font-medium ${time === t.id ? "bg-leaf-100 text-leaf-900" : "text-stone-500"}`}>
              <div className="text-base">{t.emoji}</div>{t.id}
            </button>
          ))}
        </div>
      </section>

      {rec.main ? (
        <>
          <RecCard option={rec.main} highlight startTimer={startTimer} />
          {rec.alternatives.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wide">Εναλλακτικές</h3>
              {rec.alternatives.map((o) => <RecCard key={o.key} option={o} startTimer={startTimer} />)}
            </div>
          )}
        </>
      ) : (
        <div className="bg-white rounded-3xl p-5 border border-amber-200">
          <p className="font-semibold mb-1">🫙 Δεν βρήκα κατάλληλο ρόφημα στο ντουλάπι σου για «{goal}» το {time.toLowerCase()}.</p>
          {rec.fallback ? (
            <>
              <p className="text-sm text-stone-600 mb-3">Υπάρχει επιλογή που ταιριάζει στον στόχο, αλλά <b>όχι σε αυτή την ώρα</b>. Διάβασε τις προφυλάξεις πριν τη δοκιμάσεις:</p>
              <RecCard option={rec.fallback} startTimer={startTimer} offTime />
            </>
          ) : (
            <p className="text-sm text-stone-600">{rec.hasGoalHerbs ? "Δες τη Λίστα Αγορών για το τι λείπει." : "Δεν υπάρχει βότανο για αυτόν τον στόχο στη βάση σου."}</p>
          )}
        </div>
      )}

      {rec.toBuy.length > 0 && (
        <button onClick={() => setTab("shop")} className="w-full text-left bg-amber-50 border border-amber-200 rounded-2xl p-4">
          <p className="text-sm font-semibold">🛒 Τι λείπει για τον ιδανικό συνδυασμό;</p>
          <p className="text-sm text-stone-600 mt-1">{rec.toBuy.map((t) => t.herb.name).join(", ")} → δες τη λίστα αγορών</p>
        </button>
      )}
      <p className="text-[11px] text-stone-400 text-center px-4">Οι προτάσεις είναι γενικές πληροφορίες και δεν αντικαθιστούν ιατρική συμβουλή. Σε εγκυμοσύνη, θηλασμό ή φαρμακευτική αγωγή ρώτησε γιατρό ή φαρμακοποιό.</p>
    </div>
  );
}

function RecCard({ option, highlight, startTimer, offTime }) {
  const plan = brewPlan(option.herbs);
  const title = option.herbs.map((h) => h.name).join(" + ");
  return (
    <article className={`rounded-3xl p-4 border ${highlight ? "bg-white border-leaf-200 shadow-lg shadow-leaf-900/5" : "bg-white/80 border-leaf-100"}`}>
      {highlight && <p className="text-xs font-semibold text-leaf-600 mb-1">✨ Η ΙΔΑΝΙΚΗ ΠΡΟΤΑΣΗ</p>}
      <h3 className="text-lg font-bold leading-snug">{option.herbs.length === 2 ? "🍵 " : "🌿 "}{title}</h3>
      <p className="text-sm text-stone-600 mt-1">{option.herbs.map((h) => h.benefits).join(" ")}</p>

      <div className="grid grid-cols-2 gap-2 mt-3 text-sm">
        <Fact icon="🌡️" label="Νερό" value={plan.temp} />
        <Fact icon="⏱️" label="Εκχύλιση" value={`${plan.range}${plan.cover ? " · σκεπαστό" : ""}`} />
        <Fact icon="🏠" label="Εκτός ψυγείου" value={plan.room} />
        <Fact icon="❄️" label="Στο ψυγείο" value={plan.fridge} />
        <Fact icon="☕" label="Ημερήσια δόση" value={`έως ${plan.cups} ${plan.cups === 1 ? "κούπα" : "κούπες"}`} />
        <Fact icon="📅" label="Κύκλος χρήσης" value={option.herbs.map((h) => h.usageCycle).join(" / ")} />
      </div>

      {plan.notes.length > 0 && (
        <ul className="mt-3 text-sm bg-leaf-50 rounded-xl p-3 space-y-1">
          {plan.notes.map((n) => <li key={n}>💡 {n}</li>)}
        </ul>
      )}
      <div className="mt-3 text-sm bg-amber-50 border border-amber-100 rounded-xl p-3 space-y-1">
        <p className="font-semibold text-amber-900">⚠️ Προφυλάξεις</p>
        {offTime && <p className="text-amber-900">Δεν συνιστάται για αυτή την ώρα της ημέρας.</p>}
        {option.herbs.map((h) => <p key={h.id}><b>{h.name}:</b> {h.warnings}</p>)}
      </div>
      <button onClick={() => startTimer(title, plan.minutes)}
        className="mt-4 w-full bg-leaf-700 active:bg-leaf-900 text-white rounded-2xl py-3 font-semibold">
        ⏱️ Ξεκίνα χρονόμετρο {plan.minutes}'
      </button>
    </article>
  );
}

const Fact = ({ icon, label, value }) => (
  <div className="bg-cream rounded-xl px-3 py-2">
    <p className="text-[11px] text-stone-500">{icon} {label}</p>
    <p className="font-medium leading-snug">{value || "—"}</p>
  </div>
);

/* ---------------- Το Ντουλάπι Μου ---------------- */
function Cabinet({ herbs, setHerbs, toggleStock }) {
  const [filter, setFilter] = useState("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(null);
  const [adding, setAdding] = useState(false);
  const list = herbs.filter((h) => (filter === "all" || (filter === "in" ? h.inStock : !h.inStock)) && h.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Το Ντουλάπι Μου</h2>
        <button onClick={() => setAdding(true)} className="bg-leaf-700 text-white text-sm font-semibold rounded-full px-4 py-2">+ Νέο βότανο</button>
      </div>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="🔎 Αναζήτηση βοτάνου"
        className="w-full rounded-2xl border border-leaf-100 bg-white px-4 py-2.5 text-base outline-none focus:border-leaf-500" />
      <div className="flex gap-2">
        {[["all", "Όλα"], ["in", "Έχω"], ["out", "Τελείωσε"]].map(([id, l]) => (
          <button key={id} onClick={() => setFilter(id)} className={`px-3 py-1.5 rounded-full text-sm border ${filter === id ? "bg-leaf-100 border-leaf-200 font-semibold" : "bg-white border-leaf-100 text-stone-500"}`}>{l}</button>
        ))}
      </div>
      <ul className="space-y-2">
        {list.map((h) => (
          <li key={h.id} className={`bg-white rounded-2xl border ${h.inStock ? "border-leaf-100" : "border-stone-200 opacity-75"}`}>
            <div className="flex items-center gap-3 p-3">
              <button onClick={() => setOpen(open === h.id ? null : h.id)} className="flex-1 text-left">
                <p className="font-semibold leading-snug">{h.name}</p>
                <p className="text-xs text-stone-500">{(h.goals || []).map(goalEmoji).join(" ")} · {h.steepMinutesMin === h.steepMinutesMax ? h.steepMinutesMin : `${h.steepMinutesMin}-${h.steepMinutesMax}`}' · {h.waterTemp}</p>
              </button>
              <button onClick={() => toggleStock(h.id)} role="switch" aria-checked={h.inStock}
                className={`shrink-0 w-[92px] rounded-full text-xs font-semibold py-1.5 ${h.inStock ? "bg-leaf-600 text-white" : "bg-stone-200 text-stone-600"}`}>
                {h.inStock ? "✓ Έχω" : "Τελείωσε"}
              </button>
            </div>
            {open === h.id && (
              <div className="px-3 pb-3 text-sm space-y-1.5 border-t border-leaf-50 pt-2">
                <p><b>Ιδιότητες:</b> {h.benefits}</p>
                <p><b>Προφυλάξεις:</b> {h.warnings}</p>
                <p><b>Στόχοι:</b> {(h.goals || []).join(", ") || "—"}</p>
                <p><b>Καλύτερη ώρα:</b> {(h.bestTime || []).join(", ") || "—"}</p>
                <p><b>Ένταση:</b> {h.potency} · <b>Έως</b> {h.maxCupsPerDay} κούπες/ημέρα</p>
                <p><b>Συντήρηση:</b> {h.roomTempHours} εκτός, {h.fridgeHours} στο ψυγείο</p>
                <p><b>Κύκλος:</b> {h.usageCycle}</p>
                {h.custom && (
                  <button onClick={() => { if (confirm(`Διαγραφή του «${h.name}»;`)) setHerbs((hs) => hs.filter((x) => x.id !== h.id)); }}
                    className="mt-2 text-red-700 text-sm font-semibold">🗑️ Διαγραφή βοτάνου</button>
                )}
              </div>
            )}
          </li>
        ))}
        {list.length === 0 && <p className="text-center text-stone-400 py-6">Δεν βρέθηκαν βότανα.</p>}
      </ul>
      {adding && <AddHerb herbs={herbs} onClose={() => setAdding(false)} onSave={(h) => { setHerbs((hs) => [...hs, h]); setAdding(false); }} />}
    </div>
  );
}

function AddHerb({ herbs, onClose, onSave }) {
  const [f, setF] = useState({ name: "", min: 5, max: 7, temp: "95°C", benefits: "", warnings: "", goals: [], times: ["Πρωί", "Μεσημέρι", "Απόγευμα"], cups: 2, cover: true, room: "4 ώρες", fridge: "48 ώρες", pairs: [] });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const toggleIn = (k, v) => setF({ ...f, [k]: f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v] });
  const valid = f.name.trim() && Number(f.min) > 0 && f.goals.length > 0;
  const submit = () => {
    if (!valid) return;
    const min = Number(f.min), max = Math.max(Number(f.max) || min, min);
    onSave({
      id: slugify(f.name), name: f.name.trim(), inStock: true, custom: true, waterTemp: f.temp,
      steepMinutesMin: min, steepMinutesMax: max, coverCup: f.cover, roomTempHours: f.room, fridgeHours: f.fridge,
      potency: "—", maxCupsPerDay: Number(f.cups) || 1, usageCycle: "Σύμφωνα με τις οδηγίες της συσκευασίας",
      bestTime: f.times, goals: f.goals, benefits: f.benefits.trim() || "—", warnings: f.warnings.trim() || "—", pairsWellWith: f.pairs,
    });
  };
  const input = "w-full rounded-xl border border-leaf-100 bg-white px-3 py-2 text-base outline-none focus:border-leaf-500";
  return (
    <Sheet title="Προσθήκη νέου βοτάνου" onClose={onClose}>
      <div className="space-y-3 text-sm">
        <label className="block">Όνομα *<input className={input} value={f.name} onChange={set("name")} placeholder="π.χ. Φασκόμηλο" /></label>
        <div className="grid grid-cols-3 gap-2">
          <label>Εκχύλιση από (')<input type="number" inputMode="numeric" min="1" className={input} value={f.min} onChange={set("min")} /></label>
          <label>έως (')<input type="number" inputMode="numeric" min="1" className={input} value={f.max} onChange={set("max")} /></label>
          <label>Νερό<input className={input} value={f.temp} onChange={set("temp")} /></label>
        </div>
        <label className="block">Ιδιότητες<textarea rows="2" className={input} value={f.benefits} onChange={set("benefits")} /></label>
        <label className="block">Προφυλάξεις<textarea rows="2" className={input} value={f.warnings} onChange={set("warnings")} /></label>
        <div>
          <p className="mb-1">Στόχοι *</p>
          <div className="flex flex-wrap gap-1.5">
            {GOALS.map((g) => (
              <button type="button" key={g.id} onClick={() => toggleIn("goals", g.id)} className={`px-2.5 py-1 rounded-full border text-xs ${f.goals.includes(g.id) ? "bg-leaf-700 text-white border-leaf-700" : "bg-white border-leaf-100"}`}>{g.emoji} {g.id}</button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-1">Καλύτερη ώρα</p>
          <div className="flex flex-wrap gap-1.5">
            {TIMES.map((t) => (
              <button type="button" key={t.id} onClick={() => toggleIn("times", t.id)} className={`px-2.5 py-1 rounded-full border text-xs ${f.times.includes(t.id) ? "bg-leaf-700 text-white border-leaf-700" : "bg-white border-leaf-100"}`}>{t.emoji} {t.id}</button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-1">Ταιριάζει με</p>
          <div className="flex flex-wrap gap-1.5">
            {herbs.map((h) => (
              <button type="button" key={h.id} onClick={() => toggleIn("pairs", h.id)} className={`px-2.5 py-1 rounded-full border text-xs ${f.pairs.includes(h.id) ? "bg-leaf-100 border-leaf-500" : "bg-white border-leaf-100"}`}>{h.name}</button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <label>Κούπες/ημέρα<input type="number" inputMode="numeric" min="1" className={input} value={f.cups} onChange={set("cups")} /></label>
          <label>Εκτός ψυγείου<input className={input} value={f.room} onChange={set("room")} /></label>
          <label>Στο ψυγείο<input className={input} value={f.fridge} onChange={set("fridge")} /></label>
        </div>
        <label className="flex items-center gap-2"><input type="checkbox" checked={f.cover} onChange={set("cover")} className="w-5 h-5 accent-leaf-700" /> Σκεπάζω την κούπα</label>
        <button disabled={!valid} onClick={submit} className="w-full bg-leaf-700 disabled:bg-stone-300 text-white rounded-2xl py-3 font-semibold">Αποθήκευση</button>
        {!valid && <p className="text-xs text-stone-400 text-center">Συμπλήρωσε όνομα και τουλάχιστον έναν στόχο.</p>}
      </div>
    </Sheet>
  );
}

/* ---------------- Λίστα Αγορών ---------------- */
function Shop({ herbs, rec, goal, time, setStock }) {
  const out = herbs.filter((h) => !h.inStock);
  const forGoal = rec.toBuy;
  const goalIds = new Set(forGoal.map((t) => t.herb.id));
  const rest = out.filter((h) => !goalIds.has(h.id));
  const share = async () => {
    const text = "🛒 Βότανα για αγορά:\n" + out.map((h) => `• ${h.name}`).join("\n");
    try { if (navigator.share) await navigator.share({ title: "Λίστα αγορών βοτάνων", text }); else { await navigator.clipboard.writeText(text); alert("Η λίστα αντιγράφηκε!"); } } catch { /* ακύρωση */ }
  };
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Τι λείπει;</h2>
        {out.length > 0 && <button onClick={share} className="text-sm font-semibold text-leaf-700 bg-leaf-100 rounded-full px-3 py-1.5">📤 Κοινοποίηση</button>}
      </div>
      <section>
        <h3 className="text-sm font-semibold text-stone-500 mb-2">{goalEmoji(goal)} Για «{goal}» · {time}</h3>
        {forGoal.length === 0 ? (
          <p className="text-sm bg-white rounded-2xl p-4 border border-leaf-100">✅ Έχεις ό,τι χρειάζεται για τον ιδανικό συνδυασμό.</p>
        ) : (
          <ul className="space-y-2">
            {forGoal.map(({ herb, combo }) => (
              <ShopItem key={herb.id} herb={herb} onBought={() => setStock(herb.id, true)}
                reason={combo.length === 2 ? `Ολοκληρώνει τον συνδυασμό ${combo.map((h) => h.name).join(" + ")}` : "Ιδανικό μόνο του για αυτόν τον στόχο"} />
            ))}
          </ul>
        )}
      </section>
      <section>
        <h3 className="text-sm font-semibold text-stone-500 mb-2">🫙 Τελείωσαν από το ντουλάπι</h3>
        {rest.length === 0 && forGoal.length === 0 && out.length === 0 ? (
          <p className="text-sm bg-white rounded-2xl p-4 border border-leaf-100">Το ντουλάπι σου είναι γεμάτο! 🌿</p>
        ) : rest.length === 0 ? (
          <p className="text-sm text-stone-400">Τίποτα άλλο.</p>
        ) : (
          <ul className="space-y-2">
            {rest.map((h) => <ShopItem key={h.id} herb={h} onBought={() => setStock(h.id, true)} reason={(h.goals || []).join(", ")} />)}
          </ul>
        )}
      </section>
    </div>
  );
}

const ShopItem = ({ herb, reason, onBought }) => (
  <li className="bg-white rounded-2xl border border-leaf-100 p-3 flex items-center gap-3">
    <div className="flex-1">
      <p className="font-semibold">{herb.name}</p>
      <p className="text-xs text-stone-500">{reason}</p>
    </div>
    <button onClick={onBought} className="shrink-0 bg-leaf-600 text-white text-xs font-semibold rounded-full px-3 py-1.5">✓ Το αγόρασα</button>
  </li>
);

/* ---------------- Χρονόμετρο ---------------- */
let audioCtx = null;
function unlockAudio() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
  } catch { /* χωρίς ήχο */ }
}
function chime() {
  try {
    unlockAudio();
    const t0 = audioCtx.currentTime;
    [0, 0.35, 0.7, 1.4, 1.75, 2.1].forEach((d, i) => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.frequency.value = i % 3 === 2 ? 1046 : 784;
      g.gain.setValueAtTime(0.0001, t0 + d);
      g.gain.exponentialRampToValueAtTime(0.4, t0 + d + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + 0.3);
      o.connect(g).connect(audioCtx.destination);
      o.start(t0 + d); o.stop(t0 + d + 0.32);
    });
  } catch { /* χωρίς ήχο */ }
  try { navigator.vibrate?.([400, 200, 400]); } catch { /* */ }
}
async function notifyDone(label) {
  try {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    const reg = await navigator.serviceWorker?.getRegistration();
    const opts = { body: `${label}: βγάλε το φακελάκι!`, icon: "./icons/icon-192.png", tag: "steep" };
    if (reg) reg.showNotification("🍵 Έτοιμο!", opts); else new Notification("🍵 Έτοιμο!", opts);
  } catch { /* */ }
}

function TimerBar({ timer, setTimer }) {
  const [now, setNow] = useState(Date.now());
  const fired = useRef(timer.done);
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 250); return () => clearInterval(i); }, []);
  const left = Math.max(0, Math.round((timer.endAt - now) / 1000));
  useEffect(() => {
    if (left === 0 && !fired.current) {
      fired.current = true;
      chime(); notifyDone(timer.label);
      setTimer((t) => (t ? { ...t, done: true } : t));
    }
  }, [left, timer.label, setTimer]);
  useEffect(() => {
    document.title = left > 0 ? `⏱️ ${fmt(left)} · Βοτανολόγος` : "Ο Βοτανολόγος Μου";
    return () => { document.title = "Ο Βοτανολόγος Μου"; };
  }, [left]);
  const pct = 100 - (left / timer.total) * 100;
  const done = left === 0;
  return (
    <>
      {done && (
        <div className="fixed inset-0 z-50 bg-leaf-900/70 flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl p-6 text-center max-w-sm w-full shadow-2xl">
            <div className="text-6xl mb-2">🍵</div>
            <h3 className="text-2xl font-bold mb-1">Βγάλε το φακελάκι!</h3>
            <p className="text-stone-600 mb-5">{timer.label} είναι έτοιμο. Καλή απόλαυση! 🌿</p>
            <button onClick={() => setTimer(null)} className="w-full bg-leaf-700 text-white rounded-2xl py-3 font-semibold">Εντάξει</button>
          </div>
        </div>
      )}
      <div className="fixed inset-x-0 bottom-[68px] z-40 px-3 safe-bottom pointer-events-none" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <div className="max-w-xl mx-auto bg-leaf-900 text-white rounded-2xl shadow-xl overflow-hidden pointer-events-auto">
          <div className="h-1 bg-leaf-500 transition-all" style={{ width: `${pct}%` }} />
          <div className="flex items-center gap-3 px-4 py-3">
            <span className="text-2xl">⏱️</span>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-leaf-200 truncate">{timer.label}</p>
              <p className="text-2xl font-bold tabular-nums">{fmt(left)}</p>
            </div>
            <button onClick={() => setTimer((t) => ({ ...t, endAt: t.endAt + 60000, total: t.total + 60 }))} className="text-sm bg-white/15 rounded-full px-3 py-1.5">+1'</button>
            <button onClick={() => setTimer(null)} className="text-sm bg-white/15 rounded-full px-3 py-1.5">✕</button>
          </div>
        </div>
      </div>
    </>
  );
}
const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/* ---------------- Ρυθμίσεις / Πληροφορίες ---------------- */
function InfoSheet({ herbs, setHerbs, onClose }) {
  const fileRef = useRef(null);
  const exportData = async () => {
    const text = JSON.stringify(herbs, null, 2);
    const file = new File([text], "votanologos-backup.json", { type: "application/json" });
    try {
      if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title: "Αντίγραφο ασφαλείας" }); return; }
    } catch { return; }
    const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = file.name; a.click();
  };
  const importData = (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    file.text().then((t) => {
      const data = JSON.parse(t);
      if (!Array.isArray(data) || !data.every((h) => h.id && h.name)) throw new Error();
      setHerbs(data); alert("Το ντουλάπι επαναφέρθηκε!"); onClose();
    }).catch(() => alert("Το αρχείο δεν είναι έγκυρο αντίγραφο ασφαλείας."));
  };
  const reset = () => { if (confirm("Επαναφορά στα 13 αρχικά βότανα; Τα βότανα που πρόσθεσες θα χαθούν.")) { setHerbs(DEFAULT_HERBS); onClose(); } };
  return (
    <Sheet title="Ρυθμίσεις" onClose={onClose}>
      <div className="space-y-3 text-sm">
        <div className="bg-leaf-50 rounded-2xl p-4">
          <p className="font-semibold mb-1">📱 Εγκατάσταση στο iPhone</p>
          <p>Άνοιξε τη σελίδα σε Safari ή Chrome → <b>Κοινή χρήση</b> → <b>Προσθήκη στην οθόνη Αφετηρίας</b>. Μετά λειτουργεί και χωρίς Internet.</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-leaf-100">
          <p className="font-semibold mb-1">💾 Τα δεδομένα σου</p>
          <p className="text-stone-600 mb-3">Αποθηκεύονται μόνο σε αυτή τη συσκευή. Πάρε αντίγραφο για να τα μεταφέρεις αλλού.</p>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={exportData} className="bg-leaf-100 rounded-xl py-2 font-semibold">📤 Αντίγραφο</button>
            <button onClick={() => fileRef.current?.click()} className="bg-leaf-100 rounded-xl py-2 font-semibold">📥 Επαναφορά</button>
          </div>
          <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={importData} />
        </div>
        <button onClick={reset} className="w-full text-red-700 bg-red-50 rounded-xl py-2.5 font-semibold">↺ Επαναφορά αρχικών βοτάνων</button>
        <p className="text-xs text-stone-500 text-center">Έκδοση {__APP_VERSION__}</p>
        <p className="text-xs text-stone-400">Οι πληροφορίες είναι γενικές και δεν αποτελούν ιατρική συμβουλή. Αν έχεις πρόβλημα υγείας, είσαι έγκυος ή παίρνεις φάρμακα, ρώτησε γιατρό ή φαρμακοποιό πριν πιεις βότανα.</p>
      </div>
    </Sheet>
  );
}

function Sheet({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center" onClick={onClose}>
      <div className="bg-cream w-full max-w-xl rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto p-5 safe-bottom" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">{title}</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-stone-200" aria-label="Κλείσιμο">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}
