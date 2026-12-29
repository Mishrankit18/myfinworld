const USERS_KEY = "pft_users_v2";
const SESSION_KEY = "pft_session_v2";
const CLOUD_KEY = "pft_cloud_cfg_v2";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function getBaseTemplate(includeSample = false) {
  const sampleExpenses = includeSample ? [
    { id: 1, date: "2026-12-26", description: "saturday food", category: "Life Infrastructure", amount: 100, payment_mode: "UPI", type: "Need", notes: "swiggy order" },
    { id: 2, date: "2026-12-25", description: "christmas visit", category: "Lifestyle Enjoyment", amount: 2100, payment_mode: "Cash", type: "Want", notes: "" },
    { id: 3, date: "2026-12-21", description: "milk", category: "Life Infrastructure", amount: 30, payment_mode: "UPI", type: "Need", notes: "" },
    { id: 4, date: "2026-12-21", description: "milk", category: "Friend", amount: 30, payment_mode: "UPI", type: "Want", notes: "sky" },
    { id: 5, date: "2026-12-21", description: "bhutiya mahal visit", category: "Lifestyle Enjoyment", amount: 150, payment_mode: "UPI", type: "Want", notes: "" },
    { id: 6, date: "2026-12-21", description: "bhutiya mahal visit", category: "Friend", amount: 300, payment_mode: "UPI", type: "Want", notes: "sky, sachin, ritesh expanses" },
    { id: 7, date: "2026-12-21", description: "iwish RD", category: "Future Me", amount: 502, payment_mode: "Bank Transfer", type: "Saving", notes: "" },
    { id: 8, date: "2026-12-20", description: "sbi rd", category: "Future Me", amount: 200, payment_mode: "Bank Transfer", type: "Saving", notes: "" },
    { id: 9, date: "2026-12-19", description: "sms charges", category: "Life Infrastructure", amount: 40, payment_mode: "Bank Transfer", type: "Need", notes: "" },
    { id: 10, date: "2026-12-18", description: "Mukku jacket", category: "Relationships & Generosity", amount: 600, payment_mode: "UPI", type: "Her 💖", notes: "" },
    { id: 11, date: "2026-12-14", description: "mukku toing order", category: "Relationships & Generosity", amount: 170, payment_mode: "UPI", type: "Her 💖", notes: "" },
    { id: 12, date: "2026-12-12", description: "milk", category: "Life Infrastructure", amount: 31, payment_mode: "UPI", type: "Need", notes: "" },
    { id: 13, date: "2026-12-12", description: "milk for sky and sudhanshu", category: "Friend", amount: 62, payment_mode: "UPI", type: "Want", notes: "" },
    { id: 14, date: "2026-12-11", description: "recharge", category: "Relationships & Generosity", amount: 349, payment_mode: "UPI", type: "Her 💖", notes: "" },
    { id: 15, date: "2026-12-09", description: "milk", category: "Life Infrastructure", amount: 10, payment_mode: "UPI", type: "Need", notes: "" },
    { id: 16, date: "2026-12-08", description: "banana", category: "Life Infrastructure", amount: 50, payment_mode: "UPI", type: "Need", notes: "" },
    { id: 17, date: "2026-12-07", description: "milk", category: "Life Infrastructure", amount: 10, payment_mode: "UPI", type: "Need", notes: "" },
    { id: 18, date: "2026-12-07", description: "jeans for me..", category: "Lifestyle Enjoyment", amount: 453, payment_mode: "UPI", type: "Want", notes: "" },
    { id: 19, date: "2026-12-06", description: "Peanut butter", category: "Performance & Growth", amount: 401, payment_mode: "UPI", type: "Need", notes: "1.2 kg myfitness..." },
    { id: 20, date: "2026-12-06", description: "Chummu Birthday", category: "Life Infrastructure", amount: 3850, payment_mode: "UPI", type: "Need", notes: "bithday celebration..." },
    { id: 21, date: "2026-12-05", description: "Hotel booking advance", category: "Lifestyle Enjoyment", amount: 250, payment_mode: "UPI", type: "Want", notes: "" },
    { id: 22, date: "2026-12-05", description: "book for nidhi", category: "Family", amount: 217, payment_mode: "Pay Later", type: "Need", notes: "" },
    { id: 23, date: "2026-12-05", description: "Jacket", category: "Relationships & Generosity", amount: 1000, payment_mode: "UPI", type: "Her 💖", notes: "bday gift" },
    { id: 24, date: "2026-12-05", description: "chana", category: "Relationships & Generosity", amount: 120, payment_mode: "UPI", type: "Her 💖", notes: "" },
    { id: 25, date: "2026-12-05", description: "saturday meal", category: "Life Infrastructure", amount: 30, payment_mode: "UPI", type: "Need", notes: "" },
    { id: 26, date: "2026-12-04", description: "Mukku Sneakers", category: "Relationships & Generosity", amount: 999, payment_mode: "UPI", type: "Her 💖", notes: "bday gift" },
    { id: 27, date: "2026-12-03", description: "Mukku Payment", category: "Relationships & Generosity", amount: 50, payment_mode: "UPI", type: "Her 💖", notes: "waise hi bhej diya" },
    { id: 28, date: "2026-12-02", description: "Anmol Shoe Payment", category: "Family", amount: 692, payment_mode: "Pay Later", type: "Need", notes: "" },
    { id: 29, date: "2026-12-02", description: "Hair Straigthner payment", category: "Relationships & Generosity", amount: 878, payment_mode: "Pay Later", type: "Her 💖", notes: "bday gift" },
    { id: 30, date: "2026-12-01", description: "Mukku snacks", category: "Relationships & Generosity", amount: 80, payment_mode: "UPI", type: "Her 💖", notes: "" },
    { id: 31, date: "2026-12-01", description: "icecream", category: "Lifestyle Enjoyment", amount: 30, payment_mode: "UPI", type: "Want", notes: "" },
    { id: 32, date: "2026-12-01", description: "mini project print/Stationary", category: "Life Infrastructure", amount: 66, payment_mode: "UPI", type: "Need", notes: "" },
  ] : [];

  return {
    nextId: sampleExpenses.length + 1,
    settings: { weekly_limit: 1000, currency_symbol: "₹" },
    types: [
      { id: 1, name: "Need", color_bg: "#d4edbc", color_text: "#1b5e20", default_pct: 50 },
      { id: 2, name: "Want", color_bg: "#ffe599", color_text: "#7f6000", default_pct: 10 },
      { id: 3, name: "Saving", color_bg: "#f9cb9c", color_text: "#783f04", default_pct: 10 },
      { id: 4, name: "Her 💖", color_bg: "#11734b", color_text: "#ffffff", default_pct: 30 },
    ],
    categories: [
      { id: 1, name: "Life Infrastructure", default_type: "Need", color_bg: "#d9f2d0", color_text: "#1e6b34" },
      { id: 2, name: "Future Me", default_type: "Saving", color_bg: "#84f02c", color_text: "#1a4d00" },
      { id: 3, name: "Family", default_type: "Want", color_bg: "#ead6f7", color_text: "#5c2d91" },
      { id: 4, name: "Performance & Growth", default_type: "Need", color_bg: "#c6dce0", color_text: "#1f4e5b" },
      { id: 5, name: "Lifestyle Enjoyment", default_type: "Want", color_bg: "#d69b97", color_text: "#5e1d19" },
      { id: 6, name: "Relationships & Generosity", default_type: "Her 💖", color_bg: "#bde0f7", color_text: "#135082" },
      { id: 7, name: "Friend", default_type: "Need", color_bg: "#c6dce0", color_text: "#1f4e5b" },
    ],
    paymentModes: [
      { id: 1, name: "UPI", color_bg: "#ffe599", color_text: "#7f6000" },
      { id: 2, name: "Cash", color_bg: "#d4edbc", color_text: "#1b5e20" },
      { id: 3, name: "Bank Transfer", color_bg: "#cfe2f3", color_text: "#0b5394" },
      { id: 4, name: "Pay Later", color_bg: "#ea4335", color_text: "#ffffff" },
      { id: 5, name: "Credit Card", color_bg: "#e8eaf6", color_text: "#283593" },
      { id: 6, name: "Debit Card", color_bg: "#e0f2f1", color_text: "#00695c" },
      { id: 7, name: "Wallet", color_bg: "#f3e5f5", color_text: "#6a1b9a" },
    ],
    yearlyBudgets: [
      { year: 2026, salary: 7000, needs_budget: 3500, wants_budget: 700, savings_budget: 700, her_budget: 2100 },
      { year: 2027, salary: 7700, needs_budget: 3850, wants_budget: 770, savings_budget: 770, her_budget: 2310 },
      { year: 2028, salary: 8470, needs_budget: 4235, wants_budget: 847, savings_budget: 847, her_budget: 2541 },
      { year: 2029, salary: 9317, needs_budget: 4658, wants_budget: 931, savings_budget: 932, her_budget: 2795 },
      { year: 2030, salary: 10249, needs_budget: 5124, wants_budget: 1024, savings_budget: 1025, her_budget: 3074 },
    ],
    expenses: sampleExpenses,
    incomes: includeSample ? [
      { id: 101, date: "2026-12-01", source: "Salary", amount: 7000, notes: "Monthly salary" }
    ] : [],
  };
}

let currentUserId = null;
let currentPasswordHash = null;
let db = null;
let authMode = "login";
let syncTimer = null;

function getCloudConfig() {
  const globalCfg = window.APP_CONFIG || {};
  let localCfg = {};
  try {
    localCfg = JSON.parse(localStorage.getItem(CLOUD_KEY) || "{}");
  } catch {}

  const fbProject = (localCfg.fbProject || globalCfg.FIREBASE_PROJECT_ID || "").trim();
  const fbKey = (localCfg.fbKey || globalCfg.FIREBASE_API_KEY || "").trim();
  if (fbProject && fbKey) {
    return { provider: "firebase", fbProject, fbKey };
  }

  const url = (localCfg.url || globalCfg.SUPABASE_URL || "").replace(/\/$/, "");
  const key = localCfg.key || globalCfg.SUPABASE_ANON_KEY || "";
  if (url && key) {
    return { provider: "supabase", url, key };
  }
  return null;
}

async function hashPassword(pw) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(pw));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function getLocalUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
  } catch {
    return {};
  }
}

function setLocalUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

async function cloudFetchAccount(cfg, userId) {
  if (cfg.provider === "firebase") {
    const endpoint = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.fbProject)}/databases/(default)/documents/finance_accounts/${encodeURIComponent(userId)}?key=${encodeURIComponent(cfg.fbKey)}`;
    const res = await fetch(endpoint);
    if (res.status === 404) return null;
    if (!res.ok) throw new Error("Firebase connection failed. Check Project ID, API Key & Firestore Rules.");
    const doc = await res.json();
    const f = doc.fields || {};
    return {
      user_id: userId,
      password_hash: f.password_hash?.stringValue || "",
      data: JSON.parse(f.data_json?.stringValue || "{}"),
    };
  }
  const res = await fetch(`${cfg.url}/rest/v1/finance_accounts?user_id=eq.${encodeURIComponent(userId)}&select=*`, {
    headers: { apikey: cfg.key, Authorization: `Bearer ${cfg.key}` },
  });
  if (!res.ok) throw new Error("Cloud sync connection failed");
  const rows = await res.json();
  return rows[0] || null;
}

async function cloudUpsertAccount(cfg, userId, pwHash, data) {
  if (cfg.provider === "firebase") {
    const endpoint = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.fbProject)}/databases/(default)/documents/finance_accounts/${encodeURIComponent(userId)}?key=${encodeURIComponent(cfg.fbKey)}`;
    const res = await fetch(endpoint, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fields: {
          user_id: { stringValue: userId },
          password_hash: { stringValue: pwHash },
          data_json: { stringValue: JSON.stringify(data) },
          updated_at: { stringValue: new Date().toISOString() },
        },
      }),
    });
    if (!res.ok) throw new Error("Failed to save to Firebase. Check Firestore Rules.");
    return;
  }
  const res = await fetch(`${cfg.url}/rest/v1/finance_accounts`, {
    method: "POST",
    headers: {
      apikey: cfg.key,
      Authorization: `Bearer ${cfg.key}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates",
    },
    body: JSON.stringify({
      user_id: userId,
      password_hash: pwHash,
      data,
      updated_at: new Date().toISOString(),
    }),
  });
  if (!res.ok) throw new Error("Failed to sync to cloud");
}

function saveStore() {
  if (!currentUserId || !db) return;
  const users = getLocalUsers();
  users[currentUserId] = { passwordHash: currentPasswordHash, data: db };
  setLocalUsers(users);

  const cfg = getCloudConfig();
  if (cfg) {
    setSyncStatus("Syncing...", false);
    clearTimeout(syncTimer);
    syncTimer = setTimeout(async () => {
      try {
        await cloudUpsertAccount(cfg, currentUserId, currentPasswordHash, db);
        setSyncStatus("Cloud Synced", true);
      } catch {
        setSyncStatus("Sync Error (Saved Locally)", false);
      }
    }, 500);
  }
}

function setSyncStatus(text, isCloud) {
  const el = document.getElementById("syncStatusText");
  if (el) el.textContent = text;
  const badge = document.getElementById("cloudBadge");
  if (badge) {
    badge.textContent = isCloud ? "● Cloud Connected" : text;
    badge.classList.toggle("cloud", isCloud);
  }
}

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove("show"), 2200);
}

function fmtMoney(val) {
  const sym = db.settings.currency_symbol ?? "";
  const num = Number(val || 0);
  const formatted = num.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return sym ? `${sym}${formatted}` : formatted;
}

function fmtShortDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "short", year: "numeric" });
}

function findStyle(list, name) {
  return list.find((x) => x.name === name) || { color_bg: "#e2e8f0", color_text: "#1e293b" };
}

function normalizeTypeName(raw) {
  const s = String(raw || "").trim();
  if (!s) return "Need";
  const lower = s.toLowerCase();
  if (lower.startsWith("her")) {
    const herType = db.types.find((t) => t.name.toLowerCase().startsWith("her"));
    return herType ? herType.name : "Her 💖";
  }
  const exact = db.types.find((t) => t.name.toLowerCase() === lower);
  return exact ? exact.name : s;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getDistinctMonths() {
  const set = new Set([
    ...db.expenses.map((e) => e.date.slice(0, 7)),
    ...(db.incomes || []).map((i) => i.date.slice(0, 7)),
  ]);
  return [...set].sort().reverse();
}

function populateSelects() {
  const addCat = document.getElementById("addCategory");
  const addPm = document.getElementById("addPaymentMode");
  const addType = document.getElementById("addType");
  const fMonth = document.getElementById("filterMonth");
  const fCat = document.getElementById("filterCategory");
  const fType = document.getElementById("filterType");
  const fPm = document.getElementById("filterPayment");
  const newCatType = document.getElementById("newCatType");

  addCat.innerHTML = db.categories.map((c) => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)}</option>`).join("");
  addPm.innerHTML = db.paymentModes.map((p) => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)}</option>`).join("");
  addType.innerHTML = db.types.map((t) => `<option value="${escapeHtml(t.name)}">${escapeHtml(t.name)}</option>`).join("");
  newCatType.innerHTML = addType.innerHTML;

  const firstCat = db.categories.find((c) => c.name === addCat.value);
  if (firstCat) addType.value = firstCat.default_type;

  const months = getDistinctMonths();
  const prevMonth = fMonth.value;
  fMonth.innerHTML = `<option value="">All Months</option>` + months.map((m) => `<option value="${m}">${m}</option>`).join("");
  if (prevMonth) fMonth.value = prevMonth;

  const incMonth = document.getElementById("incFilterMonth");
  if (incMonth) {
    const prevIncM = incMonth.value;
    incMonth.innerHTML = `<option value="">All Months</option>` + months.map((m) => `<option value="${m}">${m}</option>`).join("");
    if (prevIncM) incMonth.value = prevIncM;
  }

  const prevCat = fCat.value;
  fCat.innerHTML = `<option value="">All Categories</option>` + db.categories.map((c) => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)}</option>`).join("");
  if (prevCat) fCat.value = prevCat;

  const prevType = fType.value;
  fType.innerHTML = `<option value="">All Types</option>` + db.types.map((t) => `<option value="${escapeHtml(t.name)}">${escapeHtml(t.name)}</option>`).join("");
  if (prevType) fType.value = prevType;

  const prevPm = fPm.value;
  fPm.innerHTML = `<option value="">All Payments</option>` + db.paymentModes.map((p) => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)}</option>`).join("");
  if (prevPm) fPm.value = prevPm;

  const mQuick = document.getElementById("monthlyQuickSelect");
  const curQuick = mQuick.value;
  const monthOpts = months.length ? months : ["2026-12"];
  mQuick.innerHTML = monthOpts.map((ym) => {
    const [y, m] = ym.split("-").map(Number);
    return `<option value="${ym}">${MONTH_NAMES[m - 1]} ${y}</option>`;
  }).join("");
  if (curQuick && monthOpts.includes(curQuick)) mQuick.value = curQuick;

  const ySel = document.getElementById("yearlySelect");
  const curYear = ySel.value;
  const years = [...new Set(db.yearlyBudgets.map((b) => String(b.year)))];
  if (!years.length) years.push("2026");
  ySel.innerHTML = years.map((y) => `<option value="${y}">${y}</option>`).join("");
  if (curYear && years.includes(curYear)) ySel.value = curYear;

  document.getElementById("weeklyLimitInput").value = db.settings.weekly_limit ?? 1000;
  document.getElementById("settingsWeeklyLimit").value = db.settings.weekly_limit ?? 1000;
  document.getElementById("currencyInput").value = db.settings.currency_symbol ?? "₹";
}

function getFilteredExpenses() {
  const m = document.getElementById("filterMonth").value;
  const c = document.getElementById("filterCategory").value;
  const t = document.getElementById("filterType").value;
  const p = document.getElementById("filterPayment").value;
  const q = document.getElementById("filterSearch").value.trim().toLowerCase();

  return db.expenses
    .filter((e) => {
      if (m && !e.date.startsWith(m)) return false;
      if (c && e.category !== c) return false;
      if (t && e.type !== t) return false;
      if (p && e.payment_mode !== p) return false;
      if (q && !(e.description.toLowerCase().includes(q) || (e.notes || "").toLowerCase().includes(q) || e.category.toLowerCase().includes(q))) return false;
      return true;
    })
    .sort((a, b) => (a.date === b.date ? b.id - a.id : b.date.localeCompare(a.date)));
}

function renderPillSelect(options, selected, id, field) {
  const normSelected = field === "type" ? normalizeTypeName(selected) : selected;
  const style = findStyle(options, normSelected);
  const optsHtml = options
    .map((o) => `<option value="${escapeHtml(o.name)}" ${o.name === normSelected ? "selected" : ""}>${escapeHtml(o.name)}</option>`)
    .join("");
  return `<select class="pill-select" data-id="${id}" data-field="${field}" style="background:${style.color_bg};color:${style.color_text};">${optsHtml}</select>`;
}

function renderExpenses() {
  const list = getFilteredExpenses();
  const tbody = document.getElementById("expensesTbody");
  const mobileEl = document.getElementById("expensesMobileList");

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:28px;color:var(--text-muted);">No expenses yet. Add your first expense above!</td></tr>`;
    mobileEl.innerHTML = `<div style="text-align:center;padding:24px;color:var(--text-muted);">No expenses yet. Add your first expense above!</div>`;
    document.getElementById("expensesCount").textContent = "0 entries";
    document.getElementById("expensesTotal").textContent = fmtMoney(0);
    return;
  }

  let total = 0;
  tbody.innerHTML = list.map((row) => {
    total += Number(row.amount || 0);
    return `
      <tr>
        <td><input type="date" class="cell-input" value="${row.date}" data-id="${row.id}" data-field="date" title="${fmtShortDate(row.date)}" /></td>
        <td><input type="text" class="cell-input" value="${escapeHtml(row.description)}" data-id="${row.id}" data-field="description" /></td>
        <td>${renderPillSelect(db.categories, row.category, row.id, "category")}</td>
        <td class="num"><input type="number" step="0.01" class="cell-input num" value="${row.amount}" data-id="${row.id}" data-field="amount" /></td>
        <td>${renderPillSelect(db.paymentModes, row.payment_mode, row.id, "payment_mode")}</td>
        <td>${renderPillSelect(db.types, row.type, row.id, "type")}</td>
        <td><input type="text" class="cell-input" value="${escapeHtml(row.notes)}" data-id="${row.id}" data-field="notes" placeholder="—" /></td>
        <td style="text-align:center;"><button type="button" class="btn-danger-ghost" data-delete-id="${row.id}" title="Delete">&times;</button></td>
      </tr>
    `;
  }).join("");

  mobileEl.innerHTML = list.map((row) => `
    <div class="exp-card">
      <div class="exp-card-top">
        <div>
          <div class="exp-card-desc">${escapeHtml(row.description)}</div>
          <div class="exp-card-meta">${fmtShortDate(row.date)}${row.notes ? " &bull; " + escapeHtml(row.notes) : ""}</div>
        </div>
        <div style="display:flex;align-items:center;gap:4px;">
          <span class="exp-card-amt">${fmtMoney(row.amount)}</span>
          <button type="button" class="btn-danger-ghost" data-delete-id="${row.id}" title="Delete">&times;</button>
        </div>
      </div>
      <div class="exp-card-pills">
        ${renderPillSelect(db.categories, row.category, row.id, "category")}
        ${renderPillSelect(db.paymentModes, row.payment_mode, row.id, "payment_mode")}
        ${renderPillSelect(db.types, row.type, row.id, "type")}
      </div>
    </div>
  `).join("");

  document.getElementById("expensesCount").textContent = `${list.length} entries`;
  document.getElementById("expensesTotal").textContent = fmtMoney(total);
}

function updateExpenseField(id, field, value) {
  const item = db.expenses.find((x) => x.id === Number(id));
  if (!item) return;
  item[field] = field === "amount" ? Number(value || 0) : String(value).trim();
  saveStore();
  populateSelects();
  renderExpenses();
  toast("Saved");
}

function getTypeBudgetForYear(yb, typeObj) {
  if (!yb) return 0;
  if (yb.type_budgets && yb.type_budgets[typeObj.name] !== undefined) {
    return Number(yb.type_budgets[typeObj.name]);
  }
  const lower = typeObj.name.toLowerCase();
  if (lower === "need" && yb.needs_budget !== undefined) return Number(yb.needs_budget);
  if (lower === "want" && yb.wants_budget !== undefined) return Number(yb.wants_budget);
  if (lower === "saving" && yb.savings_budget !== undefined) return Number(yb.savings_budget);
  if (lower.startsWith("her") && yb.her_budget !== undefined) return Number(yb.her_budget);
  return Math.round(Number(yb.salary || 0) * (Number(typeObj.default_pct || 0) / 100) * 100) / 100;
}

function computeAnalysis(start, end, mode) {
  const filtered = db.expenses.filter((e) => e.date >= start && e.date <= end);
  const yearNum = Number(start.slice(0, 4));
  const yb = db.yearlyBudgets.find((b) => b.year === yearNum) || db.yearlyBudgets[db.yearlyBudgets.length - 1] || {
    salary: 7000, needs_budget: 3500, wants_budget: 700, savings_budget: 700, her_budget: 2100
  };
  const weeklyLimit = Number(db.settings.weekly_limit || 1000);
  const monthlySalary = Number(yb.salary || 7000);

  const typeBudgets = {};
  let totalBudget;
  if (mode === "weekly") {
    const scale = monthlySalary > 0 ? weeklyLimit / monthlySalary : 0.25;
    for (const t of db.types) {
      typeBudgets[t.name] = Math.round(getTypeBudgetForYear(yb, t) * scale * 100) / 100;
    }
    totalBudget = weeklyLimit;
  } else {
    for (const t of db.types) {
      typeBudgets[t.name] = getTypeBudgetForYear(yb, t);
    }
    totalBudget = monthlySalary;
  }

  const catTotals = {};
  const typeTotals = {};
  const pmTotals = {};
  const dailyTotals = {};
  let totalSpend = 0;

  for (const e of filtered) {
    const amt = Number(e.amount || 0);
    const cat = String(e.category || "").trim();
    const normType = normalizeTypeName(e.type);
    const pm = String(e.payment_mode || "").trim();
    totalSpend += amt;
    catTotals[cat] = (catTotals[cat] || 0) + amt;
    typeTotals[normType] = (typeTotals[normType] || 0) + amt;
    pmTotals[pm] = (pmTotals[pm] || 0) + amt;
    dailyTotals[e.date] = (dailyTotals[e.date] || 0) + amt;
  }

  const categoryBreakdown = db.categories.map((c) => ({
    name: c.name,
    default_type: c.default_type,
    actual: Math.round((catTotals[c.name] || 0) * 100) / 100,
    color_bg: c.color_bg,
    color_text: c.color_text,
  }));

  const typeOrder = ["Need", "Want", "Her 💖", "Saving"];
  const orderedTypes = [
    ...typeOrder.map((n) => db.types.find((t) => t.name === n)).filter(Boolean),
    ...db.types.filter((t) => !typeOrder.includes(t.name)),
  ];

  const typeBreakdown = orderedTypes.map((t) => {
    const budget = Number(typeBudgets[t.name] || 0);
    const actual = Math.round((typeTotals[t.name] || 0) * 100) / 100;
    return {
      name: t.name,
      budget,
      actual,
      difference: Math.round((budget - actual) * 100) / 100,
      color_bg: t.color_bg,
      color_text: t.color_text,
    };
  });

  const pmBreakdown = db.paymentModes
    .filter((p) => (pmTotals[p.name] || 0) > 0)
    .map((p) => ({
      name: p.name,
      actual: Math.round((pmTotals[p.name] || 0) * 100) / 100,
      color_bg: p.color_bg,
      color_text: p.color_text,
    }));

  const amountLeft = Math.round((totalBudget - totalSpend) * 100) / 100;
  const percentageLeft = totalBudget > 0 ? Math.round((amountLeft / totalBudget) * 10000) / 100 : 0;

  return {
    mode,
    total_spend: Math.round(totalSpend * 100) / 100,
    total_budget: Math.round(totalBudget * 100) / 100,
    amount_left: amountLeft,
    percentage_left: percentageLeft,
    category_breakdown: categoryBreakdown,
    type_breakdown: typeBreakdown,
    payment_mode_breakdown: pmBreakdown,
    daily_totals: Object.entries(dailyTotals).sort((a, b) => a[0].localeCompare(b[0])).map(([date, amount]) => ({ date, amount })),
    transaction_count: filtered.length,
  };
}

function renderAnalysisTables(data, kpiElId, catTbodyId, typeTbodyId) {
  const leftCls = data.amount_left >= 0 ? "color:var(--green-text)" : "color:var(--red-text)";
  document.getElementById(kpiElId).innerHTML = `
    <div class="kpi-card">
      <div class="kpi-label">Total Spend (${data.transaction_count} txns)</div>
      <div class="kpi-value">${fmtMoney(data.total_spend)}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">${data.mode === "weekly" ? "Weekly Limit" : "Monthly Budget"}</div>
      <div class="kpi-value">${fmtMoney(data.total_budget)}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Amount Left</div>
      <div class="kpi-value" style="${leftCls}">${fmtMoney(data.amount_left)}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Percentage Left</div>
      <div class="kpi-value" style="${leftCls}">${data.percentage_left.toFixed(2)}%</div>
    </div>
  `;

  document.getElementById(catTbodyId).innerHTML = data.category_breakdown.map((c) => {
    const tStyle = findStyle(db.types, c.default_type);
    return `
      <tr>
        <td><span class="pill-badge" style="background:${c.color_bg};color:${c.color_text};">${escapeHtml(c.name)}</span></td>
        <td class="num" style="font-weight:600;">${fmtMoney(c.actual)}</td>
        <td><span class="pill-badge" style="background:${tStyle.color_bg};color:${tStyle.color_text};">${escapeHtml(c.default_type)}</span></td>
      </tr>
    `;
  }).join("") + `
    <tr style="background:#f8fafc;font-weight:700;">
      <td>Total</td>
      <td class="num">${fmtMoney(data.total_spend)}</td>
      <td></td>
    </tr>
  `;

  document.getElementById(typeTbodyId).innerHTML = data.type_breakdown.map((t) => {
    const diffClass = t.difference >= 0 ? "pos-cell" : (t.name === "Saving" ? "pos-cell" : "neg-cell");
    return `
      <tr>
        <td><span class="pill-badge" style="background:${t.color_bg};color:${t.color_text};">${escapeHtml(t.name)}</span></td>
        <td class="num">${fmtMoney(t.budget)}</td>
        <td class="num">${fmtMoney(t.actual)}</td>
        <td class="num ${diffClass}">${fmtMoney(t.difference)}</td>
      </tr>
    `;
  }).join("");
}

function renderBars(containerId, items, labelKey, valKey, colorFn) {
  const el = document.getElementById(containerId);
  if (!items.length) {
    el.innerHTML = `<div style="color:var(--text-muted);font-size:13px;">No spending recorded in this period.</div>`;
    return;
  }
  const maxVal = Math.max(...items.map((x) => Number(x[valKey] || 0)), 1);
  el.innerHTML = items.map((item) => {
    const val = Number(item[valKey] || 0);
    const pct = Math.min(100, (val / maxVal) * 100);
    return `
      <div class="bar-row">
        <div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(item[labelKey])}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${colorFn(item)};"></div></div>
        <div class="num" style="font-weight:600;">${fmtMoney(val)}</div>
      </div>
    `;
  }).join("");
}

function loadWeeklyAnalysis() {
  const start = document.getElementById("weeklyStart").value;
  const end = document.getElementById("weeklyEnd").value;
  if (!start || !end) return;
  const data = computeAnalysis(start, end, "weekly");
  renderAnalysisTables(data, "weeklyKpis", "weeklyCatTbody", "weeklyTypeTbody");
  renderBars(
    "weeklyDailyBars",
    data.daily_totals.map((d) => ({ label: fmtShortDate(d.date).slice(0, 11), amount: d.amount })),
    "label",
    "amount",
    () => "#2563eb"
  );
}

function renderTypeDonut(containerId, typeBreakdown, totalSpend) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const nonZero = typeBreakdown.filter((t) => t.actual > 0);
  if (!nonZero.length || totalSpend <= 0) {
    el.innerHTML = `<div style="color:var(--text-muted);font-size:13px;">No spending in this period.</div>`;
    return;
  }
  const r = 46, c = 2 * Math.PI * r;
  let offset = 0;
  const palette = ["#16a34a", "#eab308", "#0f766e", "#f97316", "#2563eb", "#9333ea"];
  const circles = nonZero.map((t, idx) => {
    const pct = t.actual / totalSpend;
    const len = pct * c;
    const color = t.color_text === "#ffffff" ? t.color_bg : palette[idx % palette.length];
    const seg = `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${color}" stroke-width="18" stroke-dasharray="${len.toFixed(2)} ${(c - len).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 60 60)" />`;
    offset += len;
    return { seg, color, name: t.name, actual: t.actual, pct: Math.round(pct * 100) };
  });

  el.innerHTML = `
    <svg width="120" height="120" viewBox="0 0 120 120" style="flex-shrink:0;">
      <circle cx="60" cy="60" r="${r}" fill="none" stroke="#f1f5f9" stroke-width="18" />
      ${circles.map((x) => x.seg).join("")}
      <text x="60" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">100%</text>
    </svg>
    <div class="donut-legend">
      ${circles.map((x) => `
        <div class="donut-legend-row">
          <span><span class="donut-dot" style="background:${x.color};"></span>${escapeHtml(x.name)} (${x.pct}%)</span>
          <span style="font-weight:700;">${fmtMoney(x.actual)}</span>
        </div>
      `).join("")}
    </div>
  `;
}

function loadMonthlyAnalysis() {
  const start = document.getElementById("monthlyStart").value;
  const end = document.getElementById("monthlyEnd").value;
  if (!start || !end) return;
  const data = computeAnalysis(start, end, "monthly");

  // Cashflow Dashboard: Money Got vs Money Spent
  const incomesInRange = (db.incomes || []).filter((i) => i.date >= start && i.date <= end);
  const totalGot = incomesInRange.reduce((s, i) => s + Number(i.amount || 0), 0);
  const totalSpent = data.total_spend;
  const netBalance = totalGot - totalSpent;
  const netCls = netBalance >= 0 ? "color:var(--green-text)" : "color:var(--red-text)";
  const maxFlow = Math.max(totalGot, totalSpent, 1);
  const spentRatio = Math.min(100, Math.round((totalSpent / maxFlow) * 100));
  const gotRatio = Math.min(100, Math.round((totalGot / maxFlow) * 100));

  document.getElementById("monthlyCashflowCard").innerHTML = `
    <div class="card-title" style="margin-bottom:10px;">
      <span>Monthly Cashflow Dashboard</span>
      <button type="button" class="btn btn-sm" id="dashAddIncomeBtn">+ Add Income</button>
    </div>
    <div class="cashflow-grid">
      <div class="cashflow-item">
        <div class="kpi-label">Money Got (${incomesInRange.length} entries)</div>
        <div class="kpi-value" style="color:var(--green-text);">${fmtMoney(totalGot)}</div>
      </div>
      <div class="cashflow-item">
        <div class="kpi-label">Money Spent (${data.transaction_count} txns)</div>
        <div class="kpi-value" style="color:var(--red-text);">${fmtMoney(totalSpent)}</div>
      </div>
      <div class="cashflow-item">
        <div class="kpi-label">Net Balance (Got &minus; Spent)</div>
        <div class="kpi-value" style="${netCls}">${fmtMoney(netBalance)}</div>
      </div>
    </div>
    <div style="font-size:12px;color:var(--text-muted);display:flex;justify-content:space-between;margin-bottom:4px;">
      <span>Income vs Spend</span>
      <span>${totalGot > 0 ? Math.round((totalSpent / totalGot) * 100) + "% of income spent" : "No income logged in this period"}</span>
    </div>
    <div class="cashflow-bar-wrap">
      <div style="width:${gotRatio}%;background:#16a34a;opacity:0.35;"></div>
    </div>
    <div class="cashflow-bar-wrap" style="margin-top:4px;">
      <div style="width:${spentRatio}%;background:#dc2626;opacity:0.75;"></div>
    </div>
  `;
  document.getElementById("dashAddIncomeBtn").addEventListener("click", () => switchTab("income"));

  renderAnalysisTables(data, "monthlyKpis", "monthlyCatTbody", "monthlyTypeTbody");
  renderTypeDonut("monthlyTypeDonut", data.type_breakdown, data.total_spend);
  renderBars(
    "monthlyPaymentBars",
    data.payment_mode_breakdown,
    "name",
    "actual",
    (item) => (item.color_text === "#ffffff" ? item.color_bg : "#0f766e")
  );
}

function setMonthRangeFromYm(ym) {
  const [y, m] = ym.split("-").map(Number);
  const lastDay = new Date(y, m, 0).getDate();
  document.getElementById("monthlyStart").value = `${ym}-01`;
  document.getElementById("monthlyEnd").value = `${ym}-${String(lastDay).padStart(2, "0")}`;
}

function loadYearlyView() {
  const year = Number(document.getElementById("yearlySelect").value || 2026);
  const thead = document.getElementById("yearlyBudgetsThead");
  thead.innerHTML = `
    <tr>
      <th>Year</th>
      <th class="num">Salary</th>
      ${db.types.map((t) => `<th class="num">${escapeHtml(t.name)}</th>`).join("")}
      <th style="width:76px;"></th>
    </tr>
  `;

  const tbody = document.getElementById("yearlyBudgetsTbody");
  tbody.innerHTML = db.yearlyBudgets.map((b) => `
    <tr>
      <td style="font-weight:700;">${b.year}</td>
      <td class="num"><input type="number" class="cell-input num" data-yb-year="${b.year}" data-yb-field="salary" value="${b.salary}" /></td>
      ${db.types.map((t) => `
        <td class="num"><input type="number" class="cell-input num" data-yb-year="${b.year}" data-yb-type="${escapeHtml(t.name)}" value="${getTypeBudgetForYear(b, t)}" /></td>
      `).join("")}
      <td><button type="button" class="btn btn-sm" data-save-year="${b.year}">Save</button></td>
    </tr>
  `).join("");

  const yb = db.yearlyBudgets.find((b) => b.year === year);
  const salary = yb ? Number(yb.salary) : 7000;
  let yearTotal = 0;

  const cards = [];
  for (let m = 1; m <= 12; m++) {
    const ym = `${year}-${String(m).padStart(2, "0")}`;
    const mExps = db.expenses.filter((e) => e.date.startsWith(ym));
    const total = mExps.reduce((s, e) => s + Number(e.amount || 0), 0);
    yearTotal += total;
    const diff = salary - total;
    const diffCls = diff >= 0 ? "color:var(--green-text)" : "color:var(--red-text)";
    cards.push(`
      <div class="month-card" data-open-ym="${ym}">
        <div class="month-card-head">
          <span>${MONTH_NAMES[m - 1]} ${year}</span>
          <span style="font-size:12px;color:var(--text-muted);">${mExps.length} txns</span>
        </div>
        <div style="font-size:18px;font-weight:700;margin-bottom:4px;">${fmtMoney(total)}</div>
        <div style="font-size:12px;color:var(--text-muted);">Budget: ${fmtMoney(salary)}</div>
        <div style="font-size:12px;font-weight:700;${diffCls}">Left: ${fmtMoney(diff)}</div>
      </div>
    `);
  }

  document.getElementById("yearlyGridTitle").textContent = `${year} Monthly Calendar Overview`;
  document.getElementById("yearlyTotalBadge").textContent = `Year Total: ${fmtMoney(yearTotal)}`;

  // 12-Month Spend vs Budget Bar Chart
  const monthlyStats = [];
  for (let m = 1; m <= 12; m++) {
    const ym = `${year}-${String(m).padStart(2, "0")}`;
    const total = db.expenses.filter((e) => e.date.startsWith(ym)).reduce((s, e) => s + Number(e.amount || 0), 0);
    monthlyStats.push({ m, total, budget: salary });
  }
  const maxTrend = Math.max(...monthlyStats.map((x) => Math.max(x.total, x.budget)), 1);
  document.getElementById("yearlyTrendChart").innerHTML = `
    <div style="display:flex;gap:14px;font-size:12px;color:var(--text-muted);margin-bottom:6px;">
      <span><span class="donut-dot" style="background:#cbd5e1;"></span>Budget</span>
      <span><span class="donut-dot" style="background:#2563eb;"></span>Actual Spend</span>
    </div>
    <div class="trend-bars">
      ${monthlyStats.map((x) => {
        const bH = Math.max(2, Math.round((x.budget / maxTrend) * 108));
        const sH = Math.max(2, Math.round((x.total / maxTrend) * 108));
        const sColor = x.total > x.budget ? "#dc2626" : "#2563eb";
        return `
          <div class="trend-col" title="${MONTH_NAMES[x.m - 1]}: Spent ${fmtMoney(x.total)} / Budget ${fmtMoney(x.budget)}">
            <div class="trend-bar-pair">
              <div class="trend-bar" style="height:${bH}px;background:#cbd5e1;"></div>
              <div class="trend-bar" style="height:${sH}px;background:${sColor};"></div>
            </div>
            <div class="trend-lbl">${MONTH_NAMES[x.m - 1].slice(0, 3)}</div>
          </div>
        `;
      }).join("")}
    </div>
  `;

  document.getElementById("yearlyMonthGrid").innerHTML = cards.join("");

  // Populate Heatmap Month Select & render Heatmap
  const hmSel = document.getElementById("heatmapMonthSelect");
  const prevHm = hmSel.value;
  hmSel.innerHTML = MONTH_NAMES.map((mn, idx) => {
    const mStr = String(idx + 1).padStart(2, "0");
    return `<option value="${year}-${mStr}">${mn} ${year}</option>`;
  }).join("");
  if (prevHm && prevHm.startsWith(`${year}-`)) hmSel.value = prevHm;
  else {
    const withData = monthlyStats.filter((x) => x.total > 0).pop();
    hmSel.value = `${year}-${String(withData ? withData.m : 12).padStart(2, "0")}`;
  }
  renderYearlyHeatmap(hmSel.value);
}

function renderYearlyHeatmap(ym) {
  const [y, m] = ym.split("-").map(Number);
  const daysInMonth = new Date(y, m, 0).getDate();
  const firstDow = (new Date(y, m - 1, 1).getDay() + 6) % 7; // Mon=0..Sun=6
  const dayTotals = {};
  for (const e of db.expenses) {
    if (e.date.startsWith(ym)) {
      const d = Number(e.date.slice(8, 10));
      dayTotals[d] = (dayTotals[d] || 0) + Number(e.amount || 0);
    }
  }
  const maxDay = Math.max(...Object.values(dayTotals), 1);
  const headers = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((h) => `<div class="hm-head">${h}</div>`).join("");
  const blanks = Array(firstDow).fill(`<div class="hm-cell hm-empty"></div>`).join("");
  const cells = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const amt = dayTotals[d] || 0;
    let lvl = 0;
    if (amt > 0) {
      const ratio = amt / maxDay;
      lvl = ratio > 0.75 ? 4 : ratio > 0.45 ? 3 : ratio > 0.2 ? 2 : 1;
    }
    cells.push(`
      <div class="hm-cell hm-lvl-${lvl}" title="${d} ${MONTH_NAMES[m - 1]} ${y}: ${fmtMoney(amt)}">
        <div class="hm-day">${d}</div>
        <div class="hm-amt">${amt > 0 ? fmtMoney(amt).replace(/\.00$/, "") : ""}</div>
      </div>
    `);
  }
  document.getElementById("heatmapTitle").textContent = `Daily Spending Calendar — ${MONTH_NAMES[m - 1]} ${y}`;
  document.getElementById("yearlyHeatmapGrid").innerHTML = `<div class="heatmap-grid">${headers}${blanks}${cells.join("")}</div>`;
}

function renderSettingsTables() {
  const totalPct = db.types.reduce((s, t) => s + Number(t.default_pct || 0), 0);
  const pctEl = document.getElementById("typePctTotal");
  if (pctEl) {
    pctEl.textContent = `Total: ${Math.round(totalPct * 10) / 10}%`;
    pctEl.style.color = Math.abs(totalPct - 100) < 0.01 ? "var(--green-text)" : "var(--red-text)";
  }

  document.getElementById("settingsTypesTbody").innerHTML = db.types.map((t) => `
    <tr>
      <td><input type="text" class="cell-input" data-type-id="${t.id}" data-type-field="name" value="${escapeHtml(t.name)}" style="font-weight:600;" /></td>
      <td class="num"><input type="number" step="0.1" min="0" max="100" class="cell-input num" data-type-id="${t.id}" data-type-field="default_pct" value="${t.default_pct ?? 0}" /></td>
      <td>
        <div style="display:flex;gap:4px;align-items:center;">
          <input type="color" data-type-id="${t.id}" data-type-field="color_bg" value="${t.color_bg}" title="Background color" />
          <input type="color" data-type-id="${t.id}" data-type-field="color_text" value="${t.color_text}" title="Text color" />
        </div>
      </td>
      <td><button type="button" class="btn-danger-ghost" data-del-type="${t.id}" title="Delete type">&times;</button></td>
    </tr>
  `).join("");

  document.getElementById("settingsCategoriesTbody").innerHTML = db.categories.map((c) => `
    <tr>
      <td><span class="pill-badge" style="background:${c.color_bg};color:${c.color_text};">${escapeHtml(c.name)}</span></td>
      <td>
        <select class="select" data-cat-type-id="${c.id}" style="padding:4px 8px;">
          ${db.types.map((t) => `<option value="${escapeHtml(t.name)}" ${t.name === c.default_type ? "selected" : ""}>${escapeHtml(t.name)}</option>`).join("")}
        </select>
      </td>
      <td><button type="button" class="btn-danger-ghost" data-del-cat="${c.id}">&times;</button></td>
    </tr>
  `).join("");

  document.getElementById("settingsPaymentsTbody").innerHTML = db.paymentModes.map((p) => `
    <tr>
      <td style="font-weight:600;">${escapeHtml(p.name)}</td>
      <td><span class="pill-badge" style="background:${p.color_bg};color:${p.color_text};">${escapeHtml(p.name)}</span></td>
      <td><button type="button" class="btn-danger-ghost" data-del-pm="${p.id}">&times;</button></td>
    </tr>
  `).join("");

  const cfg = getCloudConfig();
  setSyncStatus(cfg ? "Cloud Synced" : "Local Storage", !!cfg);
}

function shiftDate(iso, days) {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d + days);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
}

function switchTab(tabName) {
  document.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tabName}`));
  if (tabName === "income") renderIncomes();
  if (tabName === "weekly") loadWeeklyAnalysis();
  if (tabName === "monthly") loadMonthlyAnalysis();
  if (tabName === "yearly") loadYearlyView();
  if (tabName === "settings") renderSettingsTables();
}

const INCOME_SOURCES = ["Salary", "Freelance", "Bonus", "Business", "Gift", "Refund", "Interest / Dividend", "Other"];

function getFilteredIncomes() {
  const m = document.getElementById("incFilterMonth").value;
  const s = document.getElementById("incFilterSource").value;
  const q = document.getElementById("incFilterSearch").value.trim().toLowerCase();
  return (db.incomes || [])
    .filter((i) => {
      if (m && !i.date.startsWith(m)) return false;
      if (s && i.source !== s) return false;
      if (q && !(i.source.toLowerCase().includes(q) || (i.notes || "").toLowerCase().includes(q))) return false;
      return true;
    })
    .sort((a, b) => (a.date === b.date ? b.id - a.id : b.date.localeCompare(a.date)));
}

function renderIncomes() {
  const list = getFilteredIncomes();
  const tbody = document.getElementById("incomesTbody");
  const mobileEl = document.getElementById("incomesMobileList");

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:28px;color:var(--text-muted);">No income entries yet. Add your salary or other income above!</td></tr>`;
    mobileEl.innerHTML = `<div style="text-align:center;padding:24px;color:var(--text-muted);">No income entries yet. Add your salary or other income above!</div>`;
    document.getElementById("incomesCount").textContent = "0 entries";
    document.getElementById("incomesTotal").textContent = fmtMoney(0);
    return;
  }

  let total = 0;
  tbody.innerHTML = list.map((row) => {
    total += Number(row.amount || 0);
    const allSources = INCOME_SOURCES.includes(row.source) ? INCOME_SOURCES : [row.source, ...INCOME_SOURCES];
    const srcOpts = allSources.map((src) => `<option value="${escapeHtml(src)}" ${src === row.source ? "selected" : ""}>${escapeHtml(src)}</option>`).join("");
    return `
      <tr>
        <td><input type="date" class="cell-input" value="${row.date}" data-inc-id="${row.id}" data-inc-field="date" /></td>
        <td><select class="pill-select" data-inc-id="${row.id}" data-inc-field="source" style="background:#dcfce7;color:#166534;">${srcOpts}</select></td>
        <td class="num"><input type="number" step="0.01" class="cell-input num" value="${row.amount}" data-inc-id="${row.id}" data-inc-field="amount" /></td>
        <td><input type="text" class="cell-input" value="${escapeHtml(row.notes)}" data-inc-id="${row.id}" data-inc-field="notes" placeholder="—" /></td>
        <td style="text-align:center;"><button type="button" class="btn-danger-ghost" data-del-inc="${row.id}" title="Delete">&times;</button></td>
      </tr>
    `;
  }).join("");

  mobileEl.innerHTML = list.map((row) => `
    <div class="exp-card">
      <div class="exp-card-top">
        <div>
          <div class="exp-card-desc">${escapeHtml(row.source)}</div>
          <div class="exp-card-meta">${fmtShortDate(row.date)}${row.notes ? " &bull; " + escapeHtml(row.notes) : ""}</div>
        </div>
        <div style="display:flex;align-items:center;gap:4px;">
          <span class="exp-card-amt" style="color:var(--green-text);">+${fmtMoney(row.amount)}</span>
          <button type="button" class="btn-danger-ghost" data-del-inc="${row.id}" title="Delete">&times;</button>
        </div>
      </div>
    </div>
  `).join("");

  document.getElementById("incomesCount").textContent = `${list.length} entries`;
  document.getElementById("incomesTotal").textContent = fmtMoney(total);
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

function parseFlexibleDate(raw) {
  const s = (raw || "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const d = new Date(s);
  if (!isNaN(d.getTime())) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  return null;
}

function parseCsvLine(line) {
  const out = [];
  let cur = "", inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
      else inQuotes = !inQuotes;
    } else if (ch === "," && !inQuotes) {
      out.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

function enterApp(userId, pwHash, userData) {
  currentUserId = userId;
  currentPasswordHash = pwHash;
  db = userData;
  if (!Array.isArray(db.incomes)) db.incomes = [];
  localStorage.setItem(SESSION_KEY, JSON.stringify({ userId, pwHash }));

  document.getElementById("authScreen").style.display = "none";
  document.getElementById("appShell").style.display = "block";
  document.getElementById("activeUserBadge").textContent = `@${userId}`;

  const cfg = getCloudConfig();
  setSyncStatus(cfg ? `Cloud (${cfg.provider === "firebase" ? "Firebase" : "Supabase"})` : "Local Storage", !!cfg);

  populateSelects();
  const today = new Date();
  const isoToday = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  document.getElementById("addDate").value = isoToday;
  document.getElementById("incDate").value = isoToday;

  const months = getDistinctMonths();
  const defaultEnd = months.length ? `${months[0]}-26` : isoToday;
  document.getElementById("weeklyEnd").value = defaultEnd;
  document.getElementById("weeklyStart").value = shiftDate(defaultEnd, -6);

  setMonthRangeFromYm(months[0] || isoToday.slice(0, 7));
  switchTab("daily");
  renderExpenses();
}

function logout() {
  localStorage.removeItem(SESSION_KEY);
  currentUserId = null;
  currentPasswordHash = null;
  db = null;
  document.getElementById("appShell").style.display = "none";
  document.getElementById("authScreen").style.display = "grid";
  document.getElementById("authPassword").value = "";
  document.getElementById("authError").style.display = "none";
}

function bindAuthEvents() {
  const cfg = getCloudConfig();
  const info = document.getElementById("authSyncInfo");
  if (cfg) {
    info.textContent = "● Cloud Sync Enabled (Works on Any Device)";
    info.classList.add("cloud");
  }

  document.querySelectorAll(".auth-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      authMode = btn.dataset.authMode;
      document.querySelectorAll(".auth-tab").forEach((b) => b.classList.toggle("active", b === btn));
      document.getElementById("authSubmitBtn").textContent = authMode === "register" ? "Create Account" : "Sign In";
      document.getElementById("authSubtitle").textContent = authMode === "register"
        ? "Create your User ID & Password to start tracking"
        : "Sign in to access your expenses & budgets";
      document.getElementById("authError").style.display = "none";
    });
  });

  document.getElementById("authForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = document.getElementById("authError");
    errEl.style.display = "none";

    const userId = document.getElementById("authUserId").value.trim().toLowerCase();
    const pw = document.getElementById("authPassword").value;
    if (!userId || !pw) return;

    const pwHash = await hashPassword(pw);
    const cloudCfg = getCloudConfig();
    const localUsers = getLocalUsers();

    try {
      if (authMode === "register") {
        if (cloudCfg) {
          const existing = await cloudFetchAccount(cloudCfg, userId);
          if (existing) {
            const msg = "This ID is already taken by someone. Please create a different User ID.";
            alert(msg);
            document.getElementById("authUserId").focus();
            throw new Error(msg);
          }
        } else if (localUsers[userId]) {
          const msg = "This ID is already taken by someone. Please create a different User ID.";
          alert(msg);
          document.getElementById("authUserId").focus();
          throw new Error(msg);
        }
        const freshData = getBaseTemplate(false);
        localUsers[userId] = { passwordHash: pwHash, data: freshData };
        setLocalUsers(localUsers);
        if (cloudCfg) await cloudUpsertAccount(cloudCfg, userId, pwHash, freshData);
        enterApp(userId, pwHash, freshData);
        toast(`Welcome, @${userId}!`);
      } else {
        if (cloudCfg) {
          const remote = await cloudFetchAccount(cloudCfg, userId);
          if (!remote) throw new Error("Account not found. Switch to Create Account.");
          if (remote.password_hash !== pwHash) throw new Error("Incorrect password.");
          localUsers[userId] = { passwordHash: pwHash, data: remote.data };
          setLocalUsers(localUsers);
          enterApp(userId, pwHash, remote.data);
          toast(`Synced @${userId} from cloud`);
        } else {
          const local = localUsers[userId];
          if (!local) throw new Error("Account not found on this device. Create Account first.");
          if (local.passwordHash !== pwHash) throw new Error("Incorrect password.");
          enterApp(userId, pwHash, local.data);
          toast(`Welcome back, @${userId}`);
        }
      }
    } catch (err) {
      errEl.textContent = err.message;
      errEl.style.display = "block";
    }
  });
}

function bindAppEvents() {
  document.getElementById("logoutBtn").addEventListener("click", logout);

  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.getElementById("addCategory").addEventListener("change", (e) => {
    const cat = db.categories.find((c) => c.name === e.target.value);
    if (cat) document.getElementById("addType").value = cat.default_type;
  });

  document.getElementById("quickAddForm").addEventListener("submit", (e) => {
    e.preventDefault();
    db.expenses.push({
      id: db.nextId++,
      date: document.getElementById("addDate").value,
      description: document.getElementById("addDesc").value.trim(),
      category: document.getElementById("addCategory").value,
      amount: Number(document.getElementById("addAmount").value || 0),
      payment_mode: document.getElementById("addPaymentMode").value,
      type: document.getElementById("addType").value,
      notes: document.getElementById("addNotes").value.trim(),
    });
    saveStore();
    document.getElementById("addDesc").value = "";
    document.getElementById("addAmount").value = "";
    document.getElementById("addNotes").value = "";
    populateSelects();
    renderExpenses();
    toast("Expense added");
  });

  ["filterMonth", "filterCategory", "filterType", "filterPayment"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderExpenses);
  });
  document.getElementById("filterSearch").addEventListener("input", renderExpenses);
  document.getElementById("clearFiltersBtn").addEventListener("click", () => {
    ["filterMonth", "filterCategory", "filterType", "filterPayment", "filterSearch"].forEach((id) => {
      document.getElementById(id).value = "";
    });
    renderExpenses();
  });

  const handleTableInteraction = (container) => {
    container.addEventListener("change", (e) => {
      const el = e.target;
      if (el.dataset.id && el.dataset.field) {
        updateExpenseField(el.dataset.id, el.dataset.field, el.value);
      }
    });
    container.addEventListener("click", (e) => {
      const delId = e.target.dataset.deleteId;
      if (!delId) return;
      db.expenses = db.expenses.filter((x) => x.id !== Number(delId));
      saveStore();
      populateSelects();
      renderExpenses();
      toast("Deleted");
    });
  };
  handleTableInteraction(document.getElementById("expensesTbody"));
  handleTableInteraction(document.getElementById("expensesMobileList"));

  // Income form & table handlers
  const incSourceEl = document.getElementById("incSource");
  const incCustomEl = document.getElementById("incCustomSource");
  incSourceEl.addEventListener("change", () => {
    const isOther = incSourceEl.value === "Other";
    incCustomEl.style.display = isOther ? "block" : "none";
    if (isOther) incCustomEl.focus();
    else incCustomEl.value = "";
  });

  document.getElementById("quickAddIncomeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!Array.isArray(db.incomes)) db.incomes = [];
    const selectedSrc = incSourceEl.value || "Salary";
    const customSrc = incCustomEl.value.trim();
    const finalSource = selectedSrc === "Other" && customSrc ? customSrc : selectedSrc;
    db.incomes.push({
      id: db.nextId++,
      date: document.getElementById("incDate").value,
      source: finalSource,
      amount: Number(document.getElementById("incAmount").value || 0),
      notes: document.getElementById("incNotes").value.trim(),
    });
    saveStore();
    document.getElementById("incAmount").value = "";
    document.getElementById("incNotes").value = "";
    incSourceEl.value = "Salary";
    incCustomEl.value = "";
    incCustomEl.style.display = "none";
    populateSelects();
    renderIncomes();
    toast("Income added");
  });

  ["incFilterMonth", "incFilterSource"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderIncomes);
  });
  document.getElementById("incFilterSearch").addEventListener("input", renderIncomes);

  const handleIncomeInteraction = (container) => {
    container.addEventListener("change", (e) => {
      const el = e.target;
      if (el.dataset.incId && el.dataset.incField) {
        const item = (db.incomes || []).find((x) => x.id === Number(el.dataset.incId));
        if (!item) return;
        item[el.dataset.incField] = el.dataset.incField === "amount" ? Number(el.value || 0) : String(el.value).trim();
        saveStore();
        populateSelects();
        renderIncomes();
        toast("Saved");
      }
    });
    container.addEventListener("click", (e) => {
      const delId = e.target.dataset.delInc;
      if (!delId) return;
      db.incomes = (db.incomes || []).filter((x) => x.id !== Number(delId));
      saveStore();
      populateSelects();
      renderIncomes();
      toast("Income deleted");
    });
  };
  handleIncomeInteraction(document.getElementById("incomesTbody"));
  handleIncomeInteraction(document.getElementById("incomesMobileList"));

  document.getElementById("weeklyStart").addEventListener("change", loadWeeklyAnalysis);
  document.getElementById("weeklyEnd").addEventListener("change", loadWeeklyAnalysis);
  document.getElementById("prevWeekBtn").addEventListener("click", () => {
    document.getElementById("weeklyStart").value = shiftDate(document.getElementById("weeklyStart").value, -7);
    document.getElementById("weeklyEnd").value = shiftDate(document.getElementById("weeklyEnd").value, -7);
    loadWeeklyAnalysis();
  });
  document.getElementById("nextWeekBtn").addEventListener("click", () => {
    document.getElementById("weeklyStart").value = shiftDate(document.getElementById("weeklyStart").value, 7);
    document.getElementById("weeklyEnd").value = shiftDate(document.getElementById("weeklyEnd").value, 7);
    loadWeeklyAnalysis();
  });
  document.getElementById("saveWeeklyLimitBtn").addEventListener("click", () => {
    db.settings.weekly_limit = Number(document.getElementById("weeklyLimitInput").value || 1000);
    saveStore();
    loadWeeklyAnalysis();
    toast("Weekly limit saved");
  });

  document.getElementById("monthlyQuickSelect").addEventListener("change", (e) => {
    setMonthRangeFromYm(e.target.value);
    loadMonthlyAnalysis();
  });
  document.getElementById("applyMonthlyRangeBtn").addEventListener("click", loadMonthlyAnalysis);

  document.getElementById("yearlySelect").addEventListener("change", loadYearlyView);
  document.getElementById("yearlyBudgetsTbody").addEventListener("click", (e) => {
    const yr = Number(e.target.dataset.saveYear);
    if (!yr) return;
    const salary = Number(document.querySelector(`[data-yb-year="${yr}"][data-yb-field="salary"]`).value || 0);
    const type_budgets = {};
    for (const t of db.types) {
      const inp = [...document.querySelectorAll(`[data-yb-year="${yr}"][data-yb-type]`)].find((el) => el.dataset.ybType === t.name);
      type_budgets[t.name] = Number(inp ? inp.value : 0);
    }
    const idx = db.yearlyBudgets.findIndex((b) => b.year === yr);
    const rec = {
      year: yr,
      salary,
      type_budgets,
      needs_budget: type_budgets["Need"] ?? Math.round(salary * 0.5),
      wants_budget: type_budgets["Want"] ?? Math.round(salary * 0.1),
      savings_budget: type_budgets["Saving"] ?? Math.round(salary * 0.1),
      her_budget: type_budgets["Her 💖"] ?? Math.round(salary * 0.3),
    };
    if (idx >= 0) db.yearlyBudgets[idx] = rec;
    else db.yearlyBudgets.push(rec);
    saveStore();
    loadYearlyView();
    toast(`Saved ${yr} budget`);
  });

  document.getElementById("addNextYearBtn").addEventListener("click", () => {
    const last = db.yearlyBudgets[db.yearlyBudgets.length - 1] || { year: 2026, salary: 7000 };
    const nextYr = Number(last.year) + 1;
    const nextSal = Math.round(Number(last.salary) * 1.1);
    const type_budgets = {};
    for (const t of db.types) {
      type_budgets[t.name] = Math.round(nextSal * (Number(t.default_pct || 0) / 100));
    }
    db.yearlyBudgets.push({
      year: nextYr,
      salary: nextSal,
      type_budgets,
      needs_budget: type_budgets["Need"] ?? Math.round(nextSal * 0.5),
      wants_budget: type_budgets["Want"] ?? Math.round(nextSal * 0.1),
      savings_budget: type_budgets["Saving"] ?? Math.round(nextSal * 0.1),
      her_budget: type_budgets["Her 💖"] ?? Math.round(nextSal * 0.3),
    });
    saveStore();
    populateSelects();
    document.getElementById("yearlySelect").value = String(nextYr);
    loadYearlyView();
    toast(`Added ${nextYr} projection`);
  });

  document.getElementById("yearlyMonthGrid").addEventListener("click", (e) => {
    const card = e.target.closest("[data-open-ym]");
    if (!card) return;
    setMonthRangeFromYm(card.dataset.openYm);
    switchTab("monthly");
  });

  document.getElementById("heatmapMonthSelect").addEventListener("change", (e) => {
    renderYearlyHeatmap(e.target.value);
  });

  document.getElementById("openHeatmapMonthBtn").addEventListener("click", () => {
    const ym = document.getElementById("heatmapMonthSelect").value;
    if (!ym) return;
    setMonthRangeFromYm(ym);
    switchTab("monthly");
  });

  document.getElementById("changePasswordForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const curPw = document.getElementById("curPwInput").value;
    const newPw = document.getElementById("newPwInput").value;
    if (!curPw || !newPw) return;
    const curHash = await hashPassword(curPw);
    if (curHash !== currentPasswordHash) {
      alert("Current password is incorrect.");
      return;
    }
    const newHash = await hashPassword(newPw);
    currentPasswordHash = newHash;
    localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: currentUserId, pwHash: newHash }));
    saveStore();
    document.getElementById("curPwInput").value = "";
    document.getElementById("newPwInput").value = "";
    toast("Password updated!");
  });

function syncYearlyBudgetsFromPercentages() {
  for (const yb of db.yearlyBudgets) {
    const sal = Number(yb.salary || 0);
    yb.type_budgets = {};
    for (const t of db.types) {
      yb.type_budgets[t.name] = Math.round(sal * (Number(t.default_pct || 0) / 100));
    }
    yb.needs_budget = yb.type_budgets["Need"] ?? 0;
    yb.wants_budget = yb.type_budgets["Want"] ?? 0;
    yb.savings_budget = yb.type_budgets["Saving"] ?? 0;
    yb.her_budget = yb.type_budgets["Her 💖"] ?? 0;
  }
}

  document.getElementById("addTypeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("newTypeName").value.trim();
    const pct = Number(document.getElementById("newTypePct").value || 0);
    if (!name) return;
    if (pct < 0) return toast("Percentage cannot be negative");
    if (db.types.some((t) => t.name.toLowerCase() === name.toLowerCase())) {
      return toast("Type already exists");
    }
    const currentTotal = db.types.reduce((s, t) => s + Number(t.default_pct || 0), 0);
    const nextTotal = Math.round((currentTotal + pct) * 100) / 100;
    if (nextTotal > 100) {
      alert(`Total budget allocation would be ${nextTotal}%, which exceeds 100%. Please review and adjust your percentages first.`);
      return;
    }
    db.types.push({
      id: Date.now(),
      name,
      default_pct: pct,
      color_bg: document.getElementById("newTypeBg").value,
      color_text: document.getElementById("newTypeText").value,
    });
    syncYearlyBudgetsFromPercentages();
    saveStore();
    document.getElementById("newTypeName").value = "";
    document.getElementById("newTypePct").value = "0";
    populateSelects();
    renderSettingsTables();
    toast("Type added & budgets updated");
  });

  document.getElementById("settingsTypesTbody").addEventListener("change", (e) => {
    const id = Number(e.target.dataset.typeId);
    const field = e.target.dataset.typeField;
    if (!id || !field) return;
    const typeObj = db.types.find((t) => t.id === id);
    if (!typeObj) return;
    if (field === "name") {
      const oldName = typeObj.name;
      const newName = e.target.value.trim();
      if (!newName) return;
      typeObj.name = newName;
      db.categories.forEach((c) => { if (c.default_type === oldName) c.default_type = newName; });
      db.expenses.forEach((ex) => { if (ex.type === oldName) ex.type = newName; });
      db.yearlyBudgets.forEach((yb) => {
        if (yb.type_budgets && yb.type_budgets[oldName] !== undefined) {
          yb.type_budgets[newName] = yb.type_budgets[oldName];
          delete yb.type_budgets[oldName];
        }
      });
    } else if (field === "default_pct") {
      const newPct = Number(e.target.value || 0);
      if (newPct < 0) {
        e.target.value = typeObj.default_pct ?? 0;
        return toast("Percentage cannot be negative");
      }
      const otherTotal = db.types
        .filter((t) => t.id !== id)
        .reduce((s, t) => s + Number(t.default_pct || 0), 0);
      const nextTotal = Math.round((otherTotal + newPct) * 100) / 100;
      if (nextTotal > 100) {
        e.target.value = typeObj.default_pct ?? 0;
        alert(`Total budget allocation would be ${nextTotal}%, which exceeds 100%. Please review your percentages so the total stays within 100%.`);
        return;
      }
      typeObj.default_pct = newPct;
      syncYearlyBudgetsFromPercentages();
    } else {
      typeObj[field] = e.target.value;
    }
    saveStore();
    populateSelects();
    renderSettingsTables();
    renderExpenses();
    toast("Type & budgets updated");
  });

  document.getElementById("settingsTypesTbody").addEventListener("click", (e) => {
    const id = Number(e.target.dataset.delType);
    if (!id) return;
    if (db.types.length <= 1) return toast("Keep at least one type");
    db.types = db.types.filter((t) => t.id !== id);
    syncYearlyBudgetsFromPercentages();
    saveStore();
    populateSelects();
    renderSettingsTables();
    toast("Type deleted & budgets updated");
  });

  document.getElementById("applyTypePctBtn").addEventListener("click", () => {
    const totalPct = Math.round(db.types.reduce((s, t) => s + Number(t.default_pct || 0), 0) * 100) / 100;
    if (totalPct > 100) {
      alert(`Total budget allocation is ${totalPct}%, which exceeds 100%. Please review your percentages before applying.`);
      return;
    }
    syncYearlyBudgetsFromPercentages();
    saveStore();
    toast("Applied % split to all yearly budgets");
  });

  document.getElementById("addCategoryForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("newCatName").value.trim();
    if (!name) return;
    db.categories.push({
      id: Date.now(),
      name,
      default_type: document.getElementById("newCatType").value,
      color_bg: document.getElementById("newCatBg").value,
      color_text: document.getElementById("newCatText").value,
    });
    saveStore();
    document.getElementById("newCatName").value = "";
    populateSelects();
    renderSettingsTables();
    toast("Category added");
  });

  document.getElementById("settingsCategoriesTbody").addEventListener("change", (e) => {
    const id = Number(e.target.dataset.catTypeId);
    const cat = db.categories.find((c) => c.id === id);
    if (!cat) return;
    cat.default_type = e.target.value;
    saveStore();
    toast("Default type updated");
  });

  document.getElementById("settingsCategoriesTbody").addEventListener("click", (e) => {
    const id = Number(e.target.dataset.delCat);
    if (!id) return;
    db.categories = db.categories.filter((c) => c.id !== id);
    saveStore();
    populateSelects();
    renderSettingsTables();
    toast("Category deleted");
  });

  document.getElementById("addPaymentForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("newPmName").value.trim();
    if (!name) return;
    db.paymentModes.push({
      id: Date.now(),
      name,
      color_bg: document.getElementById("newPmBg").value,
      color_text: document.getElementById("newPmText").value,
    });
    saveStore();
    document.getElementById("newPmName").value = "";
    populateSelects();
    renderSettingsTables();
    toast("Payment mode added");
  });

  document.getElementById("settingsPaymentsTbody").addEventListener("click", (e) => {
    const id = Number(e.target.dataset.delPm);
    if (!id) return;
    db.paymentModes = db.paymentModes.filter((p) => p.id !== id);
    saveStore();
    populateSelects();
    renderSettingsTables();
    toast("Payment mode deleted");
  });

  document.getElementById("saveGeneralSettingsBtn").addEventListener("click", () => {
    db.settings.currency_symbol = document.getElementById("currencyInput").value.trim();
    db.settings.weekly_limit = Number(document.getElementById("settingsWeeklyLimit").value || 1000);
    saveStore();
    populateSelects();
    renderExpenses();
    toast("Settings saved");
  });

  document.getElementById("clearAllExpensesBtn").addEventListener("click", () => {
    db.expenses = [];
    saveStore();
    populateSelects();
    renderExpenses();
    toast("All expenses cleared");
  });

  document.getElementById("exportCsvBtn").addEventListener("click", () => {
    const rows = [["Date", "Description", "Category", "Amount", "Payment Mode", "Type", "Notes"]];
    for (const r of db.expenses) {
      rows.push([fmtShortDate(r.date), r.description, r.category, r.amount, r.payment_mode, r.type, r.notes || ""]);
    }
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
    downloadFile(`${currentUserId}_expenses.csv`, csv, "text/csv;charset=utf-8");
  });

  document.getElementById("exportJsonBtn").addEventListener("click", () => {
    downloadFile(`${currentUserId}_finance_backup.json`, JSON.stringify(db, null, 2), "application/json");
    toast("JSON backup downloaded");
  });

  document.getElementById("jsonImportInput").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (!Array.isArray(parsed.expenses)) throw new Error("Invalid backup file");
      db = parsed;
      saveStore();
      populateSelects();
      renderExpenses();
      toast("Backup restored!");
    } catch (err) {
      toast(err.message);
    }
    e.target.value = "";
  });

  document.getElementById("csvImportInput").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const text = await file.text();
    const lines = text.split(/\r?\n/).filter((l) => l.trim());
    if (lines.length < 2) return;
    const headers = parseCsvLine(lines[0]).map((h) => h.trim().toLowerCase());
    let imported = 0;
    for (let i = 1; i < lines.length; i++) {
      const cols = parseCsvLine(lines[i]);
      const obj = {};
      headers.forEach((h, idx) => { obj[h] = (cols[idx] || "").trim(); });
      const dateVal = parseFlexibleDate(obj["date"]);
      const desc = obj["description"];
      const amt = parseFloat((obj["amount"] || "0").replace(/[,₹$]/g, ""));
      if (!dateVal || !desc || isNaN(amt)) continue;
      db.expenses.push({
        id: db.nextId++,
        date: dateVal,
        description: desc,
        category: obj["category"] || "Life Infrastructure",
        amount: amt,
        payment_mode: obj["payment mode"] || obj["payment_mode"] || "UPI",
        type: normalizeTypeName(obj["type"] || "Need"),
        notes: obj["notes"] || "",
      });
      imported++;
    }
    saveStore();
    populateSelects();
    renderExpenses();
    toast(`Imported ${imported} rows`);
    e.target.value = "";
  });
}

async function boot() {
  bindAuthEvents();
  bindAppEvents();

  try {
    const sess = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    if (sess && sess.userId && sess.pwHash) {
      const cloudCfg = getCloudConfig();
      if (cloudCfg) {
        const remote = await cloudFetchAccount(cloudCfg, sess.userId).catch(() => null);
        if (remote && remote.password_hash === sess.pwHash) {
          enterApp(sess.userId, sess.pwHash, remote.data);
          return;
        }
      }
      const localUsers = getLocalUsers();
      const local = localUsers[sess.userId];
      if (local && local.passwordHash === sess.pwHash) {
        enterApp(sess.userId, sess.pwHash, local.data);
        return;
      }
    }
  } catch {}
}

boot();
