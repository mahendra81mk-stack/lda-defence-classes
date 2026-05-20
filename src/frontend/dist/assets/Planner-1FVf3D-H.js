import { r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-D6SaW0W4.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { A as ArrowLeft } from "./arrow-left-PtgXmc2C.js";
import { c as createLucideIcon } from "./createLucideIcon-CMLNKG8j.js";
import { Z as Zap } from "./zap-ByMZV-On.js";
import { C as Calendar } from "./calendar-CbyFEwtw.js";
import { T as Trash2 } from "./trash-2-ClvZ_ct6.js";
import { P as Plus } from "./plus-CYJdwjQN.js";
import "./index-B7OTdhg-.js";
import "./index-BbqZuTX2.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "14sxne" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16", key: "1hlbsb" }],
  ["path", { d: "M16 16h5v5", key: "ccwih5" }]
];
const RefreshCcw = createLucideIcon("refresh-ccw", __iconNode);
const STORAGE_KEY = "lda_study_timetable";
const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAY_HINDI = [
  "सोमवार",
  "मंगलवार",
  "बुधवार",
  "गुरुवार",
  "शुक्रवार",
  "शनिवार",
  "रविवार"
];
const SUBJECTS = [
  "Army GD",
  "SSC GD",
  "Maths",
  "GK",
  "English",
  "Science",
  "Rest/Break"
];
const SUBJECT_COLORS = {
  "Army GD": {
    bg: "bg-emerald-100",
    text: "text-emerald-800",
    border: "border-emerald-300"
  },
  "SSC GD": {
    bg: "bg-blue-100",
    text: "text-blue-800",
    border: "border-blue-300"
  },
  Maths: {
    bg: "bg-orange-100",
    text: "text-orange-800",
    border: "border-orange-300"
  },
  GK: {
    bg: "bg-yellow-100",
    text: "text-yellow-800",
    border: "border-yellow-300"
  },
  English: {
    bg: "bg-purple-100",
    text: "text-purple-800",
    border: "border-purple-300"
  },
  Science: { bg: "bg-red-100", text: "text-red-800", border: "border-red-300" },
  "Rest/Break": {
    bg: "bg-muted",
    text: "text-muted-foreground",
    border: "border-border"
  }
};
const SUBJECT_ICONS = {
  "Army GD": "🪖",
  "SSC GD": "🛡️",
  Maths: "📐",
  GK: "🌍",
  English: "📝",
  Science: "🔬",
  "Rest/Break": "☕"
};
const HOURS = Array.from({ length: 17 }, (_, i) => i + 6);
function autoSessions() {
  const plan = [
    { day: 0, sub: "Army GD", start: 6, end: 8 },
    { day: 0, sub: "Maths", start: 9, end: 11 },
    { day: 0, sub: "Rest/Break", start: 13, end: 14 },
    { day: 1, sub: "SSC GD", start: 7, end: 9 },
    { day: 1, sub: "GK", start: 10, end: 12 },
    { day: 2, sub: "English", start: 6, end: 8 },
    { day: 2, sub: "Science", start: 9, end: 11 },
    { day: 3, sub: "Maths", start: 8, end: 10 },
    { day: 3, sub: "Army GD", start: 11, end: 13 },
    { day: 3, sub: "Rest/Break", start: 14, end: 15 },
    { day: 4, sub: "GK", start: 7, end: 9 },
    { day: 4, sub: "SSC GD", start: 10, end: 12 },
    { day: 5, sub: "Science", start: 6, end: 8 },
    { day: 5, sub: "English", start: 9, end: 11 },
    { day: 6, sub: "Rest/Break", start: 9, end: 11 },
    { day: 6, sub: "Army GD", start: 15, end: 17 }
  ];
  return plan.map((p, i) => ({
    id: `auto-${i}`,
    subject: p.sub,
    day: p.day,
    startHour: p.start,
    endHour: p.end,
    completed: false
  }));
}
function loadSessions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function saveSessions(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
function formatHour(h) {
  if (h === 12) return "12 PM";
  if (h < 12) return `${h} AM`;
  return `${h - 12} PM`;
}
function AddModal({ day, startHour, onClose, onAdd }) {
  const [subject, setSubject] = reactExports.useState("Army GD");
  const [start, setStart] = reactExports.useState(startHour);
  const [end, setEnd] = reactExports.useState(Math.min(startHour + 2, 22));
  function handleAdd() {
    if (end <= start) return;
    onAdd({
      id: `manual-${Date.now()}`,
      subject,
      day,
      startHour: start,
      endHour: end,
      completed: false
    });
    onClose();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-foreground/30 backdrop-blur-sm px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border shadow-xl w-full max-w-sm p-5 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-foreground", children: [
        "Session जोड़ें — ",
        DAY_HINDI[day]
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "text-muted-foreground hover:text-foreground",
          "aria-label": "Close",
          children: "✕"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            className: "text-xs text-muted-foreground font-medium block mb-1",
            htmlFor: "modal-subject",
            children: "Subject"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            id: "modal-subject",
            value: subject,
            onChange: (e) => setSubject(e.target.value),
            className: "w-full bg-muted border border-input rounded-lg px-3 py-2 text-sm text-foreground",
            children: SUBJECTS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: s, children: [
              SUBJECT_ICONS[s],
              " ",
              s
            ] }, s))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              className: "text-xs text-muted-foreground font-medium block mb-1",
              htmlFor: "modal-start",
              children: "Start Time"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              id: "modal-start",
              value: start,
              onChange: (e) => setStart(Number(e.target.value)),
              className: "w-full bg-muted border border-input rounded-lg px-3 py-2 text-sm text-foreground",
              children: HOURS.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: h, children: formatHour(h) }, h))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              className: "text-xs text-muted-foreground font-medium block mb-1",
              htmlFor: "modal-end",
              children: "End Time"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              id: "modal-end",
              value: end,
              onChange: (e) => setEnd(Number(e.target.value)),
              className: "w-full bg-muted border border-input rounded-lg px-3 py-2 text-sm text-foreground",
              children: HOURS.filter((h) => h > start).map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: h, children: formatHour(h) }, h))
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
        "Duration: ",
        end - start,
        " hour",
        end - start !== 1 ? "s" : ""
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", className: "flex-1", onClick: onClose, children: "Cancel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          className: "flex-1",
          onClick: handleAdd,
          disabled: end <= start,
          "data-ocid": "planner-modal-add",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
            " जोड़ें"
          ]
        }
      )
    ] })
  ] }) });
}
function PlannerPage() {
  const [sessions, setSessions] = reactExports.useState(loadSessions);
  const [modal, setModal] = reactExports.useState(
    null
  );
  reactExports.useEffect(() => {
    document.title = "Study Planner — LDA Defence Classes";
  }, []);
  function handleSave(updated) {
    setSessions(updated);
    saveSessions(updated);
  }
  function autoGenerate() {
    const generated = autoSessions();
    handleSave(generated);
  }
  function clearAll() {
    handleSave([]);
  }
  function deleteSession(id) {
    handleSave(sessions.filter((s) => s.id !== id));
  }
  function addSession(session) {
    handleSave([...sessions, session]);
  }
  function toggleCompleted(id) {
    handleSave(
      sessions.map(
        (s) => s.id === id ? { ...s, completed: !s.completed } : s
      )
    );
  }
  const totalHours = sessions.reduce(
    (sum, s) => sum + (s.endHour - s.startHour),
    0
  );
  const completedCount = sessions.filter((s) => s.completed).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "bg-card border-b border-border shadow-sm sticky top-0 z-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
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
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-lg font-bold text-foreground leading-tight", children: "स्टडी प्लानर" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Study Planner — Weekly Timetable" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: clearAll,
            "data-ocid": "planner-clear-all",
            className: "gap-1.5 text-xs",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCcw, { className: "w-3.5 h-3.5" }),
              " Clear All"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            onClick: autoGenerate,
            "data-ocid": "planner-auto-generate",
            className: "gap-1.5 text-xs",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5" }),
              " Auto Generate"
            ]
          }
        )
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 max-w-5xl mx-auto w-full px-2 sm:px-4 py-4 flex flex-col gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 px-2", children: SUBJECTS.map((s) => {
        const col = SUBJECT_COLORS[s];
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${col.bg} ${col.text} ${col.border}`,
            children: [
              SUBJECT_ICONS[s],
              " ",
              s
            ]
          },
          s
        );
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-2xl border border-border bg-card shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-[700px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-8 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-3 px-2 text-xs text-muted-foreground font-medium text-center border-r border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4 mx-auto" }) }),
          DAY_LABELS.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "py-3 px-2 text-center border-r border-border last:border-r-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground", children: d }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: DAY_HINDI[i] })
              ]
            },
            d
          ))
        ] }),
        HOURS.map((hour) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "grid grid-cols-8 border-b border-border/50 last:border-b-0 min-h-[52px]",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-2 py-1 text-xs text-muted-foreground font-mono text-right flex items-start justify-end pt-2 border-r border-border/50 bg-muted/20", children: formatHour(hour) }),
              DAY_LABELS.map((dayLabel, dayIdx) => {
                const daySessions = sessions.filter(
                  (s) => s.day === dayIdx && s.startHour === hour
                );
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "relative border-r border-border/30 last:border-r-0 p-0.5 min-h-[52px] hover:bg-muted/20 transition-colors group",
                    children: [
                      daySessions.map((session) => {
                        const col = SUBJECT_COLORS[session.subject];
                        const dur = session.endHour - session.startHour;
                        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "button",
                          {
                            type: "button",
                            "data-ocid": `planner-session-${session.id}`,
                            className: `w-full text-left rounded-lg border text-xs p-1.5 cursor-pointer select-none ${col.bg} ${col.text} ${col.border} ${session.completed ? "opacity-50 line-through" : ""}`,
                            style: { minHeight: dur * 52 - 4 },
                            onClick: () => toggleCompleted(session.id),
                            "aria-pressed": session.completed,
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-0.5", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium leading-tight truncate", children: [
                                  SUBJECT_ICONS[session.subject],
                                  " ",
                                  session.subject
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    onClick: (e) => {
                                      e.stopPropagation();
                                      deleteSession(session.id);
                                    },
                                    className: "opacity-0 group-hover:opacity-100 transition-opacity p-0.5 hover:text-red-600 flex-shrink-0",
                                    "aria-label": "Delete session",
                                    "data-ocid": `planner-delete-${session.id}`,
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3 h-3" })
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "opacity-70 mt-0.5", children: [
                                dur,
                                "h"
                              ] })
                            ]
                          },
                          session.id
                        );
                      }),
                      daySessions.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          className: "opacity-0 group-hover:opacity-100 absolute inset-0 flex items-center justify-center transition-opacity",
                          onClick: () => setModal({ day: dayIdx, startHour: hour }),
                          "aria-label": `Add session on ${DAY_LABELS[dayIdx]} at ${formatHour(hour)}`,
                          "data-ocid": "planner-add-slot",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 text-muted-foreground" })
                        }
                      )
                    ]
                  },
                  `${hour}-${dayLabel}`
                );
              })
            ]
          },
          hour
        ))
      ] }) }),
      sessions.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center py-10 text-center gap-3",
          "data-ocid": "planner-empty-state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-7 h-7 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "कोई Session नहीं है" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: '"Auto Generate" बटन दबाएं और एक पूरा Weekly Plan तैयार करें।' }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: autoGenerate,
                className: "gap-2 mt-1",
                "data-ocid": "planner-empty-cta",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4" }),
                  " Auto Generate Plan"
                ]
              }
            )
          ]
        }
      ),
      sessions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-2 sm:grid-cols-4 gap-3 pb-4",
          "data-ocid": "planner-summary",
          children: [
            { label: "Total Sessions", value: sessions.length, icon: "📅" },
            { label: "Study Hours", value: `${totalHours}h`, icon: "⏱️" },
            { label: "Completed", value: completedCount, icon: "✅" },
            {
              label: "Remaining",
              value: sessions.length - completedCount,
              icon: "🎯"
            }
          ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card rounded-xl border border-border p-4 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl mb-1", children: stat.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl font-bold text-foreground", children: stat.value }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: stat.label })
              ]
            },
            stat.label
          ))
        }
      )
    ] }),
    modal && /* @__PURE__ */ jsxRuntimeExports.jsx(
      AddModal,
      {
        day: modal.day,
        startHour: modal.startHour,
        onClose: () => setModal(null),
        onAdd: addSession
      }
    )
  ] });
}
export {
  PlannerPage as default
};
