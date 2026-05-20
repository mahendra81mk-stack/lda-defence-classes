import { r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-D6SaW0W4.js";
import { L as Layout, F as Flame, M as MessageCircle } from "./Layout-BnHikjL_.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { A as ArrowLeft } from "./arrow-left-PtgXmc2C.js";
import { P as Play } from "./play-BzuS4nAu.js";
import { D as Download } from "./download-Ca3Ypgdv.js";
import { C as Clock } from "./clock-USMx3tso.js";
import { C as CircleCheck } from "./circle-check-CWyXfneZ.js";
import { C as ChevronUp } from "./chevron-up-DbhJSBRA.js";
import { C as ChevronDown } from "./chevron-down-D08dMRB4.js";
import { T as Timer } from "./timer-DPP8zMPH.js";
import { Z as Zap } from "./zap-ByMZV-On.js";
import { T as Trophy } from "./trophy-BuRSeeKl.js";
import { c as createLucideIcon } from "./createLucideIcon-CMLNKG8j.js";
import { U as Users } from "./users-Bws3_Px2.js";
import "./mock-DkOY7sHS.js";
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
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
];
const Share2 = createLucideIcon("share-2", __iconNode);
const WHATSAPP = "917049023083";
const TELEGRAM = "https://t.me/+yBx8pzBGkDpmMzc1";
const UPI_ID = "mahendra81.mk-1@okaxis";
const WA_LINK = `https://wa.me/${WHATSAPP}`;
function useCountdownTimer(initialSeconds, running) {
  const [seconds, setSeconds] = reactExports.useState(initialSeconds);
  reactExports.useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((s2) => s2 <= 0 ? 0 : s2 - 1);
    }, 1e3);
    return () => clearInterval(id);
  }, [running]);
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return { display: `${m}:${s}`, remaining: seconds };
}
function getStreak() {
  try {
    const data = localStorage.getItem("lda_army_streak");
    if (!data) return 1;
    const { streak, lastDate } = JSON.parse(data);
    const today = (/* @__PURE__ */ new Date()).toDateString();
    if (lastDate === today) return streak;
    const yesterday = new Date(Date.now() - 864e5).toDateString();
    if (lastDate === yesterday) return streak + 1;
    return 1;
  } catch {
    return 1;
  }
}
function saveStreak(streak) {
  localStorage.setItem(
    "lda_army_streak",
    JSON.stringify({ streak, lastDate: (/* @__PURE__ */ new Date()).toDateString() })
  );
}
const MOCK_MCQS = [
  {
    q: "Q1. 10% of 500 = ?",
    opts: ["50", "55", "45", "60"],
    ans: 0,
    subject: "Maths"
  },
  {
    q: "Q2. Indian Army ke Chief of Staff kya kehte hain?",
    opts: ["COAS", "CNS", "CAS", "CDS"],
    ans: 0,
    subject: "GK"
  },
  {
    q: "Q3. Series: 2, 4, 8, 16, __?",
    opts: ["24", "32", "28", "18"],
    ans: 1,
    subject: "Reasoning"
  },
  {
    q: "Q4. Koi vastu ₹400 mein kharidi aur ₹500 mein bachi. Profit %?",
    opts: ["20%", "25%", "30%", "15%"],
    ans: 1,
    subject: "Maths"
  },
  {
    q: "Q5. Bharat ki rajdhani kaunsi hai?",
    opts: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
    ans: 1,
    subject: "GK"
  }
];
const DAILY_MCQS = [
  {
    q: "D1. Army GD mein minimum age kitni hoti hai?",
    opts: ["17 years", "17.5 years", "18 years", "16 years"],
    ans: 1,
    subject: "GK"
  },
  {
    q: "D2. 1600m race Army GD mein kitne time mein complete karni hoti hai?",
    opts: ["5:00 min", "5:30 min", "6:00 min", "4:30 min"],
    ans: 1,
    subject: "GK"
  },
  {
    q: "D3. If A can do work in 10 days, 1 day mein kitna?",
    opts: ["1/5", "1/10", "1/8", "1/12"],
    ans: 1,
    subject: "Maths"
  },
  {
    q: "D4. CAT : FELINE :: DOG : ?",
    opts: ["Bovine", "Canine", "Equine", "Feline"],
    ans: 1,
    subject: "Reasoning"
  },
  {
    q: "D5. Indian National Flag mein kitne colours hain?",
    opts: ["2", "4", "3", "5"],
    ans: 2,
    subject: "GK"
  },
  {
    q: "D6. 15% of 200 = ?",
    opts: ["25", "30", "35", "20"],
    ans: 1,
    subject: "Maths"
  },
  {
    q: "D7. CLOCK : TIME :: THERMOMETER : ?",
    opts: ["Heat", "Cold", "Temperature", "Weather"],
    ans: 2,
    subject: "Reasoning"
  },
  {
    q: "D8. Bharat mein Lok Sabha seats kitni hain?",
    opts: ["542", "543", "545", "550"],
    ans: 1,
    subject: "GK"
  },
  {
    q: "D9. Profit = SP - CP. Agar CP=200, SP=250, Profit%?",
    opts: ["20%", "25%", "30%", "15%"],
    ans: 1,
    subject: "Maths"
  },
  {
    q: "D10. Coding: CAT = 312, DOG = ?",
    opts: ["415", "416", "417", "418"],
    ans: 0,
    subject: "Reasoning"
  }
];
const LEADERBOARD = [
  { rank: 1, name: "Ravi Patel", score: 98, state: "MP" },
  { rank: 2, name: "Ankit Sharma", score: 94, state: "UP" },
  { rank: 3, name: "Deepak Singh", score: 91, state: "Rajasthan" },
  { rank: 4, name: "Suresh Kumar", score: 88, state: "Bihar" },
  { rank: 5, name: "Anil Yadav", score: 85, state: "Haryana" }
];
const VIDEO_MODULES = [
  {
    id: 1,
    title: "Introduction & Exam",
    duration: "12 min",
    topics: [
      "Eligibility: Age 17.5–21 years",
      "Qualification: 10th pass",
      "Selection Process overview",
      "CEE exam pattern"
    ],
    color: "#1B5E20"
  },
  {
    id: 2,
    title: "Physical Test",
    duration: "18 min",
    topics: [
      "Running: 1600m in 5:30 min",
      "Push-ups technique",
      "Zig-Zag Balance",
      "Daily morning routine",
      "Diet & protein tips"
    ],
    color: "#1565C0"
  },
  {
    id: 3,
    title: "Maths",
    duration: "20 min",
    topics: [
      "Percentage — shortcuts",
      "Profit & Loss formulas",
      "Time & Work tricks",
      "Practice 20 Qs daily"
    ],
    color: "#6A1E6A"
  },
  {
    id: 4,
    title: "Reasoning",
    duration: "18 min",
    topics: [
      "Number Series patterns",
      "Coding-Decoding methods",
      "Analogy — pattern dekho",
      "Time management tips"
    ],
    color: "#7B3F00"
  },
  {
    id: 5,
    title: "GK + GS",
    duration: "16 min",
    topics: [
      "Indian History basics",
      "Geography — capitals, rivers",
      "Current Affairs importance",
      "Defence-related GK facts"
    ],
    color: "#004D40"
  },
  {
    id: 6,
    title: "Mock Test",
    duration: "30 min",
    topics: [
      "25 mixed MCQs",
      "Timer enabled",
      "Answer discussion",
      "Strategy: easy first"
    ],
    color: "#B71C1C"
  }
];
const AI_NOTES = [
  {
    id: "maths",
    title: "Maths Tricks PDF",
    icon: "📐",
    desc: "Percentage, Profit & Loss, Time & Work shortcuts — exam-level tricks",
    content: `📐 MATHS TRICKS — Army GD 2026
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PERCENTAGE:
• x% of y = (x × y) / 100
• Example: 10% of 500 = 50

PROFIT & LOSS:
• Profit% = (Profit / CP) × 100
• Shortcut: SP > CP → Profit

TIME & WORK:
• If A does work in n days → 1 day = 1/n
• A+B together = (A×B)/(A+B) days

REMEMBER: Daily 20 practice questions!`
  },
  {
    id: "gk",
    title: "GK Notes",
    icon: "📚",
    desc: "History, Geography, Current Affairs, Defence GK — Army GD level",
    content: `📚 GK NOTES — Army GD 2026
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
IMPORTANT FACTS:
• Capital of India: New Delhi
• Currency: Indian Rupee (₹)
• Army Chief: COAS (Chief of Army Staff)
• Lok Sabha seats: 543

HISTORY:
• Independence: 15 August 1947
• Constitution: 26 January 1950
• First PM: Pandit Nehru

DEFENCE:
• Army GD: 10th pass, 17.5–21 age
• 1600m run: 5:30 minutes
• CEE exam: Maths + GK + Reasoning`
  },
  {
    id: "practice",
    title: "Practice Set",
    icon: "📝",
    desc: "50 MCQs — mixed subjects, Army GD pattern, Hinglish",
    content: `📝 PRACTICE SET — Army GD 2026
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MATHS (Q1–15):
Q1. 15% of 400 = ? → Ans: 60
Q2. CP=300, SP=360, Profit%? → Ans: 20%
Q3. A work in 6 days, B in 12. Together? → Ans: 4 days

REASONING (Q16–30):
Q16. 5, 10, 20, 40, ? → Ans: 80
Q17. CAT=312, DOG=? → Ans: 415
Q18. ARMY:NAVY::AIR FORCE:? → Ans: Coast Guard

GK (Q31–50):
Q31. India PM 2024? → Modi Ji
Q32. Indian Army Day? → 15 January
Q33. National Animal? → Tiger

Practice daily for selection! 🎯`
  }
];
function InlineMCQ({
  mcqs,
  onComplete
}) {
  const [answers, setAnswers] = reactExports.useState({});
  const [submitted, setSubmitted] = reactExports.useState(false);
  const score = submitted ? mcqs.filter((q, i) => answers[i] === q.ans).length : 0;
  const handleSubmit = () => {
    setSubmitted(true);
    onComplete(score);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    mcqs.map((mcq, qi) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border bg-card p-4 shadow-sm",
        "data-ocid": `mock-mcq.item.${qi + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-black px-2 py-0.5 rounded-full bg-primary/10 text-primary", children: mcq.subject }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mb-3", children: mcq.q }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: mcq.opts.map((opt, oi) => {
            const isSelected = answers[qi] === oi;
            const isCorrect = submitted && oi === mcq.ans;
            const isWrong = submitted && isSelected && oi !== mcq.ans;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                disabled: submitted,
                onClick: () => setAnswers((prev) => ({ ...prev, [qi]: oi })),
                className: `w-full flex items-center gap-3 px-4 py-2.5 rounded-xl border text-sm font-medium text-left transition-all duration-200 ${isCorrect ? "border-green-500 bg-green-50 text-green-800" : isWrong ? "border-red-500 bg-red-50 text-red-800" : isSelected ? "border-primary bg-primary/10 text-primary" : "border-border bg-muted/30 text-foreground hover:border-primary/40"}`,
                "data-ocid": `mock-mcq-opt.item.${qi + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border shrink-0 ${isCorrect ? "bg-green-500 text-white border-green-500" : isWrong ? "bg-red-500 text-white border-red-500" : isSelected ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground"}`,
                      children: String.fromCharCode(65 + oi)
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 min-w-0", children: opt }),
                  isCorrect && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-green-600 shrink-0" })
                ]
              },
              opt
            );
          }) })
        ]
      },
      mcq.q
    )),
    !submitted && Object.keys(answers).length === mcqs.length && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        className: "w-full font-bold",
        onClick: handleSubmit,
        "data-ocid": "mock-test.submit_button",
        children: "Submit Test"
      }
    ),
    submitted && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border-2 border-accent p-5 text-center",
        style: {
          background: "linear-gradient(135deg, #1B5E20 0%, #0a1f0a 100%)"
        },
        "data-ocid": "mock-test.success_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl mb-2", children: "🏆" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-black text-xl text-white mb-1", children: [
            "Score: ",
            score,
            "/",
            mcqs.length
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              style: { color: "oklch(0.74 0.16 66)" },
              className: "text-sm font-bold",
              children: score >= 4 ? "Excellent! Selection pakka!" : score >= 3 ? "Acha hua! Aur practice karo!" : "Mehnat karo — selection milega!"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/60 text-xs mt-2", children: [
            "Percentage: ",
            Math.round(score / mcqs.length * 100),
            "%"
          ] })
        ]
      }
    )
  ] });
}
function NotesModal({
  note,
  onClose
}) {
  reactExports.useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "dialog",
    {
      open: true,
      className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/70 backdrop-blur-sm m-0 max-w-none w-full h-full border-0 bg-transparent",
      "aria-label": "Notes modal",
      onClick: (e) => e.target === e.currentTarget && onClose(),
      onKeyDown: (e) => e.key === "Escape" && onClose(),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden",
          "data-ocid": "notes-modal.dialog",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-4 border-b border-border bg-primary/5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: note.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-base", children: note.title })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onClose,
                  className: "rounded-full p-1.5 hover:bg-muted transition-colors",
                  "aria-label": "Close notes modal",
                  "data-ocid": "notes-modal.close_button",
                  children: "✕"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 max-h-80 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "text-xs text-foreground font-mono whitespace-pre-wrap leading-relaxed", children: note.content }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 border-t border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-center text-muted-foreground mb-2", children: "By Mahendra Sir | LDA Defence Classes" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  className: "w-full font-bold",
                  onClick: onClose,
                  "data-ocid": "notes-modal.confirm_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4 mr-2" }),
                    " Close"
                  ]
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function ArmyGdBatch2026() {
  const [expandedModule, setExpandedModule] = reactExports.useState(null);
  const [completedModules, setCompletedModules] = reactExports.useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("lda_army_completed") ?? "[]"
      );
    } catch {
      return [];
    }
  });
  const [moduleProgress, setModuleProgress] = reactExports.useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("lda_army_module_progress") ?? "{}"
      );
    } catch {
      return {};
    }
  });
  const [testStarted, setTestStarted] = reactExports.useState(false);
  const [testDone, setTestDone] = reactExports.useState(false);
  const [testScore, setTestScore] = reactExports.useState(0);
  const [dailyStarted, setDailyStarted] = reactExports.useState(false);
  const [dailyDone, setDailyDone] = reactExports.useState(false);
  const [openNote, setOpenNote] = reactExports.useState(null);
  const [noteLoading, setNoteLoading] = reactExports.useState(null);
  const [showLeaderboard, setShowLeaderboard] = reactExports.useState(false);
  const [streak] = reactExports.useState(() => {
    const s = getStreak();
    saveStreak(s);
    return s;
  });
  const { display: timerDisplay, remaining } = useCountdownTimer(
    30 * 60,
    testStarted && !testDone
  );
  const { display: dailyTimerDisplay } = useCountdownTimer(
    5 * 60,
    dailyStarted && !dailyDone
  );
  const completedPct = Math.round(
    completedModules.length / VIDEO_MODULES.length * 100
  );
  const toggleTopic = (moduleId, topicIdx) => {
    setModuleProgress((prev) => {
      const current = prev[moduleId] ?? [];
      const updated = current.includes(topicIdx) ? current.filter((i) => i !== topicIdx) : [...current, topicIdx];
      const next = { ...prev, [moduleId]: updated };
      localStorage.setItem("lda_army_module_progress", JSON.stringify(next));
      const mod = VIDEO_MODULES.find((m) => m.id === moduleId);
      if (mod && updated.length === mod.topics.length) {
        setCompletedModules((c) => {
          const arr = c.includes(moduleId) ? c : [...c, moduleId];
          localStorage.setItem("lda_army_completed", JSON.stringify(arr));
          return arr;
        });
      }
      return next;
    });
  };
  const handleShare = async () => {
    try {
      await navigator.share({
        title: "Army GD Complete Batch 2026",
        text: "LDA Defence Classes — 1 Hour Crash Course + Full तैयारी!",
        url: window.location.href
      });
    } catch {
      void navigator.clipboard.writeText(window.location.href);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative overflow-hidden text-center px-4 pt-12 pb-16",
        style: {
          background: "linear-gradient(160deg, #0a1f0a 0%, #1B5E20 50%, #000 100%)"
        },
        "data-ocid": "army-gd-hero.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-5 pointer-events-none",
              style: {
                background: "repeating-linear-gradient(-45deg, transparent, transparent 20px, oklch(0.74 0.16 66) 20px, oklch(0.74 0.16 66) 21px)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 pointer-events-none",
              style: {
                background: "radial-gradient(ellipse 80% 60% at 50% 40%, oklch(0.37 0.12 139 / 0.3) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/courses",
              className: "absolute top-4 left-4 flex items-center gap-1.5 text-white/70 hover:text-white text-sm font-semibold transition-colors z-10",
              "data-ocid": "army-gd-back.link",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
                "Courses"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-3xl mx-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-black px-3 py-1 rounded-full bg-green-600 text-white", children: "🪖 NEW BATCH" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-black px-3 py-1 rounded-full bg-red-500 text-white", children: "🔥 HOT COURSE" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h1",
              {
                className: "font-display font-black text-3xl sm:text-5xl md:text-6xl leading-tight mb-3",
                style: { color: "oklch(0.74 0.16 66)" },
                children: [
                  "Army GD Complete",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: "Batch 2026" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-lg sm:text-2xl font-semibold mb-2", children: "1 Hour Crash Course + Full तैयारी" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-sm font-bold mb-8",
                style: { color: "oklch(0.74 0.16 66)" },
                children: "By Mahendra Sir | Ex-Retired Army Officer | No. 1 Defence Teacher"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  className: "font-bold px-8 shadow-xl hover:scale-105 transition-smooth",
                  style: {
                    background: "#1B5E20",
                    color: "oklch(0.74 0.16 66)",
                    border: "2px solid oklch(0.74 0.16 66)"
                  },
                  onClick: () => {
                    var _a;
                    (_a = document.getElementById("video-modules")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
                  },
                  "data-ocid": "army-gd-start-course.button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-5 h-5 mr-2" }),
                    "▶ Start Course"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  variant: "outline",
                  className: "font-bold px-8 hover:scale-105 transition-smooth",
                  style: {
                    borderColor: "oklch(0.74 0.16 66)",
                    color: "oklch(0.74 0.16 66)"
                  },
                  onClick: () => {
                    var _a;
                    (_a = document.getElementById("notes-section")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
                  },
                  "data-ocid": "army-gd-download-notes.button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-5 h-5 mr-2" }),
                    "📥 Download Notes by AI"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "lg",
                  variant: "outline",
                  className: "font-bold px-8 hover:scale-105 transition-smooth",
                  style: { borderColor: "#ef4444", color: "#ef4444" },
                  onClick: () => {
                    var _a;
                    (_a = document.getElementById("mock-test")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
                  },
                  "data-ocid": "army-gd-start-mock.button",
                  children: "🧪 Start Mock Test"
                }
              )
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-background py-12 px-4 border-b border-border",
        "data-ocid": "course-overview.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "font-display font-black text-2xl sm:text-3xl text-center mb-8",
              style: { color: "oklch(0.74 0.16 66)" },
              children: "📚 Course Overview"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8", children: [
            { icon: "⏱", label: "Duration", value: "1 Hour" },
            { icon: "🎥", label: "Mode", value: "Video + Practice" },
            { icon: "🗣", label: "Language", value: "Hinglish" },
            { icon: "📊", label: "Level", value: "Beginner to Advanced" }
          ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-xl border border-border bg-card p-4 text-center shadow-sm hover:shadow-md transition-smooth hover:-translate-y-0.5",
              "data-ocid": `overview-card-${item.label.toLowerCase()}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl mb-2", children: item.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-semibold uppercase tracking-wide", children: item.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground mt-1", children: item.value })
              ]
            },
            item.label
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "relative overflow-hidden rounded-2xl border border-accent/40 p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4",
              style: {
                background: "linear-gradient(135deg, oklch(0.15 0.06 139) 0%, oklch(0.10 0.04 66) 100%)"
              },
              "data-ocid": "combo-offer.card",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-4 h-4 text-red-400" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-black uppercase text-red-400", children: "Combo Offer" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-white text-base", children: "🔥 SSC GD + Army GD — Complete Package" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-sm mt-1", children: "Both exams ki full preparation — one price mein" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "font-display font-black text-2xl",
                        style: { color: "oklch(0.74 0.16 66)" },
                        children: "₹299"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/40 line-through", children: "₹599" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/courses", "data-ocid": "combo-offer-view-details.link", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "sm",
                      className: "font-bold",
                      style: { background: "oklch(0.74 0.16 66)", color: "#000" },
                      children: "View Details"
                    }
                  ) })
                ] })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "video-modules",
        className: "bg-muted/30 py-12 px-4 border-b border-border",
        "data-ocid": "video-modules.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-2xl sm:text-3xl text-center text-foreground mb-2", children: "🎥 Video Modules" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-muted-foreground text-sm mb-8", children: "Click to expand topics | Check करो complete होने पर" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "video-modules.list", children: VIDEO_MODULES.map((mod, idx) => {
            const isExpanded = expandedModule === mod.id;
            const isCompleted = completedModules.includes(mod.id);
            const checkedTopics = moduleProgress[mod.id] ?? [];
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `rounded-xl border overflow-hidden transition-all duration-200 ${isCompleted ? "border-green-500/50 bg-green-50/5" : "border-border bg-card"}`,
                "data-ocid": `module.item.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "w-full flex items-center gap-3 p-4 text-left hover:bg-muted/20 transition-colors",
                      onClick: () => setExpandedModule(isExpanded ? null : mod.id),
                      "data-ocid": `module-toggle.item.${idx + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-sm shrink-0",
                            style: { background: mod.color },
                            children: mod.id
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-sm text-foreground", children: [
                            "Module ",
                            mod.id,
                            ": ",
                            mod.title
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 text-muted-foreground" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: mod.duration }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "•" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                              mod.topics.length,
                              " topics"
                            ] })
                          ] })
                        ] }),
                        isCompleted && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-green-500 shrink-0" }),
                        isExpanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4 text-muted-foreground shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground shrink-0" })
                      ]
                    }
                  ),
                  isExpanded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-4 border-t border-border bg-background/50", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-3 space-y-2 mb-3", children: mod.topics.map((topic, ti) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "label",
                      {
                        className: "flex items-center gap-3 cursor-pointer group",
                        "data-ocid": `module-topic.item.${ti + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "input",
                            {
                              type: "checkbox",
                              checked: checkedTopics.includes(ti),
                              onChange: () => toggleTopic(mod.id, ti),
                              className: "w-4 h-4 accent-green-600 cursor-pointer"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: `text-sm transition-colors ${checkedTopics.includes(ti) ? "text-muted-foreground line-through" : "text-foreground"}`,
                              children: topic
                            }
                          )
                        ]
                      },
                      topic
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        size: "sm",
                        className: "font-bold",
                        style: { background: mod.color, color: "white" },
                        onClick: () => {
                          const msg = encodeURIComponent(
                            `Module ${mod.id}: ${mod.title} ke baare mein padhna hai`
                          );
                          window.open(
                            `https://wa.me/${WHATSAPP}?text=${msg}`,
                            "_blank"
                          );
                        },
                        "data-ocid": `module-watch.item.${idx + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-3.5 h-3.5 mr-1.5" }),
                          "▶ Watch —",
                          " ",
                          mod.duration
                        ]
                      }
                    )
                  ] })
                ]
              },
              mod.id
            );
          }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "mock-test",
        className: "py-12 px-4 border-b border-border",
        style: { background: "#000" },
        "data-ocid": "mock-test.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-black text-2xl sm:text-3xl text-center text-white mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Timer, { className: "w-7 h-7 inline mr-2 text-red-400" }),
            "Live Mock Test"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-center text-sm font-semibold mb-6",
              style: { color: "oklch(0.74 0.16 66)" },
              children: "Timer | Instant Result | All India Rank System"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 mb-6", children: [
            { icon: "⏱", label: "30 Min Timer" },
            { icon: "⚡", label: "Instant Result" },
            { icon: "🏆", label: "India Rank" }
          ].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-xl border border-white/10 bg-white/5 p-3 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl", children: f.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/70 font-semibold mt-1", children: f.label })
              ]
            },
            f.label
          )) }),
          !testStarted ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "inline-block border-2 border-red-500 rounded-2xl px-10 py-6 mb-6",
                style: { boxShadow: "0 0 30px rgba(239,68,68,0.3)" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold text-red-400 uppercase tracking-widest mb-2", children: "Time Limit" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-mono font-black text-5xl sm:text-6xl tabular-nums",
                      style: { color: "#ef4444" },
                      children: "30:00"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/50 mt-2", children: "5 Mixed Questions" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "lg",
                className: "font-bold px-10 hover:scale-105 transition-smooth",
                style: {
                  background: "#1B5E20",
                  color: "oklch(0.74 0.16 66)",
                  border: "2px solid oklch(0.74 0.16 66)"
                },
                onClick: () => setTestStarted(true),
                "data-ocid": "mock-test.primary_button",
                children: "🧪 Start Test Now"
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            !testDone && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "inline-block border-2 border-red-500 rounded-2xl px-8 py-4",
                style: {
                  boxShadow: remaining < 120 ? "0 0 30px rgba(239,68,68,0.5)" : "0 0 15px rgba(239,68,68,0.2)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold text-red-400 uppercase tracking-widest mb-1", children: "Time Remaining" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-mono font-black text-4xl tabular-nums",
                      style: { color: remaining < 120 ? "#ff0000" : "#ef4444" },
                      children: timerDisplay
                    }
                  )
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              InlineMCQ,
              {
                mcqs: MOCK_MCQS,
                onComplete: (score) => {
                  setTestScore(score);
                  setTestDone(true);
                }
              }
            ),
            testDone && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/tests", "data-ocid": "mock-test-view-full.link", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                className: "font-bold border-accent/60 text-accent hover:bg-accent/10",
                children: "View Full Test Series →"
              }
            ) }) })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-muted/20 py-10 px-4 border-b border-border",
        "data-ocid": "daily-10q.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-6 h-6 text-yellow-500" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground", children: "⚡ Daily 10 Questions — Auto Test" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "Aaj ki practice | 5 minute timer | Roz naye questions" }),
          !dailyStarted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-2xl border border-yellow-500/30 p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4",
              style: {
                background: "linear-gradient(135deg, oklch(0.15 0.05 66) 0%, #000 100%)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-white text-base mb-1", children: "Today's 10 Questions Ready! 🎯" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-sm", children: "Maths + GK + Reasoning — 5 min mein karo complete" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    className: "font-bold shrink-0",
                    style: { background: "oklch(0.74 0.16 66)", color: "#000" },
                    onClick: () => setDailyStarted(true),
                    "data-ocid": "daily-10q.primary_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-4 h-4 mr-1.5" }),
                      "Start Daily Test"
                    ]
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            !dailyDone && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-block border-2 border-yellow-500 rounded-xl px-6 py-3 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-black text-2xl text-yellow-500 tabular-nums", children: dailyTimerDisplay }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-2", children: "remaining" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              InlineMCQ,
              {
                mcqs: DAILY_MCQS,
                onComplete: (_score) => {
                  setDailyDone(true);
                }
              }
            ),
            dailyDone && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-sm text-muted-foreground mt-3", children: [
              "Daily test complete! Kal phir aana. 🔥 Streak: ",
              streak,
              " din"
            ] })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "notes-section",
        className: "bg-background py-12 px-4 border-b border-border",
        "data-ocid": "notes-section.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-2xl sm:text-3xl text-center text-foreground mb-2", children: "📥 Notes & PDFs by AI" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-muted-foreground text-sm mb-8", children: "Mahendra Sir ke notes — AI powered, exam-ready" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: AI_NOTES.map((note) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-xl border border-border bg-card p-4 flex flex-col gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200",
              "data-ocid": `notes-card-${note.id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl", children: note.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm text-foreground", children: note.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed", children: note.desc })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "sm",
                    className: "mt-auto font-bold bg-primary text-primary-foreground hover:bg-primary/90",
                    disabled: noteLoading === note.id,
                    onClick: () => {
                      setNoteLoading(note.id);
                      setTimeout(() => {
                        setNoteLoading(null);
                        setOpenNote(note);
                      }, 1200);
                    },
                    "data-ocid": `notes-download.item.${AI_NOTES.indexOf(note) + 1}`,
                    children: noteLoading === note.id ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin mr-2" }),
                      "AI तैयार हो रही है..."
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5 mr-1.5" }),
                      "📥 Download"
                    ] })
                  }
                )
              ]
            },
            note.id
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-muted/30 py-12 px-4 border-b border-border",
        "data-ocid": "progress-tracker.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-2xl sm:text-3xl text-center text-foreground mb-8", children: "🏆 Progress Tracker" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-4 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-semibold uppercase tracking-wide mb-3", children: "% Completed" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-full rounded-full transition-all duration-1000",
                  style: { width: `${completedPct}%`, background: "#1B5E20" }
                }
              ) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-black text-2xl text-foreground", children: [
                completedPct,
                "%"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                completedModules.length,
                "/",
                VIDEO_MODULES.length,
                " modules"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-4 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-semibold uppercase tracking-wide mb-3", children: "Last Mock Score" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-black text-2xl text-foreground", children: testDone ? `${testScore}/${MOCK_MCQS.length}` : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: testDone ? `${Math.round(testScore / MOCK_MCQS.length * 100)}%` : "Test nahi diya" }),
              !testDone && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "text-xs text-primary font-bold mt-2 hover:underline",
                  onClick: () => {
                    var _a;
                    return (_a = document.getElementById("mock-test")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
                  },
                  "data-ocid": "progress-start-test.button",
                  children: "Test dena shuru karo →"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-4 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-semibold uppercase tracking-wide mb-3", children: "Daily Streak 🔥" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-black text-2xl text-foreground", children: streak }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: streak > 1 ? `${streak} din ka streak!` : "Aaj se shuru karo!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl mt-1", children: streak >= 7 ? "🔥🔥🔥" : streak >= 3 ? "🔥🔥" : "🔥" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              className: "font-bold border-accent/60 text-accent hover:bg-accent/10",
              onClick: () => setShowLeaderboard(!showLeaderboard),
              "data-ocid": "progress-leaderboard.button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4 mr-2" }),
                showLeaderboard ? "Hide Leaderboard" : "🏆 Show Leaderboard"
              ]
            }
          ) }),
          showLeaderboard && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 space-y-2", "data-ocid": "leaderboard.list", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm text-center text-foreground mb-3", children: "Top Students" }),
            LEADERBOARD.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `flex items-center gap-3 px-4 py-2.5 rounded-xl border text-sm ${entry.rank === 1 ? "border-yellow-400/50 bg-yellow-50/10" : "border-border bg-card"}`,
                "data-ocid": `leaderboard.item.${entry.rank}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: `w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${entry.rank === 1 ? "bg-yellow-400 text-black" : entry.rank === 2 ? "bg-muted-foreground/70 text-white" : entry.rank === 3 ? "bg-orange-600 text-white" : "bg-muted text-muted-foreground"}`,
                      children: [
                        "#",
                        entry.rank
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 font-semibold text-foreground", children: entry.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: entry.state }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: "font-bold",
                      style: { color: "oklch(0.37 0.12 139)" },
                      children: [
                        entry.score,
                        "%"
                      ]
                    }
                  )
                ]
              },
              entry.rank
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground mt-2", children: "Mock test do aur leaderboard mein apna naam dekhao!" })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-14 px-4 text-center",
        style: {
          background: "linear-gradient(135deg, #0a1f0a 0%, #1B5E20 60%, #000 100%)"
        },
        "data-ocid": "cta.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl mb-4", children: "🛡️" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-3xl sm:text-4xl text-white mb-2", children: "Join LDA Defence Classes" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-display font-bold text-xl sm:text-2xl mb-2",
              style: { color: "oklch(0.74 0.16 66)" },
              children: "Start Your Selection Journey Today"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-sm mb-8", children: "By Mahendra Sir | Ex-Retired Army Officer | No. 1 Defence Teacher" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "lg",
                className: "font-black px-10 hover:scale-105 transition-smooth shadow-xl",
                style: { background: "oklch(0.74 0.16 66)", color: "#000" },
                onClick: () => {
                  const msg = encodeURIComponent(
                    `Army GD Complete Batch 2026 mein enroll karna hai. UPI: ${UPI_ID}`
                  );
                  window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank");
                },
                "data-ocid": "cta-enroll.primary_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5 mr-2" }),
                  "Enroll Now"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "lg",
                variant: "outline",
                className: "font-bold px-10 hover:scale-105 transition-smooth border-2",
                style: {
                  borderColor: "oklch(0.74 0.16 66)",
                  color: "oklch(0.74 0.16 66)"
                },
                onClick: handleShare,
                "data-ocid": "cta-share.button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-5 h-5 mr-2" }),
                  "Share App"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: WA_LINK,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "inline-flex items-center justify-center gap-2 font-bold text-sm rounded-xl px-6 py-3 hover:scale-105 transition-smooth",
                style: { background: "#25D366", color: "#fff" },
                "data-ocid": "cta-whatsapp.button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5" }),
                  "WhatsApp Join करो"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: TELEGRAM,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "inline-flex items-center justify-center gap-2 font-bold text-sm rounded-xl px-6 py-3 hover:scale-105 transition-smooth",
                style: { background: "#0088cc", color: "#fff" },
                "data-ocid": "cta-telegram.button",
                children: "📢 Telegram Channel"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-xs mt-8", children: "Consistency + मेहनत = Selection 🎯" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "fixed bottom-0 left-0 right-0 z-40 sm:hidden border-t border-border flex",
        style: { background: "#1B5E20" },
        "data-ocid": "sticky-mobile-bar",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: WA_LINK,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex-1 flex items-center justify-center gap-2 py-3 text-white font-bold text-sm border-r border-white/20",
              "data-ocid": "sticky-whatsapp.button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
                "WhatsApp"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: TELEGRAM,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex-1 flex items-center justify-center gap-2 py-3 text-white font-bold text-sm",
              "data-ocid": "sticky-telegram.button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4" }),
                "Telegram"
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "a",
      {
        href: WA_LINK,
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": "Chat on WhatsApp",
        className: "fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2 rounded-full shadow-2xl hover:scale-110 transition-smooth",
        style: { background: "#25D366" },
        "data-ocid": "floating-whatsapp",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5 text-white shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline text-sm font-bold text-white", children: "Chat Now" })
        ] })
      }
    ),
    openNote && /* @__PURE__ */ jsxRuntimeExports.jsx(NotesModal, { note: openNote, onClose: () => setOpenNote(null) })
  ] });
}
export {
  ArmyGdBatch2026 as default
};
