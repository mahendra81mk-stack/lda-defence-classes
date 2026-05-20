import { r as reactExports, j as jsxRuntimeExports } from "./index-D6SaW0W4.js";
import { L as Layout } from "./Layout-BnHikjL_.js";
import { f as MOCK_CURRENT_AFFAIRS } from "./mock-DkOY7sHS.js";
import { G as Globe } from "./globe-kj9PWugj.js";
import { R as RefreshCw } from "./refresh-cw-DSUbBiDa.js";
import { Z as Zap } from "./zap-ByMZV-On.js";
import { T as Trophy } from "./trophy-BuRSeeKl.js";
import { T as TrendingUp } from "./trending-up-BM3yxJB4.js";
import { S as Shield } from "./shield-GTigbCRV.js";
import { C as Calendar } from "./calendar-CbyFEwtw.js";
import { C as ChevronUp } from "./chevron-up-DbhJSBRA.js";
import { C as ChevronDown } from "./chevron-down-D08dMRB4.js";
import "./createLucideIcon-CMLNKG8j.js";
import "./book-open-Cemyiik-.js";
import "./index-DCHnf1ki.js";
import "./index-BbqZuTX2.js";
import "./x-BWxp86Sn.js";
import "./star-BG-dzhit.js";
import "./bell-BEgxKq_F.js";
import "./log-out-DO7yujd4.js";
import "./chevron-right-BPIGttBl.js";
const CATEGORY_META = {
  defence: {
    label: "Defence",
    icon: Shield,
    badge: "bg-emerald-100 text-emerald-800 border-emerald-300",
    dot: "bg-emerald-500"
  },
  economy: {
    label: "Economy",
    icon: TrendingUp,
    badge: "bg-blue-100 text-blue-800 border-blue-300",
    dot: "bg-blue-500"
  },
  sports: {
    label: "Sports",
    icon: Trophy,
    badge: "bg-orange-100 text-orange-800 border-orange-300",
    dot: "bg-orange-500"
  },
  politics: {
    label: "Politics",
    icon: Globe,
    badge: "bg-red-100 text-red-800 border-red-300",
    dot: "bg-red-500"
  },
  science: {
    label: "Science",
    icon: Zap,
    badge: "bg-violet-100 text-violet-800 border-violet-300",
    dot: "bg-violet-500"
  },
  international: {
    label: "International",
    icon: Globe,
    badge: "bg-cyan-100 text-cyan-800 border-cyan-300",
    dot: "bg-cyan-500"
  }
};
const IMPORTANCE_STYLES = {
  high: "bg-red-100 text-red-700 border-red-200",
  medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
  low: "bg-muted text-muted-foreground border-border"
};
const IMPORTANCE_LABELS = {
  high: "🔴 High",
  medium: "🟡 Medium",
  low: "⚪ Low"
};
const CATEGORY_TABS = [
  { id: "all", label: "All" },
  { id: "defence", label: "Defence" },
  { id: "economy", label: "Economy" },
  { id: "sports", label: "Sports" },
  { id: "science", label: "Science" },
  { id: "politics", label: "Politics" },
  { id: "international", label: "International" }
];
function isRecentDays(dateStr, days) {
  const now = Date.now();
  const then = new Date(dateStr).getTime();
  return now - then <= days * 24 * 60 * 60 * 1e3;
}
function ArticleCard({ item, index }) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const meta = CATEGORY_META[item.category];
  const Icon = meta.icon;
  const formattedDate = new Date(item.date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative bg-card rounded-xl border border-border shadow-sm overflow-hidden hover:shadow-md hover:border-primary/30 transition-all duration-200 flex flex-col gap-0",
      "data-ocid": `affairs.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 px-4 pt-3 pb-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3 h-3" }),
            formattedDate
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `text-[10px] font-bold px-2 py-0.5 rounded-full border ${IMPORTANCE_STYLES[item.importance]}`,
              children: IMPORTANCE_LABELS[item.importance]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex flex-col gap-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: `inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${meta.badge}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3 h-3" }),
                meta.label
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm leading-snug text-foreground", children: item.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: `text-xs text-muted-foreground leading-relaxed transition-all ${expanded ? "" : "line-clamp-2"}`,
              children: item.summary
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setExpanded((v) => !v),
              className: "self-start inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline transition-smooth",
              "data-ocid": `affairs.expand.${index}`,
              "aria-expanded": expanded,
              children: expanded ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                "Show Less ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3 h-3" })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                "Read More ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3 h-3" })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 text-[10px] text-muted-foreground pt-1 border-t border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "truncate", children: [
            "Source: ",
            item.source
          ] }) })
        ] })
      ]
    }
  );
}
function Affairs() {
  const [categoryTab, setCategoryTab] = reactExports.useState("all");
  const [timeFilter, setTimeFilter] = reactExports.useState("weekly");
  const filtered = reactExports.useMemo(() => {
    let base = MOCK_CURRENT_AFFAIRS;
    if (timeFilter === "daily") {
      base = base.filter((a) => isRecentDays(a.date, 7));
    }
    if (categoryTab !== "all") {
      base = base.filter((a) => a.category === categoryTab);
    }
    return [...base].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [categoryTab, timeFilter]);
  const leftCol = filtered.filter((_, i) => i % 2 === 0);
  const rightCol = filtered.filter((_, i) => i % 2 === 1);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-5 h-5 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-primary-foreground", children: "Current Affairs" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary-foreground/70", children: "Daily updates — Defence, SSC, Railway & Police exams ke liye" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/20",
            "data-ocid": "affairs.updated_badge",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-3.5 h-3.5 animate-spin-slow" }),
              "Updated Daily"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex gap-1 bg-primary-foreground/10 p-1 rounded-xl mt-4 w-fit",
          "data-ocid": "affairs.time_tabs",
          children: [
            { id: "daily", label: "📅 Daily" },
            { id: "weekly", label: "📆 Weekly" }
          ].map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setTimeFilter(tab.id),
              className: `px-4 py-1.5 rounded-lg text-xs font-bold transition-smooth ${timeFilter === tab.id ? "bg-accent text-accent-foreground shadow-sm" : "text-primary-foreground/70 hover:text-primary-foreground"}`,
              "data-ocid": `affairs.time_tab.${tab.id}`,
              children: tab.label
            },
            tab.id
          ))
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border sticky top-0 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-1.5 overflow-x-auto pb-0.5 -mx-4 px-4 no-scrollbar",
        "data-ocid": "affairs.category_tabs",
        children: CATEGORY_TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setCategoryTab(tab.id),
            className: `px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-smooth border shrink-0 ${categoryTab === tab.id ? "bg-primary text-primary-foreground border-primary shadow-sm" : "bg-background text-foreground border-border hover:border-primary/50 hover:text-primary"}`,
            "data-ocid": `affairs.category_tab.${tab.id}`,
            children: [
              tab.label,
              tab.id !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 opacity-60 font-normal", children: MOCK_CURRENT_AFFAIRS.filter((a) => a.category === tab.id).length })
            ]
          },
          tab.id
        ))
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mb-4", children: [
        "Showing",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: filtered.length }),
        " ",
        "articles",
        categoryTab !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          " ",
          "·",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-primary capitalize", children: categoryTab })
        ] }),
        " · ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-primary capitalize", children: timeFilter })
      ] }),
      filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-16 bg-card rounded-xl border border-border",
          "data-ocid": "affairs.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-10 h-10 mx-auto mb-3 text-muted-foreground opacity-40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "No articles in this category yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Check back tomorrow for updates" })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex flex-col gap-3 md:hidden",
            "data-ocid": "affairs.list_mobile",
            children: filtered.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(ArticleCard, { item, index: idx + 1 }, item.id))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "hidden md:grid md:grid-cols-2 gap-4 items-start",
            "data-ocid": "affairs.list_desktop",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-4", children: leftCol.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(ArticleCard, { item, index: idx * 2 + 1 }, item.id)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-4", children: rightCol.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(ArticleCard, { item, index: idx * 2 + 2 }, item.id)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-[10px] text-muted-foreground mt-6", children: [
        filtered.length,
        " article",
        filtered.length !== 1 ? "s" : "",
        " — sorted by most recent"
      ] })
    ] })
  ] });
}
export {
  Affairs as default
};
