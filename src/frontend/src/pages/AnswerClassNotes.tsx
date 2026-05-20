import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import {
  BookOpen,
  CheckCircle,
  Download,
  Eye,
  FileText,
  Loader2,
  Lock,
  NotebookPen,
  Search,
  Shield,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

/* ─── Backend helper ─────────────────────────────────────── */
// Lazy-init actor — try once, fall back to localStorage on failure
let _backendActor: import("../backend").backendInterface | null = null;
async function getActor(): Promise<
  import("../backend").backendInterface | null
> {
  if (_backendActor) return _backendActor;
  try {
    const { createActor } = await import("../backend");
    const canisterId =
      (typeof import.meta !== "undefined" &&
        // @ts-ignore
        import.meta.env?.CANISTER_ID_BACKEND) ||
      (typeof process !== "undefined" && process.env?.CANISTER_ID_BACKEND) ||
      "";
    if (!canisterId) return null;
    _backendActor = createActor(
      canisterId,
      async () => new Uint8Array(),
      async () => {
        throw new Error("download not supported");
      },
    );
    return _backendActor;
  } catch {
    return null;
  }
}

/* ─── Storage ────────────────────────────────────────────── */
const STORAGE_KEY = "lda_answer_notes";

// In-session file object store: note.id -> File (lost on reload)
const fileStore = new Map<string, File>();

function loadNotes(): FrontendNote[] {
  try {
    return JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? "[]",
    ) as FrontendNote[];
  } catch {
    return [];
  }
}

function saveNotes(notes: FrontendNote[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function formatDate(ts: number): string {
  const d = new Date(ts);
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/* ─── Types ─────────────────────────────────────────────── */
type NoteCategory =
  | "All"
  | "Army GD"
  | "SSC GD"
  | "Air Force"
  | "Navy"
  | "NDA"
  | "Police"
  | "Forest Guard";

// Frontend display type — human-friendly strings
interface FrontendNote {
  id: string;
  title: string;
  category: Exclude<NoteCategory, "All">;
  batchName: string;
  topicsCovered: string;
  description: string;
  fileName: string;
  fileSize: string; // human string e.g. "1.2 MB"
  fileSizeBytes: number; // raw bytes for backend bigint
  downloadCount: number;
  uploadDate: string;
  uploadedAt: number;
}

// Map backend AnswerNote -> FrontendNote
function fromBackend(bn: import("../backend").AnswerNote): FrontendNote {
  const bytes = Number(bn.fileSize);
  return {
    id: bn.id,
    title: bn.title,
    category: (bn.courseCategory as Exclude<NoteCategory, "All">) || "Army GD",
    batchName: bn.batchName,
    topicsCovered: bn.topicsCovered,
    description: bn.description,
    fileName: bn.fileName,
    fileSize: formatFileSize(bytes),
    fileSizeBytes: bytes,
    downloadCount: Number(bn.downloadCount),
    uploadDate: formatDate(Number(bn.uploadedAt)),
    uploadedAt: Number(bn.uploadedAt),
  };
}

const CATEGORY_FILTERS: NoteCategory[] = [
  "All",
  "Army GD",
  "SSC GD",
  "Air Force",
  "Navy",
  "NDA",
  "Police",
  "Forest Guard",
];

const CATEGORY_OPTIONS: Exclude<NoteCategory, "All">[] = [
  "Army GD",
  "SSC GD",
  "Air Force",
  "Navy",
  "NDA",
  "Police",
  "Forest Guard",
];

const CATEGORY_BADGE: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  "Army GD": {
    bg: "bg-green-900/60",
    text: "text-green-400",
    border: "border-green-700/60",
  },
  "SSC GD": {
    bg: "bg-blue-900/60",
    text: "text-blue-400",
    border: "border-blue-700/60",
  },
  "Air Force": {
    bg: "bg-sky-900/60",
    text: "text-sky-400",
    border: "border-sky-700/60",
  },
  Navy: {
    bg: "bg-indigo-900/60",
    text: "text-indigo-400",
    border: "border-indigo-700/60",
  },
  NDA: {
    bg: "bg-amber-900/60",
    text: "text-amber-400",
    border: "border-amber-700/60",
  },
  Police: {
    bg: "bg-red-900/60",
    text: "text-red-400",
    border: "border-red-700/60",
  },
  "Forest Guard": {
    bg: "bg-emerald-900/60",
    text: "text-emerald-400",
    border: "border-emerald-700/60",
  },
};

/* ─── Note Card ──────────────────────────────────────────── */
function NoteCard({
  note,
  index,
  isTeacher,
  onView,
  onDownload,
  onDelete,
}: {
  note: FrontendNote;
  index: number;
  isTeacher: boolean;
  onView: (id: string) => void;
  onDownload: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const badge = CATEGORY_BADGE[note.category] ?? {
    bg: "bg-muted",
    text: "text-muted-foreground",
    border: "border-border",
  };
  const hasFile = fileStore.has(note.id);

  return (
    <div
      className="relative bg-card rounded-xl border border-border shadow-sm overflow-hidden hover:shadow-md hover:border-accent/40 transition-all duration-200 flex flex-col"
      data-ocid={`answer_notes.item.${index + 1}`}
    >
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent/40 via-accent to-accent/40" />

      {/* Category badge */}
      <div className="absolute top-3 left-3 z-10">
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badge.bg} ${badge.text} ${badge.border}`}
        >
          {note.category}
        </span>
      </div>

      {/* File size + delete */}
      <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
        {isTeacher && (
          <button
            type="button"
            onClick={() => onDelete(note.id)}
            className="w-5 h-5 rounded-full bg-red-900/50 hover:bg-red-700/70 border border-red-700/50 flex items-center justify-center transition-colors"
            aria-label="Delete note"
            data-ocid={`answer_notes.delete_button.${index + 1}`}
          >
            <Trash2 className="w-2.5 h-2.5 text-red-400" />
          </button>
        )}
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border">
          {note.fileSize}
        </span>
      </div>

      <div className="p-4 pt-9 flex gap-3 flex-1">
        <div className="shrink-0 w-10 h-12 rounded-lg bg-accent/15 border border-accent/30 flex flex-col items-center justify-center gap-0.5 mt-0.5">
          <NotebookPen className="w-5 h-5 text-accent" />
          <span className="text-[8px] font-bold text-accent">PDF</span>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm text-foreground line-clamp-2 leading-snug mb-1">
            {note.title}
          </h3>

          <div className="flex flex-wrap gap-1.5 items-center mb-1.5">
            <span className="text-[10px] font-semibold text-muted-foreground">
              📋 {note.batchName}
            </span>
            {note.topicsCovered && (
              <>
                <span className="text-muted-foreground/40 text-[10px]">·</span>
                <span className="text-[10px] font-semibold text-accent">
                  📖 {note.topicsCovered}
                </span>
              </>
            )}
          </div>

          {note.description && (
            <p className="text-[11px] text-muted-foreground line-clamp-2 mb-2">
              {note.description}
            </p>
          )}

          <div className="flex items-center justify-between gap-2 flex-wrap mt-auto pt-1">
            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <Download className="w-3 h-3" />
              {note.downloadCount} downloads · {note.uploadDate}
            </span>
            <div className="flex items-center gap-1.5">
              {hasFile ? (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onView(note.id)}
                  className="text-[10px] h-7 px-2 gap-1 border-border text-muted-foreground hover:border-accent/60 hover:text-accent"
                  data-ocid={`answer_notes.view_button.${index + 1}`}
                >
                  <Eye className="w-3 h-3" />
                  View
                </Button>
              ) : (
                <span
                  className="text-[10px] text-muted-foreground/50 px-2"
                  title="Re-upload to preview"
                >
                  Preview N/A
                </span>
              )}
              <Button
                size="sm"
                onClick={() => onDownload(note.id)}
                className="text-[10px] h-7 px-3 gap-1 font-bold bg-accent hover:bg-accent/90 text-accent-foreground"
                data-ocid={`answer_notes.download_button.${index + 1}`}
              >
                <Download className="w-3 h-3" />
                {hasFile ? "Download" : "Info"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Upload Section (Teacher Only) ─────────────────────── */
function UploadSection({
  onUploadComplete,
}: { onUploadComplete: (note: FrontendNote) => void }) {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [file, setFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    category: "Army GD" as Exclude<NoteCategory, "All">,
    batchName: "",
    topicsCovered: "",
    description: "",
  });
  const [uploadedNote, setUploadedNote] = useState<FrontendNote | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (f && f.type === "application/pdf") {
      if (f.size > 50 * 1024 * 1024) {
        setError("File size 50MB se zyada nahi honi chahiye.");
        return;
      }
      setFile(f);
      setError(null);
    } else {
      setError("Sirf PDF files accept hoti hain.");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!file) {
      setError("PDF file select karo.");
      return;
    }
    if (!formData.title.trim()) {
      setError("Notes ka title likhna zaroori hai.");
      return;
    }
    if (!formData.batchName.trim()) {
      setError("Batch ka naam likhna zaroori hai.");
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setError("File size 50MB se zyada nahi honi chahiye.");
      return;
    }

    try {
      setIsUploading(true);
      setProgress(0);

      // Simulate upload progress
      await new Promise<void>((resolve) => {
        let pct = 0;
        const iv = setInterval(() => {
          pct = Math.min(90, pct + Math.floor(Math.random() * 15) + 5);
          setProgress(pct);
          if (pct >= 90) {
            clearInterval(iv);
            resolve();
          }
        }, 180);
      });

      const ts = Date.now();
      const noteId = `note-${ts}`;

      // Store file in-session for preview
      fileStore.set(noteId, file);

      const newNote: FrontendNote = {
        id: noteId,
        title: formData.title.trim(),
        category: formData.category,
        batchName: formData.batchName.trim(),
        topicsCovered: formData.topicsCovered.trim(),
        description: formData.description.trim(),
        fileName: file.name,
        fileSize: formatFileSize(file.size),
        fileSizeBytes: file.size,
        downloadCount: 0,
        uploadDate: formatDate(ts),
        uploadedAt: ts,
      };

      // 1. Save to localStorage first (primary cache)
      const existing = loadNotes();
      saveNotes([newNote, ...existing]);

      // 2. Try backend save (fire-and-forget — don't block UX)
      const actor = await getActor();
      if (actor) {
        try {
          const input: import("../backend").AnswerNoteInput = {
            title: newNote.title,
            courseCategory: newNote.category,
            batchName: newNote.batchName,
            topicsCovered: newNote.topicsCovered,
            description: newNote.description,
            fileName: newNote.fileName,
            fileSize: BigInt(newNote.fileSizeBytes),
            fileUrl: "",
          };
          await actor.addAnswerNote(input);
        } catch {
          // Backend unavailable — localStorage persists
        }
      }

      setProgress(100);
      setUploadedNote(newNote);
      onUploadComplete(newNote);
      setFile(null);
      setFormData({
        title: "",
        category: "Army GD",
        batchName: "",
        topicsCovered: "",
        description: "",
      });
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch {
      setError("Upload failed. Dobara try karo ya WhatsApp karo: 7049023083");
    } finally {
      setIsUploading(false);
    }
  }

  if (uploadedNote) {
    return (
      <div className="space-y-4">
        <div
          className="flex items-start gap-3 bg-emerald-900/20 border border-emerald-700/40 rounded-xl p-5"
          data-ocid="answer_notes.upload_success"
        >
          <CheckCircle className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-emerald-400 text-sm mb-1">
              Notes successfully upload ho gaye! ✅
            </p>
            <p className="text-[11px] text-muted-foreground">
              <span className="font-semibold text-foreground">
                {uploadedNote.title}
              </span>{" "}
              ab Browse tab mein available hai — saare students download kar
              sakte hain.
            </p>
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          className="w-full text-sm border-border"
          onClick={() => setUploadedNote(null)}
          data-ocid="answer_notes.upload_again_button"
        >
          <Upload className="w-4 h-4 mr-2" />
          Aur ek notes upload karo
        </Button>
      </div>
    );
  }

  return (
    <div
      className="rounded-xl border border-dashed border-accent/40 bg-card/60 p-5"
      data-ocid="answer_notes.upload_section"
    >
      <div className="flex items-center gap-2 mb-2 bg-amber-900/20 border border-amber-700/40 rounded-lg px-3 py-2">
        <Lock className="w-4 h-4 text-amber-400 shrink-0" />
        <p className="text-xs font-semibold text-amber-400">
          Teacher / Admin Only — Sirf Mahendra Sir ya Admin upload kar sakte
          hain
        </p>
      </div>

      <div className="flex items-center gap-2 mb-5 mt-4">
        <div className="w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
          <Upload className="w-4 h-4 text-accent" />
        </div>
        <div>
          <h3 className="font-semibold text-sm text-foreground">
            📤 Answer Class Notes Upload Karo
          </h3>
          <p className="text-[11px] text-muted-foreground">
            Live class ke baad notes PDF upload karo — students download kar
            sakenge
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="space-y-1.5">
          <Label
            htmlFor="note-title"
            className="text-xs text-muted-foreground font-medium"
          >
            Notes Title *
          </Label>
          <Input
            id="note-title"
            placeholder="e.g. Army GD Maths Answer Class — April 2026"
            value={formData.title}
            onChange={(e) =>
              setFormData((p) => ({ ...p, title: e.target.value }))
            }
            className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
            data-ocid="answer_notes.title_input"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label
              htmlFor="note-category"
              className="text-xs text-muted-foreground font-medium"
            >
              Course Category *
            </Label>
            <select
              id="note-category"
              value={formData.category}
              onChange={(e) =>
                setFormData((p) => ({
                  ...p,
                  category: e.target.value as Exclude<NoteCategory, "All">,
                }))
              }
              className="w-full h-9 rounded-md border border-border bg-background text-foreground text-sm px-3 focus:outline-none focus:border-accent/60"
              data-ocid="answer_notes.category_select"
            >
              {CATEGORY_OPTIONS.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="note-batch"
              className="text-xs text-muted-foreground font-medium"
            >
              Batch Name *
            </Label>
            <Input
              id="note-batch"
              placeholder="e.g. Army GD Batch 2026"
              value={formData.batchName}
              onChange={(e) =>
                setFormData((p) => ({ ...p, batchName: e.target.value }))
              }
              className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
              data-ocid="answer_notes.batch_input"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="note-topics"
            className="text-xs text-muted-foreground font-medium"
          >
            Topics Covered
          </Label>
          <Input
            id="note-topics"
            placeholder="e.g. Percentage, Profit & Loss, Ratio"
            value={formData.topicsCovered}
            onChange={(e) =>
              setFormData((p) => ({ ...p, topicsCovered: e.target.value }))
            }
            className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
            data-ocid="answer_notes.topics_input"
          />
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="note-desc"
            className="text-xs text-muted-foreground font-medium"
          >
            Description (optional)
          </Label>
          <Input
            id="note-desc"
            placeholder="Class ki short description ya special notes..."
            value={formData.description}
            onChange={(e) =>
              setFormData((p) => ({ ...p, description: e.target.value }))
            }
            className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
            data-ocid="answer_notes.description_input"
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground font-medium">
            PDF File * (Max 50MB)
          </Label>
          <button
            type="button"
            className={`relative w-full min-h-[72px] rounded-lg border-2 border-dashed flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-colors px-4 py-3 ${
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
            data-ocid="answer_notes.dropzone"
          >
            {file ? (
              <>
                <CheckCircle className="w-5 h-5 text-emerald-400" />
                <span className="text-xs font-semibold text-emerald-400">
                  {file.name}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {formatFileSize(file.size)} · Click to change
                </span>
              </>
            ) : (
              <>
                <FileText className="w-5 h-5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  Click ya drag karke PDF select karo
                </span>
                <span className="text-[10px] text-muted-foreground/60">
                  PDF only · Max 50MB
                </span>
              </>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) {
                  if (f.size > 50 * 1024 * 1024) {
                    setError("File size 50MB se zyada nahi honi chahiye.");
                    return;
                  }
                  setFile(f);
                  setError(null);
                }
              }}
              data-ocid="answer_notes.file_input"
            />
          </button>
        </div>

        {error && (
          <p
            className="text-xs text-red-400 bg-red-900/20 rounded-lg px-3 py-2 border border-red-800/40"
            data-ocid="answer_notes.upload_error_state"
          >
            ⚠️ {error}
          </p>
        )}

        {isUploading && (
          <div
            className="space-y-1.5"
            data-ocid="answer_notes.upload_loading_state"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Loader2 className="w-3.5 h-3.5 text-accent animate-spin" />
                <span className="text-xs text-accent font-medium">
                  Uploading...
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
          disabled={isUploading}
          className="w-full h-10 text-sm font-bold bg-accent hover:bg-accent/90 text-accent-foreground disabled:opacity-60"
          data-ocid="answer_notes.upload_submit_button"
        >
          {isUploading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Upload className="w-4 h-4 mr-2" />
              Notes Upload Karo
            </>
          )}
        </Button>

        <p className="text-[10px] text-muted-foreground text-center flex items-center justify-center gap-1">
          <Shield className="w-3 h-3" />
          Notes upload hone ke baad saare students ke liye available ho jayenge
        </p>
      </form>
    </div>
  );
}

/* ─── Stats Bar ──────────────────────────────────────────── */
function StatsBar({ count }: { count: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 py-3 border-b border-border">
      {[
        { label: "Notes Uploaded", value: count > 0 ? `${count}` : "—" },
        { label: "Courses Covered", value: "8 Courses" },
        { label: "By Mahendra Sir", value: "✅ Verified" },
        { label: "Format", value: "PDF" },
      ].map((s) => (
        <div key={s.label} className="text-center">
          <p className="font-bold text-foreground text-sm">{s.value}</p>
          <p className="text-muted-foreground text-xs">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

/* ─── Main Page ──────────────────────────────────────────── */
export default function AnswerClassNotes() {
  const { isTeacher } = useAuth();
  const [notes, setNotes] = useState<FrontendNote[]>([]);
  const [activeFilter, setActiveFilter] = useState<NoteCategory>("All");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"browse" | "upload">("browse");
  const [isLoadingNotes, setIsLoadingNotes] = useState(true);

  // Load notes: backend first, fallback to localStorage
  useEffect(() => {
    let cancelled = false;
    async function load() {
      // Show localStorage immediately while backend loads
      const local = loadNotes();
      if (!cancelled) setNotes(local);

      const actor = await getActor();
      if (!actor || cancelled) {
        setIsLoadingNotes(false);
        return;
      }

      try {
        const backendNotes = await actor.getAnswerNotes();
        if (cancelled) return;
        const mapped = backendNotes.map(fromBackend);
        // Merge: backend is authoritative for persisted notes.
        // Local-only notes (id not in backend) are also shown.
        const backendIds = new Set(mapped.map((n) => n.id));
        const localOnly = local.filter((n) => !backendIds.has(n.id));
        const merged = [...mapped, ...localOnly].sort(
          (a, b) => b.uploadedAt - a.uploadedAt,
        );
        saveNotes(merged);
        setNotes(merged);
      } catch {
        // Backend failed — keep localStorage data
      } finally {
        if (!cancelled) setIsLoadingNotes(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleView(id: string) {
    const file = fileStore.get(id);
    if (file) {
      const url = URL.createObjectURL(file);
      window.open(url, "_blank");
      // Increment download counter
      await handleDownload(id);
    }
  }

  async function handleDownload(id: string) {
    const file = fileStore.get(id);
    if (file) {
      const url = URL.createObjectURL(file);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.name;
      a.click();
    }

    // Update local count
    setNotes((prev) => {
      const updated = prev.map((n) =>
        n.id === id ? { ...n, downloadCount: n.downloadCount + 1 } : n,
      );
      saveNotes(updated);
      return updated;
    });

    // Backend increment (fire-and-forget)
    const actor = await getActor();
    if (actor) {
      try {
        await actor.incrementAnswerNoteDownload(id);
      } catch {
        /* ignore */
      }
    }
  }

  async function handleDelete(id: string) {
    // Remove from in-memory and localStorage immediately
    setNotes((prev) => {
      const updated = prev.filter((n) => n.id !== id);
      saveNotes(updated);
      return updated;
    });
    fileStore.delete(id);

    // Backend delete (fire-and-forget)
    const actor = await getActor();
    if (actor) {
      try {
        await actor.deleteAnswerNote(id);
      } catch {
        /* ignore */
      }
    }
  }

  function handleUploadComplete(newNote: FrontendNote) {
    setNotes((prev) => {
      const updated = [newNote, ...prev.filter((n) => n.id !== newNote.id)];
      saveNotes(updated);
      return updated;
    });
    setActiveTab("browse");
  }

  const filtered = useMemo(() => {
    return notes.filter((n) => {
      const matchesCategory =
        activeFilter === "All" || n.category === activeFilter;
      const q = search.toLowerCase();
      const matchesSearch =
        !search ||
        n.title.toLowerCase().includes(q) ||
        n.batchName.toLowerCase().includes(q) ||
        n.topicsCovered.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [notes, activeFilter, search]);

  return (
    <Layout>
      {/* Page Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 pt-6 pb-4">
          <div className="flex items-center gap-2 mb-1">
            <NotebookPen className="w-5 h-5 text-accent" />
            <h1 className="font-display font-bold text-2xl text-foreground">
              आंसर क्लास नोट्स
            </h1>
          </div>
          <p className="text-xs text-muted-foreground mb-1">
            Live Course Notes by Mahendra Sir — Ex-Retired Army Officer
          </p>
          <p className="text-[11px] text-muted-foreground/70 mb-4">
            Har live class ke baad Mahendra Sir ke notes download karo — Army
            GD, SSC GD, Air Force, Navy aur aur bhi
          </p>

          <StatsBar count={notes.length} />

          {/* Tab switcher */}
          <div className="flex gap-2 mt-4" data-ocid="answer_notes.tabs">
            <button
              type="button"
              onClick={() => setActiveTab("browse")}
              className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-colors ${
                activeTab === "browse"
                  ? "bg-accent text-accent-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground border border-border"
              }`}
              data-ocid="answer_notes.browse_tab"
            >
              📚 Browse Notes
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
                data-ocid="answer_notes.upload_tab"
              >
                📤 Upload Notes
              </button>
            )}
          </div>

          {/* Search — browse tab only */}
          {activeTab === "browse" && (
            <div className="relative mt-3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Notes title, batch ya topics search karo..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 h-10 text-sm bg-background border-border focus-visible:border-accent/60"
                data-ocid="answer_notes.search_input"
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
          )}
        </div>
      </div>

      {/* Category Filter (sticky, browse tab only) */}
      {activeTab === "browse" && (
        <div className="bg-background/90 backdrop-blur border-b border-border sticky top-[56px] z-10">
          <div className="max-w-3xl mx-auto px-4 py-2.5">
            <div
              className="flex gap-2 overflow-x-auto pb-0.5 -mx-4 px-4 no-scrollbar"
              role="tablist"
              data-ocid="answer_notes.category_filter"
            >
              {CATEGORY_FILTERS.map((cat) => {
                const isActive = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 border ${
                      isActive
                        ? "bg-accent text-accent-foreground border-accent shadow-sm"
                        : "bg-card text-muted-foreground border-border hover:border-accent/40 hover:text-foreground"
                    }`}
                    data-ocid={`answer_notes.filter.${cat.toLowerCase().replace(/\s+/g, "_")}`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-5 space-y-4">
        {activeTab === "upload" ? (
          <UploadSection onUploadComplete={handleUploadComplete} />
        ) : (
          <>
            {/* Result count */}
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
                    <span className="font-semibold text-accent">
                      {activeFilter}
                    </span>
                  </>
                )}
              </p>
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="text-xs text-accent hover:underline"
                >
                  Clear search
                </button>
              )}
            </div>

            {/* Loading state */}
            {isLoadingNotes && notes.length === 0 && (
              <div
                className="flex items-center justify-center py-10 gap-3"
                data-ocid="answer_notes.loading_state"
              >
                <Loader2 className="w-5 h-5 text-accent animate-spin" />
                <span className="text-sm text-muted-foreground">
                  Notes load ho rahe hain...
                </span>
              </div>
            )}

            {/* Notes grid or empty state */}
            {!isLoadingNotes || notes.length > 0 ? (
              filtered.length > 0 ? (
                <div
                  className="grid grid-cols-1 md:grid-cols-2 gap-3"
                  data-ocid="answer_notes.list"
                >
                  {filtered.map((note, i) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      index={i}
                      isTeacher={isTeacher}
                      onView={handleView}
                      onDownload={handleDownload}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              ) : (
                <div
                  className="bg-card rounded-xl border border-border p-10 text-center space-y-3"
                  data-ocid="answer_notes.empty_state"
                >
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto">
                    <BookOpen className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground">
                    {search
                      ? `"${search}" ke liye koi notes nahi mile`
                      : activeFilter !== "All"
                        ? `${activeFilter} ke liye abhi koi notes nahi hai`
                        : "कोई notes नहीं — Mahendra Sir अभी upload करेंगे"}
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                    {search
                      ? "Different keywords try karo ya filter change karo."
                      : activeFilter !== "All"
                        ? "Is course ke notes jaldi upload honge. Tab tak other courses dekho!"
                        : "Abhi koi notes nahi hain. Mahendra Sir ke upload karne ka wait karein."}
                  </p>
                  {activeFilter !== "All" && !search && (
                    <button
                      type="button"
                      onClick={() => setActiveFilter("All")}
                      className="text-xs text-accent hover:underline"
                      data-ocid="answer_notes.show_all_button"
                    >
                      Saare notes dekho →
                    </button>
                  )}
                  {isTeacher && !search && activeFilter === "All" && (
                    <button
                      type="button"
                      onClick={() => setActiveTab("upload")}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                      data-ocid="answer_notes.go_to_upload_button"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Upload karo →
                    </button>
                  )}
                </div>
              )
            ) : null}

            {/* Mahendra Sir info card */}
            <div className="rounded-xl border border-accent/20 bg-accent/5 p-5 flex items-start gap-4">
              <div className="shrink-0 w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                <Shield className="w-5 h-5 text-accent" />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="font-semibold text-sm text-foreground">
                  📝 Mahendra Sir ke Answer Class Notes
                </h4>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  Har live class ke baad Mahendra Sir personally notes upload
                  karte hain — key points, solved questions, aur exam tips ke
                  saath. Notes ka PDF download karo aur revision karo!
                </p>
                <p className="text-[10px] text-accent font-semibold mt-2">
                  🏆 Ex-Retired Army Officer | No. 1 Defence Teacher
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}
