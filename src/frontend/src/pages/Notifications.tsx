import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MOCK_NOTIFICATIONS } from "@/data/mock";
import type { AppNotification, NotificationType } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BarChart2,
  Bell,
  CheckCheck,
  FileText,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const STORAGE_KEY = "lda_notifications";
const FILTER_KEY = "lda_notifications_filter";

// ── Helpers ──────────────────────────────────────────────────────────────────

function getRelativeTime(isoDate: string): string {
  const diff = Date.now() - new Date(isoDate).getTime();
  const mins = Math.floor(diff / 60000);
  const hrs = Math.floor(mins / 60);
  const days = Math.floor(hrs / 24);
  if (mins < 1) return "अभी";
  if (mins < 60) return `${mins} मिनट पहले`;
  if (hrs < 24) return `${hrs} घंटे पहले`;
  return `${days} दिन पहले`;
}

function loadReadState(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

function loadFilterState(): FilterPill {
  try {
    return (localStorage.getItem(FILTER_KEY) as FilterPill) ?? "all-types";
  } catch {
    return "all-types";
  }
}

// ── Icon & styling system ─────────────────────────────────────────────────────

function NotifIcon({ type }: { type: NotificationType }) {
  const cls = "w-5 h-5";
  if (type === "class") return <Video className={cls} />;
  if (type === "exam") return <FileText className={cls} />;
  if (type === "motivation") return <Sparkles className={cls} />;
  if (type === "result") return <BarChart2 className={cls} />;
  return <Bell className={cls} />;
}

function iconBgClass(type: NotificationType): string {
  if (type === "exam") return "bg-destructive/15 text-destructive";
  if (type === "class") return "bg-primary/15 text-primary";
  if (type === "motivation") return "bg-accent/20 text-accent-foreground";
  if (type === "result")
    return "bg-blue-500/15 text-blue-600 dark:text-blue-400";
  return "bg-muted text-muted-foreground";
}

function leftBorderClass(type: NotificationType, read: boolean): string {
  if (read) return "border-l-4 border-l-border/50";
  if (type === "exam") return "border-l-4 border-l-destructive";
  if (type === "class") return "border-l-4 border-l-primary";
  if (type === "motivation") return "border-l-4 border-l-accent";
  if (type === "result") return "border-l-4 border-l-blue-500";
  return "border-l-4 border-l-muted-foreground";
}

function scoreColor(score: number): string {
  if (score >= 80)
    return "bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border-emerald-500/40";
  if (score >= 60)
    return "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-yellow-500/40";
  return "bg-destructive/20 text-destructive border-destructive/40";
}

function urgencyBadge(urgency?: "urgent" | "upcoming" | "info") {
  if (urgency === "urgent")
    return (
      <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-bold rounded bg-destructive text-destructive-foreground uppercase tracking-wide">
        URGENT
      </span>
    );
  if (urgency === "upcoming")
    return (
      <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-bold rounded bg-accent/80 text-accent-foreground uppercase tracking-wide">
        UPCOMING
      </span>
    );
  return (
    <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-bold rounded bg-primary/15 text-primary uppercase tracking-wide">
      INFO
    </span>
  );
}

// ── Types ─────────────────────────────────────────────────────────────────────

type Tab = "all" | "unread" | "class" | "exam";
type FilterPill = "all-types" | "exam" | "class" | "motivation" | "result";

const TABS: { key: Tab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "unread", label: "Unread" },
  { key: "class", label: "Class Alerts" },
  { key: "exam", label: "Exam Updates" },
];

const FILTER_PILLS: { key: FilterPill; label: string; emoji: string }[] = [
  { key: "all-types", label: "All Types", emoji: "🔔" },
  { key: "exam", label: "Exam Alert", emoji: "📋" },
  { key: "class", label: "Class Update", emoji: "🎓" },
  { key: "motivation", label: "Motivation", emoji: "✨" },
  { key: "result", label: "Result", emoji: "📊" },
];

const EMPTY_STATE_MSGS: Record<FilterPill, { hi: string; en: string }> = {
  "all-types": { hi: "कोई सूचना नहीं", en: "No notifications yet" },
  exam: { hi: "कोई exam alert नहीं है अभी", en: "No exam alerts right now" },
  class: { hi: "कोई class update नहीं है", en: "No class updates yet" },
  motivation: {
    hi: "कोई motivational message नहीं",
    en: "No motivation messages yet",
  },
  result: { hi: "कोई result notification नहीं", en: "No test results yet" },
};

// ── Notification Card ─────────────────────────────────────────────────────────

function NotifCard({
  notif,
  onRead,
}: {
  notif: AppNotification;
  onRead: (id: string) => void;
}) {
  const isRead = notif.read;

  return (
    <button
      type="button"
      data-ocid={`notif-item-${notif.id}`}
      onClick={() => onRead(notif.id)}
      className={`w-full text-left flex gap-3 p-4 rounded-xl border transition-all cursor-pointer hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${leftBorderClass(
        notif.type,
        isRead,
      )} ${
        isRead
          ? "bg-card/60 border-border opacity-75 hover:opacity-100"
          : "bg-card border-border/80 shadow-sm"
      }`}
    >
      {/* Icon bubble */}
      <div
        className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${iconBgClass(notif.type)}`}
      >
        <NotifIcon type={notif.type} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {/* Title row */}
        <div className="flex items-start gap-2 mb-1">
          <p
            className={`flex-1 text-sm font-semibold leading-snug min-w-0 ${
              isRead ? "text-muted-foreground" : "text-foreground"
            } ${notif.type === "motivation" ? "italic" : ""}`}
          >
            {notif.title}
          </p>
          {!isRead && (
            <span className="flex-shrink-0 w-2 h-2 rounded-full bg-primary mt-1.5" />
          )}
          {isRead && (
            <span className="flex-shrink-0 text-muted-foreground/50 mt-0.5">
              <CheckCheck className="w-3.5 h-3.5" />
            </span>
          )}
        </div>

        {/* Urgency badge for exam */}
        {notif.type === "exam" && (
          <div className="mb-1.5">{urgencyBadge(notif.urgency)}</div>
        )}

        {/* Body */}
        <p
          className={`text-xs leading-relaxed line-clamp-2 mb-2 ${
            notif.type === "motivation"
              ? "italic text-foreground/80"
              : "text-muted-foreground"
          }`}
        >
          {notif.body}
        </p>

        {/* Footer row */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Score badge for result */}
            {notif.type === "result" && notif.score !== undefined && (
              <span
                className={`inline-flex items-center justify-center w-10 h-10 rounded-full border-2 text-sm font-bold flex-shrink-0 ${scoreColor(notif.score)}`}
              >
                {notif.score}%
              </span>
            )}
            {notif.subject && (
              <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                {notif.subject}
              </Badge>
            )}
            <span className="text-xs text-muted-foreground">
              {getRelativeTime(notif.timestamp)}
            </span>
          </div>

          {/* Action button */}
          <ActionButton notif={notif} />
        </div>

        {/* Mahendra Sir attribution for class */}
        {notif.type === "class" && (
          <p className="text-[10px] text-muted-foreground mt-1.5">
            👨‍🏫 Mahendra Sir — Ex-Army Officer
          </p>
        )}
      </div>
    </button>
  );
}

function ActionButton({ notif }: { notif: AppNotification }) {
  if (notif.type === "exam" && notif.actionLink) {
    return (
      <Link
        to={notif.actionLink}
        onClick={(e) => e.stopPropagation()}
        data-ocid={`notif-view-details-${notif.id}`}
        className="text-xs font-medium text-primary hover:underline flex items-center gap-0.5 whitespace-nowrap"
      >
        View Details →
      </Link>
    );
  }
  if (notif.type === "class" && notif.actionLink) {
    return (
      <Link
        to={notif.actionLink}
        onClick={(e) => e.stopPropagation()}
        data-ocid={`notif-join-live-${notif.id}`}
        className="text-xs font-semibold text-accent-foreground bg-accent/80 hover:bg-accent px-2.5 py-1 rounded-md transition-colors whitespace-nowrap"
      >
        Join Live 🔴
      </Link>
    );
  }
  if (notif.type === "motivation") {
    return (
      <button
        type="button"
        onClick={(e) => e.stopPropagation()}
        data-ocid={`notif-dismiss-${notif.id}`}
        className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-0.5 transition-colors"
      >
        <X className="w-3 h-3" />
        Dismiss
      </button>
    );
  }
  if (notif.type === "result" && notif.actionLink) {
    return (
      <Link
        to={notif.actionLink}
        onClick={(e) => e.stopPropagation()}
        data-ocid={`notif-view-result-${notif.id}`}
        className="text-xs font-medium text-primary hover:underline whitespace-nowrap"
      >
        View Result →
      </Link>
    );
  }
  return null;
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function NotificationsPage() {
  const [readState, setReadState] =
    useState<Record<string, boolean>>(loadReadState);
  const [activeTab, setActiveTab] = useState<Tab>("all");
  const [activeFilter, setActiveFilter] = useState<FilterPill>(loadFilterState);

  const notifications: AppNotification[] = MOCK_NOTIFICATIONS.map((n) => ({
    ...n,
    read: readState[n.id] !== undefined ? readState[n.id] : n.read,
  }));

  const unreadCount = notifications.filter((n) => !n.read).length;

  function markRead(id: string) {
    setReadState((prev) => {
      const next = { ...prev, [id]: true };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }

  function markAllRead() {
    const next: Record<string, boolean> = {};
    for (const n of notifications) {
      next[n.id] = true;
    }
    setReadState(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  function setFilter(pill: FilterPill) {
    setActiveFilter(pill);
    localStorage.setItem(FILTER_KEY, pill);
  }

  useEffect(() => {
    document.title = "Notifications — LDA Defence Classes";
  }, []);

  // Tab filter first
  const afterTab = notifications.filter((n) => {
    if (activeTab === "unread") return !n.read;
    if (activeTab === "class") return n.type === "class";
    if (activeTab === "exam") return n.type === "exam";
    return true;
  });

  // Then pill filter
  const filtered = afterTab.filter((n) => {
    if (activeFilter === "all-types") return true;
    return n.type === activeFilter;
  });

  const tabsWithCount = TABS.map((t) => ({
    ...t,
    label:
      t.key === "unread" && unreadCount > 0
        ? `Unread (${unreadCount})`
        : t.label,
  }));

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-40">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="p-1.5 rounded-lg hover:bg-muted transition-colors"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </Link>
            <div>
              <h1 className="font-display text-lg font-bold text-foreground leading-tight">
                सूचनाएं
              </h1>
              <p className="text-xs text-muted-foreground">
                Smart Notifications
              </p>
            </div>
          </div>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={markAllRead}
              data-ocid="notif-mark-all-read"
              className="text-primary text-xs gap-1.5"
            >
              <CheckCheck className="w-4 h-4" />
              Mark All Read
            </Button>
          )}
        </div>

        {/* Tabs */}
        <div
          className="max-w-2xl mx-auto px-4 pb-0 flex gap-0 overflow-x-auto scrollbar-hide"
          role="tablist"
          aria-label="Notification categories"
        >
          {tabsWithCount.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.key}
              onClick={() => setActiveTab(tab.key)}
              data-ocid={`notif-tab-${tab.key}`}
              className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors flex-shrink-0 ${
                activeTab === tab.key
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Filter Pills */}
      <div className="bg-card border-b border-border/60">
        <div className="max-w-2xl mx-auto px-4 py-2 flex gap-2 overflow-x-auto scrollbar-hide">
          {FILTER_PILLS.map((pill) => (
            <button
              key={pill.key}
              type="button"
              onClick={() => setFilter(pill.key)}
              data-ocid={`notif-filter-${pill.key}`}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all border-2 whitespace-nowrap ${
                activeFilter === pill.key
                  ? "bg-accent text-accent-foreground border-accent"
                  : "bg-transparent text-foreground border-border hover:border-accent/50"
              }`}
            >
              <span>{pill.emoji}</span>
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <main className="max-w-2xl mx-auto px-4 py-4 space-y-2.5 pb-24">
        {filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-20 text-center"
            data-ocid="notif-empty-state"
          >
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4 text-3xl">
              {FILTER_PILLS.find((p) => p.key === activeFilter)?.emoji ?? "🔔"}
            </div>
            <p className="font-display text-lg font-semibold text-foreground mb-1">
              {EMPTY_STATE_MSGS[activeFilter].hi}
            </p>
            <p className="text-sm text-muted-foreground">
              {EMPTY_STATE_MSGS[activeFilter].en}
            </p>
          </div>
        ) : (
          filtered.map((notif) => (
            <NotifCard key={notif.id} notif={notif} onRead={markRead} />
          ))
        )}
      </main>
    </div>
  );
}
