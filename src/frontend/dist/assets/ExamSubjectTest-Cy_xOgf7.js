import { u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-D6SaW0W4.js";
import { L as LanguageToggle } from "./LanguageToggle-BtlT0nJn.js";
import { L as Layout } from "./Layout-BnHikjL_.js";
import { B as Badge } from "./badge-CtSi_8T9.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { d as MOCK_QUESTIONS } from "./mock-DkOY7sHS.js";
import { g as getTodayDateKey, s as seededShuffle } from "./DailyTest-avDrEcuJ.js";
import { T as Target } from "./target-pvvGEndm.js";
import { B as BookOpen } from "./book-open-Cemyiik-.js";
import { C as Clock } from "./clock-USMx3tso.js";
import { R as RefreshCw } from "./refresh-cw-DSUbBiDa.js";
import { T as Trophy } from "./trophy-BuRSeeKl.js";
import { Z as Zap } from "./zap-ByMZV-On.js";
import "./createLucideIcon-CMLNKG8j.js";
import "./index-DCHnf1ki.js";
import "./index-BbqZuTX2.js";
import "./x-BWxp86Sn.js";
import "./star-BG-dzhit.js";
import "./bell-BEgxKq_F.js";
import "./log-out-DO7yujd4.js";
import "./shield-GTigbCRV.js";
import "./chevron-right-BPIGttBl.js";
import "./index-B7OTdhg-.js";
import "./circle-check-big-D1xhz9bI.js";
const EXAM_TYPES = ["SSC", "Army", "Police", "Railway", "MPPSC"];
const SUBJECTS = ["Math", "GK", "Reasoning", "Science"];
const LEVELS = ["Easy", "Medium", "Hard"];
const HISTORY_KEY = "lda_exam_subject_tests";
const MAX_HISTORY = 20;
const QUESTION_COUNT = 25;
const SUBJECT_MATCH = {
  Math: ["Mathematics", "Maths", "mathematics"],
  GK: ["GK/GS", "GK", "General Knowledge", "Current Affairs"],
  Reasoning: ["Reasoning"],
  Science: ["Science", "GK/GS"]
};
const LEVEL_DIFF = {
  Easy: "easy",
  Medium: "medium",
  Hard: "hard"
};
function nowTimestamp() {
  const d = /* @__PURE__ */ new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
}
function buildTestId(exam, subject, level) {
  return `${exam}_${subject}_${level}_${nowTimestamp()}`;
}
function buildSeed(exam, subject, level) {
  return `${exam}_${subject}_${level}_${getTodayDateKey()}`;
}
function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}
function saveHistory(record) {
  const existing = loadHistory();
  const updated = [record, ...existing].slice(0, MAX_HISTORY);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
}
function generateQuestions(subject, level, testId, seed) {
  const matchSubjects = SUBJECT_MATCH[subject];
  const diff = LEVEL_DIFF[level];
  const subjectPool = MOCK_QUESTIONS.filter(
    (q) => matchSubjects.some(
      (s) => q.subject.toLowerCase().includes(s.toLowerCase())
    )
  );
  let pool;
  if (level === "Hard") {
    const hard = subjectPool.filter((q) => q.difficulty === "hard");
    const medium = subjectPool.filter((q) => q.difficulty === "medium");
    const easy = subjectPool.filter((q) => q.difficulty === "easy");
    pool = [
      ...seededShuffle(hard, `${seed}h`).slice(0, 18),
      ...seededShuffle(medium, `${seed}m`).slice(0, 5),
      ...seededShuffle(easy, `${seed}e`).slice(0, 2)
    ];
  } else {
    pool = subjectPool.filter((q) => !q.difficulty || q.difficulty === diff);
  }
  if (pool.length < QUESTION_COUNT) {
    pool = subjectPool.length >= QUESTION_COUNT ? subjectPool : [...MOCK_QUESTIONS];
  }
  const shuffled = seededShuffle(pool, seed);
  let selected = shuffled.slice(0, QUESTION_COUNT);
  if (selected.length < QUESTION_COUNT) {
    const extra = seededShuffle(MOCK_QUESTIONS, `${seed}pad`);
    const needed = QUESTION_COUNT - selected.length;
    selected = [...selected, ...extra.slice(0, needed)];
  }
  return selected.map((q, i) => ({
    ...q,
    id: `${testId}-q${i + 1}`,
    questionNo: i + 1,
    testId
  }));
}
function SelectorPill({
  label,
  selected,
  onClick,
  color
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick,
      className: `px-3 py-1.5 rounded-full text-xs font-bold border transition-all duration-200 whitespace-nowrap ${selected ? color ? color : "bg-accent text-accent-foreground border-accent shadow-md" : "bg-muted/40 text-muted-foreground border-border hover:border-accent/50 hover:text-foreground"}`,
      children: label
    }
  );
}
const LEVEL_COLORS = {
  Easy: "bg-green-600 text-white border-green-600",
  Medium: "bg-amber-500 text-white border-amber-500",
  Hard: "bg-destructive text-destructive-foreground border-destructive"
};
const LEVEL_BADGES = {
  Easy: "bg-green-500/15 text-green-500 border-green-500/30",
  Medium: "bg-amber-500/15 text-amber-500 border-amber-500/30",
  Hard: "bg-destructive/15 text-destructive border-destructive/30"
};
const EXAM_BADGE_COLORS = {
  SSC: "bg-blue-700/20 text-blue-400 border-blue-600/30",
  Army: "bg-primary/20 text-primary border-primary/30",
  Police: "bg-violet-600/20 text-violet-400 border-violet-600/30",
  Railway: "bg-orange-600/20 text-orange-400 border-orange-600/30",
  MPPSC: "bg-teal-600/20 text-teal-400 border-teal-600/30"
};
function RecentTestCard({
  record,
  index,
  onRetake
}) {
  const dateStr = record.timestamp.slice(0, 8);
  const displayDate = `${dateStr.slice(0, 4)}-${dateStr.slice(4, 6)}-${dateStr.slice(6, 8)}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-border rounded-xl p-3 flex items-center gap-3 hover:border-accent/40 transition-smooth",
      "data-ocid": `exam_subject.recent_test.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 text-sm", children: "🎯" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-wrap mb-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-[10px] font-bold px-2 py-0.5 rounded-full border ${EXAM_BADGE_COLORS[record.examType]}`,
                children: record.examType
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold text-muted-foreground", children: record.subject }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-[10px] font-bold px-1.5 py-0.5 rounded-full border ${LEVEL_BADGES[record.level]}`,
                children: record.level
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground truncate", children: [
            record.questionCount,
            " Qs • ",
            displayDate
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            variant: "outline",
            className: "h-7 text-[10px] px-2.5 border-border shrink-0",
            onClick: () => onRetake(record),
            "data-ocid": `exam_subject.retake_button.${index}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-3 h-3 mr-1" }),
              "Retake"
            ]
          }
        )
      ]
    }
  );
}
function ExamSubjectTest() {
  const navigate = useNavigate();
  const [examType, setExamType] = reactExports.useState(null);
  const [subject, setSubject] = reactExports.useState(null);
  const [level, setLevel] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(false);
  const [history, setHistory] = reactExports.useState(
    () => loadHistory()
  );
  const previewTestId = reactExports.useMemo(() => {
    if (examType && subject && level) {
      return `${examType}_${subject}_${level}_${getTodayDateKey()}`;
    }
    return "—";
  }, [examType, subject, level]);
  const canStart = examType !== null && subject !== null && level !== null;
  function startTest(exam, sub, lvl) {
    setLoading(true);
    const testId = buildTestId(exam, sub, lvl);
    const seed = buildSeed(exam, sub, lvl);
    const questions = generateQuestions(sub, lvl, testId, seed);
    localStorage.setItem(
      `lda_exam_questions_${testId}`,
      JSON.stringify(questions)
    );
    const record = {
      testId,
      examType: exam,
      subject: sub,
      level: lvl,
      timestamp: nowTimestamp(),
      questionCount: questions.length
    };
    saveHistory(record);
    setHistory(loadHistory());
    void navigate({ to: "/tests/$testId/exam", params: { testId } });
  }
  function handleStart() {
    if (!examType || !subject || !level) return;
    startTest(examType, subject, level);
  }
  function handleRetake(r) {
    startTest(r.examType, r.subject, r.level);
  }
  const recentTests = history.slice(0, 5);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 py-7", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-5 h-5 text-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-accent uppercase tracking-wider", children: "Dynamic Test Generator" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl sm:text-3xl text-primary-foreground", children: "🎯 Exam + Subject Test" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-primary-foreground/70 mt-1", children: "अपना Exam और Subject चुनें — नये Questions हर रोज़" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LanguageToggle, {})
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-4 mt-4 flex-wrap", children: [
        { icon: BookOpen, text: "25 Questions" },
        { icon: Clock, text: "30 Minutes" },
        { icon: RefreshCw, text: "Daily Refresh" },
        { icon: Trophy, text: "All Exams" }
      ].map(({ icon: Icon, text }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "span",
        {
          className: "flex items-center gap-1.5 text-xs text-primary-foreground/70",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5 text-accent" }),
            text
          ]
        },
        text
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 py-6 space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-2xl p-4 space-y-3",
            "data-ocid": "exam_subject.exam_type_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "🏆" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold text-foreground", children: "Exam Type" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "परीक्षा चुनें" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: EXAM_TYPES.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectorPill,
                {
                  label: e,
                  selected: examType === e,
                  onClick: () => setExamType(e)
                },
                e
              )) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-2xl p-4 space-y-3",
            "data-ocid": "exam_subject.subject_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "📚" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold text-foreground", children: "Subject" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "विषय चुनें" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: SUBJECTS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectorPill,
                {
                  label: s,
                  selected: subject === s,
                  onClick: () => setSubject(s)
                },
                s
              )) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-2xl p-4 space-y-3",
            "data-ocid": "exam_subject.level_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "⚡" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold text-foreground", children: "Difficulty Level" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "कठिनाई स्तर चुनें" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: LEVELS.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectorPill,
                {
                  label: l,
                  selected: level === l,
                  onClick: () => setLevel(l),
                  color: level === l ? LEVEL_COLORS[l] : void 0
                },
                l
              )) }),
              level === "Hard" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground bg-muted/40 rounded-lg px-2 py-1.5 leading-relaxed", children: "💡 Hard = 70% कठिन + 20% मध्यम + 10% आसान questions" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-2xl p-4 space-y-3",
            "data-ocid": "exam_subject.test_id_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "🔑" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold text-foreground", children: "Test ID" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Auto-Generated" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/60 border border-border rounded-xl px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-mono text-[11px] text-accent font-semibold break-all leading-relaxed",
                  "data-ocid": "exam_subject.test_id_display",
                  children: previewTestId
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-3 h-3" }),
                "हर attempt पर नया ID बनता है"
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-accent/25 bg-accent/5 px-4 py-3 flex flex-wrap gap-4 items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-4 h-4 text-accent shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-accent", children: "Same variables, same day" }),
            " ",
            "= same 25 questions · अगले दिन नये questions auto-shuffle"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-accent/15 text-accent border-accent/30 font-bold text-[10px] shrink-0", children: "🔄 Daily Refresh" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border-2 border-accent/30 rounded-2xl p-5 space-y-4",
          "data-ocid": "exam_subject.start_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
              examType && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: `text-[11px] font-bold px-2.5 py-1 rounded-full border ${EXAM_BADGE_COLORS[examType]}`,
                  children: [
                    "🏆 ",
                    examType
                  ]
                }
              ),
              subject && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] font-bold px-2.5 py-1 rounded-full border bg-accent/15 text-accent border-accent/30", children: [
                "📚 ",
                subject
              ] }),
              level && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: `text-[11px] font-bold px-2.5 py-1 rounded-full border ${LEVEL_BADGES[level]}`,
                  children: [
                    "⚡ ",
                    level
                  ]
                }
              ),
              !examType && !subject && !level && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "ऊपर से Exam, Subject, और Level चुनें" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                className: "w-full h-12 font-bold text-sm gap-2 bg-accent hover:bg-accent/90 text-accent-foreground disabled:opacity-40 disabled:cursor-not-allowed",
                disabled: !canStart || loading,
                onClick: handleStart,
                "data-ocid": "exam_subject.start_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4" }),
                  loading ? "Questions Load हो रहे हैं..." : "🚀 Test शुरू करें — 25 Questions"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-4 text-[11px] text-muted-foreground flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
                "⏱ 30 मिनट"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3 h-3" }),
                "📝 25 Questions"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-3 h-3" }),
                "🔄 रोज़ नये Questions"
              ] })
            ] })
          ]
        }
      ),
      recentTests.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-ocid": "exam_subject.recent_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1 h-5 rounded-full bg-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground", children: "Recent Tests" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-semibold text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-full", children: [
            "Last ",
            recentTests.length
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: recentTests.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          RecentTestCard,
          {
            record: r,
            index: i + 1,
            onRetake: handleRetake
          },
          r.testId
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-sm text-foreground", children: "📖 Exam + Subject Test कैसे काम करता है?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: [
          "Exam, Subject, और Level चुनो — तुरंत 25 unique questions मिलेंगे",
          "Same variables + Same day = Same questions (सभी students को)",
          "अगले दिन automatically नये questions shuffle होते हैं",
          "Hard level में mix होता है: 70% Hard + 20% Medium + 10% Easy",
          "हर attempt का अलग Test ID होता है — track करना आसान"
        ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "li",
          {
            className: "flex items-start gap-2 text-xs text-muted-foreground",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent mt-0.5 shrink-0", children: "✓" }),
              item
            ]
          },
          item
        )) })
      ] })
    ] })
  ] });
}
export {
  ExamSubjectTest as default
};
