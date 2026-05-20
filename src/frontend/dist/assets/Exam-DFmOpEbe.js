import { b as useParams, d as useLanguage, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-D6SaW0W4.js";
import { L as LanguageToggle } from "./LanguageToggle-BtlT0nJn.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-HHlAP3Wh.js";
import { d as MOCK_QUESTIONS, a as MOCK_TEST_SERIES } from "./mock-DkOY7sHS.js";
import { C as Clock } from "./clock-USMx3tso.js";
import { c as createLucideIcon } from "./createLucideIcon-CMLNKG8j.js";
import { S as Star } from "./star-BG-dzhit.js";
import { C as ChevronLeft } from "./chevron-left-CTYYmNXm.js";
import { C as ChevronRight } from "./chevron-right-BPIGttBl.js";
import { X } from "./x-BWxp86Sn.js";
import { A as Award } from "./award-BRQYct9B.js";
import { R as RotateCcw } from "./rotate-ccw-cvvAr5i5.js";
import "./index-B7OTdhg-.js";
import "./index-BbqZuTX2.js";
import "./index-DCHnf1ki.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z", key: "i9b6wo" }],
  ["line", { x1: "4", x2: "4", y1: "22", y2: "15", key: "1cm3nv" }]
];
const Flag = createLucideIcon("flag", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M8 3H5a2 2 0 0 0-2 2v3", key: "1dcmit" }],
  ["path", { d: "M21 8V5a2 2 0 0 0-2-2h-3", key: "1e4gt3" }],
  ["path", { d: "M3 16v3a2 2 0 0 0 2 2h3", key: "wsl5sc" }],
  ["path", { d: "M16 21h3a2 2 0 0 0 2-2v-3", key: "18trek" }]
];
const Maximize = createLucideIcon("maximize", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M8 3v3a2 2 0 0 1-2 2H3", key: "hohbtr" }],
  ["path", { d: "M21 8h-3a2 2 0 0 1-2-2V3", key: "5jw1f3" }],
  ["path", { d: "M3 16h3a2 2 0 0 1 2 2v3", key: "198tvr" }],
  ["path", { d: "M16 21v-3a2 2 0 0 1 2-2h3", key: "ph8mxp" }]
];
const Minimize = createLucideIcon("minimize", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5", key: "1uzm8b" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const SquareCheckBig = createLucideIcon("square-check-big", __iconNode);
const PALETTE_CLASSES = {
  unvisited: "palette-unvisited",
  unanswered: "palette-unanswered",
  answered: "palette-answered",
  marked: "palette-marked"
};
const LEGEND = [
  { status: "answered", label: "Answered", bg: "bg-green-500" },
  { status: "unanswered", label: "Not Answered", bg: "bg-red-500" },
  { status: "marked", label: "Marked", bg: "bg-yellow-500" },
  { status: "unvisited", label: "Not Visited", bg: "bg-muted-foreground/40" }
];
function playBeep() {
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "square";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(1e-3, ctx.currentTime + 1.2);
    osc.start();
    osc.stop(ctx.currentTime + 1.2);
  } catch {
  }
}
function formatTime(secs) {
  const h = Math.floor(secs / 3600);
  const m = Math.floor(secs % 3600 / 60);
  const s = secs % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(s).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}
function getStorageKey(testId) {
  return `lda_exam_${testId}`;
}
function getBookmarkKey(testId) {
  return `lda_bookmarks_${testId}`;
}
function loadBookmarks(testId) {
  try {
    const raw = localStorage.getItem(getBookmarkKey(testId));
    if (!raw) return /* @__PURE__ */ new Set();
    const arr = JSON.parse(raw);
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return /* @__PURE__ */ new Set();
  }
}
function saveBookmarks(testId, bookmarks) {
  localStorage.setItem(getBookmarkKey(testId), JSON.stringify([...bookmarks]));
}
function ResultScreen({
  test,
  result,
  answers,
  questions,
  language,
  onRetake
}) {
  const [showReview, setShowReview] = reactExports.useState(false);
  const rank = Math.max(
    1,
    Math.round(test.totalAttempts * (1 - result.score / 100) * 0.3)
  );
  const unanswered = result.total - result.correct - result.wrong;
  const pct = result.score;
  const passMark = 40;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border px-4 py-3 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: "/assets/images/lda-logo.png",
            alt: "LDA Defence Classes",
            className: "h-8 w-auto object-contain"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-sm text-foreground", children: "LDA Defence Classes" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/tests",
          className: "text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" }),
            " Close"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 py-8 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-base overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary px-6 py-5 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/70 text-sm mb-1", children: test.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative inline-flex items-center justify-center w-28 h-28 mx-auto my-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "svg",
              {
                className: "w-28 h-28 -rotate-90",
                viewBox: "0 0 100 100",
                role: "img",
                "aria-label": `Score ${pct}%`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("title", { children: [
                    "Score ",
                    pct,
                    "%"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "circle",
                    {
                      cx: "50",
                      cy: "50",
                      r: "44",
                      fill: "none",
                      stroke: "rgba(255,255,255,0.15)",
                      strokeWidth: "8"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "circle",
                    {
                      cx: "50",
                      cy: "50",
                      r: "44",
                      fill: "none",
                      stroke: pct >= passMark ? "#22c55e" : "#ef4444",
                      strokeWidth: "8",
                      strokeDasharray: `${2 * Math.PI * 44}`,
                      strokeDashoffset: `${2 * Math.PI * 44 * (1 - pct / 100)}`,
                      strokeLinecap: "round",
                      style: { transition: "stroke-dashoffset 1s ease" }
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-3xl text-primary-foreground leading-none", children: [
                pct,
                "%"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-primary-foreground/60 mt-0.5", children: "Score" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: `font-bold text-lg ${pct >= passMark ? "text-green-300" : "text-red-300"}`,
              children: pct >= passMark ? "🎉 Congratulations!" : "💪 Keep Practising!"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 grid grid-cols-3 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center p-3 bg-green-900/30 border border-green-800 rounded-lg", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-green-400", children: result.correct }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-green-500 font-medium", children: "Correct" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center p-3 bg-red-900/30 border border-red-800 rounded-lg", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-red-400", children: result.wrong }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-red-500 font-medium", children: "Wrong" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center p-3 bg-muted border border-border rounded-lg", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-muted-foreground", children: unanswered }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: "Skipped" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-base p-4 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-8 h-8 text-accent shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-lg text-foreground", children: [
              "#",
              rank
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Est. Rank" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-base p-4 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-8 h-8 text-primary shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-lg text-foreground", children: [
              test.durationMinutes,
              " min"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Allotted Time" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-base overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setShowReview((v) => !v),
            className: "w-full flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors",
            "data-ocid": "toggle-review",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm text-foreground", children: "Review Answers" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ChevronRight,
                {
                  className: `w-4 h-4 text-muted-foreground transition-transform ${showReview ? "rotate-90" : ""}`
                }
              )
            ]
          }
        ),
        showReview && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border divide-y divide-border", children: questions.map((q, i) => {
          const userAns = answers[i];
          const isCorrect = userAns === q.correctOptionId;
          const isWrong = userAns && !isCorrect;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: `text-xs font-bold px-2 py-0.5 rounded shrink-0 ${!userAns ? "bg-muted text-muted-foreground" : isCorrect ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`,
                  children: [
                    "Q",
                    i + 1
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: language === "hindi" && q.textHindi ? q.textHindi : q.text })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-8 space-y-1", children: [
              q.options.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `flex items-center gap-2 text-xs px-2 py-1 rounded ${opt.id === q.correctOptionId ? "bg-green-100 dark:bg-green-950/40 text-green-700 dark:text-green-400 font-medium" : isWrong && opt.id === userAns ? "bg-red-100 dark:bg-red-950/40 text-red-600 dark:text-red-400" : "text-muted-foreground"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold uppercase w-4 shrink-0", children: [
                      opt.id,
                      "."
                    ] }),
                    language === "hindi" && opt.textHindi ? opt.textHindi : opt.text,
                    opt.id === q.correctOptionId && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-[10px] font-bold text-green-600", children: "✓ CORRECT" }),
                    isWrong && opt.id === userAns && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-[10px] font-bold text-red-500", children: "✗ YOUR ANS" })
                  ]
                },
                opt.id
              )),
              (q.explanation || q.explanationHindi) && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground italic mt-1.5 pl-2 border-l-2 border-primary/30", children: [
                "💡",
                " ",
                language === "hindi" && q.explanationHindi ? q.explanationHindi : q.explanation
              ] })
            ] })
          ] }, q.id);
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 pb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            onClick: onRetake,
            className: "w-full btn-primary h-11",
            "data-ocid": "retake-exam-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-4 h-4 mr-2" }),
              "Take Again"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/tests", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            className: "w-full btn-outline h-11",
            "data-ocid": "back-to-tests-btn",
            children: "Back to Tests"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/results", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            className: "w-full btn-outline h-11",
            "data-ocid": "view-leaderboard-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-4 h-4 mr-2" }),
              "View Leaderboard"
            ]
          }
        ) })
      ] })
    ] }) })
  ] });
}
function Exam() {
  const { testId } = useParams({ from: "/tests/$testId/exam" });
  const { language } = useLanguage();
  const isAITest = testId.startsWith("ai-");
  const isDailyTest = testId.startsWith("daily-test-");
  const questions = (() => {
    if (isAITest) {
      try {
        const raw = localStorage.getItem(`ai_questions_${testId}`);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch {
      }
    }
    if (isDailyTest) {
      try {
        const raw = localStorage.getItem(`lda_exam_questions_${testId}`);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch {
      }
    }
    return MOCK_QUESTIONS.length >= 10 ? MOCK_QUESTIONS : [...MOCK_QUESTIONS, ...MOCK_QUESTIONS].slice(0, 10);
  })();
  const test = (() => {
    if (isAITest) {
      return {
        id: testId,
        title: "AI Generated Test",
        subtitle: "Powered by AI",
        category: "defence",
        totalQuestions: questions.length,
        durationMinutes: Math.ceil(questions.length * 1.5),
        price: 0,
        isFree: true,
        thumbnail: "",
        examYear: "2026",
        totalAttempts: 1e3,
        difficulty: "medium"
      };
    }
    if (isDailyTest) {
      const dateKey = testId.replace("daily-test-", "");
      return {
        id: testId,
        title: `AI Daily Test — ${dateKey}`,
        subtitle: "Maths · Reasoning · GK · Science · English | By Mahendra Sir",
        category: "daily",
        totalQuestions: questions.length,
        durationMinutes: 20,
        price: 0,
        isFree: true,
        thumbnail: "",
        examYear: "2026",
        totalAttempts: 5e3,
        difficulty: "medium"
      };
    }
    return MOCK_TEST_SERIES.find((t) => t.id === testId) ?? MOCK_TEST_SERIES[0];
  })();
  const storageKey = getStorageKey(test.id);
  const loadSaved = reactExports.useCallback(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }, [storageKey]);
  const saved = loadSaved();
  const [current, setCurrent] = reactExports.useState((saved == null ? void 0 : saved.current) ?? 0);
  const [answers, setAnswers] = reactExports.useState(
    (saved == null ? void 0 : saved.answers) ?? {}
  );
  const [statuses, setStatuses] = reactExports.useState(
    () => {
      if (saved == null ? void 0 : saved.statuses) return saved.statuses;
      const init = {};
      questions.forEach((_, i) => {
        init[i] = "unvisited";
      });
      return init;
    }
  );
  const [timeLeft, setTimeLeft] = reactExports.useState(
    (saved == null ? void 0 : saved.timeLeft) ?? test.durationMinutes * 60
  );
  const [submitted, setSubmitted] = reactExports.useState(false);
  const [showSubmitDialog, setShowSubmitDialog] = reactExports.useState(false);
  const [isFullscreen, setIsFullscreen] = reactExports.useState(false);
  const [result, setResult] = reactExports.useState(null);
  const [bookmarks, setBookmarks] = reactExports.useState(
    () => loadBookmarks(test.id)
  );
  const toggleBookmark = reactExports.useCallback(
    (questionId) => {
      setBookmarks((prev) => {
        const next = new Set(prev);
        if (next.has(questionId)) {
          next.delete(questionId);
        } else {
          next.add(questionId);
        }
        saveBookmarks(test.id, next);
        return next;
      });
    },
    [test.id]
  );
  const beepedRef = reactExports.useRef(false);
  const containerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (submitted) return;
    localStorage.setItem(
      storageKey,
      JSON.stringify({ current, answers, statuses, timeLeft })
    );
  }, [current, answers, statuses, timeLeft, submitted, storageKey]);
  const handleSubmit = reactExports.useCallback(() => {
    let correct = 0;
    let wrong = 0;
    questions.forEach((q2, i) => {
      const ans = answers[i];
      if (!ans) return;
      if (ans === q2.correctOptionId) correct++;
      else wrong++;
    });
    const raw = (correct - wrong * 0.25) / questions.length;
    const score = Math.max(0, Math.round(raw * 100));
    setResult({ score, correct, wrong, total: questions.length });
    setSubmitted(true);
    setShowSubmitDialog(false);
    localStorage.removeItem(storageKey);
    if (isDailyTest) {
      const dateKey = testId.replace("daily-test-", "");
      localStorage.setItem(
        `lda_daily_test_${dateKey}`,
        JSON.stringify({
          score: correct,
          total: questions.length,
          completedAt: (/* @__PURE__ */ new Date()).toISOString()
        })
      );
    }
  }, [answers, questions, storageKey, isDailyTest, testId]);
  reactExports.useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer);
          if (!beepedRef.current) {
            beepedRef.current = true;
            playBeep();
          }
          handleSubmit();
          return 0;
        }
        if (t === 301 && !beepedRef.current) {
          playBeep();
        }
        return t - 1;
      });
    }, 1e3);
    return () => clearInterval(timer);
  }, [submitted, handleSubmit]);
  reactExports.useEffect(() => {
    const onChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);
  const toggleFullscreen = () => {
    var _a;
    if (!document.fullscreenElement) {
      (_a = containerRef.current) == null ? void 0 : _a.requestFullscreen().catch(() => {
      });
    } else {
      document.exitFullscreen().catch(() => {
      });
    }
  };
  const markVisited = reactExports.useCallback((idx) => {
    setStatuses((prev) => ({
      ...prev,
      [idx]: prev[idx] === "unvisited" ? "unanswered" : prev[idx]
    }));
  }, []);
  const goTo = (idx) => {
    markVisited(idx);
    setCurrent(idx);
  };
  const handleAnswer = (optionId) => {
    setAnswers((prev) => ({ ...prev, [current]: optionId }));
    setStatuses((prev) => ({ ...prev, [current]: "answered" }));
  };
  const handleMark = () => {
    setStatuses((prev) => ({ ...prev, [current]: "marked" }));
    if (current < questions.length - 1) goTo(current + 1);
  };
  const handleClear = () => {
    setAnswers((prev) => {
      const n = { ...prev };
      delete n[current];
      return n;
    });
    setStatuses((prev) => ({ ...prev, [current]: "unanswered" }));
  };
  const handleSaveNext = () => {
    if (answers[current]) {
      setStatuses((p) => ({ ...p, [current]: "answered" }));
    }
    if (current < questions.length - 1) goTo(current + 1);
  };
  const handleRetake = () => {
    const init = {};
    questions.forEach((_, i) => {
      init[i] = "unvisited";
    });
    setCurrent(0);
    setAnswers({});
    setStatuses(init);
    setTimeLeft(test.durationMinutes * 60);
    setSubmitted(false);
    setResult(null);
    beepedRef.current = false;
  };
  const isUrgent = timeLeft <= 300;
  const q = questions[current];
  const isBookmarked = bookmarks.has(q.id);
  const qText = language === "hindi" && q.textHindi ? q.textHindi : q.text;
  const getOptText = (opt) => language === "hindi" && opt.textHindi ? opt.textHindi : opt.text;
  const answeredCount = Object.values(statuses).filter(
    (s) => s === "answered"
  ).length;
  const markedCount = Object.values(statuses).filter(
    (s) => s === "marked"
  ).length;
  const unansweredCount = Object.values(statuses).filter(
    (s) => s === "unanswered"
  ).length;
  if (submitted && result) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      ResultScreen,
      {
        test,
        result,
        answers,
        questions,
        language,
        onRetake: handleRetake
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref: containerRef,
      className: "min-h-screen flex flex-col bg-background",
      "data-ocid": "exam-container",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-0 z-40 bg-card border-b border-border shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-3 sm:px-4 h-13 min-h-[3.25rem] flex items-center gap-2 sm:gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/tests", className: "flex items-center gap-1.5 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/images/lda-logo.png",
                  alt: "LDA Defence Classes",
                  className: "h-8 w-auto object-contain"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline font-display font-bold text-sm text-foreground", children: "LDA Defence" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline text-border", children: "|" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-xs font-medium text-muted-foreground truncate min-w-0", children: test.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `timer-badge shrink-0 font-mono ${isUrgent ? "bg-destructive/20 text-destructive border border-destructive/30 animate-pulse" : "bg-primary/10 text-primary border border-primary/20"}`,
                "data-ocid": "exam-timer",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tabular-nums tracking-tight", children: formatTime(timeLeft) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LanguageToggle, { size: "sm" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: toggleFullscreen,
                className: "p-1.5 rounded hover:bg-muted transition-colors text-muted-foreground hover:text-foreground",
                "aria-label": "Toggle fullscreen",
                "data-ocid": "fullscreen-btn",
                children: isFullscreen ? /* @__PURE__ */ jsxRuntimeExports.jsx(Minimize, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Maximize, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                size: "sm",
                className: "btn-primary h-8 text-xs px-3 shrink-0",
                onClick: () => setShowSubmitDialog(true),
                "data-ocid": "submit-exam-btn",
                children: "Submit"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-0.5 bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-full bg-primary transition-all duration-500",
              style: { width: `${(current + 1) / questions.length * 100}%` }
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col lg:flex-row max-w-7xl mx-auto w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col p-4 min-w-0 lg:max-h-[calc(100vh-3.5rem)] lg:overflow-y-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3 gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-primary-foreground bg-primary px-2 py-0.5 rounded", children: q.subject }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-medium", children: [
                  "Q ",
                  current + 1,
                  " / ",
                  questions.length
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted-foreground shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-green-600 font-semibold", children: [
                  "+",
                  q.marks
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-0.5", children: "/" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-red-500 font-semibold", children: [
                  "-",
                  q.negativeMarks
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-card border border-border rounded-xl p-4 sm:p-5 mb-4 shadow-sm relative transition-all duration-200",
                style: isBookmarked ? { borderLeftWidth: "2px", borderLeftColor: "#D4AF37" } : {},
                "data-ocid": "question-card",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => toggleBookmark(q.id),
                      className: "absolute top-3 right-3 p-1.5 rounded-md transition-smooth hover:bg-muted",
                      "aria-label": isBookmarked ? "Remove bookmark" : "Bookmark question",
                      "data-ocid": "bookmark-btn",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Star,
                        {
                          className: "w-4 h-4 transition-all duration-150",
                          style: isBookmarked ? { fill: "#D4AF37", stroke: "#D4AF37" } : { fill: "none", stroke: "currentColor" }
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm sm:text-base font-semibold text-foreground leading-relaxed pr-8", children: qText })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5 flex-1", "data-ocid": "question-options", children: q.options.map((opt) => {
              const selected = answers[current] === opt.id;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => handleAnswer(opt.id),
                  className: `w-full text-left flex items-start gap-3 p-3.5 rounded-xl border-2 transition-all duration-150 ${selected ? "bg-blue-50 dark:bg-blue-950/40 border-blue-500 shadow-sm" : "bg-card border-border hover:border-blue-300 hover:bg-blue-50/30 dark:hover:bg-blue-950/20"}`,
                  "data-ocid": `option-${opt.id}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold shrink-0 transition-all ${selected ? "bg-blue-500 border-blue-500 text-white" : "border-border text-muted-foreground bg-muted"}`,
                        children: opt.id.toUpperCase()
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `text-sm leading-relaxed min-w-0 pt-0.5 ${selected ? "text-blue-700 dark:text-blue-300 font-medium" : "text-foreground"}`,
                        children: getOptText(opt)
                      }
                    )
                  ]
                },
                opt.id
              );
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 mt-5 pt-4 border-t border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  onClick: () => current > 0 && goTo(current - 1),
                  disabled: current === 0,
                  className: "h-9 text-xs gap-1 px-3",
                  "data-ocid": "prev-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-3.5 h-3.5" }),
                    "Previous"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  onClick: handleClear,
                  className: "h-9 text-xs px-3",
                  "data-ocid": "clear-btn",
                  children: "Clear"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  onClick: handleMark,
                  className: "h-9 text-xs gap-1 px-3 border-yellow-400 text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-950/30",
                  "data-ocid": "mark-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Flag, { className: "w-3.5 h-3.5" }),
                    "Mark & Next"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  size: "sm",
                  onClick: handleSaveNext,
                  className: "h-9 text-xs gap-1 px-4 btn-primary ml-auto",
                  "data-ocid": "save-next-btn",
                  children: [
                    "Save & Next ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5" })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "aside",
            {
              className: "lg:w-72 xl:w-80 bg-card border-t lg:border-t-0 lg:border-l border-border flex flex-col",
              "data-ocid": "question-palette",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex-1 lg:max-h-[calc(100vh-3.5rem)] lg:overflow-y-auto", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm text-foreground mb-3", children: "Question Palette" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-1.5 mb-4", children: LEGEND.map(({ status, label, bg }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `w-5 h-5 rounded-md flex items-center justify-center text-[9px] font-bold text-white ${bg}`,
                      children: "1"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground", children: label })
                ] }, status)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3 text-[11px]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-green-600 font-semibold", children: [
                    answeredCount,
                    " ✓"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-red-500 font-semibold", children: [
                    unansweredCount,
                    " ✗"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-yellow-500 font-semibold", children: [
                    markedCount,
                    " ⚑"
                  ] }),
                  bookmarks.size > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", style: { color: "#D4AF37" }, children: [
                    bookmarks.size,
                    " ★"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "grid gap-1.5",
                    style: {
                      gridTemplateColumns: "repeat(auto-fill, minmax(2.2rem, 1fr))"
                    },
                    children: questions.map((q2, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => goTo(idx),
                        className: `palette-item ${PALETTE_CLASSES[statuses[idx] ?? "unvisited"]} ${idx === current ? "ring-2 ring-primary ring-offset-1 scale-110 z-10" : ""}`,
                        style: bookmarks.has(q2.id) ? { outline: "1.5px solid #D4AF37", outlineOffset: "1px" } : {},
                        "data-ocid": `palette-q-${idx + 1}`,
                        title: `Question ${idx + 1}${bookmarks.has(q2.id) ? " (Bookmarked)" : ""}`,
                        children: idx + 1
                      },
                      q2.id
                    ))
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    className: "w-full btn-primary mt-5 h-10 text-sm",
                    onClick: () => setShowSubmitDialog(true),
                    "data-ocid": "submit-from-palette",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { className: "w-4 h-4 mr-2" }),
                      "Submit Test"
                    ]
                  }
                )
              ] })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showSubmitDialog, onOpenChange: setShowSubmitDialog, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { className: "w-5 h-5 text-primary" }),
            "Submit Exam?"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Review your progress before submitting:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center p-3 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-200 dark:border-green-800", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-xl text-green-700 dark:text-green-400", children: answeredCount }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-green-600 font-medium", children: "Answered" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center p-3 bg-red-50 dark:bg-red-950/30 rounded-lg border border-red-200 dark:border-red-800", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-xl text-red-600 dark:text-red-400", children: unansweredCount }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-red-600 font-medium", children: "Unattempted" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center p-3 bg-yellow-50 dark:bg-yellow-950/30 rounded-lg border border-yellow-200 dark:border-yellow-800", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-xl text-yellow-600 dark:text-yellow-400", children: markedCount }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-yellow-600 font-medium", children: "Marked" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground bg-muted rounded-lg p-2.5", children: "⚠️ Negative marking applies: -0.25 per wrong answer. Unattempted = no penalty." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "flex gap-2 sm:flex-row", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: () => setShowSubmitDialog(false),
                className: "flex-1",
                "data-ocid": "cancel-submit-btn",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                className: "btn-primary flex-1",
                onClick: handleSubmit,
                "data-ocid": "confirm-submit-btn",
                children: "Submit Now"
              }
            )
          ] })
        ] }) })
      ]
    }
  );
}
export {
  Exam as default
};
