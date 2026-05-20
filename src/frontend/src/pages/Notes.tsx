import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MOCK_QUESTIONS } from "@/data/mock";
import type { Note } from "@/types";
import {
  BookOpen,
  BookmarkCheck,
  Calculator,
  Check,
  Crown,
  Download,
  FileText,
  FlaskConical,
  Globe,
  Lightbulb,
  Loader2,
  Newspaper,
  Search,
  Star,
  Upload,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

/* ─── types ─────────────────────────────────────────────── */
type SubjectFilter =
  | "All"
  | "Mathematics"
  | "Reasoning"
  | "English"
  | "GK/GS"
  | "Science"
  | "Hindi"
  | "Current Affairs"
  | "Bookmarked";

type DownloadState = "not_downloaded" | "downloading" | "downloaded";

/* ─── localStorage helpers ───────────────────────────────── */
const OFFLINE_KEY = "lda_offline_notes";

function loadOfflineStates(): Record<string, DownloadState> {
  try {
    const raw = localStorage.getItem(OFFLINE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, DownloadState>) : {};
  } catch {
    return {};
  }
}

function saveOfflineState(noteId: string, state: DownloadState) {
  const current = loadOfflineStates();
  current[noteId] = state;
  localStorage.setItem(OFFLINE_KEY, JSON.stringify(current));
}

/* ─── Teacher notes localStorage helpers ─────────────────── */
const NOTES_STORAGE_KEY = "lda_teacher_notes";

function loadTeacherNotes(): Note[] {
  try {
    const raw = localStorage.getItem(NOTES_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Note[]) : [];
  } catch {
    return [];
  }
}

function loadAllBookmarkedQuestions(): {
  id: string;
  text: string;
  testId: string;
}[] {
  const results: { id: string; text: string; testId: string }[] = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key?.startsWith("lda_bookmarks_")) continue;
      const testId = key.replace("lda_bookmarks_", "");
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const ids = JSON.parse(raw) as string[];
      if (!Array.isArray(ids)) continue;
      for (const qId of ids) {
        const q = MOCK_QUESTIONS.find((mq) => mq.id === qId);
        if (q) results.push({ id: qId, text: q.text, testId });
      }
    }
  } catch {
    /* ignore */
  }
  return results;
}

/* ─── Subject filter tabs ─────────────────────────────────── */
const SUBJECT_FILTERS: {
  id: SubjectFilter;
  label: string;
  icon: React.ReactNode;
}[] = [
  { id: "All", label: "All", icon: <BookOpen className="w-3.5 h-3.5" /> },
  {
    id: "Mathematics",
    label: "Maths",
    icon: <Calculator className="w-3.5 h-3.5" />,
  },
  {
    id: "Reasoning",
    label: "Reasoning",
    icon: <Lightbulb className="w-3.5 h-3.5" />,
  },
  { id: "GK/GS", label: "GK/GS", icon: <Globe className="w-3.5 h-3.5" /> },
  {
    id: "Science",
    label: "Science",
    icon: <FlaskConical className="w-3.5 h-3.5" />,
  },
  {
    id: "English",
    label: "English",
    icon: <BookOpen className="w-3.5 h-3.5" />,
  },
  { id: "Hindi", label: "Hindi", icon: <BookOpen className="w-3.5 h-3.5" /> },
  {
    id: "Current Affairs",
    label: "Current Affairs",
    icon: <Newspaper className="w-3.5 h-3.5" />,
  },
  {
    id: "Bookmarked",
    label: "Bookmarked",
    icon: <Star className="w-3.5 h-3.5" />,
  },
];

/* ─── Badge styles ─────────────────────────────────────────── */
const SUBJECT_BADGE_COLORS: Record<string, string> = {
  Mathematics: "bg-blue-100 text-blue-700 border-blue-200",
  Reasoning: "bg-purple-100 text-purple-700 border-purple-200",
  "GK/GS": "bg-orange-100 text-orange-700 border-orange-200",
  English: "bg-green-100 text-green-700 border-green-200",
  General: "bg-teal-100 text-teal-700 border-teal-200",
  Science: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Hindi: "bg-pink-100 text-pink-700 border-pink-200",
  "Current Affairs": "bg-cyan-100 text-cyan-700 border-cyan-200",
};

/* ─── Note Card ──────────────────────────────────────────── */
interface NoteCardProps {
  note: Note;
  downloadState: DownloadState;
  progress: number;
  onDownload: (noteId: string) => void;
}

function NoteCard({
  note,
  downloadState,
  progress,
  onDownload,
}: NoteCardProps) {
  const isDownloaded = downloadState === "downloaded";
  const isDownloading = downloadState === "downloading";
  const badgeColor =
    SUBJECT_BADGE_COLORS[note.subject] ??
    "bg-muted text-muted-foreground border-border";

  return (
    <div
      className="relative bg-card rounded-xl border border-border shadow-sm overflow-hidden hover:shadow-md hover:border-primary/30 transition-all duration-200"
      style={
        isDownloaded
          ? {
              borderLeftWidth: "3px",
              borderLeftColor: "var(--color-green-500, #22c55e)",
            }
          : {}
      }
      data-ocid={`notes.item.${note.id}`}
    >
      {/* FREE / PREMIUM badge top-right */}
      <div className="absolute top-3 right-3 z-10">
        {note.isPremium ? (
          <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30">
            <Crown className="w-2.5 h-2.5" />
            PREMIUM
          </span>
        ) : (
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-500/15 text-green-600 border border-green-500/30">
            FREE
          </span>
        )}
      </div>

      <div className="p-4 flex gap-3">
        {/* PDF Icon column */}
        <div className="shrink-0 w-10 h-12 rounded-lg bg-destructive/10 border border-destructive/20 flex flex-col items-center justify-center gap-0.5 mt-0.5">
          <FileText className="w-5 h-5 text-destructive" />
          <span className="text-[8px] font-bold text-destructive">PDF</span>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="pr-16">
            <h3 className="font-display font-bold text-sm text-foreground line-clamp-2 leading-snug mb-1">
              {note.title}
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5 items-center mb-1.5">
            <span
              className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border ${badgeColor}`}
            >
              {note.subject}
            </span>
            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <BookOpen className="w-3 h-3" />
              {note.chapter}
            </span>
            {isDownloaded && (
              <span className="flex items-center gap-0.5 text-[10px] font-semibold text-green-600 bg-green-50 px-1.5 py-0.5 rounded border border-green-200">
                <Check className="w-2.5 h-2.5" />
                ऑफलाइन उपलब्ध
              </span>
            )}
          </div>

          <p className="text-[11px] text-muted-foreground line-clamp-2 mb-2">
            {note.description}
          </p>

          {/* Download progress */}
          {isDownloading && (
            <div className="mb-2">
              <div className="flex items-center gap-2 mb-1">
                <Loader2 className="w-3 h-3 text-primary animate-spin shrink-0" />
                <span className="text-[10px] text-primary font-medium">
                  Downloading... {progress}%
                </span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <span>{note.fileSize}</span>
              <span>·</span>
              <span className="flex items-center gap-0.5">
                <Download className="w-2.5 h-2.5" />
                {note.downloadCount >= 1000
                  ? `${(note.downloadCount / 1000).toFixed(0)}k`
                  : note.downloadCount}
              </span>
            </div>

            {isDownloaded ? (
              <span className="flex items-center gap-1 text-[10px] font-semibold text-green-600">
                <Check className="w-3 h-3" />
                Offline Ready
              </span>
            ) : isDownloading ? (
              <span className="text-[10px] text-muted-foreground">
                Saving...
              </span>
            ) : (
              <div className="flex items-center gap-1.5">
                <a
                  href={note.fileUrl}
                  download
                  aria-label={`Download ${note.title}`}
                >
                  <Button
                    size="sm"
                    className={`text-[10px] h-7 px-3 gap-1 font-bold ${
                      note.isPremium
                        ? "bg-accent hover:bg-accent/90 text-accent-foreground"
                        : "bg-primary hover:bg-primary/90 text-primary-foreground"
                    }`}
                    data-ocid={`notes.download_button.${note.id}`}
                  >
                    <Download className="w-3 h-3" />
                    {note.isPremium ? "Unlock PDF" : "Download PDF"}
                  </Button>
                </a>
                {!note.isPremium && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onDownload(note.id)}
                    className="text-[10px] h-7 px-2 gap-1 border-border hover:border-primary"
                    data-ocid={`notes.save_offline_button.${note.id}`}
                    aria-label="Save for offline"
                  >
                    <BookmarkCheck className="w-3 h-3" />
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Bookmarked questions panel ─────────────────────────── */
function BookmarkedQuestionsPanel() {
  const [items, setItems] = useState<
    { id: string; text: string; testId: string }[]
  >([]);
  useEffect(() => {
    setItems(loadAllBookmarkedQuestions());
    const onFocus = () => setItems(loadAllBookmarkedQuestions());
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, []);

  if (items.length === 0) {
    return (
      <div
        className="bg-card rounded-xl border border-border p-10 text-center space-y-3"
        data-ocid="notes.bookmarks_empty_state"
      >
        <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mx-auto">
          <Star className="w-7 h-7 text-muted-foreground" />
        </div>
        <h3 className="font-semibold text-foreground">
          No bookmarked questions yet
        </h3>
        <p className="text-sm text-muted-foreground max-w-xs mx-auto">
          Star any question during a mock test to save it here for quick
          revision.
        </p>
      </div>
    );
  }

  const grouped: Record<string, typeof items> = {};
  for (const item of items) {
    if (!grouped[item.testId]) grouped[item.testId] = [];
    grouped[item.testId].push(item);
  }

  return (
    <div className="space-y-4" data-ocid="notes.bookmarks_list">
      {Object.entries(grouped).map(([testId, qs]) => (
        <div
          key={testId}
          className="bg-card rounded-xl border border-border overflow-hidden"
        >
          <div className="px-4 py-3 bg-primary/5 border-b border-border flex items-center gap-2">
            <Star className="w-4 h-4 shrink-0 text-accent fill-accent" />
            <span className="font-semibold text-sm text-foreground">
              Test: {testId}
            </span>
            <span className="ml-auto text-[10px] bg-accent/20 text-accent font-bold px-1.5 py-0.5 rounded">
              {qs.length} saved
            </span>
          </div>
          <div className="divide-y divide-border">
            {qs.map((q, idx) => (
              <div key={q.id} className="px-4 py-3 flex items-start gap-3">
                <span className="shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center mt-0.5">
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-foreground font-medium">
                    {q.text}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 font-mono">
                    ID: {q.id}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── main component ─────────────────────────────────────── */
export default function Notes() {
  const [activeFilter, setActiveFilter] = useState<SubjectFilter>("All");
  const [search, setSearch] = useState("");
  const [offlineStates, setOfflineStates] =
    useState<Record<string, DownloadState>>(loadOfflineStates);
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});
  const [notes, setNotes] = useState<Note[]>(() => loadTeacherNotes());

  // Keep notes in sync if teacher uploads from another tab
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === NOTES_STORAGE_KEY) setNotes(loadTeacherNotes());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleDownloadOffline = (noteId: string) => {
    if (
      offlineStates[noteId] === "downloading" ||
      offlineStates[noteId] === "downloaded"
    )
      return;
    setOfflineStates((prev) => ({ ...prev, [noteId]: "downloading" }));
    setProgressMap((prev) => ({ ...prev, [noteId]: 0 }));
    let elapsed = 0;
    const interval = setInterval(() => {
      elapsed += 150;
      const prog = Math.min(100, Math.round((elapsed / 3000) * 100));
      setProgressMap((prev) => ({ ...prev, [noteId]: prog }));
      if (prog >= 100) {
        clearInterval(interval);
        setOfflineStates((prev) => {
          const next = { ...prev, [noteId]: "downloaded" as DownloadState };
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

  const filtered = useMemo(() => {
    if (activeFilter === "Bookmarked") return [];
    return notes.filter((n) => {
      const matchesSubject =
        activeFilter === "All" || n.subject === activeFilter;
      const matchesSearch =
        !search ||
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.subject.toLowerCase().includes(search.toLowerCase());
      return matchesSubject && matchesSearch;
    });
  }, [activeFilter, search, notes]);

  return (
    <Layout>
      {/* Page Header */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-3xl mx-auto px-4 py-6">
          <h1 className="font-display font-bold text-2xl text-primary-foreground mb-0.5">
            Study Notes
          </h1>
          <p className="text-xs text-primary-foreground/70">
            Subject-wise PDF notes — Free & Premium download karo
          </p>

          {/* Search bar */}
          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search notes, subject, chapter..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-10 text-sm bg-card text-foreground placeholder:text-muted-foreground border-border"
              data-ocid="notes.search_input"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground text-xs"
                data-ocid="notes.search_clear"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Subject Filter Tabs */}
      <div className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-3">
          <div
            className="flex gap-2 overflow-x-auto pb-0.5 -mx-4 px-4 no-scrollbar"
            role="tablist"
            aria-label="Subject filter tabs"
            data-ocid="notes.subject_tabs"
          >
            {SUBJECT_FILTERS.map((tab) => {
              const isActive = activeFilter === tab.id;
              const isBookmark = tab.id === "Bookmarked";
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-smooth shrink-0 border ${
                    isActive
                      ? isBookmark
                        ? "bg-accent text-accent-foreground border-accent shadow-sm"
                        : "bg-primary text-primary-foreground border-primary shadow-sm"
                      : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
                  }`}
                  data-ocid={`notes.subject_tab.${tab.id.toLowerCase().replace(/[\s/]/g, "_")}`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Notes Content */}
      <div className="max-w-3xl mx-auto px-4 py-5 space-y-4">
        {activeFilter === "Bookmarked" ? (
          <BookmarkedQuestionsPanel />
        ) : (
          <>
            {/* Stats row */}
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">
                  {filtered.length}
                </span>{" "}
                {filtered.length === 1 ? "note" : "notes"} available
                {activeFilter !== "All" && (
                  <>
                    {" "}
                    ·{" "}
                    <span className="font-semibold text-primary">
                      {activeFilter}
                    </span>
                  </>
                )}
              </p>
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="text-xs text-primary hover:underline"
                  data-ocid="notes.clear_search"
                >
                  Clear search
                </button>
              )}
            </div>

            {/* Notes grid */}
            {filtered.length > 0 ? (
              <div
                className="grid grid-cols-1 md:grid-cols-2 gap-3"
                data-ocid="notes.list"
              >
                {filtered.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    downloadState={offlineStates[note.id] ?? "not_downloaded"}
                    progress={progressMap[note.id] ?? 0}
                    onDownload={handleDownloadOffline}
                  />
                ))}
              </div>
            ) : (
              <div
                className="bg-card rounded-xl border border-border p-10 text-center space-y-3"
                data-ocid="notes.empty_state"
              >
                <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mx-auto">
                  <BookOpen className="w-7 h-7 text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-foreground">
                  {search
                    ? `"${search}" ke liye koi notes nahi mila`
                    : activeFilter !== "All"
                      ? `${activeFilter} ke liye abhi koi notes upload nahi hue`
                      : "Abhi koi notes upload nahi hue hain — Teacher ke notes yahan dikhenge"}
                </h3>
                <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                  {search
                    ? "Different keywords try karo."
                    : "Mahendra Sir jab notes upload karenge, woh yahan dikhenge."}
                </p>
              </div>
            )}

            {/* Coming Soon CTA */}
            <div
              className="rounded-xl border-2 border-dashed border-primary/30 bg-primary/5 p-5 flex items-start gap-4"
              data-ocid="notes.coming_soon"
            >
              <div className="shrink-0 w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center">
                <Upload className="w-5 h-5 text-primary" />
              </div>
              <div className="min-w-0">
                <h4 className="font-semibold text-sm text-foreground">
                  More notes coming soon — check back daily
                </h4>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  Our faculty team uploads new subject notes every day. Join our
                  Telegram channel for instant updates.
                </p>
                <a
                  href="https://t.me/+yBx8pzBGkDpmMzc1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-primary hover:underline"
                  data-ocid="notes.telegram_cta"
                >
                  Join Telegram for updates →
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}
