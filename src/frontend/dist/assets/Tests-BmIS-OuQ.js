import { u as useNavigate, j as jsxRuntimeExports, c as cn, r as reactExports, L as Link } from "./index-D6SaW0W4.js";
import { S as Sparkles } from "./sparkles-DG0RjYtw.js";
import { T as Trophy } from "./trophy-BuRSeeKl.js";
import { C as Clock } from "./clock-USMx3tso.js";
import { R as RefreshCw } from "./refresh-cw-DSUbBiDa.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { L as LanguageToggle } from "./LanguageToggle-BtlT0nJn.js";
import { L as Layout, S as Search, F as Flame } from "./Layout-BnHikjL_.js";
import { T as TestSeriesCard } from "./TestSeriesCard-CsJda-0f.js";
import { B as Badge } from "./badge-CtSi_8T9.js";
import { I as Input } from "./input-xJsHQiPU.js";
import { a as MOCK_TEST_SERIES, d as MOCK_QUESTIONS } from "./mock-DkOY7sHS.js";
import { g as getTodayDateKey, C as CalendarCheck, a as getDailyQuestions } from "./DailyTest-avDrEcuJ.js";
import { Z as Zap } from "./zap-ByMZV-On.js";
import { B as BookOpen } from "./book-open-Cemyiik-.js";
import { S as Star } from "./star-BG-dzhit.js";
import { U as Users } from "./users-Bws3_Px2.js";
import { C as CircleCheckBig } from "./circle-check-big-D1xhz9bI.js";
import { T as Target } from "./target-pvvGEndm.js";
import { L as Lock } from "./lock-BkgsmBUv.js";
import { I as IndianRupee } from "./indian-rupee-Dbl2FT9W.js";
import "./createLucideIcon-CMLNKG8j.js";
import "./index-B7OTdhg-.js";
import "./index-BbqZuTX2.js";
import "./index-DCHnf1ki.js";
import "./x-BWxp86Sn.js";
import "./bell-BEgxKq_F.js";
import "./log-out-DO7yujd4.js";
import "./shield-GTigbCRV.js";
import "./chevron-right-BPIGttBl.js";
function timeAgo(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 6e4);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr ago`;
  return `${Math.floor(hrs / 24)} day ago`;
}
function subjectScore(questions) {
  const subjects = new Set(questions.map((q) => q.subject));
  return [...subjects].slice(0, 2).join(", ");
}
function AITestCard({
  test,
  index,
  onRegenerate
}) {
  const navigate = useNavigate();
  const handleStart = () => {
    localStorage.setItem(
      `ai_questions_${test.id}`,
      JSON.stringify(test.questions)
    );
    navigate({ to: `/tests/${test.id}/exam` });
  };
  const difficultyColor = test.difficulty === "easy" ? "text-green-400" : test.difficulty === "medium" ? "text-accent" : "text-red-400";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-smooth",
      "data-ocid": `ai_tests.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold px-2 py-0.5 rounded-full bg-gradient-to-r from-violet-600 to-purple-500 text-white shadow-sm", children: "🤖 AI GENERATED" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-violet-500/15 border border-violet-500/30 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4 text-violet-400" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold text-foreground truncate", children: test.exam }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-violet-400 font-medium", children: "Fresh Every Time ✨" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-sm text-foreground mb-1 pr-20 line-clamp-1", children: [
            test.subject,
            " — ",
            test.exam
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mb-3 line-clamp-1", children: [
            "Topics: ",
            subjectScore(test.questions)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `text-xs font-bold capitalize ${difficultyColor}`, children: [
              "● ",
              test.difficulty
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-3 h-3" }),
              test.questions.length,
              " Qs"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
              Math.ceil(test.questions.length * 1.5),
              " min"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
              "🕐 ",
              timeAgo(test.generatedAt)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: handleStart,
                className: "flex-1 h-9 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-smooth",
                "data-ocid": `ai_tests.start_button.${index}`,
                children: "▶ Start Test"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: onRegenerate,
                className: "h-9 px-3 rounded-lg border border-border text-muted-foreground text-xs font-medium hover:border-violet-400 hover:text-violet-400 transition-smooth flex items-center gap-1",
                "data-ocid": `ai_tests.regenerate_button.${index}`,
                title: "Generate New Test",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-3.5 h-3.5" }),
                  "New"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function EmptyState({
  icon,
  title,
  description,
  action,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "flex flex-col items-center justify-center text-center py-16 px-4 gap-4",
        className
      ),
      "data-ocid": "empty-state",
      children: [
        icon && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 max-w-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground", children: title }),
          description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: description })
        ] }),
        action && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            className: "btn-primary mt-2",
            onClick: action.onClick,
            "data-ocid": "empty-state-cta",
            children: action.label
          }
        )
      ]
    }
  );
}
const HISTORY_KEY = "lda_ai_history";
const QUOTA_KEY = "lda_ai_quota";
const FREE_QUOTA = 1;
function getDailyTestResult(dateKey) {
  try {
    const raw = localStorage.getItem(`lda_daily_test_${dateKey}`);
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
function ExamSubjectTestCard() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative rounded-2xl border-2 border-accent bg-card overflow-hidden shadow-lg",
      "data-ocid": "tests.exam_subject_card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 w-full bg-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3.5 right-3.5 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold bg-accent text-accent-foreground px-2 py-0.5 rounded-full", children: "NEW" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 pr-14", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-5 h-5 text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-sm", children: "🎯 Exam + Subject Test" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: "SSC / Army / Police | रोज़ नये 25 Questions" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-[11px] text-muted-foreground flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3 h-3" }),
              "25 Questions"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
              "30 min"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-3 h-3" }),
              "Daily Refresh"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/exam-subject-test", className: "block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xs h-9 gap-1.5",
              "data-ocid": "tests.exam_subject_start_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-3.5 h-3.5" }),
                "Exam + Subject चुनें"
              ]
            }
          ) })
        ] })
      ]
    }
  );
}
function DailyTestHighlightCard() {
  const navigate = useNavigate();
  const dateKey = getTodayDateKey();
  const countdown = useMidnightCountdown();
  const completed = getDailyTestResult(dateKey);
  const pct = completed ? Math.round(completed.score / completed.total * 100) : null;
  function startDailyTest() {
    const testId = `daily-test-${dateKey}`;
    const dailyQuestions = getDailyQuestions(MOCK_QUESTIONS);
    localStorage.setItem(
      `lda_exam_questions_${testId}`,
      JSON.stringify(dailyQuestions)
    );
    void navigate({ to: "/tests/$testId/exam", params: { testId } });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative rounded-2xl border-2 border-accent bg-card overflow-hidden shadow-lg",
      "data-ocid": "tests.daily_test_card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 w-full bg-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-5 h-5 text-accent" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5 mb-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-bold bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-2.5 h-2.5" }),
                  "🔥 आज का Test"
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-sm", children: "AI Daily Test — 20 Questions" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Maths · GK · Reasoning · Science · English" })
              ] })
            ] }),
            completed ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-bold bg-green-500/15 text-green-500 border border-green-500/30 px-2 py-0.5 rounded-full shrink-0 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-2.5 h-2.5" }),
              "Done"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold bg-accent/15 text-accent border border-accent/30 px-2 py-0.5 rounded-full shrink-0", children: "FREE" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-[11px] text-muted-foreground flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3 h-3" }),
              "20 Questions"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
              "20 min"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-3 h-3" }),
              "Reset in",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-accent ml-1", children: countdown })
            ] })
          ] }),
          completed ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4 text-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold text-foreground", children: [
                "Score: ",
                completed.score,
                "/",
                completed.total,
                " • ",
                pct,
                "%"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "• 🌅 कल फिर आना!" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  className: "flex-1 text-xs h-8",
                  onClick: startDailyTest,
                  "data-ocid": "tests.daily_practice_again_button",
                  children: "Practice Again"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/daily-test", className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  className: "w-full bg-accent/20 hover:bg-accent/30 text-accent border border-accent/40 font-bold text-xs h-8",
                  "data-ocid": "tests.daily_view_button",
                  children: "View Details"
                }
              ) })
            ] })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                className: "flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xs h-9 gap-1",
                onClick: startDailyTest,
                "data-ocid": "tests.daily_start_now_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5" }),
                  "Start Now — Free"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/daily-test", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "outline",
                className: "text-xs h-9 px-3 border-border",
                "data-ocid": "tests.daily_details_button",
                children: "Details"
              }
            ) })
          ] })
        ] })
      ]
    }
  );
}
function getAIHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}
function getAIQuotaUsed() {
  try {
    const raw = localStorage.getItem(QUOTA_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    if (parsed.date !== today) return 0;
    return parsed.count;
  } catch {
    return 0;
  }
}
const DEFENCE_TABS = [
  { id: "all", label: "All Tests", icon: "🎯" },
  { id: "daily", label: "Daily", icon: "📅" },
  { id: "weekly", label: "Weekly", icon: "📆" },
  { id: "mock", label: "Mock Test", icon: "🏆" },
  { id: "pyq", label: "PYQ", icon: "📜" },
  { id: "ai", label: "AI Tests", icon: "🤖" }
];
const MP_GOVT_TABS = [
  { id: "all", label: "All Tests", icon: "🎯" },
  { id: "mp_govt", label: "MP Govt", icon: "🏛️" },
  { id: "police", label: "Police/SI", icon: "👮" },
  { id: "banking", label: "Banking", icon: "🏦" },
  { id: "railway", label: "Railway", icon: "🚂" },
  { id: "ssc", label: "SSC", icon: "📘" },
  { id: "ai", label: "AI Tests", icon: "🤖" }
];
const CATEGORY_FILTERS = [
  { id: "All", icon: "🎯" },
  { id: "Defence", icon: "🪖" },
  { id: "SSC", icon: "📘" },
  { id: "Railway", icon: "🚂" },
  { id: "MP Govt", icon: "🏛️" },
  { id: "MPTET", icon: "📝" },
  { id: "Police", icon: "👮" },
  { id: "Banking", icon: "🏦" }
];
const EXAM_TABS = [
  { id: "All", icon: "🎯" },
  { id: "Army GD", icon: "🪖" },
  { id: "SSC GD", icon: "📘" },
  { id: "Airforce", icon: "✈️" },
  { id: "Navy", icon: "⚓" },
  { id: "Police", icon: "👮" },
  { id: "Forest Guard", icon: "🌲" }
];
const AIR_TOPPER_MAP = {
  All: "2,50,000+",
  "Army GD": "1,85,432",
  "SSC GD": "2,12,847",
  Airforce: "98,231",
  Navy: "76,504",
  Police: "1,43,220",
  "Forest Guard": "52,117"
};
const EXAM_BADGE_COLORS = {
  "Army GD": "bg-primary text-primary-foreground",
  "SSC GD": "bg-blue-700 text-white",
  Airforce: "bg-sky-600 text-white",
  Navy: "bg-blue-900 text-white",
  Police: "bg-violet-700 text-white",
  "Forest Guard": "bg-green-700 text-white",
  NDA: "bg-amber-700 text-white",
  BSF: "bg-orange-700 text-white",
  CRPF: "bg-red-700 text-white"
};
function FreeWeeklyCard({ onStart }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative rounded-2xl border-2 border-accent bg-card overflow-hidden shadow-lg",
      "data-ocid": "tests.free_weekly_card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 w-full bg-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex flex-col gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: "🎯" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold text-accent uppercase tracking-wider", children: "Free Weekly Test" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-sm leading-snug", children: "Army GD · SSC GD · NDA" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: "हर हफ्ते नया Test — Sunday Release" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-[10px] font-bold bg-green-500/15 text-green-600 border border-green-500/30 px-2 py-1 rounded-full", children: "FREE" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-[11px] text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3 h-3" }),
              "50 Questions"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
              "60 min"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-3 h-3" }),
              "Sunday 8AM"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              className: "w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xs h-9",
              onClick: onStart,
              "data-ocid": "tests.free_weekly_start_button",
              children: "▶ Start Free Test"
            }
          )
        ] })
      ]
    }
  );
}
const PAID_PACKAGES = [
  {
    id: "pkg1",
    title: "Army GD Complete Mock Series",
    subtitle: "20 Full Mock Tests · CEE Pattern",
    exam: "Army GD",
    tests: 20,
    duration: 60,
    price: 149,
    originalPrice: 399,
    discountPct: 63
  },
  {
    id: "pkg2",
    title: "SSC GD Premium Test Pack",
    subtitle: "50 Mock Tests + 10 PYQs",
    exam: "SSC GD",
    tests: 60,
    duration: 90,
    price: 199,
    originalPrice: 499,
    discountPct: 60
  },
  {
    id: "pkg3",
    title: "NDA Full Mock Series 2026",
    subtitle: "15 Full Mocks + Subject Tests",
    exam: "NDA",
    tests: 15,
    duration: 150,
    price: 299,
    originalPrice: 699,
    discountPct: 57
  },
  {
    id: "pkg4",
    title: "Defence Combo Pack",
    subtitle: "Army GD + Airforce + Navy — All in one",
    exam: "Multi",
    tests: 45,
    duration: 60,
    price: 299,
    originalPrice: 799,
    discountPct: 63
  }
];
function PaidPackageCard({
  pkg,
  index
}) {
  const badgeColor = EXAM_BADGE_COLORS[pkg.exam] ?? "bg-muted text-foreground";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative bg-card rounded-xl border border-border overflow-hidden hover:border-accent/40 hover:shadow-md hover:scale-[1.015] transition-all duration-200 flex flex-col",
      "data-ocid": `tests.paid_package.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-destructive text-destructive-foreground text-[9px] font-bold px-2 py-1 rounded-bl-lg", children: [
          pkg.discountPct,
          "% OFF"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3.5 flex flex-col gap-2.5 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 pr-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-[9px] font-bold px-2 py-0.5 rounded-full ${badgeColor}`,
                children: pkg.exam
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-bold px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30", children: "MOCK SERIES" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm text-foreground leading-snug line-clamp-2 min-h-[2.5rem]", children: pkg.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground line-clamp-1", children: pkg.subtitle }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 text-[10px] text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3 h-3" }),
              pkg.tests,
              " Tests"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
              pkg.duration,
              "m"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3 h-3" }),
              "Premium"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-base text-accent flex items-center gap-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-3.5 h-3.5" }),
              pkg.price
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground line-through flex items-center gap-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-3 h-3" }),
              pkg.originalPrice
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                className: "flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xs h-9",
                "data-ocid": `tests.paid_buy_button.${index}`,
                children: "Buy Now"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "outline",
                className: "text-xs h-9 px-2.5 border-border hover:border-accent/50",
                "data-ocid": `tests.paid_view_button.${index}`,
                children: "Details"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function LiveTimerBanner() {
  const [timeLeft, setTimeLeft] = reactExports.useState(23 * 3600 + 47 * 60 + 12);
  reactExports.useEffect(() => {
    const id = setInterval(
      () => setTimeLeft((t) => t > 0 ? t - 1 : 86399),
      1e3
    );
    return () => clearInterval(id);
  }, []);
  const h = String(Math.floor(timeLeft / 3600)).padStart(2, "0");
  const m = String(Math.floor(timeLeft % 3600 / 60)).padStart(2, "0");
  const s = String(timeLeft % 60).padStart(2, "0");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "bg-destructive/10 border-b border-destructive/30 px-4 py-2",
      "data-ocid": "tests.live_timer_banner",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto flex items-center justify-between gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-destructive text-xs font-bold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-destructive animate-pulse" }),
            "LIVE"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-medium text-foreground", children: [
            "⏱ Live Test Active:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-semibold", children: "SSC GD Daily Test" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 text-destructive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Ends in" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-sm text-destructive tabular-nums", children: [
            h,
            ":",
            m,
            ":",
            s
          ] })
        ] })
      ] })
    }
  );
}
function filterByCategory(tests, cat) {
  if (cat === "All") return tests;
  const map = {
    All: [],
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
function SectionHeading({
  title,
  count,
  accent
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 mb-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-1 h-6 rounded-full ${accent ?? "bg-primary"}` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: title }),
    count !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold border border-border text-muted-foreground px-2 py-0.5 rounded-full", children: count })
  ] });
}
function Tests() {
  const navigate = useNavigate();
  const [mainTab, setMainTab] = reactExports.useState("defence");
  const [activeTab, setActiveTab] = reactExports.useState("all");
  const [examTab, setExamTab] = reactExports.useState("All");
  const [categoryFilter, setCategoryFilter] = reactExports.useState("All");
  const [search, setSearch] = reactExports.useState("");
  const [aiHistory, setAiHistory] = reactExports.useState(
    () => getAIHistory()
  );
  reactExports.useEffect(() => {
    if (activeTab === "ai") setAiHistory(getAIHistory());
  }, [activeTab]);
  const quotaUsed = getAIQuotaUsed();
  const DEFENCE_CATEGORIES = /* @__PURE__ */ new Set([
    "defence",
    "ssc",
    "railway",
    "paramilitary",
    "intelligence",
    "daily",
    "subject"
  ]);
  const MP_GOVT_CATEGORIES = /* @__PURE__ */ new Set([
    "mp_govt",
    "police",
    "banking",
    "railway",
    "ssc"
  ]);
  const currentTabs = mainTab === "defence" ? DEFENCE_TABS : MP_GOVT_TABS;
  const filtered = MOCK_TEST_SERIES.filter((t) => {
    const matchesTab = (() => {
      if (activeTab === "all") {
        if (mainTab === "defence") return DEFENCE_CATEGORIES.has(t.category);
        return MP_GOVT_CATEGORIES.has(t.category);
      }
      if (activeTab === "ai") return false;
      if (activeTab === "daily")
        return t.category === "daily" || t.type === "daily";
      if (activeTab === "weekly") return t.type === "weekly";
      if (activeTab === "mock") return t.type === "mock";
      if (activeTab === "pyq") return t.type === "pyq";
      return t.category === activeTab;
    })();
    const matchesSearch = !search || t.title.toLowerCase().includes(search.toLowerCase());
    const matchesExamTab = (() => {
      if (examTab === "All") return true;
      const label = examTab.toLowerCase();
      if (t.examCategory) return t.examCategory.toLowerCase().includes(label);
      if (t.examTags)
        return t.examTags.some((tag) => tag.toLowerCase().includes(label));
      return t.title.toLowerCase().includes(label);
    })();
    return matchesTab && matchesSearch && matchesExamTab;
  });
  const categoryFiltered = filterByCategory(filtered, categoryFilter);
  const freeTests = MOCK_TEST_SERIES.filter((t) => t.isFree);
  const paidTests = MOCK_TEST_SERIES.filter((t) => !t.isFree && t.price > 0);
  const showFreePaidSplit = activeTab === "all" && examTab === "All" && !search && categoryFilter === "All";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-7", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-accent uppercase tracking-wider", children: "Defence Exam Test Series" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl sm:text-3xl text-primary-foreground", children: "Test Series" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-primary-foreground/70 mt-1", children: "Real exam interface · Timer · Instant Results · All India Rank" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-accent text-accent-foreground font-bold text-xs shrink-0", children: [
            freeTests.length,
            " FREE"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LanguageToggle, {})
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-3 mt-5", children: [
        { icon: BookOpen, value: "500+", label: "Tests" },
        { icon: Star, value: "18", label: "Exams" },
        { icon: Users, value: "2.5L+", label: "Students" },
        { icon: Trophy, value: "98%", label: "Success" }
      ].map(({ icon: Icon, value, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 mx-auto mb-1 text-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-primary-foreground", children: value }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-primary-foreground/60", children: label })
      ] }, label)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LiveTimerBanner, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-5 space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex gap-1 bg-muted/60 p-1 rounded-xl border border-border",
          "data-ocid": "tests.main_tabs",
          children: [
            { id: "defence", label: "🪖 Defence Exams" },
            { id: "mp_govt", label: "🏛️ MP Govt Jobs" }
          ].map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setMainTab(tab.id);
                setActiveTab("all");
                setCategoryFilter("All");
              },
              className: `flex-1 py-2 rounded-lg text-xs font-bold transition-smooth ${mainTab === tab.id ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
              "data-ocid": `tests.main_tab.${tab.id}`,
              children: tab.label
            },
            tab.id
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl border border-accent/30 bg-accent/5 px-4 py-3 flex items-center gap-3",
          "data-ocid": "tests.air_info_banner",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-5 h-5 text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground", children: "🏆 Apna All India Rank (AIR) Jaano!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                "Test do → Instantly rank pao among",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-accent", children: AIR_TOPPER_MAP[examTab] }),
                " ",
                "students"
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Search test series...",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-9 h-10 text-sm bg-card",
            "data-ocid": "tests.search_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2.5", children: "Category" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 no-scrollbar",
            "data-ocid": "tests.category_filter_pills",
            children: CATEGORY_FILTERS.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setCategoryFilter(cat.id),
                className: `flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap border shrink-0 transition-smooth ${categoryFilter === cat.id ? "bg-primary text-primary-foreground border-primary shadow-sm" : "bg-transparent text-muted-foreground border-white/15 hover:border-white/30 hover:text-foreground"}`,
                "data-ocid": `tests.category_pill.${cat.id.toLowerCase().replace(/\s+/g, "_")}`,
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
          "data-ocid": "tests.tabs",
          children: currentTabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setActiveTab(tab.id),
              className: `flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border shrink-0 transition-smooth ${activeTab === tab.id ? "bg-accent text-accent-foreground border-accent shadow-sm" : "bg-card text-foreground border-border hover:border-accent/40 hover:bg-muted/50"}`,
              "data-ocid": `tests.tab.${tab.id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: tab.icon }),
                tab.label
              ]
            },
            tab.id
          ))
        }
      ),
      activeTab !== "ai" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 no-scrollbar",
          "data-ocid": "tests.exam_tabs",
          children: EXAM_TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setExamTab(tab.id),
              className: `flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap border shrink-0 transition-smooth ${examTab === tab.id ? "bg-accent/20 text-accent border-accent/50" : "bg-card text-muted-foreground border-border hover:border-accent/30 hover:text-foreground"}`,
              "data-ocid": `tests.exam_tab.${tab.id.toLowerCase().replace(/\s+/g, "_")}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm leading-none", children: tab.icon }),
                tab.id
              ]
            },
            tab.id
          ))
        }
      ),
      activeTab !== "ai" && showFreePaidSplit ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeading,
            {
              title: "Free Test Series",
              count: freeTests.length,
              accent: "bg-green-500"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DailyTestHighlightCard, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ExamSubjectTestCard, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              FreeWeeklyCard,
              {
                onStart: () => void navigate({
                  to: "/tests/$testId/exam",
                  params: { testId: "weekly-01" }
                })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3",
              "data-ocid": "tests.free_list",
              children: freeTests.slice(0, 6).map((test, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(TestSeriesCard, { test, index: idx + 1 }, test.id))
            }
          ),
          freeTests.length > 6 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setActiveTab("daily"),
              className: "mt-3 w-full py-2.5 rounded-xl border border-border text-xs font-semibold text-primary hover:bg-primary/5 flex items-center justify-center gap-1.5 transition-smooth",
              "data-ocid": "tests.free_see_all",
              children: [
                "See all ",
                freeTests.length,
                " free tests →"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeading,
            {
              title: "Premium Test Packages",
              accent: "bg-accent"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground -mt-2 mb-4", children: "Complete mock packages with All India Rank · PYQ Analysis · Result PDF" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3",
              "data-ocid": "tests.paid_packages_list",
              children: PAID_PACKAGES.map((pkg, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(PaidPackageCard, { pkg, index: idx + 1 }, pkg.id))
            }
          )
        ] }),
        paidTests.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeading,
            {
              title: "Paid Test Series",
              count: paidTests.length,
              accent: "bg-accent/60"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3",
              "data-ocid": "tests.paid_series_list",
              children: paidTests.slice(0, 8).map((test, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(TestSeriesCard, { test, index: idx + 1 }, test.id))
            }
          ),
          paidTests.length > 8 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setActiveTab("mock"),
              className: "mt-3 w-full py-2.5 rounded-xl border border-border text-xs font-semibold text-accent hover:bg-accent/5 flex items-center justify-center gap-1.5 transition-smooth",
              "data-ocid": "tests.paid_see_all",
              children: [
                "See all ",
                paidTests.length,
                " paid tests →"
              ]
            }
          )
        ] })
      ] }) : activeTab === "ai" ? (
        /* AI Tests Tab */
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "tests.ai_section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `flex items-center gap-3 rounded-xl p-3 border ${quotaUsed >= FREE_QUOTA ? "bg-destructive/10 border-destructive/30" : "bg-violet-500/10 border-violet-500/30"}`,
              "data-ocid": "tests.ai_quota_banner",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Sparkles,
                  {
                    className: `w-5 h-5 shrink-0 ${quotaUsed >= FREE_QUOTA ? "text-destructive" : "text-violet-400"}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-foreground", children: [
                    "Aaj ke Free AI Tests: ",
                    quotaUsed,
                    "/",
                    FREE_QUOTA,
                    " used"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: quotaUsed >= FREE_QUOTA ? "Daily quota khatam — Premium lo unlimited tests ke liye!" : "1 free AI test generate kar sakte ho aaj" })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-violet-500/30 rounded-xl p-5 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-5 h-5 text-violet-400" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground", children: "AI Test Generator" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Har baar fresh questions — powered by AI" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "Apna exam, subject aur difficulty choose karo — AI turant 20/50/100 unique questions generate karega." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/ai-tests", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                className: "w-full h-10 bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm gap-2",
                "data-ocid": "tests.ai_try_now_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4" }),
                  "Try AI Test Generator"
                ]
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3", children: "Previously Generated Tests" }),
            aiHistory.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "text-center py-10 bg-card border border-border rounded-xl",
                "data-ocid": "tests.ai_empty_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-3", children: "🤖" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground mb-1", children: "Koi AI test nahi mila" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "Pehla AI test generate karo — bilkul free!" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/ai-tests", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      className: "bg-violet-600 hover:bg-violet-700 text-white gap-2",
                      "data-ocid": "tests.ai_generate_first",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3.5 h-3.5" }),
                        "Generate First Test"
                      ]
                    }
                  ) })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
                "data-ocid": "tests.ai_history_list",
                children: aiHistory.map((test, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  AITestCard,
                  {
                    test,
                    index: idx + 1,
                    onRegenerate: () => {
                      void navigate({ to: "/ai-tests" });
                    }
                  },
                  test.id
                ))
              }
            )
          ] })
        ] })
      ) : (
        /* Filtered test grid — WI-style */
        /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          activeTab === "daily" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DailyTestHighlightCard, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Showing",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: categoryFiltered.length }),
              " ",
              "test series",
              categoryFilter !== "All" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                " ",
                "for",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-accent", children: categoryFilter })
              ] }),
              examTab !== "All" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                " ",
                "·",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-accent", children: examTab })
              ] })
            ] }),
            (search || examTab !== "All" || categoryFilter !== "All") && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  setSearch("");
                  setExamTab("All");
                  setCategoryFilter("All");
                },
                className: "text-xs text-primary hover:underline",
                "data-ocid": "tests.clear_filters",
                children: "Clear filters"
              }
            )
          ] }),
          categoryFiltered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-7 h-7" }),
              title: "No tests found",
              action: {
                label: "Clear filters",
                onClick: () => {
                  setSearch("");
                  setExamTab("All");
                  setCategoryFilter("All");
                }
              },
              "data-ocid": "tests.empty_state"
            }
          ) : (
            /* WI-style 2-col mobile / 3-col desktop / 4-col xl grid */
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3",
                "data-ocid": "tests.list",
                children: categoryFiltered.map((test, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(TestSeriesCard, { test, index: idx + 1 }, test.id))
              }
            )
          )
        ] })
      )
    ] })
  ] });
}
export {
  Tests as default
};
