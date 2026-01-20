/* server.cjs - Admissions Chat Backend (aliases/intents lookup first, Gemini fallback + consultation form) */

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const fs = require("fs");
const path = require("path");

dotenv.config();
const mongoose = require("mongoose");

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/admissions_db";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected:", MONGO_URI))
  .catch((err) => console.error("❌ MongoDB connect error:", err.message));


/** Fetch polyfill for Node < 18 */
const fetchFn =
  typeof fetch === "function"
    ? fetch
    : (...args) => import("node-fetch").then(({ default: f }) => f(...args));

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

// ===================== GEMINI CONFIG =====================
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const GEMINI_ENDPOINT = GEMINI_API_KEY
  ? `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`
  : "";

// ===================== PATHS =====================
const DATA_DIR = path.join(process.cwd(), "data");
const ALIASES_PATH = path.join(DATA_DIR, "aliases.json");
const INTENTS_PATH = path.join(DATA_DIR, "intents.json");
const CONSULT_PATH = path.join(DATA_DIR, "consultations.json");

// ===================== STATE =====================
let ALIASES = null; // {provinces, schools, majors}
let INTENTS = null; // {records:[]}

// ===================== HELPERS =====================
const normalize = (s) =>
  String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function safeReadJson(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, "utf8");
    return JSON.parse(raw);
  } catch (e) {
    console.warn("JSON error:", filePath, e.message);
    return fallback;
  }
}

function buildIndex() {
  ensureDataDir();

  ALIASES = safeReadJson(ALIASES_PATH, { provinces: [], schools: [], majors: [] });
  INTENTS = safeReadJson(INTENTS_PATH, { records: [] });

  // Pre-normalize aliases for faster match
  for (const p of ALIASES.provinces || []) {
    p._nameNorm = normalize(p.name);
    p._aliasesNorm = (p.aliases || []).map(normalize);
  }
  for (const s of ALIASES.schools || []) {
    s._nameNorm = normalize(s.name);
    s._shortNorm = normalize(s.short || "");
    s._aliasesNorm = (s.aliases || []).map(normalize);
  }
  for (const m of ALIASES.majors || []) {
    m._nameNorm = normalize(m.name);
    m._aliasesNorm = (m.aliases || []).map(normalize);
  }

  console.log("✅ Loaded:", {
    provinces: (ALIASES.provinces || []).length,
    schools: (ALIASES.schools || []).length,
    majors: (ALIASES.majors || []).length,
    records: (INTENTS.records || []).length,
  });
}

buildIndex();

// ===== intent detect: score / tuition only =====
function wantScore(q) {
  const n = normalize(q);
  return /diem chuan|diem\s*chuan|dau vao|lay bao nhieu diem|bao nhieu diem|\bdiem\b/.test(n);
}
function wantTuition(q) {
  const n = normalize(q);
  return /hoc phi|hocphi|chi phi|dong bao nhieu/.test(n);
}
function detectYear(q) {
  const m = normalize(q).match(/\b(20\d{2})\b/);
  return m ? Number(m[1]) : null;
}
function detectMethod(q) {
  const n = normalize(q);
  if (/(hoc ba|hocba|xet hoc ba|xet hocba)/.test(n)) return "HOC_BA";
  if (/(thpt|thi thpt|xet diem thi|diem thi)/.test(n)) return "THPT";
  return null;
}

// ===== entity match: choose longest alias hit =====
function findBestByAliases(qNorm, items, getAliasList) {
  let best = null;
  let bestLen = 0;

  for (const it of items || []) {
    const aliases = getAliasList(it) || [];
    const candidates = [...aliases, it._nameNorm].filter(Boolean);

    for (const a of candidates) {
      const hay = ` ${qNorm} `;
      const needle = ` ${a} `;
      if (a && hay.includes(needle)) {
        if (a.length > bestLen) {
          best = it;
          bestLen = a.length;
        }
      }
    }

    // short code match (ICTU/TNUT) without spaces
    if (it._shortNorm) {
      const compactHay = qNorm.replace(/\s+/g, "");
      const compactNeedle = it._shortNorm.replace(/\s+/g, "");
      if (compactNeedle && compactHay.includes(compactNeedle)) {
        if (compactNeedle.length > bestLen) {
          best = it;
          bestLen = compactNeedle.length;
        }
      }
    }
  }

  return best;
}

function matchProvince(qNorm) {
  return findBestByAliases(qNorm, ALIASES.provinces, (p) => p._aliasesNorm);
}
function matchSchool(qNorm) {
  return findBestByAliases(qNorm, ALIASES.schools, (s) => s._aliasesNorm);
}
function matchMajor(qNorm) {
  return findBestByAliases(qNorm, ALIASES.majors, (m) => m._aliasesNorm);
}

function getSchoolById(id) {
  return (ALIASES.schools || []).find((s) => s.id === id) || null;
}
function getMajorById(id) {
  return (ALIASES.majors || []).find((m) => m.id === id) || null;
}
function getProvinceById(id) {
  return (ALIASES.provinces || []).find((p) => p.id === id) || null;
}

function methodLabel(m) {
  if (m === "THPT") return "THPT";
  if (m === "HOC_BA") return "Học bạ";
  return m || "Xét tuyển";
}

// ===== record lookup =====
function findRecord({ schoolId, majorId, yearWanted }) {
  const records = INTENTS.records || [];
  let candidates = records.filter((r) => r.school_id === schoolId && r.major_id === majorId);
  if (!candidates.length) return null;

  if (yearWanted) {
    const byYear = candidates.filter((r) => Number(r.year) === Number(yearWanted));
    if (byYear.length) candidates = byYear;
  }

  candidates.sort((a, b) => Number(b.year) - Number(a.year));
  return candidates[0];
}

function resolveSchoolAndMajor(qNorm, province, school, major) {
  // user mentioned school => keep
  if (school) {
    if (!major) {
      const m = getMajorById(school.default_major_id);
      if (m) major = m;
    }
    return { school, major };
  }

  // province + major => use province default_school_by_major
  if (province && major) {
    const map = province.default_school_by_major || {};
    const schoolId = map[major.id] || province.default_school;
    const s = getSchoolById(schoolId);
    if (s) return { school: s, major };
  }

  // province only => use province default school + default major
  if (province && !school && !major) {
    const s = getSchoolById(province.default_school);
    if (s) {
      const m = getMajorById(s.default_major_id);
      return { school: s, major: m };
    }
  }

  // only major => pick any school has record
  if (major && !province) {
    const records = INTENTS.records || [];
    const hit = records
      .filter((r) => r.major_id === major.id)
      .sort((a, b) => Number(b.year) - Number(a.year))[0];
    if (hit) {
      const s = getSchoolById(hit.school_id);
      if (s) return { school: s, major };
    }
  }

  return { school: null, major: major || null };
}

/**
 * Lookup: nếu trả được từ data => return string
 * nếu KHÔNG có trong data => return null (để Gemini xử lý)
 */
function lookupReply(question) {
  const qNorm = normalize(question);

  const wantS = wantScore(question);
  const wantT = wantTuition(question);

  // nếu user không nói rõ, mặc định coi như hỏi điểm
  const intent = wantT ? "TUITION" : "SCORE";

  const yearWanted = detectYear(question);
  const methodWanted = detectMethod(question);

  const province = matchProvince(qNorm);
  const schoolMentioned = matchSchool(qNorm);
  const majorMentioned = matchMajor(qNorm);

  const { school, major } = resolveSchoolAndMajor(qNorm, province, schoolMentioned, majorMentioned);

  // thiếu entity -> coi như không có trong data => Gemini
  if (!school || !major) return null;

  const record = findRecord({ schoolId: school.id, majorId: major.id, yearWanted });
  if (!record) return null; // không có record => Gemini

  const provinceName = getProvinceById(school.province_id)?.name || (province?.name || "");
  const year = record.year;

  // pick method
  const methods = record.methods || {};
  let methodPick = methodWanted && methods[methodWanted] != null ? methodWanted : null;
  if (!methodPick) {
    if (methods.THPT != null) methodPick = "THPT";
    else methodPick = Object.keys(methods)[0] || null;
  }

  // trả đúng intent
  if (intent === "TUITION") {
    const tuition = record.tuition || null;
    if (!tuition) return null; // thiếu học phí => Gemini
    return `Học phí ${major.name} - ${school.short || school.name}${provinceName ? `, ${provinceName}` : ""} ${year}: ${tuition}.`;
  }

  // SCORE: nếu user hỏi điểm (hoặc không rõ)
  const score = methodPick ? methods[methodPick] : null;
  if (score == null) return null; // thiếu điểm => Gemini

  return `Điểm chuẩn ${major.name} - ${school.short || school.name}${provinceName ? `, ${provinceName}` : ""} ${year} (${methodLabel(methodPick)}): ${score}.`;
}

// ===================== GEMINI FALLBACK =====================
function stripMarkdown(s) {
  // loại ** __ ` ... để UI không bị ký tự lạ
  return String(s || "")
    .replace(/\*\*/g, "")
    .replace(/__/g, "")
    .replace(/`/g, "")
    .trim();
}

async function geminiGenerate(userText) {
  if (!GEMINI_API_KEY || !GEMINI_ENDPOINT) return "Hiện chưa cấu hình GEMINI_API_KEY trên server.";

  const systemText = `
Bạn là trợ lý tư vấn tuyển sinh đại học tại Việt Nam.
QUY TẮC:
- Trả lời tiếng Việt, ngắn gọn, đúng câu hỏi.
- KHÔNG dùng Markdown (không dùng **, __, gạch đầu dòng dạng markdown). Viết văn bản thường.
- Nếu người dùng hỏi "điểm chuẩn" thì trả đúng điểm chuẩn.
- Nếu hỏi "học phí" thì trả đúng học phí.
- Nếu thiếu tỉnh/trường/năm thì hỏi lại 1 câu NGẮN để làm rõ.
  `.trim();

  const body = {
    systemInstruction: { parts: [{ text: systemText }] },
    contents: [{ role: "user", parts: [{ text: userText }] }],
    generationConfig: { temperature: 0.25, maxOutputTokens: 450 },
  };

  const r = await fetchFn(GEMINI_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await r.json();
  if (!r.ok) {
    const msg = data?.error?.message || "Gemini error";
    return `Gemini đang lỗi: ${msg}`;
  }

  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Chưa có phản hồi.";
  return stripMarkdown(text);
}

// ===================== CONSULTATION STORAGE =====================
function readConsultations() {
  try {
    ensureDataDir();
    if (!fs.existsSync(CONSULT_PATH)) return [];
    const raw = fs.readFileSync(CONSULT_PATH, "utf8");
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function writeConsultations(list) {
  ensureDataDir();
  fs.writeFileSync(CONSULT_PATH, JSON.stringify(list, null, 2), "utf8");
}

// ===================== ROUTES =====================
app.get("/api/health", (req, res) => res.json({ ok: true }));

// Chatbot
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body || {};
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "message must be a string" });
    }

    // 1) data lookup trước
    const fromData = lookupReply(message);
    if (fromData) return res.json({ reply: fromData });

    // 2) không có trong data => dùng Gemini
    const reply = await geminiGenerate(message);
    return res.json({ reply });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Server error" });
  }
});

// Reload data
app.post("/api/reload-data", (req, res) => {
  buildIndex();
  res.json({ ok: true });
});

// Register consultation (Form)
app.post("/api/consultation", (req, res) => {
  try {
    const { name, email, phone, question } = req.body || {};

    if (!name || !email || !phone) {
      return res.status(400).json({ ok: false, error: "Missing required fields" });
    }

    const item = {
      id: `c_${Date.now()}`,
      name: String(name).trim(),
      email: String(email).trim(),
      phone: String(phone).trim(),
      question: String(question || "").trim(),
      created_at: new Date().toISOString(),
      status: "NEW",
    };

    const list = readConsultations();
    list.unshift(item);
    writeConsultations(list);

    return res.json({ ok: true, item });
  } catch (e) {
    console.error("consultation error:", e);
    return res.status(500).json({ ok: false, error: "Server error" });
  }
});

// Admin view consultations
app.get("/api/consultations", (req, res) => {
  try {
    const items = readConsultations();
    return res.json({ ok: true, items });
  } catch (e) {
    return res.status(500).json({ ok: false, error: "Server error" });
  }
});

// ===================== START =====================
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅ Backend running: http://localhost:${PORT}`);
  if (!GEMINI_API_KEY) console.log("ℹ️ GEMINI_API_KEY not set (Gemini fallback will not work).");
});
