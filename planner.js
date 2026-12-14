/* Study Planner – Sarah Kingsley, BMIS Final Project
   Everything runs in the browser; data is saved only on this device. */
(function () {
  "use strict";

  /* ================= Daily quote ================= */
  const QUOTES = [
    ["Education is the most powerful weapon which you can use to change the world.", "Nelson Mandela"],
    ["It always seems impossible until it's done.", "Nelson Mandela"],
    ["Success is the sum of small efforts, repeated day in and day out.", "Robert Collier"],
    ["Start where you are. Use what you have. Do what you can.", "Arthur Ashe"],
    ["The beautiful thing about learning is that no one can take it away from you.", "B.B. King"],
    ["Don't watch the clock; do what it does. Keep going.", "Sam Levenson"],
    ["There are no shortcuts to any place worth going.", "Beverly Sills"],
    ["I am not afraid of storms, for I am learning how to sail my ship.", "Louisa May Alcott"],
    ["Hard work beats talent when talent doesn't work hard.", "Tim Notke"],
    ["Perseverance is not a long race; it is many short races one after the other.", "Walter Elliot"],
    ["What we learn with pleasure we never forget.", "Alfred Mercier"],
    ["Do what you can, with what you have, where you are.", "Theodore Roosevelt"],
    ["Little by little, one travels far.", "Spanish proverb"],
    ["Strive for progress, not perfection.", "Unknown"],
    ["One exam does not define you. Your effort and growth do.", "Unknown"],
    ["Take a deep breath. You have prepared more than you think.", "Unknown"],
    ["Small steps every day add up to big results.", "Unknown"],
    ["You don't have to be perfect. You just have to keep showing up.", "Unknown"],
    ["Focus on the next hour, not the whole week.", "Unknown"],
    ["Rest is part of the plan, not a break from it.", "Unknown"],
    ["Every page you review today is one less worry tomorrow.", "Unknown"],
    ["Believe in the work you've put in.", "Unknown"],
    ["A plan turns stress into steps.", "Unknown"],
    ["You've survived every hard week so far. This one is no different.", "Unknown"]
  ];

  function showQuote() {
    const now = new Date();
    const dayNumber = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    const [text, author] = QUOTES[dayNumber % QUOTES.length];
    document.getElementById("quote-text").textContent = "“" + text + "”";
    document.getElementById("quote-author").textContent = "— " + author;
  }
  showQuote();

  /* ================= Fall 2026 finals schedule =================
     Transcribed from assets/Fall2026FinalsSchedule.pdf ("Fall Final Examination
     Schedule", undergraduate courses only). Each row: the days and start time a
     class meets during the semester -> when its final exam is held.
     Day numbers: 1 Mon, 2 Tue, 3 Wed, 4 Thu, 5 Fri. */
  const FINALS = {
    term: "Fall 2026",
    pdf: "assets/Fall2026FinalsSchedule.pdf",
    studyDay: "2026-12-14",                       // no classes, no exams
    noClassFrom: "2026-12-14", noClassTo: "2026-12-18",
    rows: [
      // Evening / special patterns are checked first
      { label: "M or R 6:30 PM", match: "M_OR_R", times: ["18:30"], date: "2026-12-18", start: "10:30", end: "12:30" },
      { label: "T or W 6:30 PM", match: "T_OR_W", times: ["18:30"], date: "2026-12-18", start: "13:00", end: "15:00" },
      { label: "MW 6:00, 6:30 PM", match: "MW", times: ["18:00", "18:30"], date: "2026-12-18", start: "08:00", end: "10:00" },
      // Tuesday, Dec 15
      { label: "MWF 8:00 AM", match: "MWF", times: ["08:00"], date: "2026-12-15", start: "08:00", end: "10:00" },
      { label: "MWF 10:10 AM", match: "MWF", times: ["10:10"], date: "2026-12-15", start: "13:00", end: "15:00" },
      { label: "TR 12:35 PM", match: "TR", times: ["12:35"], date: "2026-12-15", start: "15:30", end: "17:30" },
      { label: "MWF 2:30 PM", match: "MWF", times: ["14:30"], date: "2026-12-15", start: "18:00", end: "20:00" },
      { label: "MWF 3:35 PM", match: "MWF", times: ["15:35"], date: "2026-12-15", start: "10:30", end: "12:30" },
      // Wednesday, Dec 16
      { label: "TR 8:00 AM", match: "TR", times: ["08:00"], date: "2026-12-16", start: "10:30", end: "12:30" },
      { label: "MWF 9:05 AM", match: "MWF", times: ["09:05"], date: "2026-12-16", start: "08:00", end: "10:00" },
      { label: "TR 9:30 AM", match: "TR", times: ["09:30"], date: "2026-12-16", start: "13:00", end: "15:00" },
      { label: "TR 11:00 AM", match: "TR", times: ["11:00"], date: "2026-12-16", start: "15:30", end: "17:30" },
      { label: "TR 5:05, 6:00 PM", match: "TR", times: ["17:05", "18:00"], date: "2026-12-16", start: "18:00", end: "20:00" },
      // Thursday, Dec 17
      { label: "MWF 11:15 AM", match: "MWF", times: ["11:15"], date: "2026-12-17", start: "08:00", end: "10:00" },
      { label: "MWF 1:25 PM", match: "MWF", times: ["13:25"], date: "2026-12-17", start: "13:00", end: "15:00" },
      { label: "TR 2:05 PM", match: "TR", times: ["14:05"], date: "2026-12-17", start: "10:30", end: "12:30" },
      { label: "TR 3:35 PM", match: "TR", times: ["15:35"], date: "2026-12-17", start: "15:30", end: "17:30" },
      { label: "MWF 4:40 PM", match: "MWF", times: ["16:40"], date: "2026-12-17", start: "18:00", end: "20:00" }
    ]
  };

  // Which row of the finals schedule fits a class's meeting days and start time?
  function findFinal(days, start) {
    const set = [...new Set(days)].sort().join("");
    const startMin = toMin(start);
    const fits = {
      M_OR_R: set === "1" || set === "4",
      T_OR_W: set === "2" || set === "3",
      MW: set === "13",
      MWF: set.length >= 2 && /^[135]+$/.test(set),
      TR: set.length >= 1 && /^[24]+$/.test(set)
    };
    return FINALS.rows.find((r) => fits[r.match] && r.times.some((t) => Math.abs(toMin(t) - startMin) <= 5)) || null;
  }

  /* ================= Helpers ================= */
  const $ = (id) => document.getElementById(id);
  const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const BUFFER = 10;   // minutes kept free around classes/events
  const GAP = 15;      // break between study sessions
  const SUBJECT_COLORS = ["#CCA586", "#A9C4B5", "#D4AEB4", "#BEB3D6", "#DCC27E", "#8FAFC4", "#C9B79C", "#B7CC92"];

  const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const pad = (n) => String(n).padStart(2, "0");
  const fmtTime = (min) => {
    const h = Math.floor(min / 60), m = min % 60;
    const h12 = ((h + 11) % 12) + 1;
    return h12 + (m ? ":" + pad(m) : "") + (h < 12 ? " AM" : " PM");
  };
  const dateKey = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const parseKey = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const daysBetween = (a, b) => Math.round((startOfDay(b) - startOfDay(a)) / 86400000);
  const ceil15 = (m) => Math.ceil(m / 15) * 15;
  const floor15 = (m) => Math.floor(m / 15) * 15;
  const fmtHours = (min) => {
    min = Math.round(min);
    const h = Math.floor(min / 60), m = min % 60;
    if (!m) return h + (h === 1 ? " hour" : " hours");
    if (m === 30) return (h ? h + ".5" : "0.5") + " hours";
    return (h ? h + " hr " : "") + m + " min";
  };
  const fmtDate = (d) => DAY_NAMES[d.getDay()] + ", " + MONTHS[d.getMonth()] + " " + d.getDate();
  const uid = () => Math.random().toString(36).slice(2, 10);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  /* ================= State ================= */
  const STORE_KEY = "bmisStudyPlanner.v1";
  const defaultSettings = { studyStart: "08:00", studyEnd: "22:00", blockLen: 60, maxPerDay: 4, maxSubject: 2 };
  let state = { commitments: [], exams: [], pinned: [], settings: { ...defaultSettings } };
  let weekOffset = 0;

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY));
      if (saved && Array.isArray(saved.exams)) {
        state = { commitments: saved.commitments || [], exams: saved.exams, pinned: saved.pinned || [], settings: { ...defaultSettings, ...saved.settings } };
      }
    } catch (e) { /* storage unavailable – start fresh */ }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  /* ================= Step 1: commitments ================= */
  function syncRepeatFields() {
    const once = document.querySelector('input[name="c-repeat"]:checked').value === "once";
    $("c-days-field").hidden = once;
    $("c-date-field").hidden = !once;
  }
  document.querySelectorAll('input[name="c-repeat"]').forEach((r) => r.addEventListener("change", syncRepeatFields));

  $("commit-form").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const err = $("c-error");
    const name = $("c-name").value.trim();
    const type = document.querySelector('input[name="c-type"]:checked').value;
    const repeat = document.querySelector('input[name="c-repeat"]:checked').value;
    const days = [...document.querySelectorAll('input[name="c-day"]:checked')].map((c) => Number(c.value));
    const date = $("c-date").value;
    const start = $("c-start").value, end = $("c-end").value;

    if (!name) return (err.textContent = "Please give it a name.");
    if (repeat === "weekly" && !days.length) return (err.textContent = "Pick at least one day.");
    if (repeat === "once" && !date) return (err.textContent = "Pick a date.");
    if (!start || !end || toMin(end) <= toMin(start)) return (err.textContent = "End time needs to be after the start time.");

    err.textContent = "";
    const commit = { id: uid(), name, type, repeat, days, date, start, end };
    state.commitments.push(commit);
    autoAddFinal(commit);
    $("c-name").value = "";
    document.querySelectorAll('input[name="c-day"]').forEach((c) => (c.checked = false));
    update();
  });

  // Look up a class on the finals schedule and add its final to the exam list.
  function autoAddFinal(c) {
    const out = $("c-final-msg");
    out.className = "final-msg";
    if (c.type !== "class" || c.repeat !== "weekly" || !$("c-auto-finals").checked) { out.textContent = ""; return; }
    const row = findFinal(c.days, c.start);
    if (!row) {
      out.className = "final-msg miss";
      out.textContent = "Couldn't find " + c.name + " on the " + FINALS.term + " finals schedule (its days and start time don't match a row). If it has a final, add it in Step 2.";
      return;
    }
    if (parseKey(row.date) < startOfDay(new Date())) {
      out.className = "final-msg miss";
      out.textContent = c.name + "'s final (" + fmtDate(parseKey(row.date)) + ") has already passed.";
      return;
    }
    addExam({
      subject: c.name, type: "Final", date: row.date, start: row.start,
      length: toMin(row.end) - toMin(row.start), hours: Number($("e-hours").value), fromClass: c.id
    });
    out.textContent = "Final found: " + c.name + " (" + row.label + " class) → " + fmtDate(parseKey(row.date)) + ", " +
      fmtTime(toMin(row.start)) + "–" + fmtTime(toMin(row.end)) + ". It was added to your exams with " +
      fmtHours($("e-hours").value * 60) + " of study time, which you can change in Step 2.";
  }

  function describeCommitment(c) {
    const when = c.repeat === "weekly"
      ? [1, 2, 3, 4, 5, 6, 0].filter((d) => c.days.includes(d)).map((d) => DAY_NAMES[d]).join(", ")
      : fmtDate(parseKey(c.date));
    return when + " · " + fmtTime(toMin(c.start)) + "–" + fmtTime(toMin(c.end));
  }

  /* ================= Step 2: exams ================= */
  $("e-hours").addEventListener("input", () => ($("e-hours-out").textContent = fmtHours($("e-hours").value * 60)));

  $("exam-form").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const err = $("e-error");
    const subject = $("e-subject").value.trim();
    const date = $("e-date").value;
    const start = $("e-start").value;
    if (!subject) return (err.textContent = "Please enter the subject.");
    if (!date) return (err.textContent = "Pick the exam date.");
    if (!start) return (err.textContent = "Pick the exam start time.");
    if (parseKey(date) < startOfDay(new Date())) return (err.textContent = "That date has already passed.");

    err.textContent = "";
    addExam({ subject, type: $("e-type").value, date, start, length: Number($("e-length").value), hours: Number($("e-hours").value) });
    $("e-subject").value = "";
    update();
  });

  function addExam(exam) {
    const usedColors = state.exams.map((e) => e.color);
    const color = SUBJECT_COLORS.find((c) => !usedColors.includes(c)) || SUBJECT_COLORS[state.exams.length % SUBJECT_COLORS.length];
    state.exams.push({ id: uid(), color, ...exam });
  }

  /* ================= Step 3: settings ================= */
  function bindSetting(id, key, isNumber, outId) {
    const input = $(id);
    input.value = state.settings[key];
    if (outId) $(outId).textContent = fmtHours(state.settings[key] * 60);
    input.addEventListener("input", () => {
      state.settings[key] = isNumber ? Number(input.value) : input.value;
      if (outId) $(outId).textContent = fmtHours(input.value * 60);
      update();
    });
  }

  /* ================= Lists ================= */
  function renderLists() {
    const cl = $("commit-list");
    cl.replaceChildren();
    if (!state.commitments.length) {
      const li = el("li", "empty-note", "Nothing added yet.");
      li.style.borderLeft = "none"; li.style.background = "none";
      cl.append(li);
    }
    state.commitments.forEach((c) => {
      const li = el("li");
      li.style.borderLeftColor = c.type === "class" ? "#9FADB6" : "#CCA586";
      const info = el("div");
      info.append(el("strong", "", c.name), el("div", "", (c.type === "class" ? "Class" : "Event") + " · " + describeCommitment(c)));
      const rm = el("button", "remove", "×");
      rm.type = "button";
      rm.setAttribute("aria-label", "Remove " + c.name);
      rm.onclick = () => {
        state.commitments = state.commitments.filter((x) => x.id !== c.id);
        const linked = state.exams.filter((e) => e.fromClass === c.id).map((e) => e.id);
        state.exams = state.exams.filter((e) => !linked.includes(e.id));
        state.pinned = state.pinned.filter((p) => !linked.includes(p.examId));
        update();
      };
      li.append(info, rm);
      cl.append(li);
    });

    const xl = $("exam-list");
    xl.replaceChildren();
    if (!state.exams.length) {
      const li = el("li", "empty-note", "No exams added yet.");
      li.style.borderLeft = "none"; li.style.background = "none";
      xl.append(li);
    }
    [...state.exams].sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start)).forEach((e) => {
      const li = el("li");
      li.style.borderLeftColor = e.color;
      const info = el("div");
      info.append(
        el("strong", "", e.subject + " " + e.type),
        el("div", "", fmtDate(parseKey(e.date)) + " · " + fmtTime(toMin(e.start)) + " · Study " + fmtHours(e.hours * 60) + (e.fromClass ? " · from finals schedule" : ""))
      );
      const rm = el("button", "remove", "×");
      rm.type = "button";
      rm.setAttribute("aria-label", "Remove " + e.subject);
      rm.onclick = () => { state.exams = state.exams.filter((x) => x.id !== e.id); state.pinned = state.pinned.filter((p) => p.examId !== e.id); update(); };
      li.append(info, rm);
      xl.append(li);
    });
  }

  /* ================= Scheduling ================= */
  function occursOn(c, d) {
    const key = dateKey(d);
    if (c.type === "class" && key >= FINALS.noClassFrom && key <= FINALS.noClassTo) return false; // no regular classes during study day & finals week
    return c.repeat === "weekly" ? c.days.includes(d.getDay()) : c.date === key;
  }

  function busyFor(d) {
    const busy = [];
    state.commitments.forEach((c) => { if (occursOn(c, d)) busy.push([toMin(c.start), toMin(c.end)]); });
    state.exams.forEach((e) => {
      if (e.date === dateKey(d)) busy.push([toMin(e.start) - 30, toMin(e.start) + e.length + 30]);
    });
    return busy;
  }

  /* For each day from today until the last exam:
     1. Every exam gets a daily target = hours still needed ÷ days left before it,
        rounded up to whole study sessions, so studying is spread out instead of
        crammed and is never chopped into tiny leftover pieces.
     2. Open time is found between classes, events and exams (with a short buffer).
     3. Sessions are handed to whichever exam is furthest behind its target,
        switching subjects between sessions when possible.
     Anything that can't be placed rolls into the next day's targets. */
  function buildPlan() {
    const s = state.settings;
    const now = new Date();
    const today = startOfDay(now);
    const exams = state.exams.filter((e) => parseKey(e.date) >= today);
    const remaining = {};
    exams.forEach((e) => (remaining[e.id] = Math.round(e.hours * 60)));
    const blocks = [];
    if (!exams.length) return { blocks, remaining, exams };

    // Sessions the student dragged into place stay put and count toward their hours.
    const pins = state.pinned.filter((p) => exams.some((e) => e.id === p.examId));
    pins.forEach((p) => {
      remaining[p.examId] -= p.end - p.start;
      blocks.push({ ...p, pinned: true });
    });

    const lastExam = exams.reduce((m, e) => (parseKey(e.date) > m ? parseKey(e.date) : m), today);
    const dayStart = toMin(s.studyStart), dayEnd = toMin(s.studyEnd);
    if (dayEnd <= dayStart) return { blocks, remaining, exams, badWindow: true };

    for (let d = new Date(today); d < lastExam; d = addDays(d, 1)) {
      const active = exams.filter((e) => parseKey(e.date) > d && remaining[e.id] > 0);
      if (!active.length) continue;

      const busy = busyFor(d);
      const dayPins = pins.filter((p) => p.date === dateKey(d));
      dayPins.forEach((p) => busy.push([p.start, p.end]));
      if (daysBetween(today, d) === 0) busy.push([0, ceil15(now.getHours() * 60 + now.getMinutes()) + 5]);

      const unmet = {};
      active.forEach((e) => {
        const daysLeft = Math.max(1, daysBetween(d, parseKey(e.date)));
        // Whole sessions only: hours still needed are packed into as few
        // full-length sessions as possible, so when a student stretches one
        // session, the sessions it replaces disappear instead of shrinking.
        const perDay = remaining[e.id] / daysLeft;
        const target = Math.ceil(perDay / s.blockLen) * s.blockLen;
        const subjCap = Math.max(s.blockLen, Math.floor((s.maxSubject * 60) / s.blockLen) * s.blockLen);
        unmet[e.id] = Math.min(target, remaining[e.id], subjCap, s.maxSubject * 60 >= s.blockLen ? Infinity : s.maxSubject * 60);
      });
      const targetOf = { ...unmet };

      const cap = s.maxPerDay * 60;
      let used = dayPins.reduce((sum, p) => sum + (p.end - p.start), 0), t = dayStart, prev = null, guard = 0;
      while (t + 15 <= dayEnd && used < cap && guard++ < 500) {
        const inside = busy.find((b) => t >= b[0] - BUFFER && t < b[1] + BUFFER);
        if (inside) { t = ceil15(inside[1] + BUFFER); continue; }

        const cands = active.filter((e) => unmet[e.id] > 0);
        if (!cands.length) break;
        cands.sort((a, b) =>
          unmet[b.id] / targetOf[b.id] - unmet[a.id] / targetOf[a.id] ||
          a.date.localeCompare(b.date));
        const pick = cands.find((e) => e.id !== prev) || cands[0];

        const nextBusy = busy.filter((b) => b[0] - BUFFER > t).map((b) => b[0] - BUFFER);
        const limit = Math.min(dayEnd, ...nextBusy);
        // Only place full sessions; never squeeze a shortened piece into a gap.
        const len = Math.min(s.blockLen, unmet[pick.id]);
        if (cap - used < len) { unmet[pick.id] = 0; continue; } // doesn't fit today's limit – rolls to another day

        if (limit - t < len) {
          if (limit >= dayEnd) break;
          const blocker = busy.filter((b) => b[0] - BUFFER === limit).sort((a, b) => b[1] - a[1])[0];
          t = ceil15(blocker[1] + BUFFER);
          continue;
        }

        blocks.push({ examId: pick.id, date: dateKey(d), start: t, end: t + len });
        unmet[pick.id] -= len;
        remaining[pick.id] -= len;
        used += len;
        prev = pick.id;
        t += len + GAP;
      }
    }
    return { blocks, remaining, exams };
  }

  /* ================= Results ================= */
  let currentPlan = null;

  function renderResults() {
    currentPlan = buildPlan();
    const { blocks, remaining, exams } = currentPlan;
    const hasPlan = exams.length > 0;
    $("plan-empty").hidden = hasPlan;
    $("plan-area").hidden = !hasPlan;
    if (!hasPlan) return;

    // Summary cards
    const summary = $("summary");
    summary.replaceChildren();
    const warnings = $("warnings");
    warnings.replaceChildren();
    if (currentPlan.badWindow) warnings.append(el("p", "", "Your latest study time needs to be after your earliest study time."));

    [...exams].sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start)).forEach((e) => {
      const want = Math.round(e.hours * 60);
      const got = want - remaining[e.id];
      const card = el("div", "summary-card");
      card.style.borderLeftColor = e.color;
      card.append(
        el("strong", "", e.subject + " " + e.type),
        el("div", "", fmtDate(parseKey(e.date)) + " at " + fmtTime(toMin(e.start))),
        el("div", "", fmtHours(got) + " of " + fmtHours(want) + " scheduled" + (got > want ? " (" + fmtHours(got - want) + " over your goal)" : ""))
      );
      const bar = el("div", "progress");
      const fill = el("span");
      fill.style.width = Math.min(100, (got / want) * 100) + "%";
      bar.append(fill);
      card.append(bar);
      summary.append(card);

      if (remaining[e.id] > 0) {
        const daysLeft = daysBetween(new Date(), parseKey(e.date));
        const msg = daysLeft <= 0
          ? `${e.subject} is today, so there's no time left to schedule study sessions for it.`
          : `Only ${fmtHours(got)} of the ${fmtHours(want)} for ${e.subject} fit in your schedule. Try raising "Most study time per day," widening your study hours, or lowering the hours for this exam.`;
        warnings.append(el("p", "", msg));
      }
    });

    // Legend
    const legend = $("legend");
    legend.replaceChildren();
    const addLegend = (label, bg, border) => {
      const s = el("span"); const i = el("i"); i.style.background = bg; if (border) i.style.border = border;
      s.append(i, document.createTextNode(label)); legend.append(s);
    };
    addLegend("Class", "#9FADB6");
    addLegend("Event", "#E5EDF0", "1px dashed rgba(0,0,0,0.5)");
    addLegend("Exam", "#fff", "2px solid #000");
    exams.forEach((e) => addLegend("Study: " + e.subject, e.color));

    renderCalendar(blocks);
    renderSync();
  }

  function renderCalendar(blocks) {
    const cal = $("calendar");
    cal.replaceChildren();
    const today = startOfDay(new Date());
    const monday = addDays(today, weekOffset * 7); // rolling 7 days starting today
    const days = [...Array(7)].map((_, i) => addDays(monday, i));
    const sunday = days[6];
    $("week-label").textContent = (weekOffset === 0 ? "Next 7 days: " : "") + MONTHS[monday.getMonth()] + " " + monday.getDate() +
      " – " + MONTHS[sunday.getMonth()] + " " + sunday.getDate();

    // Visible hours
    let minM = toMin(state.settings.studyStart), maxM = toMin(state.settings.studyEnd);
    const items = [];
    days.forEach((d, i) => {
      const key = dateKey(d);
      state.commitments.forEach((c) => {
        if (occursOn(c, d)) items.push({ day: i, start: toMin(c.start), end: toMin(c.end), cls: c.type, title: c.name });
      });
      state.exams.forEach((e) => {
        if (e.date === key) items.push({ day: i, start: toMin(e.start), end: toMin(e.start) + e.length, cls: "exam", title: e.subject + " " + e.type.toUpperCase() });
      });
      blocks.filter((b) => b.date === key).forEach((b) => {
        const e = state.exams.find((x) => x.id === b.examId);
        items.push({ day: i, start: b.start, end: b.end, cls: "study" + (b.pinned ? " pinned" : ""), title: "Study " + e.subject, color: e.color, block: b });
      });
    });
    items.forEach((it) => { minM = Math.min(minM, it.start); maxM = Math.max(maxM, it.end); });
    const startH = Math.max(0, Math.floor(minM / 60)), endH = Math.min(24, Math.ceil(maxM / 60));
    const PPH = 60; // pixels per hour
    const height = (endH - startH) * PPH;
    calCtx = { cols: [], days, startH, endH, PPH };
    $("btn-reset-moves").hidden = !state.pinned.length;

    // Header row
    cal.append(el("div", "cal-head", ""));
    days.forEach((d) => {
      const h = el("div", "cal-head" + (daysBetween(today, d) === 0 ? " today" : ""), DAY_NAMES[d.getDay()]);
      h.append(el("small", "", MONTHS[d.getMonth()] + " " + d.getDate()));
      cal.append(h);
    });

    // Time column
    const times = el("div", "cal-times");
    times.style.height = height + "px";
    for (let h = startH; h < endH; h++) {
      const lbl = el("div", "", fmtTime(h * 60));
      lbl.style.top = (h - startH) * PPH + (h === startH ? 8 : 0) + "px";
      times.append(lbl);
    }
    cal.append(times);

    // Day columns
    days.forEach((d, i) => {
      const col = el("div", "cal-day" + (daysBetween(today, d) === 0 ? " today" : ""));
      col.style.height = height + "px";
      col.style.backgroundSize = "100% " + PPH + "px";
      const dayItems = items.filter((it) => it.day === i).sort((a, b) => a.start - b.start || b.end - a.end);
      // place overlapping items side by side
      const laneEnds = [];
      dayItems.forEach((it) => {
        let lane = laneEnds.findIndex((end) => end <= it.start);
        if (lane === -1) { lane = laneEnds.length; laneEnds.push(0); }
        laneEnds[lane] = it.end; it.lane = lane;
      });
      dayItems.forEach((it) => {
        const overlapping = dayItems.filter((o) => o.start < it.end && o.end > it.start);
        it.lanes = Math.max(...overlapping.map((o) => o.lane)) + 1;
      });
      dayItems.forEach((it) => {
        const box = el("div", "cal-item " + it.cls + ((it.end - it.start) < 50 ? " compact" : ""));
        box.style.top = ((it.start - startH * 60) / 60) * PPH + "px";
        box.style.height = Math.max(18, ((it.end - it.start) / 60) * PPH - 2) + "px";
        if (it.lanes > 1) {
          box.style.left = "calc(" + (it.lane / it.lanes) * 100 + "% + 2px)";
          box.style.right = "auto";
          box.style.width = "calc(" + 100 / it.lanes + "% - 4px)";
        }
        if (it.color) box.style.background = it.color;
        box.title = it.title + ", " + fmtTime(it.start) + "–" + fmtTime(it.end);
        box._time = document.createTextNode(fmtTime(it.start) + "–" + fmtTime(it.end));
        box.append(el("b", "", it.title), box._time);
        if (it.block) {
          box.tabIndex = 0;
          box._block = it.block;
          box.setAttribute("aria-label", it.title + ", " + fmtTime(it.start) + " to " + fmtTime(it.end) + ". Drag to move.");
          box.addEventListener("pointerdown", (ev) => startDrag(ev, box, it.block));
          const handle = el("div", "resize-handle");
          handle.title = "Drag to make this session longer or shorter";
          handle.addEventListener("pointerdown", (ev) => startResize(ev, box, it.block));
          box.append(handle);
        }
        col.append(box);
      });
      cal.append(col);
      calCtx.cols.push(col);
    });
  }

  /* ================= Drag & drop study sessions ================= */
  let calCtx = { cols: [], days: [], startH: 8, endH: 22, PPH: 60 };
  let msgTimer = null;

  function showMsg(text, isError) {
    const m = $("drag-msg");
    m.textContent = text;
    m.className = "drag-msg" + (isError ? " error" : "");
    clearTimeout(msgTimer);
    msgTimer = setTimeout(() => (m.textContent = ""), 6000);
  }

  // Can this study session go at target {date, start, end}?
  function checkPlacement(block, target) {
    const exam = state.exams.find((e) => e.id === block.examId);
    const day = parseKey(target.date);
    const now = new Date();
    if (day < startOfDay(now) || (daysBetween(now, day) === 0 && target.start < now.getHours() * 60 + now.getMinutes()))
      return "That time has already passed.";
    if (target.date > exam.date || (target.date === exam.date && target.end > toMin(exam.start)))
      return "Study sessions for " + exam.subject + " need to be before the exam.";
    for (const c of state.commitments) {
      if (occursOn(c, day) && target.start < toMin(c.end) && target.end > toMin(c.start)) return "That overlaps with " + c.name + ".";
    }
    for (const e of state.exams) {
      if (e.date === target.date && target.start < toMin(e.start) + e.length && target.end > toMin(e.start))
        return "That overlaps with your " + e.subject + " " + e.type.toLowerCase() + ".";
    }
    for (const p of state.pinned) {
      if (p.id !== block.id && p.date === target.date && target.start < p.end && target.end > p.start)
        return "That overlaps with another session you moved.";
    }
    return "";
  }

  function startDrag(ev, box, block) {
    if (ev.button !== undefined && ev.button !== 0) return;
    if (ev.target.classList.contains("resize-handle")) return;
    ev.preventDefault();
    const len = block.end - block.start;
    const grabOffset = ev.clientY - box.getBoundingClientRect().top;
    const startX = ev.clientX, startY = ev.clientY;
    let target = null, moved = false;
    const timeText = box._time;

    const onMove = (e) => {
      if (!moved && Math.abs(e.clientX - startX) + Math.abs(e.clientY - startY) < 5) return;
      moved = true;
      box.classList.add("dragging");
      const col = calCtx.cols.find((c) => { const r = c.getBoundingClientRect(); return e.clientX >= r.left && e.clientX < r.right; });
      if (!col) return;
      const r = col.getBoundingClientRect();
      let start = calCtx.startH * 60 + ((e.clientY - grabOffset - r.top) / calCtx.PPH) * 60;
      start = Math.round(start / 15) * 15;
      start = Math.max(calCtx.startH * 60, Math.min(start, calCtx.endH * 60 - len));
      if (box.parentNode !== col) col.append(box);
      box.style.top = ((start - calCtx.startH * 60) / 60) * calCtx.PPH + "px";
      box.style.left = "3px"; box.style.right = "3px"; box.style.width = "auto";
      target = { date: dateKey(calCtx.days[calCtx.cols.indexOf(col)]), start, end: start + len };
      timeText.textContent = fmtTime(target.start) + "–" + fmtTime(target.end);
      const problem = checkPlacement(block, target);
      box.classList.toggle("invalid", !!problem);
      box.dataset.problem = problem;
    };

    const finish = (cancelled) => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      if (cancelled || !moved || !target || (target.date === block.date && target.start === block.start)) { renderResults(); return; }
      const problem = checkPlacement(block, target);
      if (problem) { showMsg(problem + " The session went back to where it was.", true); renderResults(); return; }
      const pin = block.pinned && state.pinned.find((p) => p.id === block.id);
      if (pin) Object.assign(pin, target);
      else state.pinned.push({ id: uid(), examId: block.examId, ...target });
      const exam = state.exams.find((e) => e.id === block.examId);
      showMsg("Moved " + exam.subject + " study to " + fmtDate(parseKey(target.date)) + " at " + fmtTime(target.start) + ". The rest of your plan adjusted around it.");
      update();
    };
    const onUp = () => finish(false);
    const onCancel = () => finish(true);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
  }

  // Drag the bottom edge of a study session to change its length.
  function startResize(ev, box, block) {
    if (ev.button !== undefined && ev.button !== 0) return;
    ev.preventDefault();
    ev.stopPropagation();
    const startY = ev.clientY;
    const origLen = block.end - block.start;
    const maxLen = calCtx.endH * 60 - block.start;
    let newLen = origLen;
    box.classList.add("resizing");

    const onMove = (e) => {
      newLen = Math.round((origLen + ((e.clientY - startY) / calCtx.PPH) * 60) / 15) * 15;
      newLen = Math.max(15, Math.min(newLen, maxLen));
      box.style.height = Math.max(18, (newLen / 60) * calCtx.PPH - 2) + "px";
      box._time.textContent = fmtTime(block.start) + "–" + fmtTime(block.start + newLen) + " (" + fmtHours(newLen) + ")";
      const problem = checkPlacement(block, { date: block.date, start: block.start, end: block.start + newLen });
      box.classList.toggle("invalid", !!problem);
    };
    const finish = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
      if (newLen === origLen) { renderResults(); return; }
      const target = { date: block.date, start: block.start, end: block.start + newLen };
      const problem = checkPlacement(block, target);
      if (problem) { showMsg(problem + " The session kept its original length.", true); renderResults(); return; }
      const pin = block.pinned && state.pinned.find((p) => p.id === block.id);
      if (pin) Object.assign(pin, target);
      else state.pinned.push({ id: uid(), examId: block.examId, ...target });
      const exam = state.exams.find((e) => e.id === block.examId);
      const countFor = () => currentPlan.blocks.filter((b) => b.examId === exam.id).length;
      const before = countFor();
      update();
      const diff = before - countFor();
      showMsg(exam.subject + " session is now " + fmtHours(newLen) + " and counts toward your " + fmtHours(exam.hours * 60) + " goal. " +
        (diff > 0 ? diff + " other " + exam.subject + " session" + (diff === 1 ? " was" : "s were") + " removed because this one covers that time."
          : diff < 0 ? -diff + " " + exam.subject + " session" + (diff === -1 ? " was" : "s were") + " added to make up the time."
          : "Your other " + exam.subject + " sessions adjusted to match."));
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
  }

  // Keyboard support: arrow keys move a focused session by a day / 15 minutes.
  document.addEventListener("keydown", (ev) => {
    const box = ev.target.closest && ev.target.closest(".cal-item.study");
    if (!box || !["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(ev.key)) return;
    ev.preventDefault();
    const block = box._block;
    if (!block) return;
    const dayShift = ev.key === "ArrowLeft" ? -1 : ev.key === "ArrowRight" ? 1 : 0;
    const minShift = ev.key === "ArrowUp" ? -15 : ev.key === "ArrowDown" ? 15 : 0;
    const target = ev.shiftKey && minShift
      ? { date: block.date, start: block.start, end: Math.max(block.start + 15, block.end + minShift) }
      : { date: dateKey(addDays(parseKey(block.date), dayShift)), start: block.start + minShift, end: block.end + minShift };
    const problem = checkPlacement(block, target);
    if (problem) return showMsg(problem, true);
    const pin = block.pinned && state.pinned.find((p) => p.id === block.id);
    let id = pin ? pin.id : uid();
    if (pin) Object.assign(pin, target); else state.pinned.push({ id, examId: block.examId, ...target });
    update();
    const again = [...document.querySelectorAll(".cal-item.study")].find((b) => b._block && b._block.id === id);
    if (again) again.focus();
  });

  /* ================= Calendar file export ================= */
  function planEvents() {
    if (!currentPlan) return [];
    const evs = [];
    if ($("ics-study").checked) currentPlan.blocks.forEach((b) => {
      const e = state.exams.find((x) => x.id === b.examId);
      evs.push({ uid: "study-" + e.id + "-" + b.date + "-" + b.start, date: b.date, start: b.start, end: b.end,
        title: "Study: " + e.subject, desc: "Study session for your " + e.subject + " " + e.type.toLowerCase() + " on " + fmtDate(parseKey(e.date)) + ". Made with the BMIS Study Planner.",
        alarm: 15 });
    });
    if ($("ics-exams").checked) currentPlan.exams.forEach((e) => evs.push({ uid: "exam-" + e.id, date: e.date, start: toMin(e.start), end: toMin(e.start) + e.length,
      title: e.subject + " " + e.type, desc: "Good luck! You've got this.", alarm: 24 * 60 }));
    return evs.sort((a, b) => (a.date + pad(a.start)).localeCompare(b.date + pad(b.start)));
  }

  const icsDate = (key, min) => key.replace(/-/g, "") + "T" + pad(Math.floor(min / 60)) + pad(min % 60) + "00";

  function buildICS() {
    const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const esc = (s) => s.replace(/\\/g, "\\\\").replace(/([;,])/g, "\\$1").replace(/\n/g, "\\n");
    const alarms = $("ics-alarms").checked;
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Sarah Kingsley//BMIS Study Planner//EN",
      "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:Study Plan"];
    planEvents().forEach((ev) => {
      lines.push("BEGIN:VEVENT", "UID:" + ev.uid + "@bmis-study-planner", "DTSTAMP:" + stamp,
        "DTSTART:" + icsDate(ev.date, ev.start), "DTEND:" + icsDate(ev.date, ev.end),
        "SUMMARY:" + esc(ev.title), "DESCRIPTION:" + esc(ev.desc));
      if (alarms) lines.push("BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + esc(ev.title), "TRIGGER:-PT" + ev.alarm + "M", "END:VALARM");
      lines.push("END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    return lines.join("\r\n");
  }

  function noEvents() {
    if (planEvents().length) return false;
    showSyncMsg("There's nothing to add yet. Add an exam, or check at least one box above.");
    return true;
  }
  function showSyncMsg(text) { $("sync-count").textContent = text; }

  // Download the .ics file (Google, Outlook, Teams, Mac).
  function downloadICS() {
    if (noEvents()) return;
    const blob = new Blob([buildICS()], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "study-plan.ics";
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  // iPhone/iPad: opening the calendar file directly shows the "Add All" sheet.
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  function openApple() {
    if (noEvents()) return;
    if (!isIOS) return downloadICS();
    const blob = new Blob([buildICS()], { type: "text/calendar;charset=utf-8" });
    window.location.href = URL.createObjectURL(blob);
  }

  // One-tap links for single events.
  function googleLink(ev) {
    const q = new URLSearchParams({ action: "TEMPLATE", text: ev.title, details: ev.desc,
      dates: icsDate(ev.date, ev.start) + "/" + icsDate(ev.date, ev.end) });
    return "https://calendar.google.com/calendar/render?" + q.toString();
  }
  function outlookLink(ev, base) {
    const iso = (key, min) => key + "T" + pad(Math.floor(min / 60)) + ":" + pad(min % 60) + ":00";
    const q = new URLSearchParams({ path: "/calendar/action/compose", rru: "addevent", subject: ev.title, body: ev.desc,
      startdt: iso(ev.date, ev.start), enddt: iso(ev.date, ev.end) });
    return base + "/calendar/0/deeplink/compose?" + q.toString();
  }

  function renderSync() {
    const evs = planEvents();
    const study = evs.filter((e) => e.uid.startsWith("study")).length, exams = evs.length - study;
    showSyncMsg(evs.length ? "Ready to add " + study + " study session" + (study === 1 ? "" : "s") + " and " + exams + " exam" + (exams === 1 ? "" : "s") + "." : "Nothing selected to add yet.");
    const list = $("event-links");
    list.replaceChildren();
    evs.forEach((ev) => {
      const li = el("li");
      li.append(el("span", "ev-name", ev.title), el("span", "ev-when", fmtDate(parseKey(ev.date)) + ", " + fmtTime(ev.start) + "–" + fmtTime(ev.end)));
      const links = el("span", "ev-links");
      [["Google", googleLink(ev)], ["Outlook (school)", outlookLink(ev, "https://outlook.office.com")], ["Outlook (personal)", outlookLink(ev, "https://outlook.live.com")]]
        .forEach(([label, href]) => { const a = el("a", "", label); a.href = href; a.target = "_blank"; a.rel = "noopener"; links.append(a); });
      li.append(links);
      list.append(li);
    });
    // Put the most likely option first for this device.
    if (isIOS) $("card-apple").classList.add("suggested");
  }

  /* ================= Example data ================= */
  function loadExample() {
    const today = startOfDay(new Date());
    const inDays = (n) => dateKey(addDays(today, n));
    state.commitments = [
      { id: uid(), name: "BMIS 250", type: "class", repeat: "weekly", days: [1, 3, 5], date: "", start: "09:00", end: "10:15" },
      { id: uid(), name: "English 101", type: "class", repeat: "weekly", days: [2, 4], date: "", start: "11:00", end: "12:20" },
      { id: uid(), name: "Biology 110", type: "class", repeat: "weekly", days: [1, 3], date: "", start: "13:30", end: "14:45" },
      { id: uid(), name: "Work shift", type: "event", repeat: "weekly", days: [2, 6], date: "", start: "16:00", end: "20:00" },
      { id: uid(), name: "Club meeting", type: "event", repeat: "once", days: [], date: inDays(2), start: "20:15", end: "21:30" }
    ];
    state.pinned = [];
    state.exams = [
      { id: uid(), subject: "Biology", type: "Final", date: inDays(5), start: "13:00", length: 120, hours: 8, color: SUBJECT_COLORS[0] },
      { id: uid(), subject: "BMIS", type: "Final", date: inDays(7), start: "13:00", length: 120, hours: 6, color: SUBJECT_COLORS[1] },
      { id: uid(), subject: "English", type: "Essay", date: inDays(9), start: "09:00", length: 90, hours: 5, color: SUBJECT_COLORS[2] }
    ];
    weekOffset = 0;
    update();
  }

  /* ================= Wiring ================= */
  function update() {
    save();
    renderLists();
    renderResults();
  }

  $("btn-view").onclick = () => $("results").scrollIntoView({ behavior: "smooth" });
  $("btn-example").onclick = loadExample;
  $("btn-clear").onclick = () => {
    state = { commitments: [], exams: [], pinned: [], settings: { ...defaultSettings } };
    ["s-start", "s-end", "s-block", "s-max", "s-subj"].forEach((id) => {
      const key = { "s-start": "studyStart", "s-end": "studyEnd", "s-block": "blockLen", "s-max": "maxPerDay", "s-subj": "maxSubject" }[id];
      $(id).value = defaultSettings[key];
    });
    $("s-max-out").textContent = fmtHours(defaultSettings.maxPerDay * 60);
    $("s-subj-out").textContent = fmtHours(defaultSettings.maxSubject * 60);
    weekOffset = 0;
    update();
  };
  $("wk-prev").onclick = () => { weekOffset--; renderResults(); };
  $("wk-next").onclick = () => { weekOffset++; renderResults(); };
  $("wk-today").onclick = () => { weekOffset = 0; renderResults(); };
  $("btn-to-sync").onclick = () => $("sync").scrollIntoView({ behavior: "smooth" });
  $("btn-apple").onclick = openApple;
  $("btn-google-dl").onclick = downloadICS;
  $("btn-outlook-dl").onclick = downloadICS;
  ["ics-study", "ics-exams", "ics-alarms"].forEach((id) => $(id).addEventListener("change", renderSync));
  $("btn-reset-moves").onclick = () => { state.pinned = []; showMsg("Your changes were undone. The planner rebuilt your schedule."); update(); };

  load();
  bindSetting("s-start", "studyStart", false);
  bindSetting("s-end", "studyEnd", false);
  bindSetting("s-block", "blockLen", true);
  bindSetting("s-max", "maxPerDay", true, "s-max-out");
  bindSetting("s-subj", "maxSubject", true, "s-subj-out");
  $("e-date").min = dateKey(new Date());
  syncRepeatFields();
  update();
})();
