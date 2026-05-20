import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { WHATSAPP_LINK } from "@/data/mock";
import type { VideoLesson } from "@/types";
import {
  BookOpen,
  Brain,
  Calculator,
  CalendarClock,
  CheckCircle,
  Clock,
  Globe,
  Loader2,
  Lock,
  Newspaper,
  Play,
  Radio,
  Search,
  Shield,
  Upload,
  Video,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

// ── Types ─────────────────────────────────────────────────────────────────────
type Subject = "all" | VideoLesson["subject"];
type Level = "all" | VideoLesson["level"];
type TabView = "live" | "upload";

// ── Helpers ───────────────────────────────────────────────────────────────────
function getCountdownParts(scheduledAt: string): {
  display: string;
  isPast: boolean;
  isLive: boolean;
} {
  const diff = new Date(scheduledAt).getTime() - Date.now();
  const isPast = diff <= 0;
  const isLive = isPast && diff > -5400000; // within 90 min window
  if (isLive) return { display: "LIVE NOW", isPast: true, isLive: true };
  if (isPast) return { display: "Class Ended", isPast: true, isLive: false };
  const totalSec = Math.floor(diff / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (h >= 24) {
    const d = Math.floor(h / 24);
    const rh = h % 24;
    return { display: `${d}d ${rh}h ${m}m`, isPast: false, isLive: false };
  }
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    display: `${pad(h)}:${pad(m)}:${pad(s)}`,
    isPast: false,
    isLive: false,
  };
}

function formatSchedule(scheduledAt: string): string {
  const d = new Date(scheduledAt);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const tomorrow = new Date(today.getTime() + 86400000);
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const timeStr = d.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  if (target.getTime() === today.getTime()) return `Aaj ${timeStr}`;
  if (target.getTime() === tomorrow.getTime()) return `Kal ${timeStr}`;
  return `${d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  })} ${timeStr}`;
}

// ── Subject config ─────────────────────────────────────────────────────────────
const SUBJECT_TABS: {
  key: Subject;
  label: string;
  icon: React.ReactNode;
  color: string;
}[] = [
  {
    key: "all",
    label: "All",
    icon: <BookOpen className="w-4 h-4" />,
    color: "bg-primary text-primary-foreground",
  },
  {
    key: "maths",
    label: "Maths",
    icon: <Calculator className="w-4 h-4" />,
    color: "bg-blue-700 text-white",
  },
  {
    key: "reasoning",
    label: "Reasoning",
    icon: <Brain className="w-4 h-4" />,
    color: "bg-purple-700 text-white",
  },
  {
    key: "gk",
    label: "GK",
    icon: <Globe className="w-4 h-4" />,
    color: "bg-yellow-600 text-white",
  },
  {
    key: "science",
    label: "Science",
    icon: <BookOpen className="w-4 h-4" />,
    color: "bg-cyan-700 text-white",
  },
  {
    key: "english",
    label: "English",
    icon: <BookOpen className="w-4 h-4" />,
    color: "bg-emerald-700 text-white",
  },
  {
    key: "hindi",
    label: "Hindi",
    icon: <BookOpen className="w-4 h-4" />,
    color: "bg-orange-700 text-white",
  },
  {
    key: "current-affairs",
    label: "Current Affairs",
    icon: <Newspaper className="w-4 h-4" />,
    color: "bg-red-700 text-white",
  },
];

const SUBJECT_BADGE: Record<string, string> = {
  maths: "bg-blue-900/60 text-blue-400 border-blue-700/60",
  reasoning: "bg-purple-900/60 text-purple-400 border-purple-700/60",
  gk: "bg-yellow-900/60 text-yellow-400 border-yellow-700/60",
  science: "bg-cyan-900/60 text-cyan-400 border-cyan-700/60",
  english: "bg-emerald-900/60 text-emerald-400 border-emerald-700/60",
  hindi: "bg-orange-900/60 text-orange-400 border-orange-700/60",
  "current-affairs": "bg-red-900/60 text-red-400 border-red-700/60",
};

const LEVEL_CHIPS: { key: Level; label: string }[] = [
  { key: "all", label: "All Levels" },
  { key: "beginner", label: "Beginner" },
  { key: "intermediate", label: "Intermediate" },
  { key: "advanced", label: "Advanced" },
];

const SUBJECT_OPTIONS = [
  "maths",
  "reasoning",
  "gk",
  "science",
  "english",
  "hindi",
  "current-affairs",
] as const;

// ── Countdown Badge ───────────────────────────────────────────────────────────
function CountdownBadge({ scheduledAt }: { scheduledAt: string }) {
  const [parts, setParts] = useState(() => getCountdownParts(scheduledAt));

  useEffect(() => {
    const id = setInterval(
      () => setParts(getCountdownParts(scheduledAt)),
      1000,
    );
    return () => clearInterval(id);
  }, [scheduledAt]);

  if (parts.isLive) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded bg-red-600 text-white animate-pulse">
        <span className="w-1.5 h-1.5 rounded-full bg-white inline-block animate-ping" />
        LIVE NOW
      </span>
    );
  }
  if (parts.isPast) {
    return (
      <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground">
        <Clock className="w-3 h-3" />
        Class Ended
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded bg-red-600/20 text-red-400 border border-red-500/40 font-mono">
      <Clock className="w-3 h-3" />
      {parts.display}
    </span>
  );
}

// ── Inline Video Player ───────────────────────────────────────────────────────
function InlinePlayer({
  video,
  onClose,
}: {
  video: VideoLesson;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-card rounded-xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-sm text-foreground truncate">
              {video.title}
            </h3>
            <p className="text-xs text-muted-foreground">
              👤 {video.instructor}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ml-3 shrink-0 w-8 h-8 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Close player"
            data-ocid="live_classes.close_player_button"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {video.fileUrl ? (
          <video
            src={video.fileUrl}
            controls
            autoPlay
            className="w-full aspect-video bg-black"
            data-ocid="live_classes.canvas_target"
          >
            <track kind="captions" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <div className="aspect-video flex items-center justify-center bg-muted">
            <p className="text-muted-foreground text-sm">
              Video file not available
            </p>
          </div>
        )}
        <div className="px-4 py-3 text-xs text-muted-foreground">
          {video.description}
        </div>
      </div>
    </div>
  );
}

// ── Video Card ────────────────────────────────────────────────────────────────
function VideoCard({
  video,
  index,
  onWatch,
}: {
  video: VideoLesson;
  index: number;
  onWatch: (v: VideoLesson) => void;
}) {
  const scheduled = video.scheduledAt;
  const isFuture = scheduled
    ? new Date(scheduled).getTime() > Date.now()
    : false;
  const isLive = scheduled
    ? new Date(scheduled).getTime() - Date.now() <= 0 &&
      new Date(scheduled).getTime() - Date.now() > -5400000
    : false;
  const canWatch = video.fileUrl && !isFuture;

  return (
    <article
      className="relative bg-card rounded-xl border border-border shadow-sm overflow-hidden hover:shadow-md hover:border-accent/40 transition-all duration-200 flex flex-col"
      data-ocid={`live_classes.item.${index}`}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden">
        <div
          className={`w-full h-full flex flex-col items-center justify-center ${
            isLive
              ? "bg-gradient-to-br from-red-900/90 to-red-800/80"
              : isFuture
                ? "bg-gradient-to-br from-primary/80 to-secondary/90"
                : "bg-gradient-to-br from-muted to-card"
          }`}
        >
          {isLive ? (
            <Radio className="w-10 h-10 text-red-300 animate-pulse mb-2" />
          ) : isFuture ? (
            <CalendarClock className="w-10 h-10 text-accent mb-2" />
          ) : canWatch ? (
            <Play className="w-10 h-10 text-accent mb-2" />
          ) : (
            <Video className="w-10 h-10 text-muted-foreground/40 mb-2" />
          )}
          <span className="text-xs font-bold text-foreground/70">
            {isLive ? "🔴 LIVE NOW" : isFuture ? "Coming Soon" : "Watch Now"}
          </span>
        </div>

        {/* Live badge top-left */}
        {(isLive || isFuture) && (
          <span
            className={`absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 text-xs font-bold rounded ${
              isLive
                ? "bg-red-600 text-white"
                : "bg-accent/80 text-accent-foreground"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full bg-white inline-block ${isLive ? "animate-ping" : ""}`}
            />
            {isLive ? "LIVE" : "UPCOMING"}
          </span>
        )}

        {/* Subject badge top-right */}
        <span
          className={`absolute top-2 right-2 px-2 py-0.5 text-[10px] font-bold rounded border ${
            SUBJECT_BADGE[video.subject] ??
            "bg-muted text-muted-foreground border-border"
          }`}
        >
          {video.subject === "current-affairs"
            ? "CA"
            : video.subject.toUpperCase()}
        </span>
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col flex-1 gap-1.5">
        <h3 className="text-sm font-semibold text-foreground line-clamp-2 min-w-0 leading-snug">
          {video.title}
        </h3>
        <p className="text-xs text-muted-foreground">
          👤 {video.instructor} · ⏱ {video.duration}
        </p>

        {scheduled && (
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <CalendarClock className="w-3 h-3 flex-shrink-0" />
              {formatSchedule(scheduled)}
            </span>
            <CountdownBadge scheduledAt={scheduled} />
          </div>
        )}

        <Badge
          variant="outline"
          className={`w-fit text-xs px-1.5 py-0 ${
            video.level === "beginner"
              ? "border-emerald-500/40 text-emerald-400"
              : video.level === "advanced"
                ? "border-red-500/40 text-red-400"
                : "border-yellow-500/40 text-yellow-400"
          }`}
        >
          {video.level}
        </Badge>

        {video.description && (
          <p className="text-[11px] text-muted-foreground line-clamp-2">
            {video.description}
          </p>
        )}

        {/* Action */}
        <div className="mt-auto pt-1">
          {isFuture ? (
            <Button
              size="sm"
              className="w-full text-xs bg-emerald-700 hover:bg-emerald-600 text-white border-0"
              onClick={() => window.open(WHATSAPP_LINK, "_blank")}
              data-ocid={`live_classes.join_button.${index}`}
            >
              <Radio className="w-3 h-3 mr-1" />
              Join Live Class
            </Button>
          ) : canWatch ? (
            <Button
              size="sm"
              className="w-full text-xs font-bold border-0"
              style={{
                background:
                  "linear-gradient(135deg, #b8962b 0%, #D4AF37 50%, #c9a830 100%)",
                color: "#0a0a0a",
              }}
              onClick={() => onWatch(video)}
              data-ocid={`live_classes.watch_button.${index}`}
            >
              <Play className="w-3 h-3 mr-1" />
              Watch Now
            </Button>
          ) : (
            <Button
              size="sm"
              variant="outline"
              className="w-full text-xs border-border text-muted-foreground cursor-not-allowed"
              disabled
              data-ocid={`live_classes.watch_button.${index}`}
            >
              <Lock className="w-3 h-3 mr-1" />
              Video Coming Soon
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

// ── Upload Section (Teacher Only) ─────────────────────────────────────────────
interface UploadedVideo {
  id: string;
  file: File;
  meta: {
    title: string;
    subject: (typeof SUBJECT_OPTIONS)[number];
    level: "beginner" | "intermediate" | "advanced";
    duration: string;
    scheduledAt: string;
    description: string;
  };
}

interface UploadSectionProps {
  onUploadComplete: (video: VideoLesson) => void;
}

function UploadSection({ onUploadComplete }: UploadSectionProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploadedVideo, setUploadedVideo] = useState<UploadedVideo | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    title: "",
    subject: "maths" as (typeof SUBJECT_OPTIONS)[number],
    level: "beginner" as "beginner" | "intermediate" | "advanced",
    duration: "",
    scheduledAt: "",
    description: "",
  });

  function handleFileDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (
      f &&
      (f.type.startsWith("video/") ||
        f.name.endsWith(".mp4") ||
        f.name.endsWith(".webm"))
    ) {
      setFile(f);
      setError(null);
    } else {
      setError("Sirf MP4 ya WebM video files accept hoti hain.");
    }
  }

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      if (!file) return setError("Video file select karo.");
      if (!formData.title.trim())
        return setError("Video title likhna zaroori hai.");
      if (!formData.scheduledAt)
        return setError("Scheduled date & time select karo.");

      try {
        setIsUploading(true);
        setProgress(0);
        // Simulate upload progress
        await new Promise<void>((resolve) => {
          let pct = 0;
          const iv = setInterval(() => {
            pct = Math.min(100, pct + Math.floor(Math.random() * 12) + 4);
            setProgress(pct);
            if (pct >= 100) {
              clearInterval(iv);
              resolve();
            }
          }, 250);
        });

        const fileUrl = URL.createObjectURL(file);
        const newVideo: VideoLesson = {
          id: `vid-${Date.now()}`,
          subject: formData.subject,
          title: formData.title,
          description: formData.description,
          duration: formData.duration || "—",
          fileUrl,
          instructor: "Mahendra Sir",
          level: formData.level,
          views: 0,
          isLocked: false,
          tags: [formData.subject, "Live Class"],
          classType: "live",
          scheduledAt: formData.scheduledAt,
          uploadedAt: Date.now(),
        };

        setUploadedVideo({
          id: newVideo.id,
          file,
          meta: {
            title: formData.title,
            subject: formData.subject,
            level: formData.level,
            duration: formData.duration,
            scheduledAt: formData.scheduledAt,
            description: formData.description,
          },
        });
        onUploadComplete(newVideo);

        // Reset form
        setFile(null);
        setFormData({
          title: "",
          subject: "maths",
          level: "beginner",
          duration: "",
          scheduledAt: "",
          description: "",
        });
        if (fileInputRef.current) fileInputRef.current.value = "";
      } catch {
        setError(
          "Upload fail hua. Dobara try karo ya WhatsApp karo: 7049023083",
        );
      } finally {
        setIsUploading(false);
      }
    },
    [file, formData, onUploadComplete],
  );

  if (uploadedVideo) {
    return (
      <div className="space-y-4">
        <div
          className="flex items-start gap-3 bg-emerald-900/20 border border-emerald-700/40 rounded-xl p-5"
          data-ocid="live_classes.upload_success"
        >
          <CheckCircle className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-emerald-400 text-sm mb-1">
              🎉 Video successfully upload ho gayi!
            </p>
            <p className="text-[11px] text-muted-foreground">
              <span className="font-semibold text-foreground">
                {uploadedVideo.meta.title}
              </span>{" "}
              ab Live Classes tab mein available hai — students dekh sakte hain.
            </p>
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          className="w-full text-sm border-border"
          onClick={() => setUploadedVideo(null)}
          data-ocid="live_classes.upload_again_button"
        >
          <Upload className="w-4 h-4 mr-2" />
          Aur ek video upload karo
        </Button>
      </div>
    );
  }

  return (
    <div
      className="rounded-xl border border-dashed border-accent/40 bg-card/60 p-5"
      data-ocid="live_classes.upload_section"
    >
      {/* Teacher-only badge */}
      <div className="flex items-center gap-2 mb-3 bg-amber-900/20 border border-amber-700/40 rounded-lg px-3 py-2">
        <Lock className="w-4 h-4 text-amber-400 shrink-0" />
        <p className="text-xs font-semibold text-amber-400">
          Teacher / Admin Only — Sirf Mahendra Sir ya Admin upload kar sakte
          hain
        </p>
      </div>

      <div className="flex items-center gap-2 mb-5">
        <div className="w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
          <Upload className="w-4 h-4 text-accent" />
        </div>
        <div>
          <h3 className="font-semibold text-sm text-foreground">
            📹 Live Class Video Upload Karo
          </h3>
          <p className="text-[11px] text-muted-foreground">
            MP4 ya WebM video file + class details fill karo
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        {/* Title */}
        <div className="space-y-1.5">
          <Label
            htmlFor="vid-title"
            className="text-xs text-muted-foreground font-medium"
          >
            Class Title *
          </Label>
          <Input
            id="vid-title"
            placeholder="e.g. Army GD Maths — Percentage & Profit/Loss"
            value={formData.title}
            onChange={(e) =>
              setFormData((p) => ({ ...p, title: e.target.value }))
            }
            className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
            data-ocid="live_classes.title_input"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Subject */}
          <div className="space-y-1.5">
            <Label
              htmlFor="vid-subject"
              className="text-xs text-muted-foreground font-medium"
            >
              Subject *
            </Label>
            <select
              id="vid-subject"
              value={formData.subject}
              onChange={(e) =>
                setFormData((p) => ({
                  ...p,
                  subject: e.target.value as (typeof SUBJECT_OPTIONS)[number],
                }))
              }
              className="w-full h-9 rounded-md border border-border bg-background text-foreground text-sm px-3 focus:outline-none focus:border-accent/60"
              data-ocid="live_classes.subject_select"
            >
              {SUBJECT_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s === "current-affairs"
                    ? "Current Affairs"
                    : s.charAt(0).toUpperCase() + s.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Level */}
          <div className="space-y-1.5">
            <Label
              htmlFor="vid-level"
              className="text-xs text-muted-foreground font-medium"
            >
              Level *
            </Label>
            <select
              id="vid-level"
              value={formData.level}
              onChange={(e) =>
                setFormData((p) => ({
                  ...p,
                  level: e.target.value as
                    | "beginner"
                    | "intermediate"
                    | "advanced",
                }))
              }
              className="w-full h-9 rounded-md border border-border bg-background text-foreground text-sm px-3 focus:outline-none focus:border-accent/60"
              data-ocid="live_classes.level_select"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Duration */}
          <div className="space-y-1.5">
            <Label
              htmlFor="vid-duration"
              className="text-xs text-muted-foreground font-medium"
            >
              Duration
            </Label>
            <Input
              id="vid-duration"
              placeholder="e.g. 45 min"
              value={formData.duration}
              onChange={(e) =>
                setFormData((p) => ({ ...p, duration: e.target.value }))
              }
              className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
              data-ocid="live_classes.duration_input"
            />
          </div>

          {/* Scheduled Date+Time */}
          <div className="space-y-1.5">
            <Label
              htmlFor="vid-schedule"
              className="text-xs text-muted-foreground font-medium"
            >
              Scheduled Date & Time *
            </Label>
            <Input
              id="vid-schedule"
              type="datetime-local"
              value={formData.scheduledAt}
              onChange={(e) =>
                setFormData((p) => ({ ...p, scheduledAt: e.target.value }))
              }
              className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
              data-ocid="live_classes.schedule_input"
            />
          </div>
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <Label
            htmlFor="vid-desc"
            className="text-xs text-muted-foreground font-medium"
          >
            Description (optional)
          </Label>
          <textarea
            id="vid-desc"
            placeholder="Class ke baare mein short description..."
            value={formData.description}
            onChange={(e) =>
              setFormData((p) => ({ ...p, description: e.target.value }))
            }
            rows={2}
            className="w-full rounded-md border border-border bg-background text-foreground text-sm px-3 py-2 focus:outline-none focus:border-accent/60 resize-none"
            data-ocid="live_classes.description_textarea"
          />
        </div>

        {/* Video file dropzone */}
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground font-medium">
            Video File * (MP4 / WebM, Max 500MB)
          </Label>
          <button
            type="button"
            className={`relative w-full min-h-[80px] rounded-lg border-2 border-dashed flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-colors px-4 py-3 ${
              dragOver
                ? "border-accent bg-accent/10"
                : file
                  ? "border-emerald-500/60 bg-emerald-900/10"
                  : "border-border bg-background/50 hover:border-accent/50"
            }`}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleFileDrop}
            data-ocid="live_classes.dropzone"
          >
            {file ? (
              <>
                <CheckCircle className="w-5 h-5 text-emerald-400" />
                <span className="text-xs font-semibold text-emerald-400">
                  {file.name}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {(file.size / (1024 * 1024)).toFixed(1)} MB · Click to change
                </span>
              </>
            ) : (
              <>
                <Video className="w-5 h-5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  Click ya drag karke MP4/WebM video select karo
                </span>
                <span className="text-[10px] text-muted-foreground/60">
                  MP4, WebM · Max 500MB
                </span>
              </>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="video/mp4,video/webm,.mp4,.webm"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) {
                  setFile(f);
                  setError(null);
                }
              }}
              data-ocid="live_classes.upload_button"
            />
          </button>
        </div>

        {error && (
          <p
            className="text-xs text-red-400 bg-red-900/20 rounded-lg px-3 py-2 border border-red-800/40"
            data-ocid="live_classes.upload_error_state"
          >
            ⚠️ {error}
          </p>
        )}

        {isUploading && (
          <div
            className="space-y-1.5"
            data-ocid="live_classes.upload_loading_state"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Loader2 className="w-3.5 h-3.5 text-accent animate-spin" />
                <span className="text-xs text-accent font-medium">
                  Uploading video...
                </span>
              </div>
              <span className="text-xs font-mono font-bold text-accent">
                {progress}%
              </span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-accent rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <Button
          type="submit"
          disabled={isUploading || !file}
          className="w-full h-10 text-sm font-bold bg-accent hover:bg-accent/90 text-accent-foreground disabled:opacity-60"
          data-ocid="live_classes.upload_submit_button"
        >
          {isUploading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Upload className="w-4 h-4 mr-2" />
              Video Upload Karo
            </>
          )}
        </Button>

        <p className="text-[10px] text-muted-foreground text-center flex items-center justify-center gap-1">
          <Shield className="w-3 h-3" />
          Video upload hone ke baad saare students ke liye available ho jayegi
        </p>
      </form>
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function LiveClasses() {
  const { isTeacher } = useAuth();
  const [activeTab, setActiveTab] = useState<TabView>("live");
  const [activeSubject, setActiveSubject] = useState<Subject>("all");
  const [activeLevel, setActiveLevel] = useState<Level>("all");
  const [search, setSearch] = useState("");
  const [videos, setVideos] = useState<VideoLesson[]>([]);
  const [playingVideo, setPlayingVideo] = useState<VideoLesson | null>(null);

  const handleUploadComplete = useCallback((video: VideoLesson) => {
    setVideos((prev) => [video, ...prev]);
    setActiveTab("live");
  }, []);

  const filtered = videos.filter((v) => {
    const matchSubject = activeSubject === "all" || v.subject === activeSubject;
    const matchLevel = activeLevel === "all" || v.level === activeLevel;
    const matchSearch =
      !search || v.title.toLowerCase().includes(search.toLowerCase());
    return matchSubject && matchLevel && matchSearch;
  });

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-card border-b border-border py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center border border-accent/30">
              <Radio className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-foreground">
                Live Classes
              </h1>
              <p className="text-xs text-muted-foreground">
                Mahendra Sir ke saath real-time live classes — Hinglish mein
              </p>
            </div>
          </div>

          {/* Tab switcher */}
          <div className="flex gap-2 mt-4" data-ocid="live_classes.tabs">
            <button
              type="button"
              onClick={() => setActiveTab("live")}
              className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-colors ${
                activeTab === "live"
                  ? "bg-accent text-accent-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground border border-border"
              }`}
              data-ocid="live_classes.browse_tab"
            >
              📺 Live Classes
            </button>
            {isTeacher && (
              <button
                type="button"
                onClick={() => setActiveTab("upload")}
                className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-colors ${
                  activeTab === "upload"
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground border border-border"
                }`}
                data-ocid="live_classes.upload_tab"
              >
                📤 Upload Class{" "}
                <span className="text-[9px] opacity-70">(Teacher Only)</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Live tab content */}
      {activeTab === "live" && (
        <>
          {/* Filter bar */}
          <div className="bg-background/90 backdrop-blur border-b border-border sticky top-[56px] z-10">
            <div className="max-w-5xl mx-auto px-4 py-2.5 space-y-2">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Live class search karein..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full h-9 bg-background border border-border rounded-md pl-9 pr-8 text-sm text-foreground focus:outline-none focus:border-accent/60"
                  data-ocid="live_classes.search_input"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Subject tabs */}
              <div
                className="flex gap-2 overflow-x-auto pb-0.5 -mx-4 px-4 no-scrollbar"
                data-ocid="live_classes.subject_tabs"
              >
                {SUBJECT_TABS.map((tab) => (
                  <button
                    type="button"
                    key={tab.key}
                    onClick={() => setActiveSubject(tab.key)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all shrink-0 border ${
                      activeSubject === tab.key
                        ? `${tab.color} border-transparent shadow`
                        : "bg-card text-muted-foreground border-border hover:bg-muted"
                    }`}
                    data-ocid={`live_classes.subject_tab.${tab.key}`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Level filter */}
              <div className="flex gap-2 flex-wrap">
                {LEVEL_CHIPS.map((chip) => (
                  <button
                    type="button"
                    key={chip.key}
                    onClick={() => setActiveLevel(chip.key)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all border ${
                      activeLevel === chip.key
                        ? "bg-accent text-accent-foreground border-transparent"
                        : "bg-card text-muted-foreground border-border hover:bg-muted"
                    }`}
                    data-ocid={`live_classes.level_filter.${chip.key}`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Classes grid */}
          <div className="max-w-5xl mx-auto px-4 py-5 space-y-4">
            {filtered.length === 0 ? (
              <div
                className="bg-card rounded-xl border border-border p-12 text-center space-y-4"
                data-ocid="live_classes.empty_state"
              >
                <div className="w-16 h-16 rounded-full bg-muted/60 flex items-center justify-center mx-auto">
                  <Video className="w-8 h-8 text-muted-foreground/40" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-base mb-2">
                    {search || activeSubject !== "all" || activeLevel !== "all"
                      ? "Koi class nahi mili"
                      : "Abhi koi video upload nahi hua"}
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-xs mx-auto leading-relaxed">
                    {search || activeSubject !== "all" || activeLevel !== "all"
                      ? "Search ya filter change karein — ya saari classes dekhne ke liye reset karein."
                      : "Mahendra Sir jald hi class upload karenge! Tab tak WhatsApp group join karein aur class ka wait karein."}
                  </p>
                </div>
                {search || activeSubject !== "all" || activeLevel !== "all" ? (
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-xs"
                    onClick={() => {
                      setSearch("");
                      setActiveSubject("all");
                      setActiveLevel("all");
                    }}
                    data-ocid="live_classes.reset_filters_button"
                  >
                    Saare filters hatao
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    className="text-xs bg-emerald-700 hover:bg-emerald-600 text-white border-0"
                    onClick={() => window.open(WHATSAPP_LINK, "_blank")}
                    data-ocid="live_classes.whatsapp_button"
                  >
                    Join WhatsApp Group (7049023083)
                  </Button>
                )}
              </div>
            ) : (
              <>
                <p className="text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {filtered.length}
                  </span>{" "}
                  live {filtered.length === 1 ? "class" : "classes"} available
                </p>
                <div
                  className="grid grid-cols-2 md:grid-cols-3 gap-4"
                  data-ocid="live_classes.list"
                >
                  {filtered.map((video, i) => (
                    <VideoCard
                      key={video.id}
                      video={video}
                      index={i + 1}
                      onWatch={setPlayingVideo}
                    />
                  ))}
                </div>
              </>
            )}

            {/* WhatsApp CTA */}
            <div className="rounded-xl border border-border bg-card p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-600/15 flex items-center justify-center shrink-0">
                <Radio className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="font-semibold text-sm text-foreground">
                  Zyada live classes ke liye join karein
                </h4>
                <p className="text-xs text-muted-foreground mt-0.5">
                  WhatsApp group mein daily class schedule, reminder aur
                  Mahendra Sir ke notes milte hain — free mein.
                </p>
              </div>
              <Button
                size="sm"
                className="bg-emerald-700 hover:bg-emerald-600 text-white border-0 text-xs shrink-0"
                onClick={() => window.open(WHATSAPP_LINK, "_blank")}
                data-ocid="live_classes.whatsapp_cta_button"
              >
                Join WhatsApp Group
              </Button>
            </div>
          </div>
        </>
      )}

      {/* Upload tab content */}
      {activeTab === "upload" && (
        <div className="max-w-lg mx-auto px-4 py-5">
          <UploadSection onUploadComplete={handleUploadComplete} />
        </div>
      )}

      {/* Inline player overlay */}
      {playingVideo && (
        <InlinePlayer
          video={playingVideo}
          onClose={() => setPlayingVideo(null)}
        />
      )}
    </Layout>
  );
}
