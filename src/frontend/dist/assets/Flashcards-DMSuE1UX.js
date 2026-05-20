import { r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-D6SaW0W4.js";
import { B as Badge } from "./badge-CtSi_8T9.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { h as MOCK_FLASHCARDS } from "./mock-DkOY7sHS.js";
import { B as BookOpen } from "./book-open-Cemyiik-.js";
import { A as ArrowLeft } from "./arrow-left-PtgXmc2C.js";
import { R as RotateCcw } from "./rotate-ccw-cvvAr5i5.js";
import { C as ChevronLeft } from "./chevron-left-CTYYmNXm.js";
import { C as ChevronRight } from "./chevron-right-BPIGttBl.js";
import "./index-B7OTdhg-.js";
import "./index-BbqZuTX2.js";
import "./createLucideIcon-CMLNKG8j.js";
const STORAGE_KEY = "lda_flashcards_progress";
function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
function saveProgress(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
const SUBJECTS = [
  "GK",
  "Vocabulary",
  "Science",
  "Current Affairs"
];
const SUBJECT_EMOJIS = {
  GK: "🌍",
  Vocabulary: "📚",
  Science: "🔬",
  "Current Affairs": "📰"
};
const DIFF_COLORS = {
  easy: "bg-green-100 text-green-800 border-green-200",
  medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  hard: "bg-red-100 text-red-800 border-red-200"
};
function FlashcardsPage() {
  const [subject, setSubject] = reactExports.useState("GK");
  const [diffFilter, setDiffFilter] = reactExports.useState("all");
  const [flipped, setFlipped] = reactExports.useState(false);
  const [currentIdx, setCurrentIdx] = reactExports.useState(0);
  const [progress, setProgress] = reactExports.useState(loadProgress);
  const [sessionCount, setSessionCount] = reactExports.useState(0);
  const filtered = MOCK_FLASHCARDS.filter(
    (c) => c.subject === subject && (diffFilter === "all" || c.difficulty === diffFilter)
  );
  const card = filtered[currentIdx] ?? filtered[0];
  const masteredCount = MOCK_FLASHCARDS.filter(
    (c) => progress[c.id] === "mastered"
  ).length;
  const goNext = reactExports.useCallback(() => {
    setFlipped(false);
    setTimeout(
      () => setCurrentIdx((i) => Math.min(i + 1, filtered.length - 1)),
      150
    );
  }, [filtered.length]);
  const goPrev = reactExports.useCallback(() => {
    setFlipped(false);
    setTimeout(() => setCurrentIdx((i) => Math.max(i - 1, 0)), 150);
  }, []);
  const prevSubjectRef = reactExports.useState(() => `${subject}-${diffFilter}`);
  if (prevSubjectRef[0] !== `${subject}-${diffFilter}`) {
    prevSubjectRef[1](`${subject}-${diffFilter}`);
    setCurrentIdx(0);
    setFlipped(false);
  }
  reactExports.useEffect(() => {
    document.title = "Flashcards — LDA Defence Classes";
  }, []);
  reactExports.useEffect(() => {
    function onKey(e) {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === " ") {
        e.preventDefault();
        setFlipped((f) => !f);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);
  function setCardProgress(p) {
    if (!card) return;
    const next = { ...progress, [card.id]: p };
    setProgress(next);
    saveProgress(next);
    setSessionCount((s) => s + 1);
    goNext();
  }
  if (!card) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background flex flex-col items-center justify-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-12 h-12 text-muted-foreground" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "इस category में कोई Flashcard नहीं है।" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: () => setDiffFilter("all"), children: "सभी दिखाएं" })
    ] });
  }
  const cardProgress = progress[card.id];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-card border-b border-border shadow-sm sticky top-0 z-40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 py-3 flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/",
              className: "p-1.5 rounded-lg hover:bg-muted transition-colors",
              "aria-label": "Back",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5 text-foreground" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-lg font-bold text-foreground leading-tight", children: "Flashcards" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Quick Revision — जल्दी याद करो" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => {
              setProgress({});
              saveProgress({});
              setSessionCount(0);
            },
            className: "p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground",
            "aria-label": "Reset progress",
            title: "Reset Progress",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-4 h-4" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-2xl mx-auto px-4 pb-0 flex gap-1 overflow-x-auto", children: SUBJECTS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setSubject(s),
          "data-ocid": `fc-subject-${s.toLowerCase().replace(" ", "-")}`,
          className: `px-3 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors flex items-center gap-1.5 ${subject === s ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: SUBJECT_EMOJIS[s] }),
            s
          ]
        },
        s
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 max-w-2xl mx-auto w-full px-4 py-4 flex flex-col gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", "data-ocid": "fc-stats-bar", children: [
        {
          label: "Total Cards",
          value: MOCK_FLASHCARDS.length,
          color: "text-foreground"
        },
        {
          label: "Mastered ✅",
          value: masteredCount,
          color: "text-green-600"
        },
        {
          label: "This Session",
          value: sessionCount,
          color: "text-primary"
        }
      ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-xl border border-border p-3 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-2xl font-display font-bold ${stat.color}`, children: stat.value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: stat.label })
          ]
        },
        stat.label
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 flex-wrap", children: [
        ["all", "easy", "medium", "hard"].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setDiffFilter(d),
            "data-ocid": `fc-diff-${d}`,
            className: `px-3 py-1.5 rounded-full text-xs font-medium border transition-colors capitalize ${diffFilter === d ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-muted-foreground hover:text-foreground"}`,
            children: d === "all" ? "All Levels" : d
          },
          d
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground self-center", children: [
          currentIdx + 1,
          " / ",
          filtered.length
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex-1 flex flex-col items-center justify-center",
          style: { perspective: "1200px" },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setFlipped((f) => !f),
              "data-ocid": "fc-card-flip",
              "aria-label": flipped ? "Show question" : "Show answer",
              className: "w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl",
              style: { minHeight: 280 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "relative w-full",
                  style: {
                    minHeight: 280,
                    transformStyle: "preserve-3d",
                    transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
                    transition: "transform 0.45s cubic-bezier(0.4,0,0.2,1)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "absolute inset-0 rounded-2xl bg-card border-2 border-border shadow-md flex flex-col items-center justify-center p-6 text-center",
                        style: { backfaceVisibility: "hidden" },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: `text-xs font-medium px-2.5 py-1 rounded-full border mb-4 ${DIFF_COLORS[card.difficulty]}`,
                              children: card.difficulty.toUpperCase()
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg font-semibold text-foreground leading-relaxed mb-4", children: card.question }),
                          cardProgress && /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Badge,
                            {
                              variant: "outline",
                              className: `text-xs ${cardProgress === "mastered" ? "text-green-600 border-green-200" : cardProgress === "ok" ? "text-yellow-600 border-yellow-200" : "text-red-500 border-red-200"}`,
                              children: cardProgress === "mastered" ? "✅ Mastered" : cardProgress === "ok" ? "👍 OK" : "🔁 Learning"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-4 flex items-center gap-1", children: "Click या Space दबाएं उत्तर देखने के लिए" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "absolute inset-0 rounded-2xl bg-primary/5 border-2 border-primary/30 shadow-md flex flex-col items-center justify-center p-6 text-center",
                        style: {
                          backfaceVisibility: "hidden",
                          transform: "rotateY(180deg)"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary font-medium mb-3 uppercase tracking-wide", children: "✓ उत्तर / Answer" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-base font-semibold text-foreground leading-relaxed", children: card.answer })
                        ]
                      }
                    )
                  ]
                }
              )
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3 pb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setCardProgress("learning"),
            "data-ocid": "fc-btn-learning",
            className: "flex flex-col items-center gap-1 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 transition-colors text-sm font-medium",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "🔁" }),
              "दोबारा दिखाओ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-normal opacity-70", children: "Learning" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setCardProgress("ok"),
            "data-ocid": "fc-btn-ok",
            className: "flex flex-col items-center gap-1 py-3 rounded-xl bg-yellow-50 border border-yellow-200 text-yellow-700 hover:bg-yellow-100 transition-colors text-sm font-medium",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "👍" }),
              "ठीक है",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-normal opacity-70", children: "OK" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setCardProgress("mastered"),
            "data-ocid": "fc-btn-mastered",
            className: "flex flex-col items-center gap-1 py-3 rounded-xl bg-green-50 border border-green-200 text-green-700 hover:bg-green-100 transition-colors text-sm font-medium",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "✅" }),
              "याद हो गया",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-normal opacity-70", children: "Mastered" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: goPrev,
            disabled: currentIdx === 0,
            "data-ocid": "fc-nav-prev",
            className: "gap-1.5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
              " Previous"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          SUBJECT_EMOJIS[subject],
          " ",
          subject
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: goNext,
            disabled: currentIdx >= filtered.length - 1,
            "data-ocid": "fc-nav-next",
            className: "gap-1.5",
            children: [
              "Next ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
            ]
          }
        )
      ] })
    ] })
  ] });
}
export {
  FlashcardsPage as default
};
