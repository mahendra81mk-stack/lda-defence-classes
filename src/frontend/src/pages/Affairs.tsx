import Layout from "@/components/Layout";
import { MOCK_CURRENT_AFFAIRS } from "@/data/mock";
import type { CurrentAffairs } from "@/types";
import {
  Calendar,
  ChevronDown,
  ChevronUp,
  Globe,
  RefreshCw,
  Shield,
  TrendingUp,
  Trophy,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";

/* ── Category & filter metadata ───────────────────────────── */
type CategoryTab =
  | "all"
  | "defence"
  | "economy"
  | "sports"
  | "politics"
  | "science"
  | "international";

type TimeFilter = "daily" | "weekly";

const CATEGORY_META: Record<
  CurrentAffairs["category"],
  { label: string; icon: typeof Shield; badge: string; dot: string }
> = {
  defence: {
    label: "Defence",
    icon: Shield,
    badge: "bg-emerald-100 text-emerald-800 border-emerald-300",
    dot: "bg-emerald-500",
  },
  economy: {
    label: "Economy",
    icon: TrendingUp,
    badge: "bg-blue-100 text-blue-800 border-blue-300",
    dot: "bg-blue-500",
  },
  sports: {
    label: "Sports",
    icon: Trophy,
    badge: "bg-orange-100 text-orange-800 border-orange-300",
    dot: "bg-orange-500",
  },
  politics: {
    label: "Politics",
    icon: Globe,
    badge: "bg-red-100 text-red-800 border-red-300",
    dot: "bg-red-500",
  },
  science: {
    label: "Science",
    icon: Zap,
    badge: "bg-violet-100 text-violet-800 border-violet-300",
    dot: "bg-violet-500",
  },
  international: {
    label: "International",
    icon: Globe,
    badge: "bg-cyan-100 text-cyan-800 border-cyan-300",
    dot: "bg-cyan-500",
  },
};

const IMPORTANCE_STYLES = {
  high: "bg-red-100 text-red-700 border-red-200",
  medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
  low: "bg-muted text-muted-foreground border-border",
};

const IMPORTANCE_LABELS = {
  high: "🔴 High",
  medium: "🟡 Medium",
  low: "⚪ Low",
};

const CATEGORY_TABS: { id: CategoryTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "defence", label: "Defence" },
  { id: "economy", label: "Economy" },
  { id: "sports", label: "Sports" },
  { id: "science", label: "Science" },
  { id: "politics", label: "Politics" },
  { id: "international", label: "International" },
];

/* Simulate "daily" items = recent 7, "weekly" = all */
function isRecentDays(dateStr: string, days: number): boolean {
  const now = Date.now();
  const then = new Date(dateStr).getTime();
  return now - then <= days * 24 * 60 * 60 * 1000;
}

/* ── Article card ──────────────────────────────────────────── */
function ArticleCard({ item, index }: { item: CurrentAffairs; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const meta = CATEGORY_META[item.category];
  const Icon = meta.icon;
  const formattedDate = new Date(item.date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div
      className="relative bg-card rounded-xl border border-border shadow-sm overflow-hidden hover:shadow-md hover:border-primary/30 transition-all duration-200 flex flex-col gap-0"
      data-ocid={`affairs.item.${index}`}
    >
      {/* Date label + importance badge row (top) */}
      <div className="flex items-center justify-between gap-2 px-4 pt-3 pb-0">
        <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
          <Calendar className="w-3 h-3" />
          {formattedDate}
        </span>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${IMPORTANCE_STYLES[item.importance]}`}
        >
          {IMPORTANCE_LABELS[item.importance]}
        </span>
      </div>

      <div className="p-4 flex flex-col gap-2.5">
        {/* Category badge */}
        <div>
          <span
            className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${meta.badge}`}
          >
            <Icon className="w-3 h-3" />
            {meta.label}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-sm leading-snug text-foreground">
          {item.title}
        </h3>

        {/* Summary */}
        <p
          className={`text-xs text-muted-foreground leading-relaxed transition-all ${expanded ? "" : "line-clamp-2"}`}
        >
          {item.summary}
        </p>

        {/* Read More toggle */}
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="self-start inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline transition-smooth"
          data-ocid={`affairs.expand.${index}`}
          aria-expanded={expanded}
        >
          {expanded ? (
            <>
              Show Less <ChevronUp className="w-3 h-3" />
            </>
          ) : (
            <>
              Read More <ChevronDown className="w-3 h-3" />
            </>
          )}
        </button>

        {/* Source footer */}
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground pt-1 border-t border-border/60">
          <span className="truncate">Source: {item.source}</span>
        </div>
      </div>
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────────── */
export default function Affairs() {
  const [categoryTab, setCategoryTab] = useState<CategoryTab>("all");
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("weekly");

  const filtered = useMemo(() => {
    let base = MOCK_CURRENT_AFFAIRS;

    // Time filter
    if (timeFilter === "daily") {
      base = base.filter((a) => isRecentDays(a.date, 7));
    }

    // Category filter
    if (categoryTab !== "all") {
      base = base.filter((a) => a.category === categoryTab);
    }

    return [...base].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );
  }, [categoryTab, timeFilter]);

  const leftCol = filtered.filter((_, i) => i % 2 === 0);
  const rightCol = filtered.filter((_, i) => i % 2 === 1);

  return (
    <Layout>
      {/* Page header */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Globe className="w-5 h-5 text-accent" />
                <h1 className="font-display font-bold text-2xl text-primary-foreground">
                  Current Affairs
                </h1>
              </div>
              <p className="text-xs text-primary-foreground/70">
                Daily updates — Defence, SSC, Railway &amp; Police exams ke liye
              </p>
            </div>
            <span
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/20"
              data-ocid="affairs.updated_badge"
            >
              <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
              Updated Daily
            </span>
          </div>

          {/* Daily / Weekly time filter */}
          <div
            className="flex gap-1 bg-primary-foreground/10 p-1 rounded-xl mt-4 w-fit"
            data-ocid="affairs.time_tabs"
          >
            {[
              { id: "daily" as TimeFilter, label: "📅 Daily" },
              { id: "weekly" as TimeFilter, label: "📆 Weekly" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTimeFilter(tab.id)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-smooth ${
                  timeFilter === tab.id
                    ? "bg-accent text-accent-foreground shadow-sm"
                    : "text-primary-foreground/70 hover:text-primary-foreground"
                }`}
                data-ocid={`affairs.time_tab.${tab.id}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Category filter tabs */}
      <div className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-3">
          <div
            className="flex gap-1.5 overflow-x-auto pb-0.5 -mx-4 px-4 no-scrollbar"
            data-ocid="affairs.category_tabs"
          >
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-smooth border shrink-0 ${
                  categoryTab === tab.id
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-background text-foreground border-border hover:border-primary/50 hover:text-primary"
                }`}
                data-ocid={`affairs.category_tab.${tab.id}`}
              >
                {tab.label}
                {tab.id !== "all" && (
                  <span className="ml-1.5 opacity-60 font-normal">
                    {
                      MOCK_CURRENT_AFFAIRS.filter((a) => a.category === tab.id)
                        .length
                    }
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 py-5">
        {/* Count */}
        <p className="text-xs text-muted-foreground mb-4">
          Showing{" "}
          <span className="font-semibold text-foreground">
            {filtered.length}
          </span>{" "}
          articles
          {categoryTab !== "all" && (
            <>
              {" "}
              ·{" "}
              <span className="font-semibold text-primary capitalize">
                {categoryTab}
              </span>
            </>
          )}
          {" · "}
          <span className="font-semibold text-primary capitalize">
            {timeFilter}
          </span>
        </p>

        {filtered.length === 0 ? (
          <div
            className="text-center py-16 bg-card rounded-xl border border-border"
            data-ocid="affairs.empty_state"
          >
            <Globe className="w-10 h-10 mx-auto mb-3 text-muted-foreground opacity-40" />
            <p className="text-sm font-medium text-foreground">
              No articles in this category yet
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Check back tomorrow for updates
            </p>
          </div>
        ) : (
          <>
            {/* Mobile: stacked */}
            <div
              className="flex flex-col gap-3 md:hidden"
              data-ocid="affairs.list_mobile"
            >
              {filtered.map((item, idx) => (
                <ArticleCard key={item.id} item={item} index={idx + 1} />
              ))}
            </div>

            {/* Desktop: 2-col */}
            <div
              className="hidden md:grid md:grid-cols-2 gap-4 items-start"
              data-ocid="affairs.list_desktop"
            >
              <div className="flex flex-col gap-4">
                {leftCol.map((item, idx) => (
                  <ArticleCard key={item.id} item={item} index={idx * 2 + 1} />
                ))}
              </div>
              <div className="flex flex-col gap-4">
                {rightCol.map((item, idx) => (
                  <ArticleCard key={item.id} item={item} index={idx * 2 + 2} />
                ))}
              </div>
            </div>
          </>
        )}

        <p className="text-center text-[10px] text-muted-foreground mt-6">
          {filtered.length} article{filtered.length !== 1 ? "s" : ""} — sorted
          by most recent
        </p>
      </div>
    </Layout>
  );
}
