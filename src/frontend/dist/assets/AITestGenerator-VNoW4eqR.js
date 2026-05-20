import { u as useNavigate, d as useLanguage, r as reactExports, j as jsxRuntimeExports } from "./index-D6SaW0W4.js";
import { L as LanguageToggle } from "./LanguageToggle-BtlT0nJn.js";
import { L as Layout, M as MessageCircle } from "./Layout-BnHikjL_.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { d as MOCK_QUESTIONS } from "./mock-DkOY7sHS.js";
import { S as Sparkles } from "./sparkles-DG0RjYtw.js";
import { C as ChevronDown } from "./chevron-down-D08dMRB4.js";
import { c as createLucideIcon } from "./createLucideIcon-CMLNKG8j.js";
import { C as CircleCheck } from "./circle-check-CWyXfneZ.js";
import { Z as Zap } from "./zap-ByMZV-On.js";
import { C as Crown } from "./crown-BjhbUeGB.js";
import { I as IndianRupee } from "./indian-rupee-Dbl2FT9W.js";
import "./book-open-Cemyiik-.js";
import "./index-DCHnf1ki.js";
import "./index-BbqZuTX2.js";
import "./x-BWxp86Sn.js";
import "./star-BG-dzhit.js";
import "./bell-BEgxKq_F.js";
import "./log-out-DO7yujd4.js";
import "./shield-GTigbCRV.js";
import "./chevron-right-BPIGttBl.js";
import "./index-B7OTdhg-.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode);
const ALL_EXAMS = [
  "Army GD",
  "Air Force",
  "Navy",
  "NDA",
  "SSC GD",
  "BSF",
  "CRPF",
  "CISF",
  "ITBP",
  "SSB",
  "Assam Rifles",
  "Coast Guard",
  "RPF",
  "MP Police",
  "SI",
  "Forest Guard",
  "NCB",
  "CBI"
];
const ALL_SUBJECTS = [
  "Maths",
  "Reasoning",
  "General Knowledge (GK)",
  "General Science",
  "English",
  "Hindi",
  "Current Affairs"
];
const SUBJECT_HINDI_LABELS = {
  Maths: "गणित",
  Reasoning: "तर्कशक्ति",
  "General Knowledge (GK)": "सामान्य ज्ञान",
  "General Science": "विज्ञान",
  English: "अंग्रेजी",
  Hindi: "हिंदी",
  "Current Affairs": "करंट अफेयर्स"
};
const QUESTION_COUNT_OPTIONS = [
  { label: "20 Q", value: 20, tag: "Daily" },
  { label: "50 Q", value: 50, tag: "Weekly" },
  { label: "100 Q", value: 100, tag: "Mock" }
];
const FREE_QUOTA = 1;
const QUOTA_KEY = "lda_ai_quota";
const HISTORY_KEY = "lda_ai_history";
function getTodayKey() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function getQuotaUsed() {
  try {
    const raw = localStorage.getItem(QUOTA_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    if (parsed.date !== getTodayKey()) return 0;
    return parsed.count;
  } catch {
    return 0;
  }
}
function incrementQuota() {
  const used = getQuotaUsed();
  localStorage.setItem(
    QUOTA_KEY,
    JSON.stringify({ date: getTodayKey(), count: used + 1 })
  );
}
function getHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}
function saveToHistory(test) {
  const existing = getHistory();
  const updated = [test, ...existing].slice(0, 10);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
}
function generateAIQuestions(req) {
  const subjectLower = req.subject.toLowerCase();
  const subjectMap = {
    maths: ["Mathematics", "Maths", "mathematics"],
    reasoning: ["Reasoning"],
    "general knowledge (gk)": ["GK/GS", "GK", "General Knowledge"],
    "general science": ["Science", "GK/GS"],
    english: ["English"],
    hindi: ["Hindi"],
    "current affairs": ["Current Affairs", "GK/GS"]
  };
  const matchSubjects = subjectMap[subjectLower] ?? [];
  let pool = MOCK_QUESTIONS.filter((q) => {
    const subjectMatch = matchSubjects.length === 0 || matchSubjects.some(
      (s) => q.subject.toLowerCase().includes(s.toLowerCase())
    );
    const diffMatch = !req.difficulty || !q.difficulty || q.difficulty === req.difficulty;
    return subjectMatch && diffMatch;
  });
  if (pool.length < 5) {
    pool = [...MOCK_QUESTIONS];
  }
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  const count = Math.min(req.count, shuffled.length);
  const selected = shuffled.slice(0, count);
  let result = [...selected];
  while (result.length < req.count) {
    const extras = [...MOCK_QUESTIONS].sort(() => Math.random() - 0.5);
    result = [...result, ...extras].slice(0, req.count);
  }
  return result.map((q, i) => ({
    ...q,
    id: `ai-q-${Date.now()}-${i}`,
    testId: `ai-${Date.now()}`,
    questionNo: i + 1
  }));
}
function MahendraSirCard() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 bg-card border border-border rounded-xl p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center text-2xl shrink-0", children: "🪖" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-sm text-foreground", children: "Mahendra Sir" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-accent", children: "Ex-Retired Army Officer · No. 1 Defence Teacher" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: "AI-curated questions based on real exam patterns" })
    ] })
  ] });
}
function QuotaCard({ used, isPremium }) {
  if (isPremium) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 bg-accent/10 border border-accent/30 rounded-xl p-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-5 h-5 text-accent shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-accent", children: "Premium User" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Unlimited AI Tests — Har Din, Har Baar" })
      ] })
    ] });
  }
  const remaining = Math.max(0, FREE_QUOTA - used);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `flex items-center gap-3 rounded-xl p-3 border ${remaining === 0 ? "bg-destructive/10 border-destructive/30" : "bg-primary/10 border-primary/30"}`,
      "data-ocid": "ai_test.quota_card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-5 h-5 shrink-0 ${remaining === 0 ? "text-destructive" : "text-primary"}`,
            children: remaining === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-5 h-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: `text-sm font-bold ${remaining === 0 ? "text-destructive" : "text-foreground"}`,
              children: [
                "Aaj ke Free AI Tests: ",
                used,
                "/",
                FREE_QUOTA,
                " used"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: remaining === 0 ? "Daily quota khatam. Premium lo — unlimited tests!" : `${remaining} free test bacha hai aaj ke liye` })
        ] })
      ]
    }
  );
}
function UpgradeCard({ whatsapp }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-gradient-to-br from-accent/10 via-card to-primary/10 border border-accent/30 rounded-xl p-5 space-y-4",
      "data-ocid": "ai_test.upgrade_card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-6 h-6 text-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground", children: "Upgrade to Premium" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Unlimited AI Tests + All Courses Unlocked" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg p-3 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-lg text-foreground flex items-center justify-center gap-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-4 h-4" }),
              "99"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "per month" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-green-400 font-semibold mt-1", children: "Monthly Plan" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-accent/10 border border-accent/40 rounded-lg p-3 text-center relative overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-0 right-0 text-[9px] font-bold bg-accent text-accent-foreground px-1.5 py-0.5 rounded-bl-lg", children: "BEST" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-lg text-accent flex items-center justify-center gap-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-4 h-4" }),
              "499"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "per year" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-accent font-semibold mt-1", children: "Save ₹689!" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: `https://wa.me/91${whatsapp}?text=Premium%20Plan%20ke%20liye%20interested%20hoon`,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex items-center justify-center gap-2 w-full h-10 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-bold transition-smooth",
              "data-ocid": "ai_test.whatsapp_upgrade",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
                "WhatsApp se Upgrade Karo"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-center text-muted-foreground", children: [
            "UPI:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-foreground", children: "11265694539@okbizaxis19" })
          ] })
        ] })
      ]
    }
  );
}
function AITestGenerator() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [exam, setExam] = reactExports.useState("Army GD");
  const [subject, setSubject] = reactExports.useState("General Knowledge (GK)");
  const [difficulty, setDifficulty] = reactExports.useState("medium");
  const [count, setCount] = reactExports.useState(20);
  const [isGenerating, setIsGenerating] = reactExports.useState(false);
  const [generated, setGenerated] = reactExports.useState(null);
  const [quotaUsed, setQuotaUsed] = reactExports.useState(getQuotaUsed);
  const [dotCount, setDotCount] = reactExports.useState(0);
  const dotRef = reactExports.useRef(null);
  const isPremium = false;
  const quotaExhausted = quotaUsed >= FREE_QUOTA;
  reactExports.useEffect(() => {
    if (isGenerating) {
      dotRef.current = setInterval(() => {
        setDotCount((d) => (d + 1) % 4);
      }, 400);
    } else {
      if (dotRef.current) clearInterval(dotRef.current);
    }
    return () => {
      if (dotRef.current) clearInterval(dotRef.current);
    };
  }, [isGenerating]);
  const handleGenerate = async () => {
    if (quotaExhausted) return;
    setIsGenerating(true);
    setGenerated(null);
    await new Promise((r) => setTimeout(r, 2500));
    const req = { subject, difficulty, count };
    const questions = generateAIQuestions(req);
    const id = `ai-${Date.now()}`;
    const test = {
      id,
      questions,
      exam,
      subject,
      difficulty,
      generatedAt: Date.now(),
      used: false
    };
    localStorage.setItem(`ai_questions_${id}`, JSON.stringify(questions));
    saveToHistory(test);
    incrementQuota();
    setQuotaUsed(getQuotaUsed());
    setGenerated(test);
    setIsGenerating(false);
  };
  const handleStartTest = () => {
    if (!generated) return;
    navigate({ to: `/tests/${generated.id}/exam` });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-2xl mx-auto px-4 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-5 h-5 text-accent" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-primary-foreground", children: "AI Test Generator" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary-foreground/70", children: "Powered by AI — Har Baar Naye Questions" })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 py-5 space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(MahendraSirCard, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(QuotaCard, { used: quotaUsed, isPremium }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-xl p-5 space-y-5",
          "data-ocid": "ai_test.generator_form",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground", children: "Apna Test Configure Karo" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "ai-exam",
                  className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide",
                  children: "Exam"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "select",
                  {
                    id: "ai-exam",
                    value: exam,
                    onChange: (e) => setExam(e.target.value),
                    className: "w-full h-10 pl-3 pr-8 rounded-lg border border-input bg-background text-sm text-foreground appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50",
                    "data-ocid": "ai_test.exam_select",
                    disabled: isGenerating,
                    children: ALL_EXAMS.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: e, children: e }, e))
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "ai-subject",
                  className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide",
                  children: "Subject"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "select",
                  {
                    id: "ai-subject",
                    value: subject,
                    onChange: (e) => setSubject(e.target.value),
                    className: "w-full h-10 pl-3 pr-8 rounded-lg border border-input bg-background text-sm text-foreground appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50",
                    "data-ocid": "ai_test.subject_select",
                    disabled: isGenerating,
                    children: ALL_SUBJECTS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: language === "hindi" ? SUBJECT_HINDI_LABELS[s] ?? s : s }, s))
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Difficulty" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", "data-ocid": "ai_test.difficulty_group", children: ["easy", "medium", "hard"].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setDifficulty(d),
                  disabled: isGenerating,
                  className: `flex-1 h-9 rounded-lg text-xs font-bold capitalize border transition-smooth ${difficulty === d ? d === "easy" ? "bg-green-600/20 border-green-500 text-green-400" : d === "medium" ? "bg-accent/20 border-accent text-accent" : "bg-destructive/20 border-destructive text-red-400" : "bg-muted border-border text-muted-foreground hover:border-primary/50"}`,
                  "data-ocid": `ai_test.difficulty.${d}`,
                  children: d === "easy" ? "🟢 Easy" : d === "medium" ? "🟡 Medium" : "🔴 Hard"
                },
                d
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Questions" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", "data-ocid": "ai_test.count_group", children: QUESTION_COUNT_OPTIONS.map(({ label, value, tag }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setCount(value),
                  disabled: isGenerating,
                  className: `flex-1 h-12 rounded-lg text-xs font-bold border transition-smooth flex flex-col items-center justify-center gap-0.5 ${count === value ? "bg-primary/20 border-primary text-primary" : "bg-muted border-border text-muted-foreground hover:border-primary/50"}`,
                  "data-ocid": `ai_test.count.${value}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-sm", children: label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] opacity-70", children: tag })
                  ]
                },
                value
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-muted/40 rounded-xl px-3 py-2.5 border border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "भाषा / Language" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(LanguageToggle, {})
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                onClick: handleGenerate,
                disabled: isGenerating || quotaExhausted,
                className: `w-full h-12 font-bold text-sm gap-2 transition-smooth ${quotaExhausted ? "bg-muted text-muted-foreground cursor-not-allowed" : "bg-accent hover:bg-accent/90 text-accent-foreground shadow-md"}`,
                "data-ocid": "ai_test.generate_button",
                children: isGenerating ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-spin text-base", children: "⚙️" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    "AI generating your questions",
                    ".".repeat(dotCount)
                  ] })
                ] }) : quotaExhausted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4" }),
                  "Daily Quota Khatam — Upgrade karo"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4" }),
                  "Generate Test — AI se"
                ] })
              }
            ),
            isGenerating && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-primary/5 border border-primary/20 rounded-lg p-4 text-center space-y-2",
                "data-ocid": "ai_test.loading_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center gap-1.5", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "w-2 h-2 rounded-full bg-primary animate-bounce",
                      style: { animationDelay: `${i * 0.15}s` }
                    },
                    i
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    "🤖 AI aapke liye",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
                      count,
                      " unique ",
                      subject,
                      " questions"
                    ] }),
                    " ",
                    "bana raha hai..."
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground/60", children: [
                    exam,
                    " exam pattern ke according • ",
                    difficulty,
                    " difficulty"
                  ] })
                ]
              }
            )
          ]
        }
      ),
      generated && !isGenerating && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-green-950/30 border border-green-700/40 rounded-xl p-5 space-y-4",
          "data-ocid": "ai_test.success_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-6 h-6 text-green-400 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-green-300", children: "Test Ready! 🎉" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  generated.questions.length,
                  " questions generated for",
                  " ",
                  generated.exam,
                  " — ",
                  generated.subject
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-lg p-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-lg text-foreground", children: generated.questions.length }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Questions" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-lg p-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-lg text-accent capitalize", children: generated.difficulty }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Level" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-lg p-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-lg text-foreground", children: Math.ceil(generated.questions.length * 1.5) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Minutes" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                onClick: handleStartTest,
                className: "w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm gap-2",
                "data-ocid": "ai_test.start_test_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4" }),
                  "Start Test — Abhi Shuru Karo!"
                ]
              }
            )
          ]
        }
      ),
      quotaExhausted && !isPremium && /* @__PURE__ */ jsxRuntimeExports.jsx(UpgradeCard, { whatsapp: "7049023083" })
    ] })
  ] });
}
export {
  AITestGenerator as default
};
