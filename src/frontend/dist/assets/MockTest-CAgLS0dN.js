import { u as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-D6SaW0W4.js";
import { L as LanguageToggle } from "./LanguageToggle-BtlT0nJn.js";
import { L as Layout, S as Search, F as Flame } from "./Layout-BnHikjL_.js";
import { T as TestSeriesCard } from "./TestSeriesCard-CsJda-0f.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { I as Input } from "./input-xJsHQiPU.js";
import { a as MOCK_TEST_SERIES, c as WHATSAPP_NUMBER, d as MOCK_QUESTIONS } from "./mock-DkOY7sHS.js";
import { g as getTodayDateKey, a as getDailyQuestions, s as seededShuffle } from "./DailyTest-avDrEcuJ.js";
import { R as RefreshCw } from "./refresh-cw-DSUbBiDa.js";
import { U as Users } from "./users-Bws3_Px2.js";
import { B as BookOpen } from "./book-open-Cemyiik-.js";
import { T as Trophy } from "./trophy-BuRSeeKl.js";
import { S as Star } from "./star-BG-dzhit.js";
import { S as Sparkles } from "./sparkles-DG0RjYtw.js";
import { Z as Zap } from "./zap-ByMZV-On.js";
import { C as Clock } from "./clock-USMx3tso.js";
import { X } from "./x-BWxp86Sn.js";
import { C as CircleCheckBig } from "./circle-check-big-D1xhz9bI.js";
import { B as Brain } from "./brain-CKIHhxf-.js";
import { I as IndianRupee } from "./indian-rupee-Dbl2FT9W.js";
import { T as Target } from "./target-pvvGEndm.js";
import "./createLucideIcon-CMLNKG8j.js";
import "./index-DCHnf1ki.js";
import "./index-BbqZuTX2.js";
import "./bell-BEgxKq_F.js";
import "./log-out-DO7yujd4.js";
import "./shield-GTigbCRV.js";
import "./chevron-right-BPIGttBl.js";
import "./index-B7OTdhg-.js";
import "./badge-CtSi_8T9.js";
function lsGet(key) {
  try {
    const r = localStorage.getItem(key);
    return r ? JSON.parse(r) : [];
  } catch {
    return [];
  }
}
const CATEGORY_FILTERS = [
  { id: "All", icon: "🎯" },
  { id: "Defence", icon: "🪖" },
  { id: "SSC", icon: "📘" },
  { id: "Railway", icon: "🚂" },
  { id: "MP Govt", icon: "🏛️" },
  { id: "MPTET", icon: "📝" },
  { id: "Police", icon: "👮" },
  { id: "Banking", icon: "🏦" },
  { id: "AI Tests", icon: "🤖" },
  { id: "Teacher Uploaded", icon: "📋" }
];
const SUB_FILTERS = [
  "All",
  "Free",
  "Premium",
  "Daily",
  "Mock",
  "PYQ"
];
const EXAM_OPTIONS = [
  "Army GD",
  "SSC GD",
  "SSC CGL",
  "Railway Group D",
  "RRB NTPC",
  "MP Police",
  "MPPSC",
  "NDA",
  "Air Force",
  "Navy"
];
const SUBJECT_OPTIONS = [
  "Maths",
  "GK",
  "Reasoning",
  "Science",
  "English",
  "Hindi",
  "Current Affairs"
];
const DIFFICULTY_OPTIONS = ["Easy", "Medium", "Hard"];
const QUESTION_COUNT_OPTIONS = [10, 20, 25, 50];
function filterByCategory(tests, cat) {
  if (cat === "All" || cat === "AI Tests" || cat === "Teacher Uploaded")
    return tests;
  const map = {
    All: [],
    "AI Tests": [],
    "Teacher Uploaded": [],
    Defence: [
      "Army GD",
      "Agniveer",
      "Airforce",
      "Navy",
      "NDA",
      "CDS",
      "BSF",
      "CRPF",
      "Forest Guard",
      "SSC GD"
    ],
    SSC: [
      "SSC",
      "SSC GD",
      "SSC CGL",
      "SSC CHSL",
      "SSC MTS",
      "SSC CPO",
      "Delhi Police"
    ],
    Railway: ["Railway", "RRB", "RPF"],
    "MP Govt": ["MP", "MPPSC", "Vyapam", "ESB"],
    MPTET: ["MPTET", "CTET", "TET"],
    Police: ["Police", "SI", "MPSI", "UPSI", "Constable"],
    Banking: ["Banking", "IBPS", "SBI", "RBI", "LIC"]
  };
  const keywords = map[cat].map((k) => k.toLowerCase());
  return tests.filter((t) => {
    const hay = [t.title, t.examCategory ?? "", ...t.examTags ?? []].join(" ").toLowerCase();
    return keywords.some((kw) => hay.includes(kw));
  });
}
function filterBySub(tests, sub) {
  if (sub === "All") return tests;
  if (sub === "Free") return tests.filter((t) => t.isFree);
  if (sub === "Premium") return tests.filter((t) => !t.isFree);
  if (sub === "Daily")
    return tests.filter((t) => t.type === "daily" || t.category === "daily");
  if (sub === "Mock") return tests.filter((t) => t.type === "mock");
  if (sub === "PYQ") return tests.filter((t) => t.type === "pyq");
  return tests;
}
function SectionHeading({ title, count }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 mb-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1 h-6 rounded-full bg-accent" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: title }),
    count !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold border border-border text-muted-foreground px-2 py-0.5 rounded-full", children: count })
  ] });
}
function FreeAISection() {
  const navigate = useNavigate();
  function startDailyTest() {
    const dateKey = getTodayDateKey();
    const testId = `daily-test-${dateKey}`;
    const dailyQuestions = getDailyQuestions(MOCK_QUESTIONS);
    localStorage.setItem(
      `lda_exam_questions_${testId}`,
      JSON.stringify(dailyQuestions)
    );
    void navigate({ to: "/tests/$testId/exam", params: { testId } });
  }
  const FREE_CARDS = [
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-5 h-5 text-accent" }),
      badge: "🔥 आज का Test",
      badgeCls: "bg-destructive/80 text-white",
      title: "AI Daily Test",
      subtitle: "20 Questions • Reset midnight",
      meta: "Maths · GK · Reasoning · English",
      cta: "Start Free Now",
      action: startDailyTest,
      ocid: "mock_test.daily_card",
      btnOcid: "mock_test.daily_start_button"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-5 h-5 text-accent" }),
      badge: "🎯 Custom",
      badgeCls: "bg-accent/80 text-accent-foreground",
      title: "Exam + Subject Test",
      subtitle: "25 Fresh Questions • Daily Refresh",
      meta: "SSC / Army / Police / Railway",
      cta: "अपना Test बनाओ →",
      action: () => void navigate({ to: "/exam-subject-test" }),
      ocid: "mock_test.exam_subject_card",
      btnOcid: "mock_test.exam_subject_button"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-5 h-5 text-violet-400" }),
      badge: "🤖 AI Powered",
      badgeCls: "bg-violet-700 text-white",
      title: "AI Test Generator",
      subtitle: "Custom topic & count",
      meta: "Advanced AI • Fresh every attempt",
      cta: "Generate Test →",
      action: () => void navigate({ to: "/ai-tests" }),
      ocid: "mock_test.ai_generator_card",
      btnOcid: "mock_test.ai_generator_button"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "mock_test.free_section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { title: "🆓 निःशुल्क Mock Tests" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: FREE_CARDS.map((card) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative rounded-2xl border-2 border-accent/60 bg-card overflow-hidden shadow-lg hover:border-accent hover:scale-[1.015] transition-all duration-200",
        "data-ocid": card.ocid,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 w-full bg-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center shrink-0", children: card.icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `text-[9px] font-bold px-2 py-0.5 rounded-full ${card.badgeCls}`,
                    children: card.badge
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm text-foreground mt-1 leading-tight", children: card.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: card.subtitle })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: card.meta }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                className: "w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xs h-9 gap-1",
                onClick: card.action,
                "data-ocid": card.btnOcid,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5" }),
                  card.cta
                ]
              }
            )
          ] })
        ]
      },
      card.title
    )) })
  ] });
}
function AIGeneratorSection() {
  const navigate = useNavigate();
  const [exam, setExam] = reactExports.useState(EXAM_OPTIONS[0]);
  const [subject, setSubject] = reactExports.useState(SUBJECT_OPTIONS[0]);
  const [difficulty, setDifficulty] = reactExports.useState(DIFFICULTY_OPTIONS[1]);
  const [count, setCount] = reactExports.useState(25);
  function generate() {
    const now = /* @__PURE__ */ new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const ts = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}`;
    const testId = `ai_gen_${exam.replace(/\s+/g, "_")}_${subject}_${difficulty.toLowerCase()}_${ts}`;
    const seed = `${exam}_${subject}_${difficulty}_${getTodayDateKey()}`;
    const diffMap = {
      Easy: "easy",
      Medium: "medium",
      Hard: "hard"
    };
    const targetDiff = diffMap[difficulty] ?? "medium";
    const pool = MOCK_QUESTIONS.filter(
      (q) => !q.difficulty || q.difficulty === targetDiff
    );
    const source = pool.length >= count ? pool : MOCK_QUESTIONS;
    const shuffled = seededShuffle(source, seed).slice(0, count);
    const questions = shuffled.map((q, i) => ({
      ...q,
      id: `${testId}-q${i + 1}`,
      questionNo: i + 1,
      testId
    }));
    localStorage.setItem(
      `lda_exam_questions_${testId}`,
      JSON.stringify(questions)
    );
    void navigate({ to: "/tests/$testId/exam", params: { testId } });
  }
  const selectCls = "flex-1 h-9 text-xs rounded-lg border border-border bg-card text-foreground px-2 focus:outline-none focus:border-accent/60 min-w-0";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      className: "rounded-2xl border border-accent/40 bg-card p-5 space-y-4 shadow-md",
      "data-ocid": "mock_test.ai_generator_section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "w-5 h-5 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-base text-foreground", children: "🤖 AI Mock Test बनाओ" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Powered by AI • Fresh questions every attempt" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "gen-exam",
                className: "text-[10px] font-semibold text-muted-foreground uppercase tracking-wider",
                children: "Exam Type"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "select",
              {
                id: "gen-exam",
                value: exam,
                onChange: (e) => setExam(e.target.value),
                className: selectCls,
                "data-ocid": "mock_test.generator_exam_select",
                children: EXAM_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o, children: o }, o))
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "gen-subject",
                className: "text-[10px] font-semibold text-muted-foreground uppercase tracking-wider",
                children: "Subject"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "select",
              {
                id: "gen-subject",
                value: subject,
                onChange: (e) => setSubject(e.target.value),
                className: selectCls,
                "data-ocid": "mock_test.generator_subject_select",
                children: SUBJECT_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o, children: o }, o))
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "gen-difficulty",
                className: "text-[10px] font-semibold text-muted-foreground uppercase tracking-wider",
                children: "Difficulty"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "select",
              {
                id: "gen-difficulty",
                value: difficulty,
                onChange: (e) => setDifficulty(e.target.value),
                className: selectCls,
                "data-ocid": "mock_test.generator_difficulty_select",
                children: DIFFICULTY_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o, children: o }, o))
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "gen-count",
                className: "text-[10px] font-semibold text-muted-foreground uppercase tracking-wider",
                children: "Questions"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "select",
              {
                id: "gen-count",
                value: count,
                onChange: (e) => setCount(Number(e.target.value)),
                className: selectCls,
                "data-ocid": "mock_test.generator_count_select",
                children: QUESTION_COUNT_OPTIONS.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: n, children: [
                  n,
                  " Questions"
                ] }, n))
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            className: "w-full h-11 bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-sm gap-2 shadow-sm",
            onClick: generate,
            "data-ocid": "mock_test.generator_start_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4" }),
              "Generate & Start Test →"
            ]
          }
        )
      ]
    }
  );
}
function PremiumSection() {
  const premiumSeries = MOCK_TEST_SERIES.filter(
    (t) => !t.isFree && t.price > 0
  ).slice(0, 4);
  if (premiumSeries.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "mock_test.premium_section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionHeading,
      {
        title: "⭐ Premium Test Packages",
        count: premiumSeries.length
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground -mt-2 mb-4", children: "Complete mock packages with All India Rank · PYQ Analysis · Result PDF" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-3", children: premiumSeries.map((series, idx) => {
      const waMsg = encodeURIComponent(
        `Hi, I want to buy "${series.title}" test series. Please share payment details.`
      );
      const waLink = `https://wa.me/91${WHATSAPP_NUMBER}?text=${waMsg}`;
      const originalPrice = Math.round(series.price * 3.5);
      const discountPct = Math.round(
        (originalPrice - series.price) / originalPrice * 100
      );
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "relative bg-card rounded-xl border border-border overflow-hidden hover:border-accent/50 hover:shadow-lg hover:scale-[1.015] transition-all duration-200 flex flex-col",
          "data-ocid": `mock_test.premium_card.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-destructive text-destructive-foreground text-[9px] font-bold px-2 py-1 rounded-bl-lg", children: [
              discountPct,
              "% OFF"
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3.5 flex flex-col gap-2.5 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-bold px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30", children: "PREMIUM" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm text-foreground leading-snug line-clamp-2 min-h-[2.5rem]", children: series.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-[10px] text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3 h-3" }),
                  series.totalQuestions,
                  " Qs"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
                  series.durationMinutes,
                  "m"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-base text-accent flex items-center gap-0.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-3.5 h-3.5" }),
                  series.price
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground line-through flex items-center gap-0.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-3 h-3" }),
                  originalPrice
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: waLink, target: "_blank", rel: "noopener noreferrer", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  className: "w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xs h-9",
                  "data-ocid": `mock_test.premium_unlock_button.${idx + 1}`,
                  children: "🔓 Unlock Now"
                }
              ) })
            ] })
          ]
        },
        series.id
      );
    }) })
  ] });
}
function AIRBanner() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-2xl border border-accent/40 bg-gradient-to-r from-accent/10 to-primary/10 px-5 py-4 flex items-center gap-4",
      "data-ocid": "mock_test.air_banner",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-accent/20 border-2 border-accent/40 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-6 h-6 text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-base", children: "🏆 All India Rank में आएं" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "हर mock test के बाद आपकी All India Rank calculate होती है — 2,50,000+ students के बीच" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/tests", className: "shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            className: "bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xs h-9 whitespace-nowrap",
            "data-ocid": "mock_test.air_cta_button",
            children: "See Rank →"
          }
        ) })
      ]
    }
  );
}
function TeacherTestCard({
  test,
  index,
  onStart
}) {
  const waMsg = encodeURIComponent(
    `Hi, I want to unlock "${test.title}" mock test. Please share payment details.`
  );
  const waLink = `https://wa.me/91${WHATSAPP_NUMBER}?text=${waMsg}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative bg-card rounded-xl border border-amber-500/30 overflow-hidden hover:border-amber-500/60 hover:shadow-lg hover:scale-[1.015] transition-all duration-200 flex flex-col",
      "data-ocid": `mock_test.teacher_uploaded_card.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2.5 right-2.5 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-600 text-white tracking-wide", children: "TEACHER" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3.5 flex flex-col gap-2.5 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-wrap pr-16", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-900/60 text-amber-300 border border-amber-700/40", children: test.examCategory }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30", children: "📋 UPLOAD" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm text-foreground leading-snug line-clamp-2 min-h-[2.5rem]", children: test.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 text-[10px] text-muted-foreground flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3 h-3" }),
              test.totalQuestions > 0 ? `${test.totalQuestions} Qs` : "PDF"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
              test.durationMinutes,
              "m"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-[9px] font-medium ${test.difficultyLevel === "Easy" ? "text-green-400" : test.difficultyLevel === "Hard" ? "text-red-400" : "text-amber-400"}`,
                children: test.difficultyLevel
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `text-[9px] font-bold px-2 py-0.5 rounded-full ${test.isPdfMode ? "bg-blue-900/50 text-blue-300" : "bg-purple-900/50 text-purple-300"}`,
              children: test.isPdfMode ? "📄 PDF Viewer" : `🤖 ${test.questions.length} MCQs`
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1" }),
          test.isPaid ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-base text-accent flex items-center gap-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-3.5 h-3.5" }),
              test.price
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: waLink, target: "_blank", rel: "noopener noreferrer", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                className: "w-full bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs h-9",
                "data-ocid": `mock_test.teacher_unlock_button.${index}`,
                children: [
                  "🔓 Unlock — ₹",
                  test.price
                ]
              }
            ) })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold bg-green-500 text-white px-2.5 py-0.5 rounded-full", children: "FREE" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                className: "w-full bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs h-9",
                onClick: () => onStart(test),
                "data-ocid": `mock_test.teacher_start_button.${index}`,
                children: "▶ Start Test"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function MCQTestModal({ test, onClose }) {
  const [current, setCurrent] = reactExports.useState(0);
  const [selected, setSelected] = reactExports.useState(
    Array(test.questions.length).fill(null)
  );
  const [submitted, setSubmitted] = reactExports.useState(false);
  const [timeLeft, setTimeLeft] = reactExports.useState(test.durationMinutes * 60);
  const timerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current ?? void 0);
          setSubmitted(true);
          return 0;
        }
        return t - 1;
      });
    }, 1e3);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);
  function handleSelect(optIdx) {
    if (submitted) return;
    const next = [...selected];
    next[current] = optIdx;
    setSelected(next);
  }
  function handleSubmit() {
    if (timerRef.current) clearInterval(timerRef.current);
    setSubmitted(true);
    localStorage.setItem(`lda_test_completed_${test.id}`, "1");
  }
  function pad(n) {
    return String(n).padStart(2, "0");
  }
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const score = submitted ? test.questions.reduce((acc, q2, i) => {
    if (q2.correctOptionIndex >= 0 && selected[i] === q2.correctOptionIndex)
      return acc + 1;
    return acc;
  }, 0) : 0;
  const q = test.questions[current];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed inset-0 z-50 flex flex-col bg-gray-950 text-white overflow-hidden",
      "data-ocid": "mock_test.mcq_modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 bg-gray-900 border-b border-gray-800 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-amber-400 truncate max-w-[160px]", children: test.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-gray-500", children: [
              current + 1,
              "/",
              test.questions.length
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            !submitted && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: `flex items-center gap-1 text-xs font-bold font-mono ${timeLeft < 60 ? "text-red-400" : "text-green-400"}`,
                "data-ocid": "mock_test.mcq_timer",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
                  pad(mins),
                  ":",
                  pad(secs)
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onClose,
                className: "w-7 h-7 flex items-center justify-center rounded-full bg-gray-800 hover:bg-gray-700 text-gray-400",
                "aria-label": "Close test",
                "data-ocid": "mock_test.mcq_close_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
              }
            )
          ] })
        ] }),
        submitted ? (
          /* Score screen */
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex-1 flex flex-col items-center justify-center px-6 text-center gap-5",
              "data-ocid": "mock_test.mcq_result",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-accent/20 border-4 border-accent/40 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-10 h-10 text-accent" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-3xl font-display font-bold text-foreground", children: [
                    score,
                    "/",
                    test.questions.length
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: score >= test.questions.length * 0.8 ? "🎉 Excellent! Bahut achha kiya!" : score >= test.questions.length * 0.5 ? "👍 Good! Aur practice karo" : "💪 Keep practicing! Tum kar sakte ho!" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap justify-center text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "px-3 py-1 rounded-full bg-green-900/40 text-green-400 font-semibold", children: [
                    "✅ Correct: ",
                    score
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "px-3 py-1 rounded-full bg-red-900/40 text-red-400 font-semibold", children: [
                    "❌ Wrong: ",
                    test.questions.length - score
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    className: "bg-accent hover:bg-accent/90 text-accent-foreground font-bold gap-2 mt-2",
                    onClick: onClose,
                    "data-ocid": "mock_test.mcq_done_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4" }),
                      "Done"
                    ]
                  }
                )
              ]
            }
          )
        ) : (
          /* Question view */
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col overflow-y-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 bg-gray-800", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-1 bg-accent transition-all duration-300",
                style: {
                  width: `${(current + 1) / test.questions.length * 100}%`
                }
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 px-4 py-5 max-w-2xl mx-auto w-full", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-sm text-foreground leading-relaxed mb-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent font-bold mr-2", children: [
                  "Q",
                  current + 1,
                  "."
                ] }),
                q.questionText
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", children: q.options.map((opt, oi) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => handleSelect(oi),
                  className: `w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all ${selected[current] === oi ? "bg-accent/20 border-accent text-foreground" : "bg-card border-border text-foreground hover:border-accent/50 hover:bg-accent/5"}`,
                  "data-ocid": `mock_test.mcq_option.${oi + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-accent mr-2", children: [
                      ["A", "B", "C", "D"][oi],
                      "."
                    ] }),
                    opt
                  ]
                },
                `${q.questionText.slice(0, 20)}-opt-${oi}`
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 px-4 py-4 border-t border-gray-800 flex items-center justify-between gap-3 bg-gray-900/90", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  disabled: current === 0,
                  onClick: () => setCurrent((c) => c - 1),
                  className: "border-border text-foreground",
                  "data-ocid": "mock_test.mcq_prev_button",
                  children: "← Prev"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                selected.filter((s) => s !== null).length,
                "/",
                test.questions.length,
                " answered"
              ] }),
              current < test.questions.length - 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  className: "bg-accent hover:bg-accent/90 text-accent-foreground font-bold",
                  onClick: () => setCurrent((c) => c + 1),
                  "data-ocid": "mock_test.mcq_next_button",
                  children: "Next →"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  className: "bg-green-600 hover:bg-green-500 text-white font-bold",
                  onClick: handleSubmit,
                  "data-ocid": "mock_test.mcq_submit_button",
                  children: "Submit"
                }
              )
            ] })
          ] })
        )
      ]
    }
  );
}
function PdfTestModal({ test, onClose }) {
  const [submitted, setSubmitted] = reactExports.useState(false);
  const [timeLeft, setTimeLeft] = reactExports.useState(test.durationMinutes * 60);
  const timerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current ?? void 0);
          setSubmitted(true);
          return 0;
        }
        return t - 1;
      });
    }, 1e3);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);
  function pad(n) {
    return String(n).padStart(2, "0");
  }
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  function handleSubmit() {
    if (timerRef.current) clearInterval(timerRef.current);
    setSubmitted(true);
    localStorage.setItem(`lda_test_completed_${test.id}`, "1");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed inset-0 z-50 flex flex-col bg-gray-950 text-white overflow-hidden",
      "data-ocid": "mock_test.pdf_modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 bg-gray-900 border-b border-gray-800 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-amber-400 truncate max-w-[200px]", children: test.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            !submitted && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: `flex items-center gap-1 text-xs font-bold font-mono ${timeLeft < 60 ? "text-red-400" : "text-green-400"}`,
                "data-ocid": "mock_test.pdf_timer",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
                  pad(mins),
                  ":",
                  pad(secs)
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onClose,
                className: "w-7 h-7 flex items-center justify-center rounded-full bg-gray-800 hover:bg-gray-700 text-gray-400",
                "aria-label": "Close test",
                "data-ocid": "mock_test.pdf_close_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
              }
            )
          ] })
        ] }),
        submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex-1 flex flex-col items-center justify-center px-6 text-center gap-5",
            "data-ocid": "mock_test.pdf_result",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-16 h-16 text-green-400" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-display font-bold text-foreground", children: "Test Submitted! ✅" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
                  "आपने ",
                  test.title,
                  " complete kiya!"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  className: "bg-accent hover:bg-accent/90 text-accent-foreground font-bold gap-2",
                  onClick: onClose,
                  "data-ocid": "mock_test.pdf_done_button",
                  children: "Done"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "iframe",
            {
              src: test.fileUrl,
              title: test.title,
              className: "w-full h-full border-0",
              "data-ocid": "mock_test.pdf_viewer"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 px-4 py-3 border-t border-gray-800 flex items-center justify-between bg-gray-900", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "PDF review karke Submit karo" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                className: "bg-green-600 hover:bg-green-500 text-white font-bold",
                onClick: handleSubmit,
                "data-ocid": "mock_test.pdf_submit_button",
                children: "Submit Test"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function TeacherUploadedSection({
  onStartTest
}) {
  const tests = lsGet("lda_mock_tests");
  if (tests.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "mock_test.teacher_section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { title: "📋 Teacher Uploaded Tests", count: tests.length }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground -mt-2 mb-4", children: "Mahendra Sir द्वारा upload किए गए PDF mock tests — Army GD, SSC, Police, Railway" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3", children: tests.map((test, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      TeacherTestCard,
      {
        test,
        index: idx + 1,
        onStart: onStartTest
      },
      test.id
    )) })
  ] });
}
function MockTest() {
  const navigate = useNavigate();
  const [category, setCategory] = reactExports.useState("All");
  const [subFilter, setSubFilter] = reactExports.useState("All");
  const [search, setSearch] = reactExports.useState("");
  const [activeTest, setActiveTest] = reactExports.useState(null);
  const baseFiltered = filterByCategory(MOCK_TEST_SERIES, category);
  const subFiltered = filterBySub(baseFiltered, subFilter);
  const finalFiltered = search ? subFiltered.filter(
    (t) => t.title.toLowerCase().includes(search.toLowerCase())
  ) : subFiltered;
  const showAISection = category === "AI Tests";
  const showTeacherSection = category === "All" || category === "Teacher Uploaded";
  function handleStartTeacherTest(test) {
    setActiveTest(test);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    activeTest && (activeTest.isPdfMode ? /* @__PURE__ */ jsxRuntimeExports.jsx(PdfTestModal, { test: activeTest, onClose: () => setActiveTest(null) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(MCQTestModal, { test: activeTest, onClose: () => setActiveTest(null) })),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "bg-primary text-primary-foreground",
        "data-ocid": "mock_test.hero_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-7", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-4 h-4 text-accent" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-semibold text-accent uppercase tracking-wider", children: "by Mahendra Sir | No. 1 Defence Teacher" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl sm:text-3xl text-primary-foreground leading-tight", children: "Mock Test Series" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-primary-foreground/70 mt-1.5", children: "AI-powered tests for Army, SSC, Railway & MP Govt Exams" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-end gap-2 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LanguageToggle, {}) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-3 mt-5", children: [
            { icon: Users, value: "2,50,000+", label: "Students" },
            { icon: BookOpen, value: "500+", label: "Mock Tests" },
            { icon: Trophy, value: "All India", label: "Rank" },
            { icon: Star, value: "AI", label: "Powered" }
          ].map(({ icon: Icon, value, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 mx-auto mb-1 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm sm:text-base text-primary-foreground leading-tight", children: value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-primary-foreground/60", children: label })
          ] }, label)) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-5 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2.5", children: "Category" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 no-scrollbar",
            "data-ocid": "mock_test.category_pills",
            children: CATEGORY_FILTERS.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  setCategory(cat.id);
                  setSubFilter("All");
                },
                className: `flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap border shrink-0 transition-all duration-200 ${category === cat.id ? cat.id === "Teacher Uploaded" ? "bg-amber-600 text-white border-amber-500 shadow-sm" : "bg-primary text-primary-foreground border-primary shadow-sm" : "bg-transparent text-muted-foreground border-white/15 hover:border-white/30 hover:text-foreground"}`,
                "data-ocid": `mock_test.category_pill.${cat.id.toLowerCase().replace(/\s+/g, "_")}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm leading-none", children: cat.icon }),
                  cat.id
                ]
              },
              cat.id
            ))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 no-scrollbar",
          "data-ocid": "mock_test.sub_filter_tabs",
          children: SUB_FILTERS.map((sf) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setSubFilter(sf),
              className: `px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border shrink-0 transition-all duration-200 ${subFilter === sf ? "bg-accent text-accent-foreground border-accent shadow-sm" : "bg-card text-foreground border-border hover:border-accent/40 hover:bg-muted/50"}`,
              "data-ocid": `mock_test.sub_filter.${sf.toLowerCase()}`,
              children: sf
            },
            sf
          ))
        }
      ),
      showTeacherSection && /* @__PURE__ */ jsxRuntimeExports.jsx(TeacherUploadedSection, { onStartTest: handleStartTeacherTest }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FreeAISection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AIRBanner, {}),
      showAISection && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "mock_test.ai_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AIGeneratorSection, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/ai-tests", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            className: "border-violet-500/40 text-violet-400 hover:bg-violet-500/10 gap-2",
            "data-ocid": "mock_test.advanced_ai_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4" }),
              "Advanced AI Test Generator →"
            ]
          }
        ) }) })
      ] }),
      category !== "Teacher Uploaded" && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "mock_test.series_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Test खोजें... (e.g. SSC GD Mock Test)",
                value: search,
                onChange: (e) => setSearch(e.target.value),
                className: "pl-9 h-10 text-sm bg-card",
                "data-ocid": "mock_test.search_input"
              }
            )
          ] }),
          search && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setSearch(""),
              className: "text-xs text-primary hover:underline whitespace-nowrap",
              "data-ocid": "mock_test.clear_search",
              children: "Clear"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          SectionHeading,
          {
            title: "📋 Mock Test Series",
            count: finalFiltered.length
          }
        ) }),
        finalFiltered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "text-center py-12 bg-card border border-border rounded-2xl",
            "data-ocid": "mock_test.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-3", children: "🔍" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground mb-1", children: "कोई test नहीं मिला" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "अलग category या search term try करें" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  onClick: () => {
                    setSearch("");
                    setCategory("All");
                    setSubFilter("All");
                  },
                  "data-ocid": "mock_test.clear_filters_button",
                  children: "Clear Filters"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3",
            "data-ocid": "mock_test.series_list",
            children: finalFiltered.map((test, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(TestSeriesCard, { test, index: idx + 1 }, test.id))
          }
        )
      ] }),
      category === "Teacher Uploaded" && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "mock_test.teacher_only_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TeacherUploadedSection, { onStartTest: handleStartTeacherTest }),
        lsGet("lda_mock_tests").length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "text-center py-12 bg-card border border-border rounded-2xl",
            "data-ocid": "mock_test.teacher_empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-3", children: "📋" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground mb-1", children: "कोई teacher uploaded test नहीं है" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "Mahendra Sir Teacher Dashboard से PDF tests upload करेंगे" })
            ]
          }
        )
      ] }),
      !showAISection && /* @__PURE__ */ jsxRuntimeExports.jsx(AIGeneratorSection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(PremiumSection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-2xl bg-primary/10 border border-primary/30 px-5 py-5 text-center space-y-3",
          "data-ocid": "mock_test.bottom_cta",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-lg text-foreground", children: "🚀 तैयार हो जाओ — Exam में Top करो!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Mahendra Sir के guidance में हजारों students ने Army, SSC, Railway में selection पाई है" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  className: "bg-accent hover:bg-accent/90 text-accent-foreground font-bold gap-2",
                  onClick: () => void navigate({ to: "/exam-subject-test" }),
                  "data-ocid": "mock_test.bottom_free_test_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4" }),
                    "Free Test दो अभी"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/courses", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  className: "border-border hover:border-primary/50 gap-2",
                  "data-ocid": "mock_test.bottom_courses_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4" }),
                    "Courses देखें"
                  ]
                }
              ) })
            ] })
          ]
        }
      )
    ] })
  ] });
}
export {
  MockTest as default
};
