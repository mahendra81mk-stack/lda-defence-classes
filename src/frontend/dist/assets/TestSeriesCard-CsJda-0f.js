import { u as useNavigate, j as jsxRuntimeExports, L as Link } from "./index-D6SaW0W4.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { d as MOCK_QUESTIONS } from "./mock-DkOY7sHS.js";
import { g as getTodayDateKey, s as seededShuffle } from "./DailyTest-avDrEcuJ.js";
import { B as BookOpen } from "./book-open-Cemyiik-.js";
import { C as Clock } from "./clock-USMx3tso.js";
import { U as Users } from "./users-Bws3_Px2.js";
import { T as Trophy } from "./trophy-BuRSeeKl.js";
import { I as IndianRupee } from "./indian-rupee-Dbl2FT9W.js";
const EXAM_BADGE_COLORS = {
  "Army GD": "bg-green-800 text-green-200",
  Agniveer: "bg-green-800 text-green-200",
  "SSC GD": "bg-blue-800 text-blue-200",
  "SSC CGL": "bg-blue-800 text-blue-200",
  SSC: "bg-blue-800 text-blue-200",
  Railway: "bg-orange-800 text-orange-200",
  "RRB NTPC": "bg-orange-800 text-orange-200",
  "RRB Group D": "bg-orange-800 text-orange-200",
  Police: "bg-red-800 text-red-200",
  "MP Police": "bg-red-800 text-red-200",
  MPTET: "bg-purple-800 text-purple-200",
  MPPSC: "bg-purple-800 text-purple-200",
  Vyapam: "bg-purple-800 text-purple-200",
  Airforce: "bg-indigo-800 text-indigo-200",
  Navy: "bg-indigo-800 text-indigo-200",
  NDA: "bg-yellow-800 text-yellow-200",
  CDS: "bg-yellow-800 text-yellow-200",
  Banking: "bg-teal-800 text-teal-200",
  IBPS: "bg-teal-800 text-teal-200",
  SBI: "bg-teal-800 text-teal-200",
  BSF: "bg-orange-800 text-orange-200",
  CRPF: "bg-red-800 text-red-200",
  "Forest Guard": "bg-green-800 text-green-200"
};
const TYPE_BADGE = {
  daily: { label: "DAILY", cls: "bg-primary/80 text-primary-foreground" },
  weekly: { label: "WEEKLY", cls: "bg-accent/80 text-accent-foreground" },
  mock: { label: "MOCK", cls: "bg-destructive/80 text-white" },
  pyq: { label: "PYQ", cls: "bg-purple-700 text-white" }
};
const DIFFICULTY_CONFIG = {
  easy: { dot: "bg-green-500", label: "Easy", text: "text-green-400" },
  medium: { dot: "bg-amber-500", label: "Medium", text: "text-amber-400" },
  hard: { dot: "bg-red-500", label: "Hard", text: "text-red-400" }
};
function getExamBadge(test) {
  if (test.examCategory) return test.examCategory;
  if (test.examTags && test.examTags.length > 0) return test.examTags[0];
  return null;
}
function getBadgeColor(badge) {
  if (EXAM_BADGE_COLORS[badge]) return EXAM_BADGE_COLORS[badge];
  for (const [key, cls] of Object.entries(EXAM_BADGE_COLORS)) {
    if (badge.toLowerCase().includes(key.toLowerCase())) return cls;
  }
  return "bg-muted-foreground/20 text-foreground";
}
function getAirNumber(test) {
  const base = Math.floor(test.totalAttempts * 0.6);
  return (Math.round(base / 100) * 100).toLocaleString("en-IN");
}
function TestSeriesCard({ test, index = 1 }) {
  const navigate = useNavigate();
  const examBadge = getExamBadge(test);
  const badgeColor = examBadge ? getBadgeColor(examBadge) : null;
  const typeBadge = test.type ? TYPE_BADGE[test.type] : null;
  const diffConfig = DIFFICULTY_CONFIG[test.difficulty];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative bg-card rounded-xl border border-border overflow-hidden\n                 hover:border-primary/50 hover:shadow-lg hover:scale-[1.015]\n                 transition-all duration-200 flex flex-col",
      "data-ocid": `test_series.item.${index}`,
      children: [
        typeBadge && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `absolute top-2.5 right-2.5 z-10 text-[9px] font-bold px-2 py-0.5 rounded-full tracking-wide ${typeBadge.cls}`,
            children: typeBadge.label
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3.5 flex flex-col gap-2.5 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-wrap pr-14", children: [
            examBadge && badgeColor && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-[9px] font-bold px-2 py-0.5 rounded-full tracking-wide ${badgeColor}`,
                children: examBadge
              }
            ),
            test.examYear && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-muted-foreground font-medium border border-border px-1.5 py-0.5 rounded", children: test.examYear })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm text-foreground leading-snug line-clamp-2 min-h-[2.5rem]", children: test.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 text-[10px] text-muted-foreground flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3 h-3" }),
              test.totalQuestions,
              " Qs"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
              test.durationMinutes,
              "m"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3 h-3" }),
              test.totalAttempts >= 1e3 ? `${(test.totalAttempts / 1e3).toFixed(0)}k` : test.totalAttempts
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: `flex items-center gap-1 text-[10px] font-medium ${diffConfig.text}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-1.5 h-1.5 rounded-full ${diffConfig.dot}` }),
                  diffConfig.label
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] font-semibold text-accent/90 border border-accent/25 bg-accent/8 px-1.5 py-0.5 rounded-full", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-2.5 h-2.5" }),
              "AIR: ",
              getAirNumber(test)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1" }),
          test.isFree ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold bg-green-500 text-white px-2.5 py-0.5 rounded-full", children: "FREE" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-bold bg-violet-700 text-white px-2 py-0.5 rounded-full", children: "🤖 AI से बनाओ" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                className: "w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs h-9",
                "data-ocid": `test_series.start_button.${index}`,
                onClick: () => {
                  var _a;
                  const examTag = ((_a = test.examTags) == null ? void 0 : _a[0]) ?? test.examCategory ?? "SSC GD";
                  const seed = `${examTag}_GK_medium_${getTodayDateKey()}`;
                  const qCount = Math.min(test.totalQuestions ?? 25, 25);
                  const shuffled = seededShuffle(MOCK_QUESTIONS, seed).slice(
                    0,
                    qCount
                  );
                  const testId = `free_${test.id}_${getTodayDateKey()}`;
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
                  void navigate({
                    to: "/tests/$testId/exam",
                    params: { testId }
                  });
                },
                children: "▶ Start Free Test"
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-base text-accent flex items-center gap-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-3.5 h-3.5" }),
              test.price
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/profile", className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  className: "w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xs h-9 gap-1",
                  "data-ocid": `test_series.buy_button.${index}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-3 h-3" }),
                    "Buy Now"
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  className: "text-xs h-9 px-2.5 border-border hover:border-primary/50 hover:text-primary",
                  "data-ocid": `test_series.view_button.${index}`,
                  onClick: () => void navigate({ to: `/tests/${test.id}/exam` }),
                  children: "View"
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  );
}
export {
  TestSeriesCard as T
};
