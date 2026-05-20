import { r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-D6SaW0W4.js";
import { B as Badge } from "./badge-CtSi_8T9.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { g as MOCK_NOTIFICATIONS } from "./mock-DkOY7sHS.js";
import { A as ArrowLeft } from "./arrow-left-PtgXmc2C.js";
import { c as createLucideIcon } from "./createLucideIcon-CMLNKG8j.js";
import { V as Video } from "./video-rVokilUD.js";
import { F as FileText } from "./file-text-DEGsEMsR.js";
import { S as Sparkles } from "./sparkles-DG0RjYtw.js";
import { B as Bell } from "./bell-BEgxKq_F.js";
import { X } from "./x-BWxp86Sn.js";
import "./index-B7OTdhg-.js";
import "./index-BbqZuTX2.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["line", { x1: "18", x2: "18", y1: "20", y2: "10", key: "1xfpm4" }],
  ["line", { x1: "12", x2: "12", y1: "20", y2: "4", key: "be30l9" }],
  ["line", { x1: "6", x2: "6", y1: "20", y2: "14", key: "1r4le6" }]
];
const ChartNoAxesColumn = createLucideIcon("chart-no-axes-column", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
];
const CheckCheck = createLucideIcon("check-check", __iconNode);
const STORAGE_KEY = "lda_notifications";
const FILTER_KEY = "lda_notifications_filter";
function getRelativeTime(isoDate) {
  const diff = Date.now() - new Date(isoDate).getTime();
  const mins = Math.floor(diff / 6e4);
  const hrs = Math.floor(mins / 60);
  const days = Math.floor(hrs / 24);
  if (mins < 1) return "अभी";
  if (mins < 60) return `${mins} मिनट पहले`;
  if (hrs < 24) return `${hrs} घंटे पहले`;
  return `${days} दिन पहले`;
}
function loadReadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
function loadFilterState() {
  try {
    return localStorage.getItem(FILTER_KEY) ?? "all-types";
  } catch {
    return "all-types";
  }
}
function NotifIcon({ type }) {
  const cls = "w-5 h-5";
  if (type === "class") return /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: cls });
  if (type === "exam") return /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: cls });
  if (type === "motivation") return /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: cls });
  if (type === "result") return /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: cls });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: cls });
}
function iconBgClass(type) {
  if (type === "exam") return "bg-destructive/15 text-destructive";
  if (type === "class") return "bg-primary/15 text-primary";
  if (type === "motivation") return "bg-accent/20 text-accent-foreground";
  if (type === "result")
    return "bg-blue-500/15 text-blue-600 dark:text-blue-400";
  return "bg-muted text-muted-foreground";
}
function leftBorderClass(type, read) {
  if (read) return "border-l-4 border-l-border/50";
  if (type === "exam") return "border-l-4 border-l-destructive";
  if (type === "class") return "border-l-4 border-l-primary";
  if (type === "motivation") return "border-l-4 border-l-accent";
  if (type === "result") return "border-l-4 border-l-blue-500";
  return "border-l-4 border-l-muted-foreground";
}
function scoreColor(score) {
  if (score >= 80)
    return "bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border-emerald-500/40";
  if (score >= 60)
    return "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-yellow-500/40";
  return "bg-destructive/20 text-destructive border-destructive/40";
}
function urgencyBadge(urgency) {
  if (urgency === "urgent")
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center px-1.5 py-0.5 text-[10px] font-bold rounded bg-destructive text-destructive-foreground uppercase tracking-wide", children: "URGENT" });
  if (urgency === "upcoming")
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center px-1.5 py-0.5 text-[10px] font-bold rounded bg-accent/80 text-accent-foreground uppercase tracking-wide", children: "UPCOMING" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center px-1.5 py-0.5 text-[10px] font-bold rounded bg-primary/15 text-primary uppercase tracking-wide", children: "INFO" });
}
const TABS = [
  { key: "all", label: "All" },
  { key: "unread", label: "Unread" },
  { key: "class", label: "Class Alerts" },
  { key: "exam", label: "Exam Updates" }
];
const FILTER_PILLS = [
  { key: "all-types", label: "All Types", emoji: "🔔" },
  { key: "exam", label: "Exam Alert", emoji: "📋" },
  { key: "class", label: "Class Update", emoji: "🎓" },
  { key: "motivation", label: "Motivation", emoji: "✨" },
  { key: "result", label: "Result", emoji: "📊" }
];
const EMPTY_STATE_MSGS = {
  "all-types": { hi: "कोई सूचना नहीं", en: "No notifications yet" },
  exam: { hi: "कोई exam alert नहीं है अभी", en: "No exam alerts right now" },
  class: { hi: "कोई class update नहीं है", en: "No class updates yet" },
  motivation: {
    hi: "कोई motivational message नहीं",
    en: "No motivation messages yet"
  },
  result: { hi: "कोई result notification नहीं", en: "No test results yet" }
};
function NotifCard({
  notif,
  onRead
}) {
  const isRead = notif.read;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      "data-ocid": `notif-item-${notif.id}`,
      onClick: () => onRead(notif.id),
      className: `w-full text-left flex gap-3 p-4 rounded-xl border transition-all cursor-pointer hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${leftBorderClass(
        notif.type,
        isRead
      )} ${isRead ? "bg-card/60 border-border opacity-75 hover:opacity-100" : "bg-card border-border/80 shadow-sm"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${iconBgClass(notif.type)}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(NotifIcon, { type: notif.type })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: `flex-1 text-sm font-semibold leading-snug min-w-0 ${isRead ? "text-muted-foreground" : "text-foreground"} ${notif.type === "motivation" ? "italic" : ""}`,
                children: notif.title
              }
            ),
            !isRead && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-shrink-0 w-2 h-2 rounded-full bg-primary mt-1.5" }),
            isRead && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-shrink-0 text-muted-foreground/50 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { className: "w-3.5 h-3.5" }) })
          ] }),
          notif.type === "exam" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1.5", children: urgencyBadge(notif.urgency) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: `text-xs leading-relaxed line-clamp-2 mb-2 ${notif.type === "motivation" ? "italic text-foreground/80" : "text-muted-foreground"}`,
              children: notif.body
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              notif.type === "result" && notif.score !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: `inline-flex items-center justify-center w-10 h-10 rounded-full border-2 text-sm font-bold flex-shrink-0 ${scoreColor(notif.score)}`,
                  children: [
                    notif.score,
                    "%"
                  ]
                }
              ),
              notif.subject && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-[10px] px-1.5 py-0", children: notif.subject }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: getRelativeTime(notif.timestamp) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ActionButton, { notif })
          ] }),
          notif.type === "class" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mt-1.5", children: "👨‍🏫 Mahendra Sir — Ex-Army Officer" })
        ] })
      ]
    }
  );
}
function ActionButton({ notif }) {
  if (notif.type === "exam" && notif.actionLink) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: notif.actionLink,
        onClick: (e) => e.stopPropagation(),
        "data-ocid": `notif-view-details-${notif.id}`,
        className: "text-xs font-medium text-primary hover:underline flex items-center gap-0.5 whitespace-nowrap",
        children: "View Details →"
      }
    );
  }
  if (notif.type === "class" && notif.actionLink) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: notif.actionLink,
        onClick: (e) => e.stopPropagation(),
        "data-ocid": `notif-join-live-${notif.id}`,
        className: "text-xs font-semibold text-accent-foreground bg-accent/80 hover:bg-accent px-2.5 py-1 rounded-md transition-colors whitespace-nowrap",
        children: "Join Live 🔴"
      }
    );
  }
  if (notif.type === "motivation") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: (e) => e.stopPropagation(),
        "data-ocid": `notif-dismiss-${notif.id}`,
        className: "text-xs text-muted-foreground hover:text-foreground flex items-center gap-0.5 transition-colors",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" }),
          "Dismiss"
        ]
      }
    );
  }
  if (notif.type === "result" && notif.actionLink) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: notif.actionLink,
        onClick: (e) => e.stopPropagation(),
        "data-ocid": `notif-view-result-${notif.id}`,
        className: "text-xs font-medium text-primary hover:underline whitespace-nowrap",
        children: "View Result →"
      }
    );
  }
  return null;
}
function NotificationsPage() {
  var _a;
  const [readState, setReadState] = reactExports.useState(loadReadState);
  const [activeTab, setActiveTab] = reactExports.useState("all");
  const [activeFilter, setActiveFilter] = reactExports.useState(loadFilterState);
  const notifications = MOCK_NOTIFICATIONS.map((n) => ({
    ...n,
    read: readState[n.id] !== void 0 ? readState[n.id] : n.read
  }));
  const unreadCount = notifications.filter((n) => !n.read).length;
  function markRead(id) {
    setReadState((prev) => {
      const next = { ...prev, [id]: true };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }
  function markAllRead() {
    const next = {};
    for (const n of notifications) {
      next[n.id] = true;
    }
    setReadState(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  function setFilter(pill) {
    setActiveFilter(pill);
    localStorage.setItem(FILTER_KEY, pill);
  }
  reactExports.useEffect(() => {
    document.title = "Notifications — LDA Defence Classes";
  }, []);
  const afterTab = notifications.filter((n) => {
    if (activeTab === "unread") return !n.read;
    if (activeTab === "class") return n.type === "class";
    if (activeTab === "exam") return n.type === "exam";
    return true;
  });
  const filtered = afterTab.filter((n) => {
    if (activeFilter === "all-types") return true;
    return n.type === activeFilter;
  });
  const tabsWithCount = TABS.map((t) => ({
    ...t,
    label: t.key === "unread" && unreadCount > 0 ? `Unread (${unreadCount})` : t.label
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-card border-b border-border shadow-sm sticky top-0 z-40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 py-3 flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/",
              className: "p-1.5 rounded-lg hover:bg-muted transition-colors",
              "aria-label": "Go back",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5 text-foreground" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-lg font-bold text-foreground leading-tight", children: "सूचनाएं" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Smart Notifications" })
          ] })
        ] }),
        unreadCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: markAllRead,
            "data-ocid": "notif-mark-all-read",
            className: "text-primary text-xs gap-1.5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { className: "w-4 h-4" }),
              "Mark All Read"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "max-w-2xl mx-auto px-4 pb-0 flex gap-0 overflow-x-auto scrollbar-hide",
          role: "tablist",
          "aria-label": "Notification categories",
          children: tabsWithCount.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": activeTab === tab.key,
              onClick: () => setActiveTab(tab.key),
              "data-ocid": `notif-tab-${tab.key}`,
              className: `px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors flex-shrink-0 ${activeTab === tab.key ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`,
              children: tab.label
            },
            tab.key
          ))
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-2xl mx-auto px-4 py-2 flex gap-2 overflow-x-auto scrollbar-hide", children: FILTER_PILLS.map((pill) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setFilter(pill.key),
        "data-ocid": `notif-filter-${pill.key}`,
        className: `flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all border-2 whitespace-nowrap ${activeFilter === pill.key ? "bg-accent text-accent-foreground border-accent" : "bg-transparent text-foreground border-border hover:border-accent/50"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: pill.emoji }),
          pill.label
        ]
      },
      pill.key
    )) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "max-w-2xl mx-auto px-4 py-4 space-y-2.5 pb-24", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-20 text-center",
        "data-ocid": "notif-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4 text-3xl", children: ((_a = FILTER_PILLS.find((p) => p.key === activeFilter)) == null ? void 0 : _a.emoji) ?? "🔔" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg font-semibold text-foreground mb-1", children: EMPTY_STATE_MSGS[activeFilter].hi }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: EMPTY_STATE_MSGS[activeFilter].en })
        ]
      }
    ) : filtered.map((notif) => /* @__PURE__ */ jsxRuntimeExports.jsx(NotifCard, { notif, onRead: markRead }, notif.id)) })
  ] });
}
export {
  NotificationsPage as default
};
