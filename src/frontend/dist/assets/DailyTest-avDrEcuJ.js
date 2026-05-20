import { u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-D6SaW0W4.js";
import { L as LanguageToggle } from "./LanguageToggle-BtlT0nJn.js";
import { L as Layout, F as Flame } from "./Layout-BnHikjL_.js";
import { B as Badge } from "./badge-CtSi_8T9.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { d as MOCK_QUESTIONS } from "./mock-DkOY7sHS.js";
import { R as RefreshCw } from "./refresh-cw-DSUbBiDa.js";
import { C as CircleCheckBig } from "./circle-check-big-D1xhz9bI.js";
import { Z as Zap } from "./zap-ByMZV-On.js";
import { B as BookOpen } from "./book-open-Cemyiik-.js";
import { C as Clock } from "./clock-USMx3tso.js";
import { c as createLucideIcon } from "./createLucideIcon-CMLNKG8j.js";
import { T as Trophy } from "./trophy-BuRSeeKl.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "m9 16 2 2 4-4", key: "19s6y9" }]
];
const CalendarCheck = createLucideIcon("calendar-check", __iconNode);
function getTodayDateKey() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function seededShuffle(arr, seed) {
  const seedNum = seed.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = seedNum * (i + 1) % (i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
function getDailyQuestions(allQuestions, count = 20) {
  const seed = getTodayDateKey();
  const shuffled = seededShuffle(allQuestions, seed);
  return shuffled.slice(0, count).map((q, i) => ({ ...q, id: `daily-${seed}-${i}` }));
}
function getDailyStorageKey(date) {
  return `lda_daily_test_${date}`;
}
function getDailyResult(date) {
  try {
    const raw = localStorage.getItem(getDailyStorageKey(date));
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
function useMidnightCountdown() {
  const [timeLeft, setTimeLeft] = reactExports.useState(0);
  reactExports.useEffect(() => {
    function calc() {
      const now = /* @__PURE__ */ new Date();
      const midnight = new Date(now);
      midnight.setHours(24, 0, 0, 0);
      return Math.floor((midnight.getTime() - now.getTime()) / 1e3);
    }
    setTimeLeft(calc());
    const id = setInterval(() => setTimeLeft(calc()), 1e3);
    return () => clearInterval(id);
  }, []);
  const h = String(Math.floor(timeLeft / 3600)).padStart(2, "0");
  const m = String(Math.floor(timeLeft % 3600 / 60)).padStart(2, "0");
  const s = String(timeLeft % 60).padStart(2, "0");
  return `${h}h ${m}m ${s}s`;
}
const SUBJECT_TAGS = [
  { label: "Maths", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  {
    label: "Reasoning",
    color: "bg-purple-500/20 text-purple-400 border-purple-500/30"
  },
  { label: "GK", color: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
  {
    label: "Science",
    color: "bg-green-500/20 text-green-400 border-green-500/30"
  },
  {
    label: "English",
    color: "bg-pink-500/20 text-pink-400 border-pink-500/30"
  }
];
function ScoreBadge({ score, total }) {
  const pct = Math.round(score / total * 100);
  const color = pct >= 75 ? "text-green-400 border-green-500/40 bg-green-500/10" : pct >= 50 ? "text-amber-400 border-amber-500/40 bg-amber-500/10" : "text-red-400 border-red-500/40 bg-red-500/10";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-bold ${color}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-3.5 h-3.5" }),
        score,
        "/",
        total,
        " • ",
        pct,
        "%"
      ]
    }
  );
}
function DailyTest() {
  const navigate = useNavigate();
  const dateKey = getTodayDateKey();
  const countdown = useMidnightCountdown();
  const [completed, setCompleted] = reactExports.useState(() => getDailyResult(dateKey));
  const displayDate = (/* @__PURE__ */ new Date()).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
  const weekday = (/* @__PURE__ */ new Date()).toLocaleDateString("en-IN", { weekday: "long" });
  function startDailyTest() {
    const testId = `daily-test-${dateKey}`;
    const dailyQuestions = getDailyQuestions(MOCK_QUESTIONS);
    localStorage.setItem(
      `lda_exam_questions_${testId}`,
      JSON.stringify(dailyQuestions)
    );
    void navigate({ to: "/tests/$testId/exam", params: { testId } });
  }
  reactExports.useEffect(() => {
    const result = getDailyResult(dateKey);
    if (result) setCompleted(result);
  }, [dateKey]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 py-7", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-5 h-5 text-accent animate-pulse" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-accent uppercase tracking-wider", children: [
          "Daily Test — ",
          weekday
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl sm:text-3xl text-primary-foreground", children: "आज का Daily Test" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-primary-foreground/70 mt-1", children: [
        displayDate,
        " • 20 Questions • 20 Minutes • AI-Generated"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "bg-muted/60 border-b border-border px-4 py-2.5",
        "data-ocid": "daily.reset_banner",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto flex items-center justify-between gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-3.5 h-3.5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground", children: "Next reset in:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-sm text-accent tabular-nums", children: countdown })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "New questions daily at midnight" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 py-6 space-y-5", children: [
      completed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-2xl border-2 border-green-500/40 bg-card overflow-hidden shadow-lg",
          "data-ocid": "daily.completed_card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 w-full bg-green-500" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-5 h-5 text-green-400" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground", children: "AI Daily Test — आज के 20 सवाल" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      "Completed at",
                      " ",
                      new Date(completed.completedAt).toLocaleTimeString(
                        "en-IN",
                        { hour: "2-digit", minute: "2-digit" }
                      )
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-green-500/15 text-green-500 border-green-500/30 font-bold text-xs shrink-0", children: "✅ Done" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ScoreBadge, { score: completed.score, total: completed.total }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-muted/60 border border-border p-3 text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm mb-0.5", children: "🌅 कल फिर आना!" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  "Next test available in",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-accent", children: countdown })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "flex-1 text-xs h-9",
                    onClick: startDailyTest,
                    "data-ocid": "daily.retake_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-3.5 h-3.5 mr-1.5" }),
                      "Practice Again"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "sm",
                    className: "flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xs h-9",
                    onClick: () => void navigate({ to: "/tests" }),
                    "data-ocid": "daily.more_tests_button",
                    children: "More Tests"
                  }
                )
              ] })
            ] })
          ]
        }
      ) : (
        /* Not yet taken */
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative rounded-2xl border-2 border-accent bg-card overflow-hidden shadow-lg",
            "data-ocid": "daily.test_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 w-full bg-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 right-4 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] font-bold bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-2.5 h-2.5" }),
                "🔥 आज का Test"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 pr-20", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-6 h-6 text-accent" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-lg leading-snug", children: "AI Daily Test — आज के 20 सवाल" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Maths · Reasoning · GK · Science · English/Hindi" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 flex-wrap", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3.5 h-3.5 text-primary" }),
                    "20 Questions"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 text-primary" }),
                    "20 Minutes"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-3.5 h-3.5 text-primary" }),
                    displayDate
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: SUBJECT_TAGS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `text-[10px] font-bold px-2 py-0.5 rounded-full border ${s.color}`,
                    children: s.label
                  },
                  s.label
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-primary/5 border border-primary/20 p-3 text-xs text-muted-foreground leading-relaxed", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-primary", children: "🧠 AI-Powered:" }),
                  " ",
                  "आज के सभी students को same questions मिलेंगे। हर रात midnight पर नए questions auto-reset होते हैं।"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-muted/40 rounded-xl px-3 py-2.5 border border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: "भाषा चुनें / Language" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LanguageToggle, {})
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    className: "w-full h-11 bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-sm gap-2",
                    onClick: startDailyTest,
                    "data-ocid": "daily.start_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4" }),
                      "Start Test Now — Free"
                    ]
                  }
                )
              ] })
            ]
          }
        )
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-bold text-accent font-display", children: "🔥 1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Day Streak" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-bold text-primary font-display", children: "20" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Questions/Day" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-sm text-foreground", children: "📖 Daily Test कैसे काम करता है?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: [
          "हर दिन AI नए 20 questions generate करता है",
          "Maths, Reasoning, GK, Science, English — सभी subjects mix होते हैं",
          "सभी students को एक ही date पर same questions मिलते हैं",
          "Test free है — कोई payment नहीं, कोई limit नहीं",
          "Midnight पर automatically नए questions आते हैं"
        ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "li",
          {
            className: "flex items-start gap-2 text-xs text-muted-foreground",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary mt-0.5 shrink-0", children: "✓" }),
              item
            ]
          },
          item
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center pb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-3", children: "और tests देखना है?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: () => void navigate({ to: "/tests" }),
            className: "text-xs border-border",
            "data-ocid": "daily.all_tests_link",
            children: "All Test Series देखें →"
          }
        )
      ] })
    ] })
  ] });
}
const DailyTest$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: DailyTest,
  getDailyQuestions,
  getTodayDateKey,
  seededShuffle
}, Symbol.toStringTag, { value: "Module" }));
export {
  CalendarCheck as C,
  DailyTest$1 as D,
  getDailyQuestions as a,
  getTodayDateKey as g,
  seededShuffle as s
};
