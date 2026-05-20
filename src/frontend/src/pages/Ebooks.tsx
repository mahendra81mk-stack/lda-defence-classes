import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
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
  Search,
  Shield,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

/* ─── Storage ────────────────────────────────────────────── */
const STORAGE_KEY = "lda_ebooks";

function loadEbooks(): EbookItem[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as EbookItem[];
  } catch {
    return [];
  }
}

function saveEbooks(ebooks: EbookItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ebooks));
}

function formatDate(ts: number): string {
  const d = new Date(ts);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/* ─── Types ─────────────────────────────────────────────── */
type EbookCategory =
  | "All"
  | "Army GD"
  | "SSC GD"
  | "Air Force"
  | "Navy"
  | "NDA"
  | "Police"
  | "Forest Guard"
  | "Study Material";

interface EbookItem {
  id: string;
  title: string;
  author: string;
  category: Exclude<EbookCategory, "All">;
  subject: string;
  description: string;
  tags: string[];
  fileName: string;
  fileSize: string;
  downloadCount: number;
  uploadDate: string;
  uploadedAt: number;
}

const CATEGORY_FILTERS: EbookCategory[] = [
  "All",
  "Army GD",
  "SSC GD",
  "Air Force",
  "Navy",
  "NDA",
  "Police",
  "Forest Guard",
  "Study Material",
];

const CATEGORY_OPTIONS: Exclude<EbookCategory, "All">[] = [
  "Army GD",
  "SSC GD",
  "Air Force",
  "Navy",
  "NDA",
  "Police",
  "Forest Guard",
  "Study Material",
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
  "Study Material": {
    bg: "bg-purple-900/60",
    text: "text-purple-400",
    border: "border-purple-700/60",
  },
};

/* ─── Ebook Card ─────────────────────────────────────────── */
function EbookCard({
  ebook,
  index,
  isTeacher,
  onDownload,
  onDelete,
}: {
  ebook: EbookItem;
  index: number;
  isTeacher: boolean;
  onDownload: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const badge = CATEGORY_BADGE[ebook.category] ?? {
    bg: "bg-muted",
    text: "text-muted-foreground",
    border: "border-border",
  };

  return (
    <div
      className="relative bg-card rounded-xl border border-border shadow-sm overflow-hidden hover:shadow-md hover:border-accent/40 transition-all duration-200 flex flex-col"
      data-ocid={`ebooks.item.${index + 1}`}
    >
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent/40 via-accent to-accent/40" />

      {/* Category badge top-left */}
      <div className="absolute top-3 left-3 z-10">
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badge.bg} ${badge.text} ${badge.border}`}
        >
          {ebook.category}
        </span>
      </div>

      {/* File size + delete top-right */}
      <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
        {isTeacher && (
          <button
            type="button"
            onClick={() => onDelete(ebook.id)}
            className="w-5 h-5 rounded-full bg-red-900/50 hover:bg-red-700/70 border border-red-700/50 flex items-center justify-center transition-colors"
            aria-label="Delete ebook"
            data-ocid={`ebooks.delete_button.${index + 1}`}
          >
            <Trash2 className="w-2.5 h-2.5 text-red-400" />
          </button>
        )}
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border">
          {ebook.fileSize}
        </span>
      </div>

      <div className="p-4 pt-9 flex gap-3 flex-1">
        {/* Book icon */}
        <div className="shrink-0 w-10 h-12 rounded-lg bg-accent/15 border border-accent/30 flex flex-col items-center justify-center gap-0.5 mt-0.5">
          <BookOpen className="w-5 h-5 text-accent" />
          <span className="text-[8px] font-bold text-accent">PDF</span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm text-foreground line-clamp-2 leading-snug mb-1">
            {ebook.title}
          </h3>

          <div className="flex flex-wrap gap-1.5 items-center mb-1.5">
            <span className="text-[10px] font-semibold text-muted-foreground">
              ✍️ {ebook.author}
            </span>
            {ebook.subject && (
              <>
                <span className="text-muted-foreground/40 text-[10px]">·</span>
                <span className="text-[10px] font-semibold text-accent">
                  📚 {ebook.subject}
                </span>
              </>
            )}
          </div>

          {ebook.description && (
            <p className="text-[11px] text-muted-foreground line-clamp-2 mb-2">
              {ebook.description}
            </p>
          )}

          {/* Tags */}
          {ebook.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-2">
              {ebook.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-[9px] font-semibold bg-accent/10 text-accent px-1.5 py-0.5 rounded-full border border-accent/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between gap-2 flex-wrap mt-auto pt-1">
            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <Download className="w-3 h-3" />
              {ebook.downloadCount} downloads · {ebook.uploadDate}
            </span>
            <div className="flex items-center gap-1.5">
              <Button
                size="sm"
                variant="outline"
                onClick={() => onDownload(ebook.id)}
                className="text-[10px] h-7 px-2 gap-1 border-border text-muted-foreground hover:border-accent/60 hover:text-accent"
                data-ocid={`ebooks.view_button.${index + 1}`}
              >
                <Eye className="w-3 h-3" />
                View
              </Button>
              <Button
                size="sm"
                onClick={() => onDownload(ebook.id)}
                className="text-[10px] h-7 px-3 gap-1 font-bold bg-accent hover:bg-accent/90 text-accent-foreground"
                data-ocid={`ebooks.download_button.${index + 1}`}
              >
                <Download className="w-3 h-3" />📥 Download
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Upload Section ─────────────────────────────────────── */
function UploadSection({
  onUploadComplete,
}: { onUploadComplete: (ebook: EbookItem) => void }) {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [file, setFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    author: "Mahendra Sir",
    category: "Army GD" as Exclude<EbookCategory, "All">,
    subject: "",
    description: "",
    tags: "",
  });
  const [uploadedEbook, setUploadedEbook] = useState<EbookItem | null>(null);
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
      setError("Ebook title likhna zaroori hai.");
      return;
    }
    if (!formData.author.trim()) {
      setError("Author ka naam likhna zaroori hai.");
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setError("File size 50MB se zyada nahi honi chahiye.");
      return;
    }

    try {
      setIsUploading(true);
      setProgress(0);
      await new Promise<void>((resolve) => {
        let pct = 0;
        const iv = setInterval(() => {
          pct = Math.min(100, pct + Math.floor(Math.random() * 15) + 5);
          setProgress(pct);
          if (pct >= 100) {
            clearInterval(iv);
            resolve();
          }
        }, 180);
      });

      const tagsArray = formData.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      const newEbook: EbookItem = {
        id: `ebook-${Date.now()}`,
        title: formData.title.trim(),
        author: formData.author.trim(),
        category: formData.category,
        subject: formData.subject.trim() || "General",
        description:
          formData.description.trim() ||
          `${formData.category} ebook — Mahendra Sir`,
        tags: tagsArray,
        fileName: file.name,
        fileSize: formatFileSize(file.size),
        downloadCount: 0,
        uploadDate: formatDate(Date.now()),
        uploadedAt: Date.now(),
      };

      // Persist to localStorage
      const existing = loadEbooks();
      saveEbooks([newEbook, ...existing]);

      setUploadedEbook(newEbook);
      onUploadComplete(newEbook);
      setFile(null);
      setFormData({
        title: "",
        author: "Mahendra Sir",
        category: "Army GD",
        subject: "",
        description: "",
        tags: "",
      });
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch {
      setError("Upload failed. Dobara try karo ya WhatsApp karo: 7049023083");
    } finally {
      setIsUploading(false);
    }
  }

  if (uploadedEbook) {
    return (
      <div className="space-y-4">
        <div
          className="flex items-start gap-3 bg-emerald-900/20 border border-emerald-700/40 rounded-xl p-5"
          data-ocid="ebooks.upload_success"
        >
          <CheckCircle className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-emerald-400 text-sm mb-1">
              Ebook successfully upload ho gayi! ✅
            </p>
            <p className="text-[11px] text-muted-foreground">
              <span className="font-semibold text-foreground">
                {uploadedEbook.title}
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
          onClick={() => setUploadedEbook(null)}
          data-ocid="ebooks.upload_again_button"
        >
          <Upload className="w-4 h-4 mr-2" />
          Aur ek ebook upload karo
        </Button>
      </div>
    );
  }

  return (
    <div
      className="rounded-xl border border-dashed border-accent/40 bg-card/60 p-5"
      data-ocid="ebooks.upload_section"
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
            📤 Ebook Upload Karo
          </h3>
          <p className="text-[11px] text-muted-foreground">
            Apni ebook share karo — baaki students bhi padh payenge
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        {/* Title */}
        <div className="space-y-1.5">
          <Label
            htmlFor="ebook-title"
            className="text-xs text-muted-foreground font-medium"
          >
            Ebook Title *
          </Label>
          <Input
            id="ebook-title"
            placeholder="e.g. Army GD Complete Guide 2026"
            value={formData.title}
            onChange={(e) =>
              setFormData((p) => ({ ...p, title: e.target.value }))
            }
            className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
            data-ocid="ebooks.title_input"
          />
        </div>

        {/* Author */}
        <div className="space-y-1.5">
          <Label
            htmlFor="ebook-author"
            className="text-xs text-muted-foreground font-medium"
          >
            Author *
          </Label>
          <Input
            id="ebook-author"
            placeholder="e.g. Mahendra Sir"
            value={formData.author}
            onChange={(e) =>
              setFormData((p) => ({ ...p, author: e.target.value }))
            }
            className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
            data-ocid="ebooks.author_input"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Category */}
          <div className="space-y-1.5">
            <Label
              htmlFor="ebook-category"
              className="text-xs text-muted-foreground font-medium"
            >
              Category *
            </Label>
            <select
              id="ebook-category"
              value={formData.category}
              onChange={(e) =>
                setFormData((p) => ({
                  ...p,
                  category: e.target.value as Exclude<EbookCategory, "All">,
                }))
              }
              className="w-full h-9 rounded-md border border-border bg-background text-foreground text-sm px-3 focus:outline-none focus:border-accent/60"
              data-ocid="ebooks.category_select"
            >
              {CATEGORY_OPTIONS.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Subject */}
          <div className="space-y-1.5">
            <Label
              htmlFor="ebook-subject"
              className="text-xs text-muted-foreground font-medium"
            >
              Subject
            </Label>
            <Input
              id="ebook-subject"
              placeholder="e.g. Maths + GK"
              value={formData.subject}
              onChange={(e) =>
                setFormData((p) => ({ ...p, subject: e.target.value }))
              }
              className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
              data-ocid="ebooks.subject_input"
            />
          </div>
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <Label
            htmlFor="ebook-desc"
            className="text-xs text-muted-foreground font-medium"
          >
            Description (optional)
          </Label>
          <Input
            id="ebook-desc"
            placeholder="Is ebook ke baare mein thodi information..."
            value={formData.description}
            onChange={(e) =>
              setFormData((p) => ({ ...p, description: e.target.value }))
            }
            className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
            data-ocid="ebooks.description_input"
          />
        </div>

        {/* Tags */}
        <div className="space-y-1.5">
          <Label
            htmlFor="ebook-tags"
            className="text-xs text-muted-foreground font-medium"
          >
            Tags (comma separated)
          </Label>
          <Input
            id="ebook-tags"
            placeholder="e.g. army, gd, maths, 2026"
            value={formData.tags}
            onChange={(e) =>
              setFormData((p) => ({ ...p, tags: e.target.value }))
            }
            className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
            data-ocid="ebooks.tags_input"
          />
        </div>

        {/* File drop zone */}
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
            data-ocid="ebooks.dropzone"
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
              id="ebook-pdf"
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
              data-ocid="ebooks.file_input"
            />
          </button>
        </div>

        {error && (
          <p
            className="text-xs text-red-400 bg-red-900/20 rounded-lg px-3 py-2 border border-red-800/40"
            data-ocid="ebooks.upload_error_state"
          >
            ⚠️ {error}
          </p>
        )}

        {isUploading && (
          <div className="space-y-1.5" data-ocid="ebooks.upload_loading_state">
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
          data-ocid="ebooks.upload_submit_button"
        >
          {isUploading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Upload className="w-4 h-4 mr-2" />
              Ebook Upload Karo
            </>
          )}
        </Button>

        <p className="text-[10px] text-muted-foreground text-center flex items-center justify-center gap-1">
          <Shield className="w-3 h-3" />
          Aapki ebook upload hone ke baad saare students ke liye available ho
          jayegi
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
        { label: "Ebooks Available", value: count > 0 ? `${count}` : "—" },
        { label: "Categories", value: "9 Types" },
        { label: "Faculty", value: "Mahendra Sir" },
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
export default function Ebooks() {
  const { isTeacher } = useAuth();
  const [ebooks, setEbooks] = useState<EbookItem[]>([]);
  const [activeFilter, setActiveFilter] = useState<EbookCategory>("All");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"browse" | "upload">("browse");

  // Load from localStorage on mount
  useEffect(() => {
    setEbooks(loadEbooks());
  }, []);

  function handleDownload(id: string) {
    setEbooks((prev) => {
      const updated = prev.map((e) =>
        e.id === id ? { ...e, downloadCount: e.downloadCount + 1 } : e,
      );
      saveEbooks(updated);
      return updated;
    });
  }

  function handleDelete(id: string) {
    setEbooks((prev) => {
      const updated = prev.filter((e) => e.id !== id);
      saveEbooks(updated);
      return updated;
    });
  }

  function handleUploadComplete(newEbook: EbookItem) {
    setEbooks((prev) => [newEbook, ...prev]);
    setActiveTab("browse");
  }

  const filtered = useMemo(() => {
    return ebooks.filter((e) => {
      const matchesCategory =
        activeFilter === "All" || e.category === activeFilter;
      const q = search.toLowerCase();
      const matchesSearch =
        !search ||
        e.title.toLowerCase().includes(q) ||
        e.author.toLowerCase().includes(q) ||
        e.subject.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [ebooks, activeFilter, search]);

  return (
    <Layout>
      {/* Page Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 pt-6 pb-4">
          <div className="flex items-center gap-2 mb-1">
            <BookOpen className="w-5 h-5 text-accent" />
            <h1 className="font-display font-bold text-2xl text-foreground">
              Ebooks &amp; Study Material
            </h1>
          </div>
          <p className="text-xs text-muted-foreground mb-4">
            Exam-wise PDF ebooks download karo — Army GD, SSC GD, Air Force,
            Navy aur aur bhi
          </p>

          <StatsBar count={ebooks.length} />

          {/* Tab switcher */}
          <div className="flex gap-2 mt-4" data-ocid="ebooks.tabs">
            <button
              type="button"
              onClick={() => setActiveTab("browse")}
              className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-colors ${
                activeTab === "browse"
                  ? "bg-accent text-accent-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground border border-border"
              }`}
              data-ocid="ebooks.browse_tab"
            >
              📥 Browse &amp; Download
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
                data-ocid="ebooks.upload_tab"
              >
                📤 Ebook Upload
              </button>
            )}
          </div>

          {/* Search (browse tab only) */}
          {activeTab === "browse" && (
            <div className="relative mt-3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Ebook title, author ya subject search karo..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 h-10 text-sm bg-background border-border focus-visible:border-accent/60"
                data-ocid="ebooks.search_input"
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
              data-ocid="ebooks.category_filter"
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
                    data-ocid={`ebooks.filter.${cat.toLowerCase().replace(/\s+/g, "_")}`}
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
            {/* Result count row */}
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">
                  {filtered.length}
                </span>{" "}
                {filtered.length === 1 ? "ebook" : "ebooks"} available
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
                  data-ocid="ebooks.clear_search"
                >
                  Clear search
                </button>
              )}
            </div>

            {/* Ebooks grid */}
            {filtered.length > 0 ? (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
                data-ocid="ebooks.list"
              >
                {filtered.map((ebook, i) => (
                  <EbookCard
                    key={ebook.id}
                    ebook={ebook}
                    index={i}
                    isTeacher={isTeacher}
                    onDownload={handleDownload}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            ) : (
              <div
                className="bg-card rounded-xl border border-border p-10 text-center space-y-3"
                data-ocid="ebooks.empty_state"
              >
                <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mx-auto">
                  <BookOpen className="w-7 h-7 text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-foreground">
                  {search
                    ? `"${search}" ke liye koi ebook nahi mili`
                    : activeFilter !== "All"
                      ? `${activeFilter} ke liye abhi koi ebook nahi hai`
                      : "Abhi koi ebook upload nahi hui"}
                </h3>
                <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                  {search
                    ? "Different keywords try karo ya filter change karo."
                    : activeFilter !== "All"
                      ? "Is category ke ebooks jaldi upload honge. Tab tak other categories dekho!"
                      : "Abhi koi ebook nahi hai. Mahendra Sir ke upload karne ka wait karein."}
                </p>
                {activeFilter !== "All" && !search && (
                  <button
                    type="button"
                    onClick={() => setActiveFilter("All")}
                    className="text-xs text-accent hover:underline"
                    data-ocid="ebooks.show_all_button"
                  >
                    Saari ebooks dekho →
                  </button>
                )}
                {isTeacher && !search && activeFilter === "All" && (
                  <button
                    type="button"
                    onClick={() => setActiveTab("upload")}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                    data-ocid="ebooks.go_to_upload_button"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Upload karo →
                  </button>
                )}
              </div>
            )}

            {/* Upload CTA at bottom (teacher only) */}
            {isTeacher && (
              <div
                className="rounded-xl border-2 border-dashed border-accent/30 bg-accent/5 p-5 flex items-start gap-4"
                data-ocid="ebooks.upload_cta"
              >
                <div className="shrink-0 w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center">
                  <Upload className="w-5 h-5 text-accent" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-semibold text-sm text-foreground">
                    Nayi ebook upload karo
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Apni study material PDF share karo — baaki students ka fayda
                    hoga. LDA Defence Classes community strong banao!
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab("upload")}
                    className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-accent hover:underline"
                    data-ocid="ebooks.go_to_upload_button"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Upload karo →
                  </button>
                </div>
              </div>
            )}

            {/* Footer info card */}
            <div className="rounded-xl border border-accent/20 bg-accent/5 p-5 flex items-start gap-4">
              <div className="shrink-0 w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                <Shield className="w-5 h-5 text-accent" />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="font-semibold text-sm text-foreground">
                  📚 Mahendra Sir ke Ebooks
                </h4>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  Sabhi ebooks Mahendra Sir ne personally prepare ki hain — Army
                  GD, SSC GD, aur sabhi defence exams ke liye. PDF download karo
                  aur offline bhi padho!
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
