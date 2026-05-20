import { r as reactExports, j as jsxRuntimeExports } from "./index-D6SaW0W4.js";
import { L as Layout, S as Search } from "./Layout-BnHikjL_.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { I as Input } from "./input-xJsHQiPU.js";
import { d as MOCK_QUESTIONS } from "./mock-DkOY7sHS.js";
import { B as BookOpen } from "./book-open-Cemyiik-.js";
import { U as Upload } from "./upload-B3KtbesL.js";
import { C as Calculator, N as Newspaper } from "./newspaper-yWJyqcmU.js";
import { L as Lightbulb } from "./lightbulb-D7OMqkPu.js";
import { G as Globe } from "./globe-kj9PWugj.js";
import { c as createLucideIcon } from "./createLucideIcon-CMLNKG8j.js";
import { S as Star } from "./star-BG-dzhit.js";
import { C as Crown } from "./crown-BjhbUeGB.js";
import { F as FileText } from "./file-text-DEGsEMsR.js";
import { C as Check } from "./check-D0sB278m.js";
import { L as LoaderCircle } from "./loader-circle-CdFP-jMu.js";
import { D as Download } from "./download-Ca3Ypgdv.js";
import "./index-DCHnf1ki.js";
import "./index-BbqZuTX2.js";
import "./x-BWxp86Sn.js";
import "./bell-BEgxKq_F.js";
import "./log-out-DO7yujd4.js";
import "./shield-GTigbCRV.js";
import "./chevron-right-BPIGttBl.js";
import "./index-B7OTdhg-.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z", key: "169p4p" }],
  ["path", { d: "m9 10 2 2 4-4", key: "1gnqz4" }]
];
const BookmarkCheck = createLucideIcon("bookmark-check", __iconNode$1);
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
      d: "M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",
      key: "18mbvz"
    }
  ],
  ["path", { d: "M6.453 15h11.094", key: "3shlmq" }],
  ["path", { d: "M8.5 2h7", key: "csnxdl" }]
];
const FlaskConical = createLucideIcon("flask-conical", __iconNode);
const OFFLINE_KEY = "lda_offline_notes";
function loadOfflineStates() {
  try {
    const raw = localStorage.getItem(OFFLINE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
function saveOfflineState(noteId, state) {
  const current = loadOfflineStates();
  current[noteId] = state;
  localStorage.setItem(OFFLINE_KEY, JSON.stringify(current));
}
const NOTES_STORAGE_KEY = "lda_teacher_notes";
function loadTeacherNotes() {
  try {
    const raw = localStorage.getItem(NOTES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function loadAllBookmarkedQuestions() {
  const results = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!(key == null ? void 0 : key.startsWith("lda_bookmarks_"))) continue;
      const testId = key.replace("lda_bookmarks_", "");
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const ids = JSON.parse(raw);
      if (!Array.isArray(ids)) continue;
      for (const qId of ids) {
        const q = MOCK_QUESTIONS.find((mq) => mq.id === qId);
        if (q) results.push({ id: qId, text: q.text, testId });
      }
    }
  } catch {
  }
  return results;
}
const SUBJECT_FILTERS = [
  { id: "All", label: "All", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3.5 h-3.5" }) },
  {
    id: "Mathematics",
    label: "Maths",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "w-3.5 h-3.5" })
  },
  {
    id: "Reasoning",
    label: "Reasoning",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Lightbulb, { className: "w-3.5 h-3.5" })
  },
  { id: "GK/GS", label: "GK/GS", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-3.5 h-3.5" }) },
  {
    id: "Science",
    label: "Science",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "w-3.5 h-3.5" })
  },
  {
    id: "English",
    label: "English",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3.5 h-3.5" })
  },
  { id: "Hindi", label: "Hindi", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3.5 h-3.5" }) },
  {
    id: "Current Affairs",
    label: "Current Affairs",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Newspaper, { className: "w-3.5 h-3.5" })
  },
  {
    id: "Bookmarked",
    label: "Bookmarked",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5" })
  }
];
const SUBJECT_BADGE_COLORS = {
  Mathematics: "bg-blue-100 text-blue-700 border-blue-200",
  Reasoning: "bg-purple-100 text-purple-700 border-purple-200",
  "GK/GS": "bg-orange-100 text-orange-700 border-orange-200",
  English: "bg-green-100 text-green-700 border-green-200",
  General: "bg-teal-100 text-teal-700 border-teal-200",
  Science: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Hindi: "bg-pink-100 text-pink-700 border-pink-200",
  "Current Affairs": "bg-cyan-100 text-cyan-700 border-cyan-200"
};
function NoteCard({
  note,
  downloadState,
  progress,
  onDownload
}) {
  const isDownloaded = downloadState === "downloaded";
  const isDownloading = downloadState === "downloading";
  const badgeColor = SUBJECT_BADGE_COLORS[note.subject] ?? "bg-muted text-muted-foreground border-border";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative bg-card rounded-xl border border-border shadow-sm overflow-hidden hover:shadow-md hover:border-primary/30 transition-all duration-200",
      style: isDownloaded ? {
        borderLeftWidth: "3px",
        borderLeftColor: "var(--color-green-500, #22c55e)"
      } : {},
      "data-ocid": `notes.item.${note.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3 z-10", children: note.isPremium ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-2.5 h-2.5" }),
          "PREMIUM"
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-500/15 text-green-600 border border-green-500/30", children: "FREE" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 w-10 h-12 rounded-lg bg-destructive/10 border border-destructive/20 flex flex-col items-center justify-center gap-0.5 mt-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-5 h-5 text-destructive" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[8px] font-bold text-destructive", children: "PDF" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pr-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm text-foreground line-clamp-2 leading-snug mb-1", children: note.title }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5 items-center mb-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-[10px] font-semibold px-1.5 py-0.5 rounded border ${badgeColor}`,
                  children: note.subject
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3 h-3" }),
                note.chapter
              ] }),
              isDownloaded && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-0.5 text-[10px] font-semibold text-green-600 bg-green-50 px-1.5 py-0.5 rounded border border-green-200", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-2.5 h-2.5" }),
                "ऑफलाइन उपलब्ध"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground line-clamp-2 mb-2", children: note.description }),
            isDownloading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3 h-3 text-primary animate-spin shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-primary font-medium", children: [
                  "Downloading... ",
                  progress,
                  "%"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-full bg-primary rounded-full transition-all duration-300",
                  style: { width: `${progress}%` }
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-[10px] text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: note.fileSize }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-0.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-2.5 h-2.5" }),
                  note.downloadCount >= 1e3 ? `${(note.downloadCount / 1e3).toFixed(0)}k` : note.downloadCount
                ] })
              ] }),
              isDownloaded ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] font-semibold text-green-600", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3 h-3" }),
                "Offline Ready"
              ] }) : isDownloading ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: "Saving..." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: note.fileUrl,
                    download: true,
                    "aria-label": `Download ${note.title}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        size: "sm",
                        className: `text-[10px] h-7 px-3 gap-1 font-bold ${note.isPremium ? "bg-accent hover:bg-accent/90 text-accent-foreground" : "bg-primary hover:bg-primary/90 text-primary-foreground"}`,
                        "data-ocid": `notes.download_button.${note.id}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3 h-3" }),
                          note.isPremium ? "Unlock PDF" : "Download PDF"
                        ]
                      }
                    )
                  }
                ),
                !note.isPremium && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    onClick: () => onDownload(note.id),
                    className: "text-[10px] h-7 px-2 gap-1 border-border hover:border-primary",
                    "data-ocid": `notes.save_offline_button.${note.id}`,
                    "aria-label": "Save for offline",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookmarkCheck, { className: "w-3 h-3" })
                  }
                )
              ] })
            ] })
          ] })
        ] })
      ]
    }
  );
}
function BookmarkedQuestionsPanel() {
  const [items, setItems] = reactExports.useState([]);
  reactExports.useEffect(() => {
    setItems(loadAllBookmarkedQuestions());
    const onFocus = () => setItems(loadAllBookmarkedQuestions());
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, []);
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card rounded-xl border border-border p-10 text-center space-y-3",
        "data-ocid": "notes.bookmarks_empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-muted flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-7 h-7 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: "No bookmarked questions yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs mx-auto", children: "Star any question during a mock test to save it here for quick revision." })
        ]
      }
    );
  }
  const grouped = {};
  for (const item of items) {
    if (!grouped[item.testId]) grouped[item.testId] = [];
    grouped[item.testId].push(item);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "notes.bookmarks_list", children: Object.entries(grouped).map(([testId, qs]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card rounded-xl border border-border overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 bg-primary/5 border-b border-border flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4 shrink-0 text-accent fill-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-sm text-foreground", children: [
            "Test: ",
            testId
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-[10px] bg-accent/20 text-accent font-bold px-1.5 py-0.5 rounded", children: [
            qs.length,
            " saved"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: qs.map((q, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center mt-0.5", children: idx + 1 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground font-medium", children: q.text }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5 font-mono", children: [
              "ID: ",
              q.id
            ] })
          ] })
        ] }, q.id)) })
      ]
    },
    testId
  )) });
}
function Notes() {
  const [activeFilter, setActiveFilter] = reactExports.useState("All");
  const [search, setSearch] = reactExports.useState("");
  const [offlineStates, setOfflineStates] = reactExports.useState(loadOfflineStates);
  const [progressMap, setProgressMap] = reactExports.useState({});
  const [notes, setNotes] = reactExports.useState(() => loadTeacherNotes());
  reactExports.useEffect(() => {
    const onStorage = (e) => {
      if (e.key === NOTES_STORAGE_KEY) setNotes(loadTeacherNotes());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  const handleDownloadOffline = (noteId) => {
    if (offlineStates[noteId] === "downloading" || offlineStates[noteId] === "downloaded")
      return;
    setOfflineStates((prev) => ({ ...prev, [noteId]: "downloading" }));
    setProgressMap((prev) => ({ ...prev, [noteId]: 0 }));
    let elapsed = 0;
    const interval = setInterval(() => {
      elapsed += 150;
      const prog = Math.min(100, Math.round(elapsed / 3e3 * 100));
      setProgressMap((prev) => ({ ...prev, [noteId]: prog }));
      if (prog >= 100) {
        clearInterval(interval);
        setOfflineStates((prev) => {
          const next = { ...prev, [noteId]: "downloaded" };
          saveOfflineState(noteId, "downloaded");
          return next;
        });
        setProgressMap((prev) => {
          const n = { ...prev };
          delete n[noteId];
          return n;
        });
      }
    }, 150);
  };
  const filtered = reactExports.useMemo(() => {
    if (activeFilter === "Bookmarked") return [];
    return notes.filter((n) => {
      const matchesSubject = activeFilter === "All" || n.subject === activeFilter;
      const matchesSearch = !search || n.title.toLowerCase().includes(search.toLowerCase()) || n.subject.toLowerCase().includes(search.toLowerCase());
      return matchesSubject && matchesSearch;
    });
  }, [activeFilter, search, notes]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-primary-foreground mb-0.5", children: "Study Notes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary-foreground/70", children: "Subject-wise PDF notes — Free & Premium download karo" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Search notes, subject, chapter...",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-9 h-10 text-sm bg-card text-foreground placeholder:text-muted-foreground border-border",
            "data-ocid": "notes.search_input"
          }
        ),
        search && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setSearch(""),
            className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground text-xs",
            "data-ocid": "notes.search_clear",
            children: "✕"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border sticky top-0 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-2 overflow-x-auto pb-0.5 -mx-4 px-4 no-scrollbar",
        role: "tablist",
        "aria-label": "Subject filter tabs",
        "data-ocid": "notes.subject_tabs",
        children: SUBJECT_FILTERS.map((tab) => {
          const isActive = activeFilter === tab.id;
          const isBookmark = tab.id === "Bookmarked";
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": isActive,
              onClick: () => setActiveFilter(tab.id),
              className: `flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-smooth shrink-0 border ${isActive ? isBookmark ? "bg-accent text-accent-foreground border-accent shadow-sm" : "bg-primary text-primary-foreground border-primary shadow-sm" : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"}`,
              "data-ocid": `notes.subject_tab.${tab.id.toLowerCase().replace(/[\s/]/g, "_")}`,
              children: [
                tab.icon,
                tab.label
              ]
            },
            tab.id
          );
        })
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 py-5 space-y-4", children: activeFilter === "Bookmarked" ? /* @__PURE__ */ jsxRuntimeExports.jsx(BookmarkedQuestionsPanel, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: filtered.length }),
          " ",
          filtered.length === 1 ? "note" : "notes",
          " available",
          activeFilter !== "All" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            " ",
            "·",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-primary", children: activeFilter })
          ] })
        ] }),
        search && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setSearch(""),
            className: "text-xs text-primary hover:underline",
            "data-ocid": "notes.clear_search",
            children: "Clear search"
          }
        )
      ] }),
      filtered.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 md:grid-cols-2 gap-3",
          "data-ocid": "notes.list",
          children: filtered.map((note) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            NoteCard,
            {
              note,
              downloadState: offlineStates[note.id] ?? "not_downloaded",
              progress: progressMap[note.id] ?? 0,
              onDownload: handleDownloadOffline
            },
            note.id
          ))
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-xl border border-border p-10 text-center space-y-3",
          "data-ocid": "notes.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-muted flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-7 h-7 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: search ? `"${search}" ke liye koi notes nahi mila` : activeFilter !== "All" ? `${activeFilter} ke liye abhi koi notes upload nahi hue` : "Abhi koi notes upload nahi hue hain — Teacher ke notes yahan dikhenge" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs mx-auto", children: search ? "Different keywords try karo." : "Mahendra Sir jab notes upload karenge, woh yahan dikhenge." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl border-2 border-dashed border-primary/30 bg-primary/5 p-5 flex items-start gap-4",
          "data-ocid": "notes.coming_soon",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-5 h-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-sm text-foreground", children: "More notes coming soon — check back daily" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed", children: "Our faculty team uploads new subject notes every day. Join our Telegram channel for instant updates." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: "https://t.me/+yBx8pzBGkDpmMzc1",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-primary hover:underline",
                  "data-ocid": "notes.telegram_cta",
                  children: "Join Telegram for updates →"
                }
              )
            ] })
          ]
        }
      )
    ] }) })
  ] });
}
export {
  Notes as default
};
