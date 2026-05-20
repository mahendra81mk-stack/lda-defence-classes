import { j as jsxRuntimeExports, L as Link } from "./index-D6SaW0W4.js";
import { L as Layout, F as Flame } from "./Layout-BnHikjL_.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { b as allCourses, a as MOCK_TEST_SERIES, i as MOCK_DASHBOARD_STATS } from "./mock-DkOY7sHS.js";
import { T as TrendingUp } from "./trending-up-BM3yxJB4.js";
import { c as createLucideIcon } from "./createLucideIcon-CMLNKG8j.js";
import { Z as Zap } from "./zap-ByMZV-On.js";
import { T as Target } from "./target-pvvGEndm.js";
import { M as Medal } from "./medal-_ylZymw2.js";
import { T as Trophy } from "./trophy-BuRSeeKl.js";
import { C as ChevronRight } from "./chevron-right-BPIGttBl.js";
import { B as BookOpen } from "./book-open-Cemyiik-.js";
import { F as FileText } from "./file-text-DEGsEMsR.js";
import { G as Globe } from "./globe-kj9PWugj.js";
import "./index-DCHnf1ki.js";
import "./index-BbqZuTX2.js";
import "./x-BWxp86Sn.js";
import "./star-BG-dzhit.js";
import "./bell-BEgxKq_F.js";
import "./log-out-DO7yujd4.js";
import "./shield-GTigbCRV.js";
import "./index-B7OTdhg-.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode);
const stats = MOCK_DASHBOARD_STATS;
function ScoreBadge({ score, total }) {
  const pct = Math.round(score / total * 100);
  const color = pct >= 75 ? "bg-emerald-600/20 text-emerald-400 border border-emerald-600/30" : pct >= 50 ? "bg-yellow-600/20 text-yellow-400 border border-yellow-600/30" : "bg-destructive/20 text-destructive border border-destructive/30";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `px-2 py-0.5 rounded text-xs font-bold ${color}`, children: [
    pct,
    "%"
  ] });
}
function RankBadge({ rank }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold bg-accent/20 text-accent border border-accent/30", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-3 h-3" }),
    "#",
    rank
  ] });
}
function weakBarColor(score) {
  if (score < 50) return "bg-destructive";
  if (score < 70) return "bg-orange-500";
  return "bg-emerald-500";
}
function weakLabelColor(score) {
  if (score < 50) return "text-destructive";
  if (score < 70) return "text-orange-400";
  return "text-emerald-400";
}
const LAST_7_TESTS = [
  { label: "T1", score: 58, subject: "GK" },
  { label: "T2", score: 65, subject: "Maths" },
  { label: "T3", score: 72, subject: "Reasoning" },
  { label: "T4", score: 68, subject: "Science" },
  { label: "T5", score: 80, subject: "English" },
  { label: "T6", score: 88, subject: "Maths" },
  { label: "T7", score: 75, subject: "GK" }
];
const SUBJECT_COLORS = {
  GK: "bg-blue-500",
  Maths: "bg-destructive",
  Reasoning: "bg-orange-500",
  Science: "bg-purple-500",
  English: "bg-emerald-500"
};
function Dashboard() {
  const enrolledCourses = Object.values(allCourses).flat().slice(0, 3);
  const weakTests = MOCK_TEST_SERIES.filter(
    (t) => {
      var _a;
      return t.isFree && (((_a = t.examTags) == null ? void 0 : _a.some((tag) => ["Army GD", "SSC GD"].includes(tag))) ?? false);
    }
  ).slice(0, 3);
  const statCards = [
    {
      label: "Tests Taken",
      value: stats.totalTestsTaken,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-5 h-5" }),
      color: "text-blue-400",
      bg: "bg-blue-600/10",
      border: "border-blue-600/20",
      sub: "Total attempts"
    },
    {
      label: "Average Score",
      value: `${stats.averageScore}%`,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-5 h-5" }),
      color: "text-emerald-400",
      bg: "bg-emerald-600/10",
      border: "border-emerald-600/20",
      sub: "Across all tests"
    },
    {
      label: "All India Rank",
      value: `#${stats.allIndiaRank.toLocaleString("en-IN")}`,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-5 h-5" }),
      color: "text-accent",
      bg: "bg-accent/10",
      border: "border-accent/30",
      sub: "Top 0.8% — 1.5L students",
      isAIR: true
    },
    {
      label: "Study Streak",
      value: `${stats.studyStreak} days`,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-5 h-5" }),
      color: "text-orange-400",
      bg: "bg-orange-600/10",
      border: "border-orange-600/20",
      sub: "Keep it going!"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-primary text-primary-foreground py-8 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-accent flex items-center justify-center font-bold text-accent-foreground text-lg shrink-0", children: "M" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-heading-2", children: "My Dashboard" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-sm", children: "Aapki performance ek jagah — Mahendra Sir ki class" })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-6 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-2 md:grid-cols-4 gap-3",
          "data-ocid": "dashboard.stats_section",
          children: statCards.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `card-base p-4 flex flex-col gap-2 border ${s.border} ${s.isAIR ? "relative overflow-hidden" : ""}`,
              "data-ocid": `dashboard.stat_card.${s.label.toLowerCase().replace(/\s+/g, "_")}`,
              children: [
                s.isAIR && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-accent/5 pointer-events-none rounded-xl" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-9 h-9 rounded-lg ${s.bg} flex items-center justify-center ${s.color}`,
                    children: s.icon
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: `text-xl font-bold ${s.isAIR ? "text-accent font-display" : "text-foreground"} ${s.isAIR ? "animate-pulse-slow" : ""}`,
                    children: s.value
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground", children: s.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-tight", children: s.sub })
              ]
            },
            s.label
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "card-base p-4",
          "data-ocid": "dashboard.performance_analysis",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-heading-3", children: "Performance Analysis" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Last 7 tests — subject-wise" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: Object.entries(SUBJECT_COLORS).map(([sub, cls]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "flex items-center gap-1 text-xs text-muted-foreground",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-2.5 h-2.5 rounded-sm ${cls}` }),
                    sub
                  ]
                },
                sub
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-2 h-36", children: LAST_7_TESTS.map((d) => {
              const barCls = SUBJECT_COLORS[d.subject] ?? "bg-primary";
              const heightPct = Math.max(8, d.score);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex-1 flex flex-col items-center gap-1",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-foreground", children: d.score }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `w-full rounded-t transition-smooth ${barCls} opacity-90`,
                        style: { height: `${heightPct}%` },
                        title: `${d.label}: ${d.score}% (${d.subject})`
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: d.label })
                  ]
                },
                d.label
              );
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Avg Score:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold text-accent", children: [
                stats.averageScore,
                "%"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-accent/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4 text-emerald-400" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-emerald-400 font-semibold", children: "+7% this week" })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "card-base p-4 border border-destructive/20",
          "data-ocid": "dashboard.weak_topics_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-destructive" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-heading-3", children: "Kamzor Topics — Inhe Strengthen Karo" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "Yeh subjects par aapka score low hai — practice karo aur rank badhao!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: stats.weakTopics.map((wt) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-ocid": `dashboard.weak_topic.${wt.subject.toLowerCase().replace(/\s+/g, "_")}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: wt.subject }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: `text-sm font-bold ${weakLabelColor(wt.score)}`,
                        children: [
                          wt.score,
                          "%"
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 bg-muted rounded-full overflow-hidden mb-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `h-full rounded-full transition-smooth ${weakBarColor(wt.score)}`,
                      style: { width: `${wt.score}%` }
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed", children: [
                    "💡 ",
                    wt.recommendation
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                    wt.totalAttempted,
                    " questions attempted"
                  ] })
                ]
              },
              wt.subject
            )) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "card-base overflow-hidden",
          "data-ocid": "dashboard.test_history",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-heading-3", children: "Test History" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Last 5 attempts" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:block overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/50 text-xs text-muted-foreground uppercase tracking-wide", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5", children: "#" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5", children: "Test Name" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5", children: "Exam" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2.5", children: "Score" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2.5", children: "Rank" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2.5", children: "Date" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: stats.recentResults.map((r, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: `border-t border-border transition-colors hover:bg-muted/30 ${idx % 2 === 0 ? "bg-card" : "bg-muted/20"}`,
                  "data-ocid": `dashboard.test_history.item.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground font-mono text-xs", children: idx + 1 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground text-xs", children: r.testName }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs px-1.5 py-0.5 rounded bg-primary/10 text-primary font-semibold", children: r.examCategory }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ScoreBadge, { score: r.score, total: r.totalMarks }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RankBadge, { rank: r.rank }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right text-xs text-muted-foreground", children: r.date }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/results", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        variant: "ghost",
                        size: "sm",
                        className: "h-7 text-xs gap-1",
                        "data-ocid": `dashboard.view_result_button.${idx + 1}`,
                        children: [
                          "View ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3 h-3" })
                        ]
                      }
                    ) }) })
                  ]
                },
                r.testName
              )) })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:hidden divide-y divide-border", children: stats.recentResults.map((r, mIdx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `px-4 py-3 ${mIdx % 2 === 0 ? "bg-card" : "bg-muted/20"}`,
                "data-ocid": `dashboard.test_history_mobile.item.${mIdx + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground truncate", children: r.testName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                      r.date,
                      " · ",
                      r.examCategory
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ScoreBadge, { score: r.score, total: r.totalMarks }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(RankBadge, { rank: r.rank })
                  ] })
                ] })
              },
              `mobile-${r.testName}`
            )) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "card-base p-4",
          "data-ocid": "dashboard.recommendations_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 text-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-heading-3", children: "Recommended for You" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "Aapke weak topics ke based par — inhe practice karo!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: weakTests.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-muted/40 border border-border rounded-xl p-3 flex flex-col gap-2 hover:border-primary/40 transition-smooth",
                "data-ocid": `dashboard.recommended_test.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-4 h-4 text-accent shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground line-clamp-2 min-w-0", children: t.title })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      t.totalQuestions,
                      " Qs"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      t.durationMinutes,
                      " min"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-emerald-400 font-semibold", children: "FREE" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/tests", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "sm",
                      className: "w-full h-7 text-xs btn-primary",
                      "data-ocid": `dashboard.practice_now_button.${i + 1}`,
                      children: "Practice Now"
                    }
                  ) })
                ]
              },
              t.id
            )) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "card-base p-4",
          "data-ocid": "dashboard.subject_performance",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-heading-3 mb-4", children: "Subject-wise Score" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: stats.subjectPerformance.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-3",
                "data-ocid": `dashboard.subject_bar.${s.subject.toLowerCase()}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-20 text-sm font-medium text-foreground shrink-0", children: s.subject }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 bg-muted rounded-full h-2.5 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-full rounded-full transition-smooth",
                      style: { width: `${s.score}%`, backgroundColor: s.color }
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: `w-10 text-right text-sm font-bold ${weakLabelColor(s.score)}`,
                      children: [
                        s.score,
                        "%"
                      ]
                    }
                  )
                ]
              },
              s.subject
            )) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl p-5 bg-gradient-to-br from-accent/20 via-accent/10 to-transparent border border-accent/40 flex flex-col sm:flex-row items-center gap-4",
          "data-ocid": "dashboard.air_banner",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Medal, { className: "w-8 h-8 text-accent" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-widest", children: "All India Rank" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-3xl font-display font-bold text-accent", children: [
                  "#",
                  stats.allIndiaRank.toLocaleString("en-IN")
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "🏆 Top 0.8% among 1,50,000+ students" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 sm:text-right space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground font-semibold", children: "Aur mehnat karo — rank aur better hogi!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Kamzor topics par focus karo. Daily 1 test do." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/tests", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  className: "btn-primary gap-2",
                  "data-ocid": "dashboard.start_test_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4" }),
                    "Rank Improve Karo"
                  ]
                }
              ) })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-base p-4", "data-ocid": "dashboard.enrolled_courses", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-heading-3", children: [
            "Enrolled Courses",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 badge-premium", children: stats.coursesEnrolled })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/courses", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              className: "text-xs h-7 gap-1",
              "data-ocid": "dashboard.view_all_courses_link",
              children: [
                "View All ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3" })
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: enrolledCourses.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-muted/40 rounded-lg p-3 border border-border flex items-start gap-2 hover:border-primary/40 transition-smooth",
            "data-ocid": `dashboard.enrolled_course.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 text-primary mt-0.5 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground line-clamp-2", children: c.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: c.instructor })
              ] })
            ]
          },
          c.id
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-base p-4", "data-ocid": "dashboard.streak_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-heading-3 mb-1", children: "Study Streak 🔥" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mb-4", children: "Last 7 days ka attendance" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 sm:gap-3", children: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => {
          const studied = i < 6;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center gap-1 flex-1",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-smooth ${studied ? "bg-primary border-primary text-primary-foreground" : "bg-muted border-border text-muted-foreground"}`,
                    children: studied ? "✓" : "○"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: day.slice(0, 2) })
              ]
            },
            day
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-3 text-xs text-accent font-semibold", children: [
          "🔥 ",
          stats.studyStreak,
          " din ki streak — badhate raho!"
        ] })
      ] })
    ] })
  ] });
}
export {
  Dashboard as default
};
