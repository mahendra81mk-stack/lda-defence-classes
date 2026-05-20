import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  CheckCircle,
  ClipboardList,
  FileText,
  GraduationCap,
  Loader2,
  LogOut,
  Star,
  Trash2,
  Upload,
  Video,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface SamplePaper {
  id: string;
  title: string;
  exam: string;
  subject: string;
  year: string;
  description: string;
  fileUrl: string;
  fileSize: string;
  downloadCount: number;
  isUploaded: boolean;
}
interface EbookItem {
  id: string;
  title: string;
  author: string;
  category: string;
  subject: string;
  description: string;
  tags: string;
  fileName: string;
  fileSize: string;
  downloadCount: number;
  uploadDate: string;
  uploadedAt: number;
}
interface AnswerNote {
  id: string;
  title: string;
  category: string;
  batchName: string;
  topicsCovered: string;
  description: string;
  fileName: string;
  fileSize: string;
  downloadCount: number;
  uploadDate: string;
  uploadedAt: number;
}
interface TeacherCourse {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  price: number;
  originalPrice: number;
  durationWeeks: number;
  level: string;
  batchStartDate: string;
  description: string;
  examTags: string[];
  thumbnailUrl: string;
  uploadedAt: number;
}
interface FreeCourseVideo {
  id: string;
  courseId: string;
  title: string;
  videoUrl: string;
  uploadedAt: number;
}
interface VideoLesson {
  id: string;
  title: string;
  instructor: string;
  description: string;
  subject: string;
  level: string;
  duration: string;
  scheduledAt: string;
  fileUrl: string;
}
export interface ParsedQuestion {
  questionText: string;
  options: string[];
  correctOptionIndex: number;
}
export interface MockTestEntry {
  id: string;
  title: string;
  examCategory: string;
  totalQuestions: number;
  durationMinutes: number;
  description: string;
  difficultyLevel: string;
  isPaid: boolean;
  price: number;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  uploadedAt: string;
  questions: ParsedQuestion[];
  isPdfMode: boolean;
  downloadCount: number;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function lsGet<T>(key: string): T[] {
  try {
    const r = localStorage.getItem(key);
    return r ? (JSON.parse(r) as T[]) : [];
  } catch {
    return [];
  }
}
function lsSet<T>(key: string, arr: T[]) {
  localStorage.setItem(key, JSON.stringify(arr));
}
function fmtSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
function fmtDate(ts: number) {
  return new Date(ts).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// ─── PDF MCQ Parser ────────────────────────────────────────────────────────────
function parsePdfTextForMCQs(text: string): ParsedQuestion[] {
  const questions: ParsedQuestion[] = [];
  // Split by question patterns: "Q1.", "1.", "Q. 1", numbered lines
  const lines = text
    .split(/\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    // Match question start: "Q1." / "Q.1" / "1." / "1)" with text after
    const qMatch = line.match(/^(?:Q\.?\s*)?(\d+)[.)]\s*(.+)/i);
    if (qMatch) {
      const questionText = qMatch[2].trim();
      const options: string[] = [];
      let j = i + 1;
      while (j < lines.length && options.length < 4) {
        const optLine = lines[j];
        const optMatch = optLine.match(/^([A-Da-d])[.)]\s*(.+)/);
        if (optMatch) {
          options.push(optMatch[2].trim());
          j++;
        } else if (options.length > 0) {
          break;
        } else {
          j++;
        }
      }
      if (options.length >= 2) {
        questions.push({
          questionText,
          options,
          correctOptionIndex: -1,
        });
        i = j;
        continue;
      }
    }
    i++;
  }
  return questions;
}

// ─── Stat Card ─────────────────────────────────────────────────────────────────
function StatCard({
  icon,
  label,
  count,
  href,
}: { icon: React.ReactNode; label: string; count: number; href: string }) {
  return (
    <a
      href={href}
      className="block bg-gray-800 border border-gray-700 rounded-xl p-4 hover:border-yellow-500/50 transition-colors group"
      data-ocid={`teacher_dashboard.stat-${label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="w-9 h-9 rounded-lg bg-yellow-500/15 flex items-center justify-center text-yellow-400 group-hover:bg-yellow-500/25 transition-colors">
          {icon}
        </div>
        <span className="text-2xl font-bold text-yellow-400">{count}</span>
      </div>
      <p className="text-xs text-gray-300 font-medium">{label}</p>
      <p className="text-[10px] text-yellow-500/70 mt-0.5 group-hover:text-yellow-400 transition-colors">
        Manage →
      </p>
    </a>
  );
}

// ─── Success Toast ─────────────────────────────────────────────────────────────
function SuccessMsg({ msg, onClose }: { msg: string; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);
  return (
    <div
      className="flex items-center gap-2 bg-green-900/80 border border-green-600/50 rounded-lg px-4 py-3 mb-4"
      data-ocid="teacher_dashboard.success_state"
    >
      <CheckCircle className="w-4 h-4 text-green-400 shrink-0" />
      <p className="text-sm text-green-300 font-medium">{msg}</p>
      <button
        type="button"
        onClick={onClose}
        className="ml-auto text-green-500 hover:text-green-300"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

// ─── Shared Form Atoms ─────────────────────────────────────────────────────────
const inputCls =
  "w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-500/60";
const labelCls = "block text-xs text-gray-400 font-semibold mb-1";

const EXAM_OPTS = [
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
const EBOOK_CAT_OPTS = [...EXAM_OPTS.slice(0, -1), "Study Material"];
const COURSE_CAT_OPTS = [
  "Army GD",
  "Air Force",
  "Navy",
  "NDA",
  "SSC GD",
  "Police & SI",
  "Forest Guard",
  "Coast Guard",
  "Banking",
  "MP Govt Jobs",
  "Other",
];
const MOCK_TEST_EXAM_OPTS = [
  "Army GD",
  "SSC GD",
  "Air Force",
  "Navy",
  "NDA",
  "MP Police",
  "MPTET",
  "MPPSC",
  "Railway",
  "Banking",
  "Other",
];
const SUBJECT_OPTS = [
  "Maths",
  "Reasoning",
  "GK",
  "Science",
  "English",
  "Hindi",
  "Current Affairs",
];
const LEVEL_OPTS = ["Beginner", "Intermediate", "Advanced"];
const DIFFICULTY_OPTS = ["Easy", "Medium", "Hard", "Mixed"];
const FREE_COURSES = [
  { id: "fc-smp", label: "SMP Selection Monitoring Program" },
  { id: "fc-gk", label: "Static GK Free Course" },
  { id: "fc-maths", label: "Maths Free Practice Batch" },
  { id: "fc-career", label: "Career Guidance Seminar" },
  { id: "fc-interview", label: "Selected Student Interview" },
  { id: "fc-ramayan", label: "Ramayan Concept English Grammar" },
];

// ─── Field helper ──────────────────────────────────────────────────────────────
function Field({
  id,
  label,
  children,
}: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      {children}
    </div>
  );
}

// ─── Teacher Banner ────────────────────────────────────────────────────────────
function TeacherBanner() {
  return (
    <div className="bg-amber-900/30 border border-amber-700/40 rounded-lg px-4 py-2.5 flex items-center gap-2 mb-4">
      <span className="text-base">🔒</span>
      <p className="text-xs text-amber-300 font-medium">
        Teacher Upload Panel — Sirf Mahendra Sir ke liye
      </p>
    </div>
  );
}

// ─── Tab 1: Sample Papers ──────────────────────────────────────────────────────
function SamplePapersForm({ onSuccess }: { onSuccess: (msg: string) => void }) {
  const [title, setTitle] = useState("");
  const [exam, setExam] = useState(EXAM_OPTS[0]);
  const [subject, setSubject] = useState("");
  const [year, setYear] = useState("");
  const [desc, setDesc] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const [papers, setPapers] = useState<SamplePaper[]>(() =>
    lsGet<SamplePaper>("lda_sample_papers"),
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !file) return;
    setBusy(true);
    const fileUrl = URL.createObjectURL(file);
    const paper: SamplePaper = {
      id: `sp-${Date.now()}`,
      title,
      exam,
      subject,
      year,
      description: desc,
      fileUrl,
      fileSize: fmtSize(file.size),
      downloadCount: 0,
      isUploaded: true,
    };
    const updated = [...lsGet<SamplePaper>("lda_sample_papers"), paper];
    lsSet("lda_sample_papers", updated);
    setPapers(updated);
    setTitle("");
    setSubject("");
    setYear("");
    setDesc("");
    setFile(null);
    if (fileRef.current) fileRef.current.value = "";
    setBusy(false);
    onSuccess(`✅ Sample paper "${paper.title}" upload ho gaya!`);
  }

  function handleDelete(id: string) {
    const updated = papers.filter((p) => p.id !== id);
    lsSet("lda_sample_papers", updated);
    setPapers(updated);
  }

  const BADGE_COLORS: Record<string, string> = {
    "Army GD": "bg-green-900/50 text-green-300 border-green-700/50",
    "SSC GD": "bg-blue-900/50 text-blue-300 border-blue-700/50",
    "Air Force": "bg-sky-900/50 text-sky-300 border-sky-700/50",
    Navy: "bg-indigo-900/50 text-indigo-300 border-indigo-700/50",
    NDA: "bg-amber-900/50 text-amber-300 border-amber-700/50",
    Police: "bg-red-900/50 text-red-300 border-red-700/50",
    "Forest Guard": "bg-emerald-900/50 text-emerald-300 border-emerald-700/50",
    "Railway GD": "bg-orange-900/50 text-orange-300 border-orange-700/50",
    "MP Govt": "bg-orange-900/50 text-orange-300 border-orange-700/50",
    MPPSC: "bg-purple-900/50 text-purple-300 border-purple-700/50",
    Banking: "bg-blue-900/50 text-blue-300 border-blue-700/50",
    MPTET: "bg-teal-900/50 text-teal-300 border-teal-700/50",
    Other: "bg-gray-800 text-gray-300 border-gray-600",
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit} className="space-y-3">
        <TeacherBanner />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field id="sp-title" label="Title *">
            <input
              id="sp-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputCls}
              placeholder="e.g. Army GD 2024 Paper"
              required
              data-ocid="teacher_dashboard.sample_paper_title_input"
            />
          </Field>
          <Field id="sp-exam" label="Exam Category *">
            <select
              id="sp-exam"
              value={exam}
              onChange={(e) => setExam(e.target.value)}
              className={`${inputCls} cursor-pointer`}
              data-ocid="teacher_dashboard.sample_paper_exam_select"
            >
              {EXAM_OPTS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Field>
          <Field id="sp-subject" label="Subject">
            <input
              id="sp-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className={inputCls}
              placeholder="e.g. Maths, GK"
              data-ocid="teacher_dashboard.sample_paper_subject_input"
            />
          </Field>
          <Field id="sp-year" label="Year">
            <input
              id="sp-year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className={inputCls}
              placeholder="e.g. 2025"
              data-ocid="teacher_dashboard.sample_paper_year_input"
            />
          </Field>
        </div>
        <Field id="sp-desc" label="Description (optional)">
          <textarea
            id="sp-desc"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className={`${inputCls} resize-none`}
            rows={2}
            placeholder="Short description..."
            data-ocid="teacher_dashboard.sample_paper_desc_textarea"
          />
        </Field>
        <Field id="sp-file" label="PDF File *">
          <input
            id="sp-file"
            ref={fileRef}
            type="file"
            accept=".pdf"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className={`${inputCls} file:mr-3 file:py-1 file:px-2 file:rounded file:bg-yellow-500/20 file:text-yellow-400 file:border-0 file:text-xs cursor-pointer`}
            required
            data-ocid="teacher_dashboard.sample_paper_file_input"
          />
        </Field>
        <button
          type="submit"
          disabled={busy}
          className="w-full py-2.5 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold rounded-lg text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
          data-ocid="teacher_dashboard.sample_paper_upload_button"
        >
          <Upload className="w-4 h-4" />
          {busy ? "Upload ho raha hai..." : "Upload Karo"}
        </button>
      </form>

      {/* Uploaded papers list */}
      <div
        className="space-y-3"
        data-ocid="teacher_dashboard.sample_papers_list"
      >
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            📄 Uploaded Papers
          </h4>
          <span className="text-xs font-bold text-yellow-400">
            Total: {papers.length} paper{papers.length !== 1 ? "s" : ""}
          </span>
        </div>
        {papers.length === 0 ? (
          <p
            className="text-xs text-muted-foreground text-center py-4 bg-gray-800/50 rounded-lg border border-gray-700"
            data-ocid="teacher_dashboard.sample_papers_empty"
          >
            Abhi koi paper upload nahi hua hai.
          </p>
        ) : (
          <div className="space-y-2">
            {papers.map((p, i) => (
              <div
                key={p.id}
                className="flex items-center gap-2 bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5"
                data-ocid={`teacher_dashboard.sample_paper_row.${i + 1}`}
              >
                <FileText className="w-4 h-4 text-yellow-400 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white truncate">
                    {p.title}
                  </p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${
                        BADGE_COLORS[p.exam] ??
                        "bg-gray-800 text-gray-300 border-gray-600"
                      }`}
                    >
                      {p.exam}
                    </span>
                    {p.year && (
                      <span className="text-[10px] text-muted-foreground">
                        {p.year}
                      </span>
                    )}
                    {p.subject && (
                      <span className="text-[10px] text-muted-foreground truncate">
                        · {p.subject}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(p.id)}
                  className="shrink-0 w-7 h-7 flex items-center justify-center rounded-lg bg-red-900/30 border border-red-800/50 text-red-400 hover:bg-red-900/60 transition-colors"
                  aria-label={`Delete ${p.title}`}
                  data-ocid={`teacher_dashboard.sample_paper_delete.${i + 1}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Tab 2: Ebooks ─────────────────────────────────────────────────────────────
function EbooksForm({ onSuccess }: { onSuccess: (msg: string) => void }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("Mahendra Sir");
  const [category, setCategory] = useState(EBOOK_CAT_OPTS[0]);
  const [subject, setSubject] = useState("");
  const [desc, setDesc] = useState("");
  const [tags, setTags] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !file) return;
    const ts = Date.now();
    const ebook: EbookItem = {
      id: `eb-${ts}`,
      title,
      author,
      category,
      subject,
      description: desc,
      tags,
      fileName: file.name,
      fileSize: fmtSize(file.size),
      downloadCount: 0,
      uploadDate: fmtDate(ts),
      uploadedAt: ts,
    };
    lsSet("lda_ebooks", [...lsGet<EbookItem>("lda_ebooks"), ebook]);
    setTitle("");
    setAuthor("Mahendra Sir");
    setSubject("");
    setDesc("");
    setTags("");
    setFile(null);
    if (fileRef.current) fileRef.current.value = "";
    onSuccess(`✅ Ebook "${ebook.title}" upload ho gaya!`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <TeacherBanner />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field id="eb-title" label="Title *">
          <input
            id="eb-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={inputCls}
            placeholder="e.g. Army GD Complete Guide"
            required
            data-ocid="teacher_dashboard.ebook_title_input"
          />
        </Field>
        <Field id="eb-author" label="Author">
          <input
            id="eb-author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className={inputCls}
            data-ocid="teacher_dashboard.ebook_author_input"
          />
        </Field>
        <Field id="eb-cat" label="Category *">
          <select
            id="eb-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`${inputCls} cursor-pointer`}
            data-ocid="teacher_dashboard.ebook_category_select"
          >
            {EBOOK_CAT_OPTS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field id="eb-subject" label="Subject">
          <input
            id="eb-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className={inputCls}
            placeholder="e.g. General Knowledge"
            data-ocid="teacher_dashboard.ebook_subject_input"
          />
        </Field>
      </div>
      <Field id="eb-desc" label="Description (optional)">
        <textarea
          id="eb-desc"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className={`${inputCls} resize-none`}
          rows={2}
          data-ocid="teacher_dashboard.ebook_desc_textarea"
        />
      </Field>
      <Field id="eb-tags" label="Tags (comma-separated, optional)">
        <input
          id="eb-tags"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          className={inputCls}
          placeholder="army, gd, maths"
          data-ocid="teacher_dashboard.ebook_tags_input"
        />
      </Field>
      <Field id="eb-file" label="PDF File *">
        <input
          id="eb-file"
          ref={fileRef}
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className={`${inputCls} file:mr-3 file:py-1 file:px-2 file:rounded file:bg-yellow-500/20 file:text-yellow-400 file:border-0 file:text-xs cursor-pointer`}
          required
          data-ocid="teacher_dashboard.ebook_file_input"
        />
      </Field>
      <button
        type="submit"
        className="w-full py-2.5 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold rounded-lg text-sm flex items-center justify-center gap-2 transition-colors"
        data-ocid="teacher_dashboard.ebook_upload_button"
      >
        <Upload className="w-4 h-4" />
        Upload Karo
      </button>
    </form>
  );
}

// ─── Tab 3: Answer Notes ───────────────────────────────────────────────────────

// Lazy backend actor for TeacherDashboard (shared logic)
let _tdActor: import("../backend").backendInterface | null = null;
async function getTdActor(): Promise<
  import("../backend").backendInterface | null
> {
  if (_tdActor) return _tdActor;
  try {
    const { createActor } = await import("../backend");
    const canisterId =
      // @ts-ignore
      (typeof import.meta !== "undefined" &&
        import.meta.env?.CANISTER_ID_BACKEND) ||
      (typeof process !== "undefined" && process.env?.CANISTER_ID_BACKEND) ||
      "";
    if (!canisterId) return null;
    _tdActor = createActor(
      canisterId,
      async () => new Uint8Array(),
      async () => {
        throw new Error("download not supported");
      },
    );
    return _tdActor;
  } catch {
    return null;
  }
}

function AnswerNotesForm({ onSuccess }: { onSuccess: (msg: string) => void }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(EXAM_OPTS[0]);
  const [batchName, setBatchName] = useState("");
  const [topics, setTopics] = useState("");
  const [desc, setDesc] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !file) return;
    setBusy(true);
    const ts = Date.now();
    const noteId = `an-${ts}`;
    const note: AnswerNote = {
      id: noteId,
      title,
      category,
      batchName,
      topicsCovered: topics,
      description: desc,
      fileName: file.name,
      fileSize: fmtSize(file.size),
      downloadCount: 0,
      uploadDate: fmtDate(ts),
      uploadedAt: ts,
    };

    // 1. Save to localStorage
    lsSet("lda_answer_notes", [note, ...lsGet<AnswerNote>("lda_answer_notes")]);

    // 2. Try backend (fire-and-forget)
    const actor = await getTdActor();
    if (actor) {
      try {
        await actor.addAnswerNote({
          title: note.title,
          courseCategory: note.category,
          batchName: note.batchName,
          topicsCovered: note.topicsCovered,
          description: note.description,
          fileName: note.fileName,
          fileSize: BigInt(file.size),
          fileUrl: "",
        });
      } catch {
        /* backend unavailable — localStorage persists */
      }
    }

    setTitle("");
    setBatchName("");
    setTopics("");
    setDesc("");
    setFile(null);
    if (fileRef.current) fileRef.current.value = "";
    setBusy(false);
    onSuccess(`✅ Answer Note "${note.title}" upload ho gaya!`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <TeacherBanner />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field id="an-title" label="Title *">
          <input
            id="an-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={inputCls}
            placeholder="e.g. Maths Answer Class Notes"
            required
            data-ocid="teacher_dashboard.answer_note_title_input"
          />
        </Field>
        <Field id="an-exam" label="Exam/Category *">
          <select
            id="an-exam"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`${inputCls} cursor-pointer`}
            data-ocid="teacher_dashboard.answer_note_exam_select"
          >
            {EXAM_OPTS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field id="an-batch" label="Batch Name">
          <input
            id="an-batch"
            value={batchName}
            onChange={(e) => setBatchName(e.target.value)}
            className={inputCls}
            placeholder="e.g. Foundation Batch"
            data-ocid="teacher_dashboard.answer_note_batch_input"
          />
        </Field>
        <Field id="an-topics" label="Topics Covered">
          <input
            id="an-topics"
            value={topics}
            onChange={(e) => setTopics(e.target.value)}
            className={inputCls}
            placeholder="e.g. Number System, HCF/LCM"
            data-ocid="teacher_dashboard.answer_note_topics_input"
          />
        </Field>
      </div>
      <Field id="an-desc" label="Description (optional)">
        <textarea
          id="an-desc"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className={`${inputCls} resize-none`}
          rows={2}
          data-ocid="teacher_dashboard.answer_note_desc_textarea"
        />
      </Field>
      <Field id="an-file" label="PDF File *">
        <input
          id="an-file"
          ref={fileRef}
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className={`${inputCls} file:mr-3 file:py-1 file:px-2 file:rounded file:bg-yellow-500/20 file:text-yellow-400 file:border-0 file:text-xs cursor-pointer`}
          required
          data-ocid="teacher_dashboard.answer_note_file_input"
        />
      </Field>
      <button
        type="submit"
        disabled={busy}
        className="w-full py-2.5 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold rounded-lg text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
        data-ocid="teacher_dashboard.answer_note_upload_button"
      >
        {busy ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Upload className="w-4 h-4" />
        )}
        {busy ? "Upload ho raha hai..." : "Upload Karo"}
      </button>
    </form>
  );
}

// ─── Tab 4: Live Class Videos ──────────────────────────────────────────────────
function LiveVideosForm({ onSuccess }: { onSuccess: (msg: string) => void }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState(SUBJECT_OPTS[0]);
  const [level, setLevel] = useState(LEVEL_OPTS[0]);
  const [desc, setDesc] = useState("");
  const [scheduled, setScheduled] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !file) return;
    const fileUrl = URL.createObjectURL(file);
    const lesson: VideoLesson = {
      id: `vl-${Date.now()}`,
      title,
      instructor: "Mahendra Sir",
      description: desc,
      subject,
      level,
      duration: "",
      scheduledAt: scheduled,
      fileUrl,
    };
    lsSet("lda_live_videos", [
      ...lsGet<VideoLesson>("lda_live_videos"),
      lesson,
    ]);
    setTitle("");
    setDesc("");
    setScheduled("");
    setFile(null);
    if (fileRef.current) fileRef.current.value = "";
    onSuccess(`✅ Live video "${lesson.title}" upload ho gaya!`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <TeacherBanner />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field id="lv-title" label="Title *">
          <input
            id="lv-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={inputCls}
            placeholder="e.g. Maths Class - Number System"
            required
            data-ocid="teacher_dashboard.live_video_title_input"
          />
        </Field>
        <Field id="lv-subject" label="Subject *">
          <select
            id="lv-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className={`${inputCls} cursor-pointer`}
            data-ocid="teacher_dashboard.live_video_subject_select"
          >
            {SUBJECT_OPTS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field id="lv-level" label="Level">
          <select
            id="lv-level"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className={`${inputCls} cursor-pointer`}
            data-ocid="teacher_dashboard.live_video_level_select"
          >
            {LEVEL_OPTS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field id="lv-schedule" label="Scheduled Date & Time">
          <input
            id="lv-schedule"
            type="datetime-local"
            value={scheduled}
            onChange={(e) => setScheduled(e.target.value)}
            className={inputCls}
            data-ocid="teacher_dashboard.live_video_schedule_input"
          />
        </Field>
      </div>
      <Field id="lv-desc" label="Description (optional)">
        <textarea
          id="lv-desc"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className={`${inputCls} resize-none`}
          rows={2}
          data-ocid="teacher_dashboard.live_video_desc_textarea"
        />
      </Field>
      <Field id="lv-file" label="Video File *">
        <input
          id="lv-file"
          ref={fileRef}
          type="file"
          accept="video/*"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className={`${inputCls} file:mr-3 file:py-1 file:px-2 file:rounded file:bg-yellow-500/20 file:text-yellow-400 file:border-0 file:text-xs cursor-pointer`}
          required
          data-ocid="teacher_dashboard.live_video_file_input"
        />
      </Field>
      <button
        type="submit"
        className="w-full py-2.5 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold rounded-lg text-sm flex items-center justify-center gap-2 transition-colors"
        data-ocid="teacher_dashboard.live_video_upload_button"
      >
        <Upload className="w-4 h-4" />
        Upload Karo
      </button>
    </form>
  );
}

// ─── Tab 5: Courses ────────────────────────────────────────────────────────────
function CoursesForm({ onSuccess }: { onSuccess: (msg: string) => void }) {
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [category, setCategory] = useState(COURSE_CAT_OPTS[0]);
  const [price, setPrice] = useState("");
  const [origPrice, setOrigPrice] = useState("");
  const [durationWeeks, setDurationWeeks] = useState("");
  const [level, setLevel] = useState(LEVEL_OPTS[0]);
  const [startDate, setStartDate] = useState("");
  const [desc, setDesc] = useState("");
  const [examTags, setExamTags] = useState("");
  const [thumbFile, setThumbFile] = useState<File | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title) return;
    const thumbnailUrl = thumbFile ? URL.createObjectURL(thumbFile) : "";
    const course: TeacherCourse = {
      id: `tc-${Date.now()}`,
      title,
      subtitle,
      category,
      price: Number.parseFloat(price) || 0,
      originalPrice: Number.parseFloat(origPrice) || 0,
      durationWeeks: Number.parseInt(durationWeeks) || 0,
      level,
      batchStartDate: startDate,
      description: desc,
      examTags: examTags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      thumbnailUrl,
      uploadedAt: Date.now(),
    };
    lsSet("lda_teacher_courses", [
      ...lsGet<TeacherCourse>("lda_teacher_courses"),
      course,
    ]);
    setTitle("");
    setSubtitle("");
    setPrice("");
    setOrigPrice("");
    setDurationWeeks("");
    setStartDate("");
    setDesc("");
    setExamTags("");
    setThumbFile(null);
    if (fileRef.current) fileRef.current.value = "";
    onSuccess(`✅ Course "${course.title}" upload ho gaya!`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <TeacherBanner />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field id="tc-title" label="Title *">
          <input
            id="tc-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={inputCls}
            placeholder="e.g. Army GD Complete Batch 2026"
            required
            data-ocid="teacher_dashboard.course_title_input"
          />
        </Field>
        <Field id="tc-subtitle" label="Subtitle">
          <input
            id="tc-subtitle"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            className={inputCls}
            placeholder="e.g. CEE + Physical"
            data-ocid="teacher_dashboard.course_subtitle_input"
          />
        </Field>
        <Field id="tc-cat" label="Category *">
          <select
            id="tc-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`${inputCls} cursor-pointer`}
            data-ocid="teacher_dashboard.course_category_select"
          >
            {COURSE_CAT_OPTS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field id="tc-level" label="Level">
          <select
            id="tc-level"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className={`${inputCls} cursor-pointer`}
            data-ocid="teacher_dashboard.course_level_select"
          >
            {LEVEL_OPTS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field id="tc-price" label="Price ₹">
          <input
            id="tc-price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className={inputCls}
            placeholder="999"
            data-ocid="teacher_dashboard.course_price_input"
          />
        </Field>
        <Field id="tc-orig" label="Original Price ₹">
          <input
            id="tc-orig"
            type="number"
            value={origPrice}
            onChange={(e) => setOrigPrice(e.target.value)}
            className={inputCls}
            placeholder="9000"
            data-ocid="teacher_dashboard.course_orig_price_input"
          />
        </Field>
        <Field id="tc-dur" label="Duration (weeks)">
          <input
            id="tc-dur"
            type="number"
            value={durationWeeks}
            onChange={(e) => setDurationWeeks(e.target.value)}
            className={inputCls}
            placeholder="12"
            data-ocid="teacher_dashboard.course_duration_input"
          />
        </Field>
        <Field id="tc-start" label="Batch Start Date">
          <input
            id="tc-start"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className={inputCls}
            data-ocid="teacher_dashboard.course_start_date_input"
          />
        </Field>
      </div>
      <Field id="tc-desc" label="Description">
        <textarea
          id="tc-desc"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className={`${inputCls} resize-none`}
          rows={2}
          data-ocid="teacher_dashboard.course_desc_textarea"
        />
      </Field>
      <Field id="tc-tags" label="Exam Tags (comma-separated)">
        <input
          id="tc-tags"
          value={examTags}
          onChange={(e) => setExamTags(e.target.value)}
          className={inputCls}
          placeholder="Army GD, SSC GD"
          data-ocid="teacher_dashboard.course_tags_input"
        />
      </Field>
      <Field id="tc-thumb" label="Thumbnail Image">
        <input
          id="tc-thumb"
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={(e) => setThumbFile(e.target.files?.[0] ?? null)}
          className={`${inputCls} file:mr-3 file:py-1 file:px-2 file:rounded file:bg-yellow-500/20 file:text-yellow-400 file:border-0 file:text-xs cursor-pointer`}
          data-ocid="teacher_dashboard.course_thumbnail_input"
        />
      </Field>
      <button
        type="submit"
        className="w-full py-2.5 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold rounded-lg text-sm flex items-center justify-center gap-2 transition-colors"
        data-ocid="teacher_dashboard.course_upload_button"
      >
        <Upload className="w-4 h-4" />
        Upload Karo
      </button>
    </form>
  );
}

// ─── Tab 6: Free Course Videos ─────────────────────────────────────────────────
function FreeCourseVideosForm({
  onSuccess,
}: { onSuccess: (msg: string) => void }) {
  const [courseId, setCourseId] = useState(FREE_COURSES[0].id);
  const [videoTitle, setVideoTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!videoTitle || !file) return;
    const fcv: FreeCourseVideo = {
      id: `fcv-${Date.now()}`,
      courseId,
      title: videoTitle,
      videoUrl: URL.createObjectURL(file),
      uploadedAt: Date.now(),
    };
    lsSet("FREE_COURSE_VIDEOS", [
      ...lsGet<FreeCourseVideo>("FREE_COURSE_VIDEOS"),
      fcv,
    ]);
    setVideoTitle("");
    setFile(null);
    if (fileRef.current) fileRef.current.value = "";
    onSuccess(`✅ Free video "${fcv.title}" upload ho gaya!`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <TeacherBanner />
      <Field id="fcv-course" label="Course *">
        <select
          id="fcv-course"
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
          className={`${inputCls} cursor-pointer`}
          data-ocid="teacher_dashboard.free_video_course_select"
        >
          {FREE_COURSES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </Field>
      <Field id="fcv-title" label="Video Title *">
        <input
          id="fcv-title"
          value={videoTitle}
          onChange={(e) => setVideoTitle(e.target.value)}
          className={inputCls}
          placeholder="e.g. Maths Chapter 1 - Number System"
          required
          data-ocid="teacher_dashboard.free_video_title_input"
        />
      </Field>
      <Field id="fcv-file" label="Video File *">
        <input
          id="fcv-file"
          ref={fileRef}
          type="file"
          accept="video/*"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className={`${inputCls} file:mr-3 file:py-1 file:px-2 file:rounded file:bg-yellow-500/20 file:text-yellow-400 file:border-0 file:text-xs cursor-pointer`}
          required
          data-ocid="teacher_dashboard.free_video_file_input"
        />
      </Field>
      <button
        type="submit"
        className="w-full py-2.5 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold rounded-lg text-sm flex items-center justify-center gap-2 transition-colors"
        data-ocid="teacher_dashboard.free_video_upload_button"
      >
        <Upload className="w-4 h-4" />
        Upload Karo
      </button>
    </form>
  );
}

// ─── Tab 7: Mock Tests Upload ──────────────────────────────────────────────────
function MockTestsForm({ onSuccess }: { onSuccess: (msg: string) => void }) {
  const [title, setTitle] = useState("");
  const [examCategory, setExamCategory] = useState(MOCK_TEST_EXAM_OPTS[0]);
  const [totalQuestions, setTotalQuestions] = useState("");
  const [duration, setDuration] = useState("60");
  const [desc, setDesc] = useState("");
  const [difficulty, setDifficulty] = useState(DIFFICULTY_OPTS[3]);
  const [isPaid, setIsPaid] = useState(false);
  const [price, setPrice] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [uploadedTests, setUploadedTests] = useState<MockTestEntry[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setUploadedTests(lsGet<MockTestEntry>("lda_mock_tests"));
  }, []);

  function handleFileSelect(selected: File | null) {
    if (!selected) return;
    if (selected.size > 20 * 1024 * 1024) {
      alert("File size must be under 20MB");
      return;
    }
    setFile(selected);
    // Auto-fill question count placeholder
    if (!totalQuestions) setTotalQuestions("25");
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped?.type === "application/pdf") handleFileSelect(dropped);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !file) return;
    setUploading(true);
    setProgress(10);

    // Simulate progress
    const tick = setInterval(() => {
      setProgress((p) => Math.min(p + Math.random() * 20, 85));
    }, 300);

    // Attempt PDF text extraction via FileReader
    let parsedQuestions: ParsedQuestion[] = [];
    let isPdfMode = true;
    try {
      const text = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = (ev) => resolve((ev.target?.result as string) ?? "");
        reader.readAsText(file);
      });
      const qs = parsePdfTextForMCQs(text);
      if (qs.length >= 3) {
        parsedQuestions = qs;
        isPdfMode = false;
      }
    } catch {
      // Fall back to PDF viewer mode
    }

    clearInterval(tick);
    setProgress(95);

    const fileUrl = URL.createObjectURL(file);
    const ts = Date.now();
    const entry: MockTestEntry = {
      id: `mt-${ts}`,
      title,
      examCategory,
      totalQuestions:
        parsedQuestions.length || Number.parseInt(totalQuestions) || 25,
      durationMinutes: Number.parseInt(duration) || 60,
      description: desc,
      difficultyLevel: difficulty,
      isPaid,
      price: isPaid ? Number.parseFloat(price) || 0 : 0,
      fileUrl,
      fileName: file.name,
      fileSize: file.size,
      uploadedAt: new Date(ts).toISOString(),
      questions: parsedQuestions,
      isPdfMode,
      downloadCount: 0,
    };

    const existing = lsGet<MockTestEntry>("lda_mock_tests");
    lsSet("lda_mock_tests", [...existing, entry]);
    setUploadedTests([...existing, entry]);

    setProgress(100);
    setTimeout(() => {
      setUploading(false);
      setProgress(0);
      setTitle("");
      setTotalQuestions("");
      setDuration("60");
      setDesc("");
      setIsPaid(false);
      setPrice("");
      setFile(null);
      if (fileRef.current) fileRef.current.value = "";
      onSuccess(
        `✅ Mock Test "${entry.title}" upload ho gaya! ${parsedQuestions.length > 0 ? `${parsedQuestions.length} MCQ questions parsed.` : "PDF viewer mode activated."}`,
      );
    }, 600);
  }

  function deleteTest(id: string) {
    const updated = uploadedTests.filter((t) => t.id !== id);
    lsSet("lda_mock_tests", updated);
    setUploadedTests(updated);
  }

  return (
    <div className="space-y-5">
      <TeacherBanner />

      {/* Upload Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field id="mt-title" label="Test Title *">
            <input
              id="mt-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputCls}
              placeholder="e.g. Army GD Full Mock Test 2026"
              required
              data-ocid="teacher_dashboard.mock_test_title_input"
            />
          </Field>
          <Field id="mt-exam" label="Exam Category *">
            <select
              id="mt-exam"
              value={examCategory}
              onChange={(e) => setExamCategory(e.target.value)}
              className={`${inputCls} cursor-pointer`}
              data-ocid="teacher_dashboard.mock_test_exam_select"
            >
              {MOCK_TEST_EXAM_OPTS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Field>
          <Field id="mt-questions" label="Total Questions">
            <input
              id="mt-questions"
              type="number"
              value={totalQuestions}
              onChange={(e) => setTotalQuestions(e.target.value)}
              className={inputCls}
              placeholder="Auto-filled after upload"
              min="1"
              data-ocid="teacher_dashboard.mock_test_questions_input"
            />
          </Field>
          <Field id="mt-duration" label="Duration (minutes)">
            <input
              id="mt-duration"
              type="number"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className={inputCls}
              placeholder="60"
              min="5"
              data-ocid="teacher_dashboard.mock_test_duration_input"
            />
          </Field>
          <Field id="mt-difficulty" label="Difficulty Level">
            <select
              id="mt-difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className={`${inputCls} cursor-pointer`}
              data-ocid="teacher_dashboard.mock_test_difficulty_select"
            >
              {DIFFICULTY_OPTS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Field>
          <div>
            <p className={labelCls}>Price</p>
            <div className="flex gap-2 items-center">
              <button
                type="button"
                onClick={() => setIsPaid(false)}
                className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors ${!isPaid ? "bg-green-700 border-green-600 text-white" : "bg-gray-900 border-gray-700 text-gray-400 hover:border-gray-500"}`}
                data-ocid="teacher_dashboard.mock_test_free_toggle"
              >
                🆓 Free
              </button>
              <button
                type="button"
                onClick={() => setIsPaid(true)}
                className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors ${isPaid ? "bg-yellow-600 border-yellow-500 text-gray-900" : "bg-gray-900 border-gray-700 text-gray-400 hover:border-gray-500"}`}
                data-ocid="teacher_dashboard.mock_test_paid_toggle"
              >
                💰 Paid
              </button>
            </div>
          </div>
        </div>

        {isPaid && (
          <Field id="mt-price" label="Price ₹ *">
            <input
              id="mt-price"
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className={inputCls}
              placeholder="e.g. 99"
              required={isPaid}
              min="1"
              data-ocid="teacher_dashboard.mock_test_price_input"
            />
          </Field>
        )}

        <Field id="mt-desc" label="Description (optional)">
          <textarea
            id="mt-desc"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className={`${inputCls} resize-none`}
            rows={2}
            placeholder="Test details, topics covered..."
            data-ocid="teacher_dashboard.mock_test_desc_textarea"
          />
        </Field>

        {/* Drag-drop PDF zone */}
        <div>
          <p className={labelCls}>PDF File * (max 20MB)</p>
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            className={`relative border-2 border-dashed rounded-xl text-center transition-all ${
              dragOver
                ? "border-yellow-400 bg-yellow-500/10"
                : file
                  ? "border-green-500/60 bg-green-900/20"
                  : "border-gray-600 bg-gray-900/40 hover:border-yellow-500/50 hover:bg-yellow-500/5"
            }`}
            data-ocid="teacher_dashboard.mock_test_dropzone"
          >
            <input
              ref={fileRef}
              type="file"
              accept=".pdf"
              className="sr-only"
              onChange={(e) => handleFileSelect(e.target.files?.[0] ?? null)}
              data-ocid="teacher_dashboard.mock_test_file_input"
            />
            <button
              type="button"
              className="w-full p-6"
              onClick={() => fileRef.current?.click()}
              aria-label="Select PDF file"
            >
              {file ? (
                <div className="flex flex-col items-center gap-1.5">
                  <FileText className="w-8 h-8 text-green-400" />
                  <p className="text-sm font-semibold text-green-300 truncate max-w-full px-4">
                    {file.name}
                  </p>
                  <p className="text-xs text-gray-400">{fmtSize(file.size)}</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-1.5">
                  <Upload className="w-8 h-8 text-gray-500" />
                  <p className="text-sm font-medium text-gray-400">
                    PDF drag करें या click करें
                  </p>
                  <p className="text-xs text-gray-600">
                    MCQ format detect होने पर auto-parse होगा
                  </p>
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Progress bar */}
        {uploading && (
          <div
            className="space-y-1.5"
            data-ocid="teacher_dashboard.mock_test_loading_state"
          >
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span>Processing PDF...</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
              <div
                className="h-2 bg-yellow-500 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={uploading || !file || !title}
          className="w-full py-2.5 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold rounded-lg text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          data-ocid="teacher_dashboard.mock_test_upload_button"
        >
          <ClipboardList className="w-4 h-4" />
          {uploading ? "Processing..." : "Mock Test Upload Karo"}
        </button>
      </form>

      {/* Uploaded Tests List */}
      {uploadedTests.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Uploaded Mock Tests ({uploadedTests.length})
          </p>
          <div
            className="space-y-2"
            data-ocid="teacher_dashboard.mock_test_list"
          >
            {uploadedTests.map((test, idx) => (
              <div
                key={test.id}
                className="flex items-center gap-3 bg-gray-900/60 border border-gray-700 rounded-lg px-3 py-2.5"
                data-ocid={`teacher_dashboard.mock_test_item.${idx + 1}`}
              >
                <div className="w-8 h-8 rounded-lg bg-amber-900/40 border border-amber-700/40 flex items-center justify-center shrink-0">
                  <ClipboardList className="w-4 h-4 text-amber-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    {test.title}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-900/50 text-amber-300 border border-amber-700/30">
                      {test.examCategory}
                    </span>
                    <span className="text-[10px] text-gray-500">
                      {test.totalQuestions} Qs • {test.durationMinutes}m
                    </span>
                    {test.isPaid ? (
                      <span className="text-[10px] font-bold text-yellow-400">
                        ₹{test.price}
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-green-400">
                        FREE
                      </span>
                    )}
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${test.isPdfMode ? "bg-blue-900/50 text-blue-300" : "bg-purple-900/50 text-purple-300"}`}
                    >
                      {test.isPdfMode
                        ? "PDF Mode"
                        : `MCQ (${test.questions.length})`}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => deleteTest(test.id)}
                  className="shrink-0 w-7 h-7 flex items-center justify-center rounded-lg text-red-500 hover:bg-red-900/30 hover:text-red-400 transition-colors"
                  aria-label="Delete test"
                  data-ocid={`teacher_dashboard.mock_test_delete_button.${idx + 1}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {uploadedTests.length === 0 && (
        <div
          className="text-center py-6 border border-dashed border-gray-700 rounded-xl"
          data-ocid="teacher_dashboard.mock_test_empty_state"
        >
          <ClipboardList className="w-8 h-8 text-gray-600 mx-auto mb-2" />
          <p className="text-sm text-gray-500">
            Abhi koi mock test upload nahi hua. PDF upload karo!
          </p>
        </div>
      )}
    </div>
  );
}

// ─── Tabs Config ───────────────────────────────────────────────────────────────
const TABS = [
  { id: "papers", label: "📄 Sample Papers" },
  { id: "ebooks", label: "📚 Ebooks" },
  { id: "notes", label: "📝 Answer Notes" },
  { id: "videos", label: "🎥 Live Videos" },
  { id: "courses", label: "🎓 Courses" },
  { id: "free", label: "🆓 Free Videos" },
  { id: "mocktests", label: "📋 Mock Tests" },
];

// ─── Recent Uploads ────────────────────────────────────────────────────────────
interface RecentItem {
  type: string;
  title: string;
  ts: number;
}

function getRecentUploads(): RecentItem[] {
  const items: RecentItem[] = [];
  for (const p of lsGet<SamplePaper>("lda_sample_papers"))
    items.push({
      type: "Sample Paper",
      title: p.title,
      ts: Number.parseInt(p.id.replace("sp-", "")) || 0,
    });
  for (const e of lsGet<EbookItem>("lda_ebooks"))
    items.push({ type: "Ebook", title: e.title, ts: e.uploadedAt });
  for (const n of lsGet<AnswerNote>("lda_answer_notes"))
    items.push({ type: "Answer Note", title: n.title, ts: n.uploadedAt });
  for (const v of lsGet<VideoLesson>("lda_live_videos"))
    items.push({
      type: "Live Video",
      title: v.title,
      ts: Number.parseInt(v.id.replace("vl-", "")) || 0,
    });
  for (const c of lsGet<TeacherCourse>("lda_teacher_courses"))
    items.push({ type: "Course", title: c.title, ts: c.uploadedAt });
  for (const f of lsGet<FreeCourseVideo>("FREE_COURSE_VIDEOS"))
    items.push({ type: "Free Video", title: f.title, ts: f.uploadedAt });
  for (const m of lsGet<MockTestEntry>("lda_mock_tests"))
    items.push({
      type: "Mock Test",
      title: m.title,
      ts: new Date(m.uploadedAt).getTime(),
    });
  return items.sort((a, b) => b.ts - a.ts).slice(0, 6);
}

const TYPE_COLORS: Record<string, string> = {
  "Sample Paper": "bg-blue-900/50 text-blue-300",
  Ebook: "bg-purple-900/50 text-purple-300",
  "Answer Note": "bg-amber-900/50 text-amber-300",
  "Live Video": "bg-red-900/50 text-red-300",
  Course: "bg-green-900/50 text-green-300",
  "Free Video": "bg-teal-900/50 text-teal-300",
  "Mock Test": "bg-yellow-900/50 text-yellow-300",
};

// ─── Main Component ────────────────────────────────────────────────────────────
export default function TeacherDashboard() {
  const { isTeacher, isLoading, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("papers");
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [recentUploads, setRecentUploads] = useState<RecentItem[]>([]);
  const [counts, setCounts] = useState({
    papers: 0,
    ebooks: 0,
    notes: 0,
    courses: 0,
    freeVideos: 0,
    mockTests: 0,
  });

  useEffect(() => {
    if (!isLoading && !isTeacher) {
      navigate({ to: "/teacher-login" });
    }
  }, [isTeacher, isLoading, navigate]);

  const refreshData = useCallback(() => {
    setCounts({
      papers: lsGet("lda_sample_papers").length,
      ebooks: lsGet("lda_ebooks").length,
      notes: lsGet("lda_answer_notes").length,
      courses: lsGet("lda_teacher_courses").length,
      freeVideos: lsGet("FREE_COURSE_VIDEOS").length,
      mockTests: lsGet("lda_mock_tests").length,
    });
    setRecentUploads(getRecentUploads());
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  function handleSuccess(msg: string) {
    setSuccessMsg(msg);
    refreshData();
  }

  async function handleLogout() {
    await logout();
    navigate({ to: "/" });
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <Loader2 className="w-8 h-8 text-yellow-500 animate-spin" />
      </div>
    );
  }

  if (!isTeacher) return null;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div
        className="bg-gray-950 border-b border-gray-800 px-4 py-3.5 flex items-center justify-between sticky top-0 z-40"
        data-ocid="teacher_dashboard.header"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center">
            <Star className="w-5 h-5 text-yellow-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">
              🪖 Teacher Panel — Mahendra Sir
            </p>
            <p className="text-[10px] text-yellow-400/70">
              Ex-Retired Army Officer | No. 1 Defence Teacher
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-xs text-gray-300 transition-colors"
          data-ocid="teacher_dashboard.logout_button"
        >
          <LogOut className="w-3.5 h-3.5" />
          Logout
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-5 space-y-6">
        {/* Stat Cards */}
        <section data-ocid="teacher_dashboard.stats_section">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
            Upload Overview
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <StatCard
              icon={<FileText className="w-4 h-4" />}
              label="Sample Papers"
              count={counts.papers}
              href="/sample-papers"
            />
            <StatCard
              icon={<BookOpen className="w-4 h-4" />}
              label="Ebooks"
              count={counts.ebooks}
              href="/ebooks"
            />
            <StatCard
              icon={<FileText className="w-4 h-4" />}
              label="Answer Notes"
              count={counts.notes}
              href="/answer-class-notes"
            />
            <StatCard
              icon={<GraduationCap className="w-4 h-4" />}
              label="Courses"
              count={counts.courses}
              href="/courses"
            />
            <StatCard
              icon={<Video className="w-4 h-4" />}
              label="Free Videos"
              count={counts.freeVideos}
              href="/free-courses"
            />
            <StatCard
              icon={<ClipboardList className="w-4 h-4" />}
              label="Mock Tests"
              count={counts.mockTests}
              href="/mock-test"
            />
          </div>
        </section>

        {/* Upload Tabs */}
        <section data-ocid="teacher_dashboard.upload_section">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
            Content Upload Karo
          </h2>

          {/* Tab Pills */}
          <div
            className="flex gap-1.5 overflow-x-auto pb-2"
            role="tablist"
            aria-label="Upload categories"
            data-ocid="teacher_dashboard.tabs"
          >
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-yellow-500 text-gray-900"
                    : "bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white"
                }`}
                data-ocid={`teacher_dashboard.tab.${tab.id}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Form Card */}
          <div className="mt-3 bg-gray-800 border border-gray-700 rounded-xl p-4 sm:p-5">
            {successMsg && (
              <SuccessMsg
                msg={successMsg}
                onClose={() => setSuccessMsg(null)}
              />
            )}
            {activeTab === "papers" && (
              <SamplePapersForm onSuccess={handleSuccess} />
            )}
            {activeTab === "ebooks" && <EbooksForm onSuccess={handleSuccess} />}
            {activeTab === "notes" && (
              <AnswerNotesForm onSuccess={handleSuccess} />
            )}
            {activeTab === "videos" && (
              <LiveVideosForm onSuccess={handleSuccess} />
            )}
            {activeTab === "courses" && (
              <CoursesForm onSuccess={handleSuccess} />
            )}
            {activeTab === "free" && (
              <FreeCourseVideosForm onSuccess={handleSuccess} />
            )}
            {activeTab === "mocktests" && (
              <MockTestsForm onSuccess={handleSuccess} />
            )}
          </div>
        </section>

        {/* Recent Uploads */}
        <section data-ocid="teacher_dashboard.recent_section">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
            Recent Uploads
          </h2>
          {recentUploads.length === 0 ? (
            <div
              className="bg-gray-800 border border-gray-700 rounded-xl p-6 text-center"
              data-ocid="teacher_dashboard.recent_empty_state"
            >
              <Upload className="w-8 h-8 text-gray-600 mx-auto mb-2" />
              <p className="text-sm text-gray-500">
                Abhi tak koi upload nahi hua. Upar se upload karo!
              </p>
            </div>
          ) : (
            <div className="bg-gray-800 border border-gray-700 rounded-xl divide-y divide-gray-700/50 overflow-hidden">
              {recentUploads.map((item) => (
                <div
                  key={`${item.type}-${item.ts}-${item.title}`}
                  className="flex items-center gap-3 px-4 py-3"
                  data-ocid="teacher_dashboard.recent_item"
                >
                  <span
                    className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${TYPE_COLORS[item.type] ?? "bg-gray-700 text-gray-300"}`}
                  >
                    {item.type}
                  </span>
                  <span className="text-sm text-white flex-1 min-w-0 truncate">
                    {item.title}
                  </span>
                  <span className="text-[10px] text-gray-500 shrink-0">
                    {item.ts > 0 ? fmtDate(item.ts) : "—"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Quick Links */}
        <section className="pb-8">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
            Quick Navigation
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[
              { href: "/sample-papers", label: "📄 Sample Papers" },
              { href: "/ebooks", label: "📚 Ebooks" },
              { href: "/answer-class-notes", label: "📝 Answer Notes" },
              { href: "/videos", label: "🎥 Live Classes" },
              { href: "/courses", label: "🎓 Courses" },
              { href: "/free-courses", label: "🆓 Free Courses" },
              { href: "/mock-test", label: "📋 Mock Tests" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-yellow-500/30 rounded-lg px-3 py-2.5 text-xs text-gray-300 font-medium transition-colors"
                data-ocid={`teacher_dashboard.quicklink.${link.href.replace("/", "")}`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
