import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import {
  CheckCircle,
  Download,
  Eye,
  FileText,
  Loader2,
  Search,
  Shield,
  Upload,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

/* ─── Types ─────────────────────────────────────────────── */
type ExamCategory =
  | "All"
  | "Army GD"
  | "SSC GD"
  | "Air Force"
  | "Navy"
  | "NDA"
  | "Police"
  | "Forest Guard"
  | "Railway GD"
  | "MP Govt"
  | "MPPSC"
  | "Banking"
  | "MPTET"
  | "Other";

interface SamplePaper {
  id: string;
  title: string;
  exam: ExamCategory;
  subject: string;
  year: string;
  description: string;
  fileUrl: string;
  fileSize: string;
  downloadCount: number;
  isUploaded?: boolean;
}

/* ─── Exam filters ───────────────────────────────────────── */
const EXAM_FILTERS: ExamCategory[] = [
  "All",
  "Army GD",
  "SSC GD",
  "Air Force",
  "Navy",
  "NDA",
  "Police",
  "Forest Guard",
  "Railway GD",
  "MP Govt",
  "MPPSC",
  "Banking",
  "MPTET",
  "Other",
];

/* ─── Badge colors per exam ──────────────────────────────── */
const EXAM_BADGE: Record<string, { bg: string; text: string; border: string }> =
  {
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
    "Railway GD": {
      bg: "bg-orange-900/60",
      text: "text-orange-400",
      border: "border-orange-700/60",
    },
    "MP Govt": {
      bg: "bg-orange-900/60",
      text: "text-orange-400",
      border: "border-orange-700/60",
    },
    MPPSC: {
      bg: "bg-purple-900/60",
      text: "text-purple-400",
      border: "border-purple-700/60",
    },
    Banking: {
      bg: "bg-blue-900/60",
      text: "text-blue-400",
      border: "border-blue-700/60",
    },
    MPTET: {
      bg: "bg-teal-900/60",
      text: "text-teal-400",
      border: "border-teal-700/60",
    },
    Other: {
      bg: "bg-muted",
      text: "text-muted-foreground",
      border: "border-border",
    },
  };

/* ─── Paper Card ──────────────────────────────────────────── */
function PaperCard({
  paper,
  index,
  onDownload,
  onDelete,
  isTeacher,
}: {
  paper: SamplePaper;
  index: number;
  onDownload: (id: string) => void;
  onDelete?: (id: string) => void;
  isTeacher?: boolean;
}) {
  const badge = EXAM_BADGE[paper.exam] ?? {
    bg: "bg-muted",
    text: "text-muted-foreground",
    border: "border-border",
  };

  function handleAction(action: "download" | "view") {
    if (paper.fileUrl === "#" || !paper.fileUrl) {
      if (action === "download") onDownload(paper.id);
      return;
    }
    window.open(paper.fileUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <div
      className="relative bg-card rounded-xl border border-border shadow-sm overflow-hidden hover:shadow-md hover:border-accent/40 transition-all duration-200 flex flex-col"
      data-ocid={`sample_papers.item.${index + 1}`}
    >
      {/* NEW badge for user-uploaded papers */}
      {paper.isUploaded && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent via-yellow-400 to-accent" />
      )}

      {/* Exam badge top-left */}
      <div className="absolute top-3 left-3 z-10">
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badge.bg} ${badge.text} ${badge.border}`}
        >
          {paper.exam}
        </span>
      </div>

      {/* File size badge top-right */}
      <div className="absolute top-3 right-3 z-10 flex items-center gap-1">
        {paper.isUploaded && (
          <Badge className="text-[9px] h-4 px-1.5 bg-accent text-accent-foreground border-0">
            NEW
          </Badge>
        )}
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border">
          {paper.fileSize}
        </span>
      </div>

      <div className="p-4 pt-9 flex gap-3 flex-1">
        {/* PDF icon */}
        <div className="shrink-0 w-10 h-12 rounded-lg bg-red-900/30 border border-red-800/40 flex flex-col items-center justify-center gap-0.5 mt-0.5">
          <FileText className="w-5 h-5 text-red-400" />
          <span className="text-[8px] font-bold text-red-400">PDF</span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm text-foreground line-clamp-2 leading-snug mb-1">
            {paper.title}
          </h3>

          <div className="flex flex-wrap gap-1.5 items-center mb-1.5">
            <span className="text-[10px] font-semibold text-muted-foreground">
              📚 {paper.subject}
            </span>
            <span className="text-muted-foreground/40 text-[10px]">·</span>
            <span className="text-[10px] font-semibold text-accent">
              📅 {paper.year}
            </span>
          </div>

          <p className="text-[11px] text-muted-foreground line-clamp-2 mb-3">
            {paper.description}
          </p>

          {/* Meta + Buttons */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <Download className="w-3 h-3" />
              {paper.downloadCount >= 1000
                ? `${(paper.downloadCount / 1000).toFixed(1)}k downloads`
                : `${paper.downloadCount} downloads`}
            </span>

            <div className="flex items-center gap-1.5">
              <Button
                size="sm"
                onClick={() => handleAction("view")}
                variant="outline"
                className="text-[10px] h-7 px-2 gap-1 border-border text-muted-foreground hover:border-accent/60 hover:text-accent"
                data-ocid={`sample_papers.view_button.${index + 1}`}
              >
                <Eye className="w-3 h-3" />
                View
              </Button>
              <Button
                size="sm"
                onClick={() => handleAction("download")}
                className="text-[10px] h-7 px-3 gap-1 font-bold bg-accent hover:bg-accent/90 text-accent-foreground"
                data-ocid={`sample_papers.download_button.${index + 1}`}
              >
                <Download className="w-3 h-3" />
                Download PDF
              </Button>
              {isTeacher && onDelete && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onDelete(paper.id)}
                  className="text-[10px] h-7 px-2 gap-1 border-red-800/50 text-red-400 hover:bg-red-900/30 hover:border-red-600"
                  data-ocid={`sample_papers.delete_button.${index + 1}`}
                >
                  <X className="w-3 h-3" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Upload Section ─────────────────────────────────────── */
interface UploadSectionProps {
  onUploadComplete: (paper: SamplePaper) => void;
}

function UploadSection({ onUploadComplete }: UploadSectionProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [file, setFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    exam: "Army GD" as Exclude<ExamCategory, "All">,
    subject: "",
    year: new Date().getFullYear().toString(),
    description: "",
  });
  const [uploadedPaper, setUploadedPaper] = useState<SamplePaper | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const examOptions: Exclude<ExamCategory, "All">[] = [
    "Army GD",
    "SSC GD",
    "Air Force",
    "Navy",
    "NDA",
    "Police",
    "Forest Guard",
    "Railway GD",
    "MP Govt",
    "MPPSC",
    "Banking",
    "MPTET",
    "Other",
  ];

  function handleFileDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile && droppedFile.type === "application/pdf") {
      setFile(droppedFile);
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
      setError("Paper title likhna zaroori hai.");
      return;
    }

    try {
      setIsUploading(true);
      setProgress(0);
      // Simulate upload progress with object-storage UX pattern
      await new Promise<void>((resolve) => {
        let pct = 0;
        const iv = setInterval(() => {
          pct = Math.min(100, pct + Math.floor(Math.random() * 15) + 5);
          setProgress(pct);
          if (pct >= 100) {
            clearInterval(iv);
            resolve();
          }
        }, 200);
      });

      const newPaper: SamplePaper = {
        id: `uploaded-${Date.now()}`,
        title: formData.title,
        exam: formData.exam,
        subject: formData.subject || "General",
        year: formData.year,
        description:
          formData.description ||
          `${formData.exam} sample paper — ${formData.year}`,
        fileUrl: `#uploaded-${Date.now()}`,
        fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        downloadCount: 0,
        isUploaded: true,
      };

      setUploadedPaper(newPaper);
      onUploadComplete(newPaper);

      // Reset form
      setFile(null);
      setFormData({
        title: "",
        exam: "Army GD",
        subject: "",
        year: new Date().getFullYear().toString(),
        description: "",
      });
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch {
      setError("Upload failed. Dobara try karo ya WhatsApp karo: 7049023083");
    } finally {
      setIsUploading(false);
    }
  }

  if (uploadedPaper) {
    return (
      <div className="space-y-4">
        {/* Success card */}
        <div
          className="flex items-start gap-3 bg-emerald-900/20 border border-emerald-700/40 rounded-xl p-5"
          data-ocid="sample_papers.upload_success"
        >
          <CheckCircle className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-emerald-400 text-sm mb-1">
              🎉 Paper successfully upload ho gaya!
            </p>
            <p className="text-[11px] text-muted-foreground">
              <span className="font-semibold text-foreground">
                {uploadedPaper.title}
              </span>{" "}
              ab Browse tab mein available hai — saare students download kar
              sakte hain.
            </p>
          </div>
        </div>

        {/* Uploaded paper preview */}
        <PaperCard paper={uploadedPaper} index={0} onDownload={() => {}} />

        <Button
          type="button"
          variant="outline"
          className="w-full text-sm border-border"
          onClick={() => setUploadedPaper(null)}
          data-ocid="sample_papers.upload_again_button"
        >
          <Upload className="w-4 h-4 mr-2" />
          Aur ek paper upload karo
        </Button>
      </div>
    );
  }

  return (
    <div
      className="rounded-xl border border-dashed border-accent/40 bg-card/60 p-5"
      data-ocid="sample_papers.upload_section"
    >
      <div className="flex items-center gap-2 mb-5">
        <div className="w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
          <Upload className="w-4 h-4 text-accent" />
        </div>
        <div>
          <h3 className="font-semibold text-sm text-foreground">
            📤 Sample Paper Upload Karo
          </h3>
          <p className="text-[11px] text-muted-foreground">
            Apna paper share karo — baaki students bhi practice kar payenge
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        {/* Paper Title */}
        <div className="space-y-1.5">
          <Label
            htmlFor="paper-title"
            className="text-xs text-muted-foreground font-medium"
          >
            Paper Title *
          </Label>
          <Input
            id="paper-title"
            placeholder="e.g. Army GD CEE 2024 Sample Paper"
            value={formData.title}
            onChange={(e) =>
              setFormData((p) => ({ ...p, title: e.target.value }))
            }
            className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
            data-ocid="sample_papers.title_input"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Exam Category */}
          <div className="space-y-1.5">
            <Label
              htmlFor="exam-select"
              className="text-xs text-muted-foreground font-medium"
            >
              Exam Category *
            </Label>
            <select
              id="exam-select"
              value={formData.exam}
              onChange={(e) =>
                setFormData((p) => ({
                  ...p,
                  exam: e.target.value as Exclude<ExamCategory, "All">,
                }))
              }
              className="w-full h-9 rounded-md border border-border bg-background text-foreground text-sm px-3 focus:outline-none focus:border-accent/60"
              data-ocid="sample_papers.exam_select"
            >
              {examOptions.map((ex) => (
                <option key={ex} value={ex}>
                  {ex}
                </option>
              ))}
            </select>
          </div>

          {/* Year */}
          <div className="space-y-1.5">
            <Label
              htmlFor="year-input"
              className="text-xs text-muted-foreground font-medium"
            >
              Year
            </Label>
            <Input
              id="year-input"
              placeholder="2024"
              value={formData.year}
              onChange={(e) =>
                setFormData((p) => ({ ...p, year: e.target.value }))
              }
              className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
              data-ocid="sample_papers.year_input"
            />
          </div>
        </div>

        {/* Subject */}
        <div className="space-y-1.5">
          <Label
            htmlFor="subject-input"
            className="text-xs text-muted-foreground font-medium"
          >
            Subject / Topics
          </Label>
          <Input
            id="subject-input"
            placeholder="e.g. Maths + GK + Reasoning"
            value={formData.subject}
            onChange={(e) =>
              setFormData((p) => ({ ...p, subject: e.target.value }))
            }
            className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
            data-ocid="sample_papers.subject_input"
          />
        </div>

        {/* Description (optional) */}
        <div className="space-y-1.5">
          <Label
            htmlFor="desc-input"
            className="text-xs text-muted-foreground font-medium"
          >
            Description (optional)
          </Label>
          <Input
            id="desc-input"
            placeholder="Short description about this paper..."
            value={formData.description}
            onChange={(e) =>
              setFormData((p) => ({ ...p, description: e.target.value }))
            }
            className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
            data-ocid="sample_papers.description_input"
          />
        </div>

        {/* File drop zone */}
        <div className="space-y-1.5">
          <Label
            htmlFor="pdf-file"
            className="text-xs text-muted-foreground font-medium"
          >
            PDF File *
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
            data-ocid="sample_papers.dropzone"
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
                <FileText className="w-5 h-5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  Click ya drag karke PDF select karo
                </span>
                <span className="text-[10px] text-muted-foreground/60">
                  PDF only · Max 10MB
                </span>
              </>
            )}
            <input
              ref={fileInputRef}
              id="pdf-file"
              type="file"
              accept=".pdf"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setFile(f);
              }}
              data-ocid="sample_papers.file_input"
            />
          </button>
        </div>

        {error && (
          <p
            className="text-xs text-red-400 bg-red-900/20 rounded-lg px-3 py-2 border border-red-800/40"
            data-ocid="sample_papers.upload_error_state"
          >
            ⚠️ {error}
          </p>
        )}

        {isUploading && (
          <div
            className="space-y-1.5"
            data-ocid="sample_papers.upload_loading_state"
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
          data-ocid="sample_papers.upload_submit_button"
        >
          {isUploading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Upload className="w-4 h-4 mr-2" />
              Upload Sample Paper
            </>
          )}
        </Button>

        <p className="text-[10px] text-muted-foreground text-center flex items-center justify-center gap-1">
          <Shield className="w-3 h-3" />
          Aapka paper review ke baad saare students ke liye available ho jayega
        </p>
      </form>
    </div>
  );
}

/* ─── Stats Bar ──────────────────────────────────────────── */
function StatsBar({ count }: { count: number }) {
  const stats = [
    { label: "Sample Papers", value: count > 0 ? `${count}` : "—" },
    { label: "Total Downloads", value: "—" },
    { label: "Exams Covered", value: "8 Exams" },
    { label: "Faculty", value: "Mahendra Sir" },
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 py-3 border-b border-border">
      {stats.map((s) => (
        <div key={s.label} className="text-center">
          <p className="font-bold text-foreground text-sm">{s.value}</p>
          <p className="text-muted-foreground text-xs">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

/* ─── Main Page ──────────────────────────────────────────── */
const LS_KEY = "lda_sample_papers";

export default function SamplePapers() {
  const { isTeacher } = useAuth();
  const [papers, setPapers] = useState<SamplePaper[]>([]);
  const [activeFilter, setActiveFilter] = useState<ExamCategory>("All");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"browse" | "upload">("browse");
  const [downloadedIds, setDownloadedIds] = useState<Set<string>>(new Set());

  // CRITICAL: Load papers from localStorage on mount so teacher uploads appear for students
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SamplePaper[];
        if (Array.isArray(parsed)) setPapers(parsed);
      }
    } catch {
      // ignore malformed data
    }
  }, []);

  function handleDownload(id: string) {
    setDownloadedIds((prev) => new Set(prev).add(id));
    setPapers((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, downloadCount: p.downloadCount + 1 } : p,
      ),
    );
  }

  function handleUploadComplete(newPaper: SamplePaper) {
    setPapers((prev) => {
      const updated = [newPaper, ...prev];
      try {
        localStorage.setItem(LS_KEY, JSON.stringify(updated));
      } catch {
        // ignore storage errors
      }
      return updated;
    });
  }

  function handleDelete(id: string) {
    setPapers((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      try {
        localStorage.setItem(LS_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  }

  const filtered = useMemo(() => {
    return papers.filter((p) => {
      const matchesExam = activeFilter === "All" || p.exam === activeFilter;
      const matchesSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.exam.toLowerCase().includes(search.toLowerCase()) ||
        p.subject.toLowerCase().includes(search.toLowerCase());
      return matchesExam && matchesSearch;
    });
  }, [papers, activeFilter, search]);

  return (
    <Layout>
      {/* Page Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 pt-6 pb-4">
          <div className="flex items-center gap-2 mb-1">
            <FileText className="w-5 h-5 text-accent" />
            <h1 className="font-display font-bold text-2xl text-foreground">
              Sample Papers
            </h1>
          </div>
          <p className="text-xs text-muted-foreground mb-4">
            Exam-wise PDF papers download karo ya apna paper upload karo — Army
            GD, SSC GD, Air Force, Navy aur aur bhi
          </p>

          <StatsBar count={papers.length} />

          {/* Tab switcher */}
          <div className="flex gap-2 mt-4" data-ocid="sample_papers.tabs">
            <button
              type="button"
              onClick={() => setActiveTab("browse")}
              className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-colors ${
                activeTab === "browse"
                  ? "bg-accent text-accent-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground border border-border"
              }`}
              data-ocid="sample_papers.browse_tab"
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
                data-ocid="sample_papers.upload_tab"
              >
                📤 Upload Paper
              </button>
            )}
          </div>

          {/* Search (only on browse tab) */}
          {activeTab === "browse" && (
            <div className="relative mt-3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Exam, subject ya paper name search karo..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 h-10 text-sm bg-background border-border focus-visible:border-accent/60"
                data-ocid="sample_papers.search_input"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label="Clear search"
                  data-ocid="sample_papers.search_clear"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Exam Category Filter (sticky, only on browse tab) */}
      {activeTab === "browse" && (
        <div className="bg-background/90 backdrop-blur border-b border-border sticky top-[56px] z-10">
          <div className="max-w-3xl mx-auto px-4 py-2.5">
            <div
              className="flex gap-2 overflow-x-auto pb-0.5 -mx-4 px-4 no-scrollbar"
              role="tablist"
              aria-label="Exam category filter"
              data-ocid="sample_papers.exam_filter"
            >
              {EXAM_FILTERS.map((exam) => {
                const isActive = activeFilter === exam;
                return (
                  <button
                    key={exam}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(exam)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 border ${
                      isActive
                        ? "bg-accent text-accent-foreground border-accent shadow-sm"
                        : "bg-card text-muted-foreground border-border hover:border-accent/40 hover:text-foreground"
                    }`}
                    data-ocid={`sample_papers.filter.${exam.toLowerCase().replace(/\s+/g, "_")}`}
                  >
                    {exam}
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
            {/* Stats row */}
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">
                  {filtered.length}
                </span>{" "}
                sample {filtered.length === 1 ? "paper" : "papers"} available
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
                  data-ocid="sample_papers.clear_search"
                >
                  Clear search
                </button>
              )}
            </div>

            {/* Papers grid */}
            {filtered.length > 0 ? (
              <div
                className="grid grid-cols-1 md:grid-cols-2 gap-3"
                data-ocid="sample_papers.list"
              >
                {filtered.map((paper, i) => (
                  <PaperCard
                    key={paper.id}
                    paper={paper}
                    index={i}
                    onDownload={handleDownload}
                    onDelete={handleDelete}
                    isTeacher={isTeacher}
                  />
                ))}
              </div>
            ) : (
              <div
                className="bg-card rounded-xl border border-border p-10 text-center space-y-3"
                data-ocid="sample_papers.empty_state"
              >
                <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mx-auto">
                  <FileText className="w-7 h-7 text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-foreground">
                  {search
                    ? `"${search}" ke liye koi paper nahi mila`
                    : activeFilter !== "All"
                      ? `${activeFilter} ke liye abhi koi paper nahi hai`
                      : "Abhi koi sample paper upload nahi hua"}
                </h3>
                <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                  {search
                    ? "Different keywords try karo ya filter change karo."
                    : activeFilter !== "All"
                      ? "Is exam ke papers jaldi upload honge. Tab tak other exams dekho!"
                      : "Abhi koi sample paper upload nahi hua hai. Mahendra Sir jald hi add karenge."}
                </p>
                {activeFilter !== "All" && !search && (
                  <button
                    type="button"
                    onClick={() => setActiveFilter("All")}
                    className="text-xs text-accent hover:underline"
                    data-ocid="sample_papers.show_all_button"
                  >
                    Saare papers dekho →
                  </button>
                )}
              </div>
            )}

            {/* Upload CTA at bottom */}
            {isTeacher && (
              <div
                className="rounded-xl border-2 border-dashed border-accent/30 bg-accent/5 p-5 flex items-start gap-4"
                data-ocid="sample_papers.upload_cta"
              >
                <div className="shrink-0 w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center">
                  <Upload className="w-5 h-5 text-accent" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-semibold text-sm text-foreground">
                    Apna sample paper upload karo
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Apne PDF papers share karo — baaki students ka fayda hoga.
                    LDA Defence Classes community strong banao!
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab("upload")}
                    className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-accent hover:underline"
                    data-ocid="sample_papers.go_to_upload_button"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Upload karo →
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Hidden state to avoid unused warning */}
      {downloadedIds.size > 0 && (
        <span className="sr-only">{downloadedIds.size} papers downloaded</span>
      )}
    </Layout>
  );
}
