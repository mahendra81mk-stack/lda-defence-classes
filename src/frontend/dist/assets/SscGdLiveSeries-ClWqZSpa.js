import { j as jsxRuntimeExports, L as Link, r as reactExports } from "./index-D6SaW0W4.js";
import { L as Layout, M as MessageCircle, H as House } from "./Layout-BnHikjL_.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { c as WHATSAPP_NUMBER } from "./mock-DkOY7sHS.js";
import { C as ChevronDown } from "./chevron-down-D08dMRB4.js";
import { C as CircleCheck } from "./circle-check-CWyXfneZ.js";
import { B as BookOpen } from "./book-open-Cemyiik-.js";
import { C as ClipboardList } from "./clipboard-list-DA50lqA_.js";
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
const WA_LINK = `https://wa.me/91${WHATSAPP_NUMBER}`;
function useCountdownTimer(initialSeconds) {
  const [seconds, setSeconds] = reactExports.useState(initialSeconds);
  reactExports.useEffect(() => {
    const id = setInterval(() => {
      setSeconds((s2) => s2 <= 0 ? initialSeconds : s2 - 1);
    }, 1e3);
    return () => clearInterval(id);
  }, [initialSeconds]);
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}
function useCountUp(target, duration = 1800) {
  const [value, setValue] = reactExports.useState(0);
  const started = reactExports.useRef(false);
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const id = setInterval(() => {
            current += increment;
            if (current >= target) {
              setValue(target);
              clearInterval(id);
            } else {
              setValue(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);
  return { value, ref };
}
function McqCard({
  question,
  options,
  correctIndex,
  delay
}) {
  const [selected, setSelected] = reactExports.useState(null);
  const [showMark, setShowMark] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const t1 = setTimeout(() => setSelected(correctIndex), delay);
    const t2 = setTimeout(() => setShowMark(true), delay + 400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [correctIndex, delay]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border-2 border-border bg-card p-4 sm:p-5 shadow-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mb-4", children: question }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", children: options.map((opt, i) => {
      const isSelected = selected === i;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: `flex items-center gap-3 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all duration-300 ${isSelected ? "border-2 border-accent bg-accent/10 text-accent" : "border-border bg-muted/30 text-foreground"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border shrink-0 ${isSelected ? "bg-accent text-accent-foreground border-accent" : "border-border text-muted-foreground"}`,
                children: String.fromCharCode(65 + i)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 min-w-0", children: opt }),
            isSelected && showMark && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-xs font-bold text-green-400 animate-fade-in shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4" }),
              "+4"
            ] })
          ]
        },
        opt
      );
    }) })
  ] });
}
function LeaderRow({
  rank,
  name,
  pct,
  isYou,
  delay
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `flex items-center gap-3 px-4 py-2.5 rounded-xl border text-sm animate-fade-in ${isYou ? "border-accent bg-accent/10 text-accent font-bold" : "border-border bg-card text-foreground"}`,
      style: { animationDelay: `${delay}ms`, animationFillMode: "both" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: `w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${rank === 1 ? "bg-amber-400 text-black" : rank === 2 ? "bg-slate-400 text-white" : isYou ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"}`,
            children: [
              "#",
              rank
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 min-w-0", children: name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: `font-bold ${isYou ? "text-accent" : pct >= 90 ? "text-green-400" : "text-foreground"}`,
            children: [
              pct,
              "%"
            ]
          }
        )
      ]
    }
  );
}
function SscGdLiveSeries() {
  const timer = useCountdownTimer(59 * 60 + 47);
  const { value: scoreVal, ref: scoreRef } = useCountUp(87);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative min-h-screen flex flex-col items-center justify-center overflow-hidden text-center px-4 py-16",
        style: {
          background: "linear-gradient(160deg, #0a1f0a 0%, #1B5E20 40%, #000 100%)"
        },
        "data-ocid": "ssc-gd-hero",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 pointer-events-none",
              style: {
                background: "radial-gradient(ellipse 70% 50% at 50% 50%, oklch(0.45 0.2 145 / 0.18) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-6 animate-bounce-slow", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-20 h-20 rounded-full border-4 border-accent flex items-center justify-center text-4xl shadow-2xl",
                style: {
                  background: "radial-gradient(circle, #1B5E20 60%, #0a1f0a 100%)",
                  boxShadow: "0 0 0 8px oklch(0.75 0.25 80 / 0.15), 0 0 40px oklch(0.75 0.25 80 / 0.3)"
                },
                children: "🪖"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "absolute -top-1 -right-1 text-[10px] font-bold px-2 py-0.5 rounded-full border",
                style: {
                  background: "oklch(0.75 0.25 80)",
                  color: "#000",
                  borderColor: "oklch(0.75 0.25 80)"
                },
                children: "LIVE"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "h1",
            {
              className: "font-display font-black text-3xl sm:text-5xl md:text-6xl leading-tight mb-4 animate-fade-in",
              style: { color: "oklch(0.75 0.25 80)", animationDuration: "0.7s" },
              children: [
                "SSC GD 2026",
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: "Preparation" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-white/80 text-base sm:text-xl max-w-xl leading-relaxed mb-2 animate-slide-in",
              style: { animationDelay: "0.3s", animationFillMode: "both" },
              children: "Live Test Series"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-sm sm:text-base font-semibold mb-8 animate-slide-in",
              style: {
                color: "oklch(0.75 0.25 80)",
                animationDelay: "0.5s",
                animationFillMode: "both"
              },
              children: "Daily Practice  |  Real Exam Pattern  |  Instant Result & Rank"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col sm:flex-row gap-3 w-full max-w-sm sm:max-w-none sm:justify-center animate-fade-in",
              style: { animationDelay: "0.7s", animationFillMode: "both" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/tests", "data-ocid": "ssc-gd-join-now", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "lg",
                    className: "w-full sm:w-auto px-10 text-base font-bold shadow-xl hover:scale-105 transition-smooth",
                    style: {
                      background: "#1B5E20",
                      color: "oklch(0.75 0.25 80)",
                      border: "2px solid oklch(0.75 0.25 80)"
                    },
                    children: "Join Now — Free Mein"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: WA_LINK,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "data-ocid": "ssc-gd-watch-demo",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        size: "lg",
                        variant: "outline",
                        className: "w-full sm:w-auto px-10 text-base font-bold border-2 hover:scale-105 transition-smooth",
                        style: {
                          borderColor: "oklch(0.75 0.25 80)",
                          color: "oklch(0.75 0.25 80)",
                          background: "transparent"
                        },
                        children: "Watch Demo"
                      }
                    )
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-7 h-7 text-white/50" }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-12 px-4 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-black text-2xl sm:text-3xl text-center text-foreground mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.75 0.25 80)" }, children: "तैयारी शुरू करो" }),
        " | Start Your Preparation"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-muted-foreground text-sm mb-8", children: "Mahendra Sir ke saath — India's trusted Defence coach" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
          "data-ocid": "prep-cards",
          children: [
            {
              icon: "📚",
              hi: "रोज़ Practice करो",
              en: "Daily Practice",
              tag: "Har Din 20 Questions. Build your daily habit.",
              delay: "0.1s",
              border: "border-l-primary"
            },
            {
              icon: "🎯",
              hi: "Smart तरीके से पढ़ो",
              en: "Study Smart",
              tag: "Real exam pattern. Topic-wise practice.",
              delay: "0.3s",
              border: "border-l-accent"
            },
            {
              icon: "⏰",
              hi: "समय प्रबंधन करो",
              en: "Time Management",
              tag: "Timer-based tests. Score higher.",
              delay: "0.5s",
              border: "border-l-blue-500"
            }
          ].map((card) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `card-base border-l-4 ${card.border} animate-fade-in`,
              style: {
                animationDelay: card.delay,
                animationFillMode: "both"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: card.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base text-foreground mt-3", children: card.hi }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-sm font-semibold mt-0.5",
                    style: { color: "oklch(0.75 0.25 80)" },
                    children: card.en
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2 leading-relaxed", children: card.tag })
              ]
            },
            card.en
          ))
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "py-14 px-4 text-center relative overflow-hidden",
        style: { background: "#000" },
        "data-ocid": "exam-pressure",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 pointer-events-none",
              style: {
                background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(220,38,38,0.12) 0%, transparent 70%)",
                animation: "pulse 2s ease-in-out infinite"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-2xl sm:text-3xl text-white mb-2 relative z-10", children: "परीक्षा का दबाव महसूस करो" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-base sm:text-lg font-semibold mb-8 relative z-10",
              style: { color: "oklch(0.75 0.25 80)" },
              children: "Feel the Exam Pressure | Real Timer | Real Exam Pattern | Hinglish Questions"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "inline-block border-2 border-red-500 rounded-2xl px-10 py-8 relative z-10",
              style: {
                boxShadow: "0 0 30px rgba(239,68,68,0.4), 0 0 0 4px rgba(239,68,68,0.08)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold text-red-400 uppercase tracking-widest mb-2", children: "Time Remaining" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "font-mono font-black text-5xl sm:text-7xl md:text-8xl tabular-nums",
                    style: { color: "#ef4444" },
                    children: timer
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/50 mt-2", children: "SSC GD Full Mock Test" })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-muted/30 py-12 px-4 border-y border-border",
        "data-ocid": "mcq-preview",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-2xl sm:text-3xl text-center text-foreground mb-2", children: "Live MCQ Interface" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-center text-sm font-semibold mb-6",
              style: { color: "oklch(0.75 0.25 80)" },
              children: "असली परीक्षा की तरह | Just like the real exam"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              McqCard,
              {
                question: "Q1. Which is the capital of Rajasthan? / राजस्थान की राजधानी कौन सी है?",
                options: [
                  "Jaipur / जयपुर",
                  "Jodhpur / जोधपुर",
                  "Udaipur / उदयपुर",
                  "Kota / कोटा"
                ],
                correctIndex: 0,
                delay: 2e3
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              McqCard,
              {
                question: "Q2. Fill in the blank: The __ is the largest ocean. / रिक्त स्थान भरें: __ सबसे बड़ा महासागर है।",
                options: [
                  "Atlantic / अटलांटिक",
                  "Pacific / प्रशांत",
                  "Indian / हिन्द",
                  "Arctic / आर्कटिक"
                ],
                correctIndex: 1,
                delay: 4500
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex items-center justify-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-muted-foreground", children: "Score:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "font-display font-black text-2xl",
                style: { color: "oklch(0.75 0.25 80)" },
                children: "8 / 100"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-green-400 font-bold animate-fade-in", children: "+4 marks added!" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground mt-3", children: "हर सवाल के साथ आगे बढ़ो | Advance with every question" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-background py-12 px-4 border-b border-border",
        "data-ocid": "instant-results",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "font-display font-black text-2xl sm:text-3xl text-center mb-8",
              style: { color: "oklch(0.75 0.25 80)" },
              children: "तुरंत नतीजे | Instant Results & Rank"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-2xl border-2 p-6 sm:p-8 text-center mb-6 shadow-xl",
              style: {
                borderColor: "oklch(0.75 0.25 80)",
                background: "linear-gradient(135deg, #1B5E20 0%, #0a1f0a 100%)"
              },
              ref: scoreRef,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl mb-3 animate-bounce-slow", children: "🏆" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "font-display font-black text-6xl sm:text-7xl leading-none",
                    style: { color: "oklch(0.75 0.25 80)" },
                    children: [
                      scoreVal,
                      "%"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/70 text-sm mt-2", children: [
                  "Correct: ",
                  scoreVal,
                  " / 100"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-xs mt-1", children: "Time: 45:22" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm text-white", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-green-400" }),
                  "Test Completed Successfully"
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              LeaderRow,
              {
                rank: 1,
                name: "Rahul Singh",
                pct: 96,
                isYou: false,
                delay: 100
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              LeaderRow,
              {
                rank: 2,
                name: "Priya Sharma",
                pct: 91,
                isYou: false,
                delay: 250
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              LeaderRow,
              {
                rank: 47,
                name: "You / Aap 🎯",
                pct: 87,
                isYou: true,
                delay: 400
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground mt-4", children: "Instant rank after every test | SSC GD 2026" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-14 px-4 text-center border-b border-border",
        style: { background: "linear-gradient(160deg, #0a1f0a 0%, #000 100%)" },
        "data-ocid": "success-cta",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-6xl mb-4 animate-bounce-slow", children: "✅" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-2xl sm:text-4xl text-white mb-2", children: "हज़ारों Students ने सफल हुए" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-display font-black text-2xl sm:text-4xl mb-6",
              style: { color: "oklch(0.75 0.25 80)" },
              children: "Thousands Succeeded"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8",
              "data-ocid": "success-stats",
              children: [
                { val: "2.5L+", label: "Students" },
                { val: "94%", label: "Pass Rate" },
                { val: "500+", label: "Tests" },
                { val: "18", label: "Exams" }
              ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "rounded-xl border px-4 py-3 text-center",
                  style: {
                    borderColor: "oklch(0.75 0.25 80 / 0.4)",
                    background: "oklch(0.75 0.25 80 / 0.08)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "font-display font-black text-xl",
                        style: { color: "oklch(0.75 0.25 80)" },
                        children: s.val
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/60 mt-0.5", children: s.label })
                  ]
                },
                s.label
              ))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/tests",
                className: "w-full sm:w-auto",
                "data-ocid": "ssc-gd-final-join",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "lg",
                    className: "w-full sm:w-auto px-10 text-base font-bold hover:scale-105 transition-smooth shadow-2xl",
                    style: {
                      background: "#1B5E20",
                      color: "oklch(0.75 0.25 80)",
                      border: "2px solid oklch(0.75 0.25 80)"
                    },
                    children: "Join Now – Free Mein Shuru Karo"
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: WA_LINK,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "w-full sm:w-auto",
                "data-ocid": "ssc-gd-whatsapp-demo",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "lg",
                    variant: "outline",
                    className: "w-full sm:w-auto px-8 text-base font-bold border-2 hover:scale-105 transition-smooth",
                    style: {
                      borderColor: "#25D366",
                      color: "#25D366",
                      background: "transparent"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5 mr-2" }),
                      "Watch Demo on WhatsApp"
                    ]
                  }
                )
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-sm mt-6", children: "आज ही शुरू करो | Start Today – LDA Defence Classes" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-12 px-4 text-center",
        style: { background: "#1B5E20" },
        "data-ocid": "brand-end",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl mb-4", children: "🛡️" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-xl sm:text-3xl text-white mb-2 animate-fade-in", children: "LDA Defence Classes" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-display font-bold text-lg sm:text-2xl mb-1",
              style: { color: "oklch(0.75 0.25 80)" },
              children: "Start Your Preparation Today"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-sm mb-8", children: "By Mahendra Sir | Trusted by 2.5L+ Students" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-center gap-4 mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/",
                className: "flex items-center gap-1.5 text-sm text-white/80 hover:text-white transition-colors font-medium",
                "data-ocid": "brand-link-home",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "w-4 h-4" }),
                  " Home"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/courses",
                className: "flex items-center gap-1.5 text-sm text-white/80 hover:text-white transition-colors font-medium",
                "data-ocid": "brand-link-courses",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4" }),
                  " Courses"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/tests",
                className: "flex items-center gap-1.5 text-sm text-white/80 hover:text-white transition-colors font-medium",
                "data-ocid": "brand-link-tests",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-4 h-4" }),
                  " Tests"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: WA_LINK,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "inline-flex items-center gap-2 text-sm font-bold rounded-full px-5 py-2.5 transition-smooth hover:scale-105",
              style: { background: "#25D366", color: "#fff" },
              "data-ocid": "brand-whatsapp",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4 shrink-0" }),
                "Doubt? Chat on WhatsApp: ",
                WHATSAPP_NUMBER
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "a",
      {
        href: WA_LINK,
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": "Chat on WhatsApp",
        className: "fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2 rounded-full shadow-2xl hover:scale-110 transition-smooth",
        style: { background: "#25D366" },
        "data-ocid": "floating-whatsapp",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5 text-white shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline text-sm font-bold text-white", children: "Chat Now" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "absolute inset-0 rounded-full animate-pulse-ring",
              style: { background: "rgba(37,211,102,0.3)" }
            }
          )
        ]
      }
    )
  ] });
}
export {
  SscGdLiveSeries as default
};
