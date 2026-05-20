import CourseCard from "@/components/CourseCard";
import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { BATCH_COURSES, COURSE_CATEGORIES_8, allCourses } from "@/data/mock";
import type { BatchCourse, Course, CourseBatch, CourseTab } from "@/types";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Anchor,
  Award,
  BookOpen,
  Calendar,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Dumbbell,
  ExternalLink,
  FileText,
  Flame,
  Loader2,
  Lock,
  MessageCircle,
  MonitorPlay,
  Plane,
  Plus,
  Radio,
  Search,
  Send,
  Shield,
  ShieldCheck,
  Star,
  Trash2,
  Trophy,
  Upload,
  Users,
  Video,
  X,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const UPI_ID = "mahendra81.mk-1@okaxis";
const ENROLLED_KEY = "lda_enrolled";
const WHATSAPP = "917049023083";
const TELEGRAM_LINK = "https://t.me/+yBx8pzBGkDpmMzc1";
const TEACHER_COURSES_KEY = "lda_teacher_courses";

// ── Teacher Course Types ───────────────────────────────────────────────────────
interface TeacherCourse {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  price: number;
  originalPrice: number;
  durationWeeks: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  batchStartDate: string;
  description: string;
  examTags: string[];
  thumbnailUrl: string;
  uploadedAt: number;
}

interface CourseFormData {
  title: string;
  subtitle: string;
  category: string;
  price: string;
  originalPrice: string;
  durationWeeks: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  batchStartDate: string;
  description: string;
  examTags: string;
  thumbnailUrl: string;
}

const UPLOAD_CATEGORY_OPTIONS = [
  "Army GD",
  "Navy",
  "Air Force",
  "NDA",
  "SSC GD",
  "Police & SI",
  "Forest Guard",
  "Coast Guard",
  "Intelligence",
  "RPF",
  "Foundation",
];

function getTeacherCourses(): TeacherCourse[] {
  try {
    return JSON.parse(
      localStorage.getItem(TEACHER_COURSES_KEY) ?? "[]",
    ) as TeacherCourse[];
  } catch {
    return [];
  }
}

function saveTeacherCourses(courses: TeacherCourse[]) {
  localStorage.setItem(TEACHER_COURSES_KEY, JSON.stringify(courses));
}

const CATEGORY_BADGE_STYLE: Record<string, string> = {
  "Army GD": "bg-green-900/60 text-green-400 border-green-700/60",
  Navy: "bg-indigo-900/60 text-indigo-400 border-indigo-700/60",
  "Air Force": "bg-sky-900/60 text-sky-400 border-sky-700/60",
  NDA: "bg-amber-900/60 text-amber-400 border-amber-700/60",
  "SSC GD": "bg-blue-900/60 text-blue-400 border-blue-700/60",
  "Police & SI": "bg-red-900/60 text-red-400 border-red-700/60",
  "Forest Guard": "bg-emerald-900/60 text-emerald-400 border-emerald-700/60",
  "Coast Guard": "bg-cyan-900/60 text-cyan-400 border-cyan-700/60",
  Intelligence: "bg-violet-900/60 text-violet-400 border-violet-700/60",
  RPF: "bg-orange-900/60 text-orange-400 border-orange-700/60",
  Foundation: "bg-purple-900/60 text-purple-400 border-purple-700/60",
};

function getEnrolledIds(): string[] {
  try {
    return JSON.parse(localStorage.getItem(ENROLLED_KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}
function enrollBatch(batchId: string) {
  const ids = getEnrolledIds();
  if (!ids.includes(batchId)) {
    localStorage.setItem(ENROLLED_KEY, JSON.stringify([...ids, batchId]));
  }
}

// ── Teacher Course Upload Form ─────────────────────────────────────────────────
interface CourseUploadFormProps {
  onSuccess: (course: TeacherCourse) => void;
  onCancel: () => void;
}

function CourseUploadForm({ onSuccess, onCancel }: CourseUploadFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<CourseFormData>({
    title: "",
    subtitle: "",
    category: "Army GD",
    price: "",
    originalPrice: "",
    durationWeeks: "",
    level: "Beginner",
    batchStartDate: "",
    description: "",
    examTags: "",
    thumbnailUrl: "",
  });

  function update(key: keyof CourseFormData, value: string) {
    setFormData((p) => ({ ...p, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!formData.title.trim()) {
      setError("Course title required hai.");
      return;
    }
    if (!formData.category) {
      setError("Category select karo.");
      return;
    }
    setIsSubmitting(true);
    try {
      const newCourse: TeacherCourse = {
        id: `tc-${Date.now()}`,
        title: formData.title.trim(),
        subtitle: formData.subtitle.trim(),
        category: formData.category,
        price: Number(formData.price) || 0,
        originalPrice: Number(formData.originalPrice) || 0,
        durationWeeks: Number(formData.durationWeeks) || 0,
        level: formData.level,
        batchStartDate: formData.batchStartDate,
        description: formData.description.trim(),
        examTags: formData.examTags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        thumbnailUrl: formData.thumbnailUrl.trim(),
        uploadedAt: Date.now(),
      };

      const existing = getTeacherCourses();
      saveTeacherCourses([newCourse, ...existing]);
      onSuccess(newCourse);
    } catch {
      setError("Upload fail hua. Dobara try karo.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      className="rounded-xl border border-dashed border-accent/40 bg-card/60 p-5"
      data-ocid="teacher-course-upload-section"
    >
      {/* Amber teacher-only banner */}
      <div className="flex items-center gap-2 mb-4 bg-amber-900/20 border border-amber-700/40 rounded-lg px-3 py-2">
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
            📤 Naya Course Upload Karo
          </h3>
          <p className="text-[11px] text-muted-foreground">
            Course details fill karo — students ko browse aur join karne mein
            milega
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        {/* Title */}
        <div className="space-y-1.5">
          <Label
            htmlFor="ct-title"
            className="text-xs text-muted-foreground font-medium"
          >
            Course Title *
          </Label>
          <Input
            id="ct-title"
            placeholder="e.g. Army GD Complete Batch 2026"
            value={formData.title}
            onChange={(e) => update("title", e.target.value)}
            className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
            data-ocid="teacher-course.title_input"
          />
        </div>

        {/* Subtitle */}
        <div className="space-y-1.5">
          <Label
            htmlFor="ct-subtitle"
            className="text-xs text-muted-foreground font-medium"
          >
            Subtitle / Tagline
          </Label>
          <Input
            id="ct-subtitle"
            placeholder="e.g. CEE + Physical — Complete Preparation Kit"
            value={formData.subtitle}
            onChange={(e) => update("subtitle", e.target.value)}
            className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
            data-ocid="teacher-course.subtitle_input"
          />
        </div>

        {/* Category + Level */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label
              htmlFor="ct-category"
              className="text-xs text-muted-foreground font-medium"
            >
              Category *
            </Label>
            <select
              id="ct-category"
              value={formData.category}
              onChange={(e) => update("category", e.target.value)}
              className="w-full h-9 rounded-md border border-border bg-background text-foreground text-sm px-3 focus:outline-none focus:border-accent/60"
              data-ocid="teacher-course.category_select"
            >
              {UPLOAD_CATEGORY_OPTIONS.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="ct-level"
              className="text-xs text-muted-foreground font-medium"
            >
              Level
            </Label>
            <select
              id="ct-level"
              value={formData.level}
              onChange={(e) =>
                update(
                  "level",
                  e.target.value as "Beginner" | "Intermediate" | "Advanced",
                )
              }
              className="w-full h-9 rounded-md border border-border bg-background text-foreground text-sm px-3 focus:outline-none focus:border-accent/60"
              data-ocid="teacher-course.level_select"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        {/* Price + Original Price */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label
              htmlFor="ct-price"
              className="text-xs text-muted-foreground font-medium"
            >
              Price (₹)
            </Label>
            <Input
              id="ct-price"
              type="number"
              min="0"
              placeholder="e.g. 199"
              value={formData.price}
              onChange={(e) => update("price", e.target.value)}
              className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
              data-ocid="teacher-course.price_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label
              htmlFor="ct-orig-price"
              className="text-xs text-muted-foreground font-medium"
            >
              Original Price (₹)
            </Label>
            <Input
              id="ct-orig-price"
              type="number"
              min="0"
              placeholder="e.g. 499"
              value={formData.originalPrice}
              onChange={(e) => update("originalPrice", e.target.value)}
              className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
              data-ocid="teacher-course.original_price_input"
            />
          </div>
        </div>

        {/* Duration + Batch Start */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label
              htmlFor="ct-duration"
              className="text-xs text-muted-foreground font-medium"
            >
              Duration (weeks)
            </Label>
            <Input
              id="ct-duration"
              type="number"
              min="1"
              placeholder="e.g. 12"
              value={formData.durationWeeks}
              onChange={(e) => update("durationWeeks", e.target.value)}
              className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
              data-ocid="teacher-course.duration_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label
              htmlFor="ct-batch-date"
              className="text-xs text-muted-foreground font-medium"
            >
              Batch Start Date
            </Label>
            <Input
              id="ct-batch-date"
              type="date"
              value={formData.batchStartDate}
              onChange={(e) => update("batchStartDate", e.target.value)}
              className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
              data-ocid="teacher-course.batch_start_input"
            />
          </div>
        </div>

        {/* Exam Tags */}
        <div className="space-y-1.5">
          <Label
            htmlFor="ct-tags"
            className="text-xs text-muted-foreground font-medium"
          >
            Exam Tags (comma separated)
          </Label>
          <Input
            id="ct-tags"
            placeholder="e.g. Army GD, Physical Test, CEE"
            value={formData.examTags}
            onChange={(e) => update("examTags", e.target.value)}
            className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
            data-ocid="teacher-course.tags_input"
          />
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <Label
            htmlFor="ct-desc"
            className="text-xs text-muted-foreground font-medium"
          >
            Description (optional)
          </Label>
          <Input
            id="ct-desc"
            placeholder="Course ki short description..."
            value={formData.description}
            onChange={(e) => update("description", e.target.value)}
            className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
            data-ocid="teacher-course.description_input"
          />
        </div>

        {/* Thumbnail URL */}
        <div className="space-y-1.5">
          <Label
            htmlFor="ct-thumb"
            className="text-xs text-muted-foreground font-medium"
          >
            Thumbnail URL (optional)
          </Label>
          <Input
            id="ct-thumb"
            placeholder="https://..."
            value={formData.thumbnailUrl}
            onChange={(e) => update("thumbnailUrl", e.target.value)}
            className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
            data-ocid="teacher-course.thumbnail_input"
          />
        </div>

        {error && (
          <p
            className="text-xs text-red-400 bg-red-900/20 rounded-lg px-3 py-2 border border-red-800/40"
            data-ocid="teacher-course.error_state"
          >
            ⚠️ {error}
          </p>
        )}

        <div className="flex gap-2 pt-1">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 h-10 text-sm font-bold bg-accent hover:bg-accent/90 text-accent-foreground disabled:opacity-60"
            data-ocid="teacher-course.submit_button"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Upload ho raha hai...
              </>
            ) : (
              <>
                <Upload className="w-4 h-4 mr-2" />
                Course Add Karo
              </>
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-10 px-4 text-sm border-border"
            onClick={onCancel}
            data-ocid="teacher-course.cancel_button"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}

// ── Teacher Course Card ────────────────────────────────────────────────────────
interface TeacherCourseCardProps {
  course: TeacherCourse;
  index: number;
  isTeacher: boolean;
  onDelete: (id: string) => void;
  onJoin: (course: TeacherCourse) => void;
}

function TeacherCourseCard({
  course,
  index,
  isTeacher,
  onDelete,
  onJoin,
}: TeacherCourseCardProps) {
  const badgeStyle =
    CATEGORY_BADGE_STYLE[course.category] ??
    "bg-muted text-muted-foreground border-border";
  const hasDiscount =
    course.originalPrice > 0 && course.originalPrice > course.price;
  const discountPct = hasDiscount
    ? Math.round(
        ((course.originalPrice - course.price) / course.originalPrice) * 100,
      )
    : 0;
  const isFree = course.price === 0;

  return (
    <div
      className="relative flex flex-col rounded-xl border border-border bg-card overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
      data-ocid={`teacher-course.item.${index}`}
    >
      {/* Gold top accent */}
      <div className="h-0.5 w-full bg-gradient-to-r from-accent/60 via-accent to-accent/60" />

      {/* Category badge */}
      <div className="absolute top-3 left-3 z-10">
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badgeStyle}`}
        >
          {course.category}
        </span>
      </div>

      {/* Discount + delete */}
      <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5">
        {hasDiscount && (
          <span className="text-[10px] font-black bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full">
            {discountPct}% OFF
          </span>
        )}
        {isTeacher && (
          <button
            type="button"
            onClick={() => onDelete(course.id)}
            className="w-6 h-6 rounded-full bg-red-900/50 hover:bg-red-700/70 border border-red-700/50 flex items-center justify-center transition-colors"
            aria-label="Delete course"
            data-ocid={`teacher-course.delete_button.${index}`}
          >
            <Trash2 className="w-3 h-3 text-red-400" />
          </button>
        )}
      </div>

      {/* Thumbnail or default */}
      <div className="relative aspect-[16/7] overflow-hidden bg-primary/5">
        {course.thumbnailUrl ? (
          <img
            src={course.thumbnailUrl}
            alt={course.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.15 0.06 139), oklch(0.10 0.03 139))",
            }}
          >
            <Shield className="w-10 h-10 text-accent/40" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-4 pt-8 gap-2">
        {/* Teacher */}
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center text-[8px] font-black text-accent-foreground shrink-0">
            MR
          </div>
          <p className="text-[9px] font-bold text-accent">
            Mahendra Sir · Ex-Army Officer
          </p>
        </div>

        <h3 className="font-display font-bold text-sm text-card-foreground leading-snug">
          {course.title}
        </h3>
        {course.subtitle && (
          <p className="text-[11px] text-muted-foreground line-clamp-2">
            {course.subtitle}
          </p>
        )}

        {/* Meta chips */}
        <div className="flex flex-wrap gap-1 mt-0.5">
          {course.durationWeeks > 0 && (
            <span className="flex items-center gap-1 text-[10px] font-semibold bg-muted/60 text-muted-foreground px-1.5 py-0.5 rounded-full border border-border">
              <Clock className="w-3 h-3" />
              {course.durationWeeks}w
            </span>
          )}
          <span className="text-[10px] font-semibold bg-muted/60 text-muted-foreground px-1.5 py-0.5 rounded-full border border-border">
            {course.level}
          </span>
          {course.batchStartDate && (
            <span className="flex items-center gap-1 text-[10px] font-semibold bg-primary/8 text-primary px-1.5 py-0.5 rounded-full border border-primary/20">
              <Calendar className="w-3 h-3" />
              {new Date(course.batchStartDate).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
              })}
            </span>
          )}
        </div>

        {/* Exam tags */}
        {course.examTags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {course.examTags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[9px] font-semibold bg-accent/10 text-accent px-1.5 py-0.5 rounded-full border border-accent/20"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Price */}
        <div className="flex items-baseline gap-1.5 mt-auto pt-2">
          {isFree ? (
            <span className="font-display font-black text-base text-green-500">
              FREE
            </span>
          ) : (
            <>
              <span
                className="font-display font-black text-base"
                style={{ color: "oklch(0.74 0.16 66)" }}
              >
                ₹{course.price}
              </span>
              {hasDiscount && (
                <span className="text-xs text-muted-foreground line-through">
                  ₹{course.originalPrice}
                </span>
              )}
            </>
          )}
        </div>

        <Button
          size="sm"
          className="w-full h-9 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90 mt-1"
          onClick={() => onJoin(course)}
          data-ocid={`teacher-course.join_button.${index}`}
        >
          Join Now →
        </Button>
      </div>
    </div>
  );
}

// ── Teacher Courses Section ───────────────────────────────────────────────────
interface TeacherCoursesSectionProps {
  courses: TeacherCourse[];
  isTeacher: boolean;
  onDelete: (id: string) => void;
}

function TeacherCoursesSection({
  courses,
  isTeacher,
  onDelete,
}: TeacherCoursesSectionProps) {
  // Show section only if there are courses, OR teacher is logged in (so they see the empty CTA)
  if (courses.length === 0 && !isTeacher) return null;

  if (courses.length === 0 && isTeacher) {
    return (
      <section className="space-y-3" data-ocid="teacher-courses-section">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-xl shrink-0">
            📚
          </div>
          <div className="min-w-0">
            <h2 className="font-display font-bold text-foreground text-lg leading-tight">
              Mahendra Sir ke Courses
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Directly Mahendra Sir dwara upload kiye gaye courses
            </p>
          </div>
        </div>
        <div
          className="rounded-xl border border-dashed border-accent/30 bg-accent/5 p-8 text-center space-y-2"
          data-ocid="teacher-courses.empty_state"
        >
          <p className="text-sm font-semibold text-muted-foreground">
            Koi course abhi upload nahi kiya.
          </p>
          <p className="text-xs text-muted-foreground">
            Upar "Upload Karo / Add Course" button se course add karein.
          </p>
        </div>
      </section>
    );
  }

  function handleJoin(course: TeacherCourse) {
    const msg = encodeURIComponent(
      `Mujhe "${course.title}" course mein join karna hai`,
    );
    window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank");
  }

  return (
    <section className="space-y-4" data-ocid="teacher-courses-section">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-xl shrink-0">
          📚
        </div>
        <div className="min-w-0">
          <h2 className="font-display font-bold text-foreground text-lg leading-tight">
            Mahendra Sir ke Courses
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Directly Mahendra Sir dwara upload kiye gaye courses
          </p>
        </div>
        <Badge className="ml-auto shrink-0 bg-accent/15 text-accent border-accent/30 text-xs font-bold">
          {courses.length} {courses.length === 1 ? "course" : "courses"}
        </Badge>
      </div>

      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        data-ocid="teacher-courses-grid"
      >
        {courses.map((course, i) => (
          <TeacherCourseCard
            key={course.id}
            course={course}
            index={i + 1}
            isTeacher={isTeacher}
            onDelete={onDelete}
            onJoin={handleJoin}
          />
        ))}
      </div>
    </section>
  );
}

const TAB_ICONS: Record<CourseTab, React.ReactNode> = {
  army: <Shield className="w-3.5 h-3.5" />,
  navy: <Anchor className="w-3.5 h-3.5" />,
  airforce: <Plane className="w-3.5 h-3.5" />,
  officer: <Award className="w-3.5 h-3.5" />,
  paramilitary: <ShieldCheck className="w-3.5 h-3.5" />,
  subjects: <BookOpen className="w-3.5 h-3.5" />,
  physical: <Dumbbell className="w-3.5 h-3.5" />,
  special: <Flame className="w-3.5 h-3.5" />,
};

const TAB_LABELS: Record<CourseTab, string> = {
  army: "🪖 Army",
  navy: "⚓ Navy",
  airforce: "✈️ Air Force",
  officer: "🎯 Officer",
  paramilitary: "🛡️ Paramilitary",
  subjects: "🧠 Subjects",
  physical: "🏃 Physical",
  special: "🔥 Special",
};

// ── Test Series Packages ───────────────────────────────────────────────────────
interface TestSeriesPackage {
  id: string;
  name: string;
  exam: string;
  price: number;
  originalPrice: number;
  features: string[];
  badge: string;
  badgeColor: "red" | "yellow" | "green" | "blue";
  questions: number;
  tests: number;
}

const TEST_SERIES_PACKAGES: TestSeriesPackage[] = [
  {
    id: "ts-daily",
    name: "Daily Test Series",
    exam: "Army GD + SSC GD",
    price: 99,
    originalPrice: 199,
    features: [
      "20 Daily Tests",
      "200+ MCQs",
      "Instant Results",
      "Hinglish",
      "Score Tracker",
    ],
    badge: "📊 DAILY PRACTICE",
    badgeColor: "blue",
    questions: 200,
    tests: 20,
  },
  {
    id: "ts-weekly-mock",
    name: "Weekly + Mock Bundle",
    exam: "Army GD | SSC GD | Navy",
    price: 199,
    originalPrice: 399,
    features: [
      "50 Mock Tests",
      "800+ MCQs",
      "Weekly Analysis",
      "All-India Rank",
      "PYQ 2020–2024",
    ],
    badge: "🔥 HOT COURSE",
    badgeColor: "red",
    questions: 800,
    tests: 50,
  },
  {
    id: "ts-full-mock",
    name: "Full Mock Series",
    exam: "Army + SSC GD + Police",
    price: 299,
    originalPrice: 599,
    features: [
      "150+ Mock Tests",
      "2000+ MCQs",
      "5 Exam Coverage",
      "Leaderboard",
      "Score Analysis",
    ],
    badge: "🏆 BEST VALUE",
    badgeColor: "green",
    questions: 2000,
    tests: 150,
  },
  {
    id: "ts-premium-all",
    name: "Complete Package",
    exam: "All 18 Defence Exams",
    price: 499,
    originalPrice: 999,
    features: [
      "Unlimited Tests",
      "5000+ MCQs",
      "All 18 Exams",
      "Live Doubt Support",
      "Mentoring",
    ],
    badge: "⭐ PREMIUM",
    badgeColor: "yellow",
    questions: 5000,
    tests: 999,
  },
];

const DEFENCE_EXAMS = [
  "Army GD",
  "SSC GD",
  "Air Force",
  "Navy",
  "NDA",
  "BSF",
  "CRPF",
  "CISF",
];
const MP_GOVT_JOBS = [
  "MP Police",
  "MP Forest Guard",
  "MP SI",
  "Jail Prahari",
  "MP Patwari",
  "MPPEB",
];
const TEST_SUBJECTS = [
  "Maths",
  "Reasoning",
  "GK",
  "General Science",
  "Current Affairs",
  "English/Hindi",
];

// ── Stats Banner ──────────────────────────────────────────────────────────────
const STATS = [
  {
    label: "Students Enrolled",
    value: "1.2L+",
    icon: <Users className="w-5 h-5" />,
  },
  { label: "Pass Rate", value: "94%", icon: <Trophy className="w-5 h-5" /> },
  {
    label: "Courses Offered",
    value: "42+",
    icon: <BookOpen className="w-5 h-5" />,
  },
  { label: "Live Batches", value: "18", icon: <Radio className="w-5 h-5" /> },
];

// ── Pricing Tier ──────────────────────────────────────────────────────────────
interface PricingTier {
  key: "free" | "standard" | "premium";
  label: string;
  price: number | null;
  description: string;
}

const PRICING_TIERS: PricingTier[] = [
  {
    key: "free",
    label: "Free Demo",
    price: null,
    description: "3 classes free",
  },
  {
    key: "standard",
    label: "Standard",
    price: 199,
    description: "Full Videos + PDF Notes + Tests",
  },
  {
    key: "premium",
    label: "Premium",
    price: 499,
    description: "Live Classes + Doubt Solver + Mentoring",
  },
];

// ── Featured Course Cards Data ─────────────────────────────────────────────────
const FEATURED_COURSES = [
  {
    id: "fc-agniveer",
    title: "Army Agniveer 2026",
    subtitle: "CEE + Physical Training — Complete Preparation Kit",
    badge: "🟢 NEW BATCH",
    badgeColor: "bg-green-600 text-white",
    image: "/assets/generated/banner-agniveer.dim_800x300.jpg",
    tag: "🪖 ARMY",
    tagColor: "bg-primary/20 text-primary",
    isFree: true,
    actions: [
      { label: "Join Free Demo", style: "outline" as const },
      { label: "Free Mock Test", style: "default" as const },
    ],
  },
  {
    id: "fc-nda-cds",
    title: "NDA / CDS 2026",
    subtitle: "India's Premier Defence Exam | Batch Starting May 2026",
    badge: "🎯 EXAM FOCUSED",
    badgeColor: "bg-blue-600 text-white",
    image: "/assets/generated/banner-nda-cds.dim_800x300.jpg",
    tag: "🎖 OFFICER",
    tagColor: "bg-yellow-500/20 text-yellow-600",
    isFree: false,
    price: 299,
    originalPrice: 599,
    actions: [
      { label: "Enroll Now", style: "default" as const },
      { label: "Free Mock Test", style: "outline" as const },
    ],
  },
  {
    id: "fc-ssc-gd",
    title: "SSC GD 2026",
    subtitle: "Complete Course with 50 Full Mock Tests | Latest Pattern",
    badge: "💯 MOST POPULAR",
    badgeColor: "bg-yellow-400 text-foreground",
    image: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    tag: "🛡️ PARA",
    tagColor: "bg-blue-500/20 text-blue-600",
    isFree: false,
    price: 199,
    originalPrice: 399,
    actions: [
      { label: "Start Learning", style: "default" as const },
      { label: "Free Mock Test", style: "outline" as const },
    ],
  },
  {
    id: "fc-railway",
    title: "Railway Group D 2026",
    subtitle: "Complete Course with Physical Guide",
    badge: "🟢 NEW BATCH",
    badgeColor: "bg-green-600 text-white",
    image: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    tag: "🚂 RAILWAY",
    tagColor: "bg-orange-500/20 text-orange-600",
    isFree: true,
    actions: [
      { label: "Join Free Demo", style: "outline" as const },
      { label: "Free Mock Test", style: "default" as const },
    ],
  },
];

// ── Batch Content Chips ───────────────────────────────────────────────────────
function ContentChips({ content }: { content: CourseBatch["content"] }) {
  const chips = [
    {
      icon: <FileText className="w-3 h-3" />,
      label: `${content.pdfs} PDFs`,
      show: content.pdfs > 0,
    },
    {
      icon: <Video className="w-3 h-3" />,
      label: `${content.videos} Videos`,
      show: content.videos > 0,
    },
    {
      icon: <MonitorPlay className="w-3 h-3" />,
      label: `${content.liveClasses} Live`,
      show: content.liveClasses > 0,
    },
    {
      icon: <Star className="w-3 h-3" />,
      label: `${content.tests} Tests`,
      show: content.tests > 0,
    },
  ];
  return (
    <div className="flex flex-wrap gap-1 mt-1">
      {chips
        .filter((c) => c.show)
        .map((chip) => (
          <span
            key={chip.label}
            className="flex items-center gap-1 text-[10px] font-semibold bg-muted/60 text-muted-foreground px-1.5 py-0.5 rounded-full border border-border"
          >
            {chip.icon}
            {chip.label}
          </span>
        ))}
    </div>
  );
}

// ── Seat Availability Bar ─────────────────────────────────────────────────────
function SeatAvailability({ batch }: { batch: CourseBatch }) {
  const {
    seatsTotal,
    seatsFilled,
    enrollmentStatus,
    classTimings,
    nextBatchDate,
  } = batch;
  if (!seatsTotal && !classTimings && !nextBatchDate) return null;

  const seatsLeft =
    seatsTotal != null && seatsFilled != null ? seatsTotal - seatsFilled : null;
  const pctFilled =
    seatsTotal != null && seatsFilled != null
      ? (seatsFilled / seatsTotal) * 100
      : null;
  const pctLeft = pctFilled != null ? 100 - pctFilled : null;

  const barColor =
    pctLeft == null
      ? "bg-muted-foreground"
      : pctLeft > 50
        ? "bg-green-500"
        : pctLeft > 20
          ? "bg-yellow-500"
          : "bg-red-500";

  const statusConfig = {
    open: {
      label: "OPEN",
      cls: "bg-green-500/15 text-green-700 border-green-400/30",
    },
    full: {
      label: "FULL",
      cls: "bg-red-500/15 text-red-700 border-red-400/30",
    },
    closed: {
      label: "CLOSED",
      cls: "bg-muted text-muted-foreground border-border",
    },
  };

  const statusInfo = enrollmentStatus ? statusConfig[enrollmentStatus] : null;
  const almostFull = pctLeft != null && pctLeft <= 20 && pctLeft > 0;
  const displayStatus =
    almostFull && enrollmentStatus === "open"
      ? {
          label: "ALMOST FULL",
          cls: "bg-yellow-500/15 text-yellow-700 border-yellow-400/30",
        }
      : statusInfo;

  return (
    <div className="flex flex-col gap-1.5 mt-1">
      {seatsTotal != null && seatsFilled != null && (
        <div>
          <div className="flex items-center justify-between mb-1 gap-2">
            <div className="flex items-center gap-1">
              <Users className="w-3 h-3 text-muted-foreground" />
              {enrollmentStatus === "full" ? (
                <span className="text-[10px] font-bold text-red-600">
                  Batch Full
                </span>
              ) : enrollmentStatus === "closed" ? (
                <span className="text-[10px] font-semibold text-muted-foreground">
                  Enrollment Closed
                </span>
              ) : (
                <span className="text-[10px] font-semibold text-foreground">
                  {seatsLeft} seat{seatsLeft !== 1 ? "s" : ""} left
                </span>
              )}
            </div>
            {displayStatus && (
              <span
                className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border shrink-0 ${displayStatus.cls}`}
              >
                {displayStatus.label}
              </span>
            )}
          </div>
          <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${barColor}`}
              style={{
                width: `${Math.max(0, Math.min(100, (seatsFilled / seatsTotal) * 100))}%`,
              }}
            />
          </div>
          <div className="flex justify-between text-[9px] text-muted-foreground mt-0.5">
            <span>{seatsFilled} filled</span>
            <span>{seatsTotal} total</span>
          </div>
        </div>
      )}
      <div className="flex flex-wrap gap-1.5">
        {classTimings && (
          <span className="flex items-center gap-1 text-[10px] font-semibold bg-primary/8 text-primary px-2 py-0.5 rounded-full border border-primary/20">
            <Clock className="w-3 h-3 shrink-0" />
            {classTimings}
          </span>
        )}
        {nextBatchDate && (
          <span className="flex items-center gap-1 text-[10px] font-semibold bg-accent/10 text-accent-foreground px-2 py-0.5 rounded-full border border-accent/20">
            <Calendar className="w-3 h-3 shrink-0" />
            {nextBatchDate}
          </span>
        )}
      </div>
    </div>
  );
}

// ── Batch Card ────────────────────────────────────────────────────────────────
interface BatchCardProps {
  batch: CourseBatch;
  isEnrolled: boolean;
  onBuyNow: (batch: CourseBatch, tier?: "standard" | "premium") => void;
  onEnroll: (batchId: string) => void;
}

function BatchCard({ batch, isEnrolled, onBuyNow, onEnroll }: BatchCardProps) {
  const isFree = batch.price === 0;
  const isPopularBatch = batch.isBestSeller || batch.isPopular;
  const hasLiveClasses = batch.content.liveClasses > 0;

  const handleJoinLive = () => {
    const msg = encodeURIComponent(
      `Mujhe ${batch.batchName} mein join karna hai`,
    );
    window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank");
  };

  return (
    <div
      className={`relative flex flex-col rounded-xl border overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 ${
        batch.isBestSeller
          ? "border-accent/60 bg-card shadow-md"
          : isPopularBatch
            ? "border-primary/30 bg-card shadow-sm"
            : "border-border bg-card"
      }`}
      data-ocid={`batch-card-${batch.id}`}
    >
      {batch.isBestSeller && (
        <div className="absolute top-0 right-0 z-10">
          <div className="bg-accent text-accent-foreground text-[10px] font-bold px-2.5 py-1 rounded-bl-xl flex items-center gap-1">
            <Star className="w-3 h-3 fill-current" />
            Best Seller
          </div>
        </div>
      )}
      {batch.discountPercent && !batch.isBestSeller && (
        <div className="absolute top-3 right-3 z-10">
          <div className="bg-destructive text-destructive-foreground text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
            {batch.discountPercent}% OFF
          </div>
        </div>
      )}
      {batch.sectionBadge && (
        <span
          className={`absolute top-2 left-2 z-10 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm pointer-events-none ${
            batch.sectionBadge.color === "red"
              ? "bg-red-500 text-white"
              : batch.sectionBadge.color === "green"
                ? "bg-green-600 text-white"
                : batch.sectionBadge.color === "blue"
                  ? "bg-blue-600 text-white"
                  : "bg-yellow-400 text-foreground"
          }`}
        >
          {batch.sectionBadge.text}
        </span>
      )}
      {isPopularBatch && (
        <div
          className={`h-1 w-full ${batch.isBestSeller ? "bg-accent" : "bg-primary/40"}`}
        />
      )}

      <div
        className={`flex flex-col flex-1 gap-2.5 ${batch.sectionBadge ? "pt-8 px-4 pb-4" : "p-4"}`}
      >
        {/* Teacher row */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center shrink-0 text-[10px] font-black text-accent-foreground shadow-sm">
            MR
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-accent truncate">
              Mahendra Sir
            </p>
            <p className="text-[9px] text-muted-foreground leading-none">
              Ex-Army Officer • No.1 Teacher
            </p>
          </div>
        </div>

        {/* Header */}
        <div>
          <div
            className={`flex items-start justify-between gap-2 ${batch.isBestSeller ? "pr-14" : ""}`}
          >
            <h4 className="font-display font-bold text-sm text-card-foreground leading-snug">
              {batch.batchName}
            </h4>
          </div>
          {batch.tag && !batch.isBestSeller && (
            <span
              className={`inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                batch.tag === "FREE"
                  ? "bg-green-600/20 text-green-700"
                  : batch.tag === "Popular"
                    ? "bg-primary/10 text-primary"
                    : batch.tag === "New"
                      ? "bg-blue-500/10 text-blue-600"
                      : "bg-muted text-muted-foreground"
              }`}
            >
              {batch.tag}
            </span>
          )}
          <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2 leading-relaxed">
            {batch.description}
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="w-3 h-3 shrink-0" />
          <span className="font-semibold text-foreground">
            {batch.duration}
          </span>
        </div>

        <ContentChips content={batch.content} />
        <SeatAvailability batch={batch} />

        {/* Pricing Tiers */}
        <div className="rounded-xl border border-border bg-muted/30 p-2.5 space-y-1.5 mt-1">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.key}
              className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 ${
                tier.key === "premium"
                  ? "bg-accent/10 border border-accent/25"
                  : tier.key === "standard"
                    ? "bg-primary/8 border border-primary/20"
                    : "bg-background border border-border"
              }`}
            >
              <div className="min-w-0">
                <p
                  className={`text-[10px] font-black leading-tight ${
                    tier.key === "premium"
                      ? "text-accent"
                      : tier.key === "standard"
                        ? "text-primary"
                        : "text-muted-foreground"
                  }`}
                >
                  {tier.key === "free"
                    ? "🆓 Demo"
                    : tier.key === "standard"
                      ? "📚 Standard"
                      : "⭐ Premium"}
                  {tier.price != null && (
                    <span className="ml-1 font-bold">₹{tier.price}/mo</span>
                  )}
                </p>
                <p className="text-[9px] text-muted-foreground line-clamp-1">
                  {tier.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-1.5 mt-auto">
          {isEnrolled ? (
            <div className="flex items-center justify-center gap-1.5 bg-green-600/15 text-green-700 rounded-lg py-2 text-xs font-bold">
              <CheckCircle className="w-3.5 h-3.5" />
              Enrolled
            </div>
          ) : isFree ? (
            <Button
              size="sm"
              className="h-9 text-xs font-bold bg-green-600 hover:bg-green-700 text-white w-full"
              onClick={() => onEnroll(batch.id)}
              data-ocid={`enroll-free-${batch.id}`}
            >
              Enroll Free
            </Button>
          ) : (
            <div className="flex gap-1.5">
              <Button
                size="sm"
                className="flex-1 h-9 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => onBuyNow(batch, "standard")}
                data-ocid={`buy-standard-${batch.id}`}
              >
                Buy ₹199
              </Button>
              <Button
                size="sm"
                className="flex-1 h-9 text-xs font-bold bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => onBuyNow(batch, "premium")}
                data-ocid={`buy-premium-${batch.id}`}
              >
                ⭐ ₹499
              </Button>
            </div>
          )}
          <div className="flex gap-1.5">
            <Button
              size="sm"
              variant="outline"
              className="flex-1 h-8 px-2 text-xs font-semibold"
              onClick={() => window.open(batch.demoUrl ?? "#", "_blank")}
              data-ocid={`watch-demo-${batch.id}`}
            >
              📹 Demo
            </Button>
            {hasLiveClasses && (
              <Button
                size="sm"
                variant="outline"
                className="flex-1 h-8 px-2 text-xs font-bold border-accent/60 text-accent hover:bg-accent/10"
                onClick={handleJoinLive}
                data-ocid={`join-live-${batch.id}`}
              >
                <Video className="w-3 h-3 mr-1" />
                Join Live
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Featured Course Cards Grid ────────────────────────────────────────────────
function FeaturedCoursesGrid({
  onEnroll,
}: { onEnroll: (courseId: string) => void }) {
  return (
    <section className="space-y-4" data-ocid="featured-courses-section">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-black text-xl text-foreground">
            🔥 Featured Courses 2026
          </h2>
          <p className="text-muted-foreground text-xs mt-0.5">
            Mahendra Sir ke saath karo taiyari — Best Batches
          </p>
        </div>
      </div>
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        data-ocid="featured-courses-grid"
      >
        {FEATURED_COURSES.map((fc, i) => (
          <div
            key={fc.id}
            className="relative rounded-2xl border border-border overflow-hidden bg-card shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col"
            data-ocid={`featured-course-card.item.${i + 1}`}
          >
            {/* Thumbnail */}
            <div className="relative aspect-[16/8] overflow-hidden">
              <img
                src={fc.image}
                alt={fc.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span
                className={`absolute top-2 left-2 text-[10px] font-black px-2 py-0.5 rounded-full ${fc.badgeColor}`}
              >
                {fc.badge}
              </span>
              <span
                className={`absolute top-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${fc.tagColor}`}
              >
                {fc.tag}
              </span>
              {fc.isFree && (
                <span className="absolute bottom-2 right-2 text-[10px] font-black px-2 py-0.5 rounded-full bg-green-500 text-white">
                  FREE
                </span>
              )}
            </div>

            {/* Body */}
            <div className="flex flex-col flex-1 p-3 gap-2">
              <h3 className="font-display font-bold text-sm text-card-foreground leading-snug">
                {fc.title}
              </h3>
              <p className="text-[11px] text-muted-foreground line-clamp-2 leading-snug">
                {fc.subtitle}
              </p>

              {/* Teacher */}
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center text-[8px] font-black text-accent-foreground shrink-0">
                  MR
                </div>
                <div>
                  <p className="text-[9px] font-bold text-accent leading-none">
                    Mahendra Sir
                  </p>
                  <p className="text-[8px] text-muted-foreground leading-none">
                    Ex-Army Officer | No.1 Teacher
                  </p>
                </div>
              </div>

              {/* Price */}
              {!fc.isFree && fc.price && (
                <div className="flex items-baseline gap-1">
                  <span
                    className="font-display font-black text-base"
                    style={{ color: "oklch(0.74 0.16 66)" }}
                  >
                    ₹{fc.price}
                  </span>
                  {fc.originalPrice && (
                    <span className="text-xs text-muted-foreground line-through">
                      ₹{fc.originalPrice}
                    </span>
                  )}
                  {fc.price && fc.originalPrice && (
                    <span className="text-[10px] font-bold text-green-600">
                      {Math.round(
                        ((fc.originalPrice - fc.price) / fc.originalPrice) *
                          100,
                      )}
                      % OFF
                    </span>
                  )}
                </div>
              )}

              {/* Action buttons */}
              <div className="flex flex-col gap-1.5 mt-auto">
                {fc.actions.map((action, ai) => (
                  <Button
                    key={action.label}
                    size="sm"
                    variant={ai === 0 ? "default" : "outline"}
                    className={`h-8 text-xs font-bold w-full ${ai === 0 ? "bg-primary text-primary-foreground hover:bg-primary/90" : ""}`}
                    onClick={() => onEnroll(fc.id)}
                    data-ocid={`featured-${fc.id}-${ai === 0 ? "primary_button" : "secondary_button"}`}
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Army GD Batch 2026 Featured Card ─────────────────────────────────────────
function ArmyGdBatch2026Card() {
  return (
    <Link to="/army-gd-batch-2026" data-ocid="army-gd-2026-featured.link">
      <div
        className="relative overflow-hidden rounded-2xl border border-yellow-500/40 shadow-xl mb-2 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        style={{
          background:
            "linear-gradient(135deg, #0a1f0a 0%, #1B5E20 55%, #0a1f0a 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            background:
              "repeating-linear-gradient(-45deg, transparent, transparent 18px, oklch(0.74 0.16 66) 18px, oklch(0.74 0.16 66) 19px)",
          }}
        />
        <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-yellow-400/20 blur-3xl animate-pulse pointer-events-none" />
        <div className="relative flex flex-col sm:flex-row sm:items-center gap-4 p-5">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-black uppercase text-white bg-green-600 px-2.5 py-0.5 rounded-full">
                🪖 NEW BATCH
              </span>
              <span className="text-[11px] font-black uppercase text-black bg-yellow-400 px-2.5 py-0.5 rounded-full">
                🔥 HOT COURSE
              </span>
            </div>
            <h2 className="font-display font-black text-xl sm:text-2xl text-white leading-tight">
              Army GD Complete Batch 2026
            </h2>
            <p
              className="font-semibold text-sm mt-1"
              style={{ color: "oklch(0.74 0.16 66)" }}
            >
              1 Hour Crash Course + Full तैयारी
            </p>
            <p className="text-white/60 text-xs mt-1.5">
              By Mahendra Sir | Ex-Retired Army Officer | No. 1 Defence Teacher
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              {["⏱ 1 Hour", "🎥 Video + Practice", "🗣 Hinglish"].map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-white/80 border border-white/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="shrink-0 flex flex-col gap-2 items-start sm:items-end">
            <div
              className="font-display font-black text-3xl"
              style={{ color: "oklch(0.74 0.16 66)" }}
            >
              FREE
            </div>
            <div
              className="flex items-center gap-1.5 font-bold text-sm px-5 py-2.5 rounded-xl shadow-lg"
              style={{ background: "oklch(0.74 0.16 66)", color: "#000" }}
            >
              ▶ Start Course →
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

// ── Featured Banner (Enroll CTA) ──────────────────────────────────────────────
function FeaturedBanner({ onEnroll }: { onEnroll: () => void }) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-accent/40 shadow-lg"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.15 0.06 139) 0%, oklch(0.10 0.04 139) 60%, oklch(0.08 0.02 66) 100%)",
      }}
      data-ocid="featured-course-banner"
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          background:
            "repeating-linear-gradient(-45deg, transparent, transparent 15px, oklch(0.74 0.16 66) 15px, oklch(0.74 0.16 66) 16px)",
        }}
      />
      <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-accent/20 blur-2xl animate-pulse" />
      <div className="relative flex flex-col sm:flex-row sm:items-center gap-4 p-5">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] font-black uppercase tracking-widest text-accent bg-accent/15 px-2 py-0.5 rounded-full border border-accent/30">
              🔥 NEW BATCH
            </span>
            <span className="text-[10px] font-bold text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded-full border border-yellow-400/25">
              ⏳ LIMITED SEATS
            </span>
          </div>
          <h2 className="font-display font-black text-lg sm:text-xl text-white leading-tight">
            Army GD 2026 — New Batch Starting April 20
          </h2>
          <p className="text-white/60 text-sm mt-1">
            Full syllabus • Physical prep • Mahendra Sir •{" "}
            <span className="text-accent font-bold">₹199/month</span>
          </p>
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <span className="text-[10px] text-white/50 flex items-center gap-1">
              <Users className="w-3 h-3" />
              1,240 students enrolled
            </span>
            <span className="text-[10px] text-white/50">•</span>
            <span className="text-[10px] text-yellow-400 font-bold flex items-center gap-1">
              <Star className="w-3 h-3 fill-current" />
              4.9 rating
            </span>
          </div>
        </div>
        <div className="shrink-0 flex flex-col gap-2">
          <button
            type="button"
            onClick={onEnroll}
            className="relative overflow-hidden px-6 py-2.5 rounded-xl font-black text-sm text-foreground shadow-lg"
            style={{ background: "oklch(0.80 0.14 66)" }}
            data-ocid="featured-enroll-button"
          >
            <span
              className="absolute inset-0 rounded-xl animate-ping opacity-20"
              style={{ background: "oklch(0.80 0.14 66)" }}
            />
            <span className="relative flex items-center gap-1.5">
              <Zap className="w-4 h-4" />
              Enroll Now
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              const msg = encodeURIComponent(
                "Mujhe Army GD 2026 New Batch ke baare mein jaankaari chahiye",
              );
              window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank");
            }}
            className="px-4 py-2 rounded-xl font-bold text-xs text-white border border-white/20 bg-white/5 hover:bg-white/10 transition-colors"
            data-ocid="featured-whatsapp-button"
          >
            📞 WhatsApp Info
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Test Series Tab ────────────────────────────────────────────────────────────
function TestSeriesTab() {
  const [activeExamGroup, setActiveExamGroup] = useState<"defence" | "mpgovt">(
    "defence",
  );
  const [activeSubject, setActiveSubject] = useState<string>("Maths");

  const exams = activeExamGroup === "defence" ? DEFENCE_EXAMS : MP_GOVT_JOBS;

  return (
    <div className="space-y-6">
      <div className="text-center py-3">
        <h2 className="font-display font-black text-xl text-foreground">
          Premium Test Series
        </h2>
        <p className="text-muted-foreground text-sm mt-1">
          Real exam pattern • Instant results • All-India Rank
        </p>
      </div>

      {/* Exam Group Tabs */}
      <div
        className="flex gap-2 border-b border-border pb-0"
        data-ocid="test-series-exam-group-tabs"
      >
        {[
          { key: "defence", label: "Defence Exams" },
          { key: "mpgovt", label: "MP Govt Jobs" },
        ].map((g) => (
          <button
            key={g.key}
            type="button"
            className={`px-4 py-2 text-sm font-bold border-b-2 transition-all -mb-px ${
              activeExamGroup === g.key
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveExamGroup(g.key as "defence" | "mpgovt")}
            data-ocid={`test-series-group-${g.key}.tab`}
          >
            {g.key === "defence" ? "🪖" : "🏛️"} {g.label}
          </button>
        ))}
      </div>

      {/* Exam pills */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {exams.map((exam) => (
          <span
            key={exam}
            className="flex-shrink-0 text-[11px] font-semibold px-3 py-1.5 rounded-full bg-muted/60 border border-border text-muted-foreground hover:bg-primary/10 hover:text-primary hover:border-primary/30 cursor-pointer transition-all"
          >
            {exam}
          </span>
        ))}
      </div>

      {/* Subject Tabs */}
      <div>
        <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
          📚 Subject-wise Tests
        </p>
        <div
          className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none"
          data-ocid="test-series-subject-tabs"
        >
          {TEST_SUBJECTS.map((subj) => (
            <button
              key={subj}
              type="button"
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                activeSubject === subj
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-background text-foreground border-border hover:border-primary/40 hover:text-primary"
              }`}
              onClick={() => setActiveSubject(subj)}
              data-ocid={`test-series-subject-${subj.replace("/", "-").toLowerCase()}.tab`}
            >
              {subj}
            </button>
          ))}
        </div>
      </div>

      {/* Package Cards */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        data-ocid="test-series-grid"
      >
        {TEST_SERIES_PACKAGES.map((pkg, i) => (
          <TestSeriesCard key={pkg.id} pkg={pkg} index={i + 1} />
        ))}
      </div>

      <div className="rounded-xl border border-border bg-muted/30 p-4 text-center">
        <p className="text-sm text-muted-foreground">
          Need help choosing? Chat with us on{" "}
          <button
            type="button"
            className="text-green-600 font-bold hover:underline"
            onClick={() => {
              const msg = encodeURIComponent(
                "Test Series ke baare mein jaankaari chahiye",
              );
              window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank");
            }}
            data-ocid="test-series-whatsapp"
          >
            WhatsApp →
          </button>
        </p>
      </div>
    </div>
  );
}

function TestSeriesCard({
  pkg,
  index,
}: { pkg: TestSeriesPackage; index: number }) {
  const badgeColors = {
    red: "bg-red-500 text-white",
    yellow: "bg-yellow-400 text-foreground",
    green: "bg-green-600 text-white",
    blue: "bg-blue-600 text-white",
  };

  const handleBuy = () => {
    const msg = encodeURIComponent(
      `${pkg.name} (₹${pkg.price}) purchase karna hai — UPI: ${UPI_ID}`,
    );
    window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank");
  };

  return (
    <div
      className={`relative flex flex-col rounded-xl border overflow-hidden bg-card hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 ${pkg.id === "ts-premium-all" ? "border-accent/50 shadow-md" : "border-border"}`}
      data-ocid={`test-series-card.item.${index}`}
    >
      {pkg.id === "ts-premium-all" && <div className="h-1 w-full bg-accent" />}
      <div className="p-4 flex flex-col flex-1 gap-3">
        <span
          className={`self-start text-[10px] font-black px-2 py-0.5 rounded-full ${badgeColors[pkg.badgeColor]}`}
        >
          {pkg.badge}
        </span>
        <div>
          <h3 className="font-display font-bold text-sm text-card-foreground leading-tight">
            {pkg.name}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">{pkg.exam}</p>
        </div>
        <div className="flex gap-3 text-xs">
          <span className="text-muted-foreground">
            <span className="font-bold text-foreground">
              {pkg.tests === 999 ? "∞" : pkg.tests}
            </span>{" "}
            Tests
          </span>
          <span className="text-muted-foreground">
            <span className="font-bold text-foreground">
              {pkg.questions >= 1000
                ? `${(pkg.questions / 1000).toFixed(0)}k+`
                : `${pkg.questions}+`}
            </span>{" "}
            MCQs
          </span>
        </div>
        <ul className="space-y-1">
          {pkg.features.map((f) => (
            <li
              key={f}
              className="flex items-center gap-1.5 text-xs text-muted-foreground"
            >
              <CheckCircle className="w-3 h-3 text-green-500 shrink-0" />
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-2 border-t border-border">
          <div className="flex items-baseline gap-1.5 mb-2">
            <span className="font-display font-black text-xl text-foreground">
              ₹{pkg.price}
            </span>
            <span className="text-xs text-muted-foreground line-through">
              ₹{pkg.originalPrice}
            </span>
            <span className="text-xs font-bold text-green-600">
              {Math.round(
                ((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100,
              )}
              % OFF
            </span>
          </div>
          <Button
            size="sm"
            className={`w-full h-9 text-xs font-bold ${pkg.id === "ts-premium-all" ? "bg-accent text-accent-foreground hover:bg-accent/90" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}
            onClick={handleBuy}
            data-ocid={`test-series-buy.item.${index}`}
          >
            Buy Now — ₹{pkg.price}
          </Button>
        </div>
      </div>
    </div>
  );
}

// ── Course Section ────────────────────────────────────────────────────────────
interface CourseSectionProps {
  course: BatchCourse;
  query: string;
  enrolledIds: string[];
  onBuyNow: (batch: CourseBatch) => void;
  onEnroll: (batchId: string) => void;
}

function CourseSection({
  course,
  query,
  enrolledIds,
  onBuyNow,
  onEnroll,
}: CourseSectionProps) {
  const filteredBatches = useMemo(() => {
    if (!query) return course.batches;
    const q = query.toLowerCase();
    return course.batches.filter(
      (b) =>
        b.batchName.toLowerCase().includes(q) ||
        b.courseName.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        b.instructor.toLowerCase().includes(q),
    );
  }, [course.batches, query]);

  if (filteredBatches.length === 0) return null;

  return (
    <section data-ocid={`course-section-${course.id}`}>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-xl shrink-0">
          {course.emoji}
        </div>
        <div className="min-w-0">
          <h2 className="font-display font-bold text-foreground text-lg leading-tight">
            {course.name}
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            {course.description}
          </p>
        </div>
        <Badge className="ml-auto shrink-0 bg-muted text-muted-foreground border-border text-xs">
          {filteredBatches.length}{" "}
          {filteredBatches.length === 1 ? "batch" : "batches"}
        </Badge>
      </div>
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        data-ocid={`batch-grid-${course.id}`}
      >
        {filteredBatches.map((batch) => (
          <BatchCard
            key={batch.id}
            batch={batch}
            isEnrolled={enrolledIds.includes(batch.id)}
            onBuyNow={onBuyNow}
            onEnroll={onEnroll}
          />
        ))}
      </div>
    </section>
  );
}

// ── Payment Modal ─────────────────────────────────────────────────────────────
interface PaymentModalProps {
  batch: CourseBatch;
  tier?: "standard" | "premium";
  onClose: () => void;
  onSuccess: (batchId: string) => void;
}

function PaymentModal({
  batch,
  tier = "standard",
  onClose,
  onSuccess,
}: PaymentModalProps) {
  const [copied, setCopied] = useState(false);
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const amount = tier === "premium" ? 499 : 199;
  const tierLabel = tier === "premium" ? "⭐ Premium" : "📚 Standard";

  const copyUpi = () => {
    void navigator.clipboard.writeText(UPI_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = () => {
    enrollBatch(batch.id);
    setSubmitted(true);
    setTimeout(() => {
      onSuccess(batch.id);
      onClose();
    }, 3000);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <dialog
      open
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/70 backdrop-blur-sm m-0 max-w-none w-full h-full border-0 bg-transparent"
      aria-label="Payment modal"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
    >
      <div
        className="bg-card border border-border rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
        data-ocid="payment-modal.dialog"
      >
        <div className="flex items-start justify-between p-4 border-b border-border bg-primary/5">
          <div className="min-w-0 flex-1 pr-3">
            <div className="flex items-center gap-2 mb-0.5">
              <h2 className="font-display font-bold text-foreground text-base">
                Enroll in Batch
              </h2>
              <span
                className={`text-[10px] font-black px-2 py-0.5 rounded-full ${tier === "premium" ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"}`}
              >
                {tierLabel}
              </span>
            </div>
            <p className="text-xs text-muted-foreground line-clamp-1">
              {batch.batchName}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 hover:bg-muted transition-colors shrink-0"
            aria-label="Close payment modal"
            data-ocid="payment-modal.close_button"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {submitted ? (
          <div
            className="p-6 text-center space-y-3"
            data-ocid="payment-modal.success_state"
          >
            <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="font-display font-bold text-foreground text-lg">
              Payment Submitted!
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your batch will be unlocked within{" "}
              <span className="font-semibold text-foreground">24 hours</span>.
              Contact admin on WhatsApp:{" "}
              <span className="font-semibold text-primary">+91 7049023083</span>
            </p>
            <p className="text-xs text-muted-foreground">
              Closing automatically…
            </p>
          </div>
        ) : (
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between rounded-xl bg-primary/10 border border-primary/20 px-4 py-3">
              <div>
                <p className="text-xs text-muted-foreground">Amount to pay</p>
                <p className="font-display font-bold text-2xl text-primary">
                  ₹{amount}/month
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-muted-foreground">
                  {tier === "premium"
                    ? "Live + Doubt + Mentoring"
                    : "Full Videos + PDF + Tests"}
                </p>
                <p className="text-xs font-bold text-green-600">
                  {tier === "premium" ? "50% OFF" : "60% OFF"}
                </p>
              </div>
            </div>

            <div className="border-2 border-dashed border-primary/40 rounded-xl bg-primary/5 flex flex-col items-center justify-center py-4 px-4 text-center">
              <img
                src="/assets/images/upi-qr.jpg"
                alt="Scan & Pay - UPI QR Code"
                className="w-44 h-44 object-contain rounded-lg mb-2"
              />
              <p className="text-xs font-bold text-foreground mt-1">
                Scan &amp; Pay — Google Pay / PhonePe / Paytm / BHIM
              </p>
              <p className="font-mono text-xs text-primary mt-0.5 break-all">
                {UPI_ID}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                Pay via any UPI app
              </p>
              <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/40 px-3 py-2.5">
                <span className="flex-1 font-mono text-sm text-foreground font-semibold truncate">
                  {UPI_ID}
                </span>
                <button
                  type="button"
                  onClick={copyUpi}
                  className={`shrink-0 flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg transition-colors ${copied ? "bg-green-100 text-green-700" : "bg-primary/10 text-primary hover:bg-primary/20"}`}
                  data-ocid="payment-modal.copy-upi-btn"
                >
                  {copied ? (
                    <>
                      <CheckCircle className="w-3 h-3" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                Upload payment screenshot
              </p>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className={`w-full border-2 border-dashed rounded-xl px-4 py-4 flex flex-col items-center gap-2 transition-colors ${screenshot ? "border-green-400 bg-green-50" : "border-border bg-background hover:border-primary/40 hover:bg-primary/5"}`}
                data-ocid="payment-modal.upload_button"
              >
                {screenshot ? (
                  <>
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    <span className="text-xs font-semibold text-green-700">
                      {screenshot.name}
                    </span>
                  </>
                ) : (
                  <>
                    <Upload className="w-6 h-6 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      Tap to upload screenshot
                    </span>
                  </>
                )}
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => setScreenshot(e.target.files?.[0] ?? null)}
                aria-label="Upload payment screenshot"
              />
            </div>

            <Button
              className="w-full h-11 font-bold text-sm"
              onClick={handleSubmit}
              disabled={!screenshot}
              data-ocid="payment-modal.submit_button"
            >
              Submit Payment for Verification
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              Batch access within 24 hours after admin verification
            </p>
          </div>
        )}
      </div>
    </dialog>
  );
}

// ── Bottom CTA Section ────────────────────────────────────────────────────────
function BottomCTA() {
  return (
    <div
      className="rounded-2xl border border-border bg-muted/30 p-6 text-center space-y-4"
      data-ocid="bottom-cta-section"
    >
      <div>
        <h3 className="font-display font-black text-xl text-foreground">
          🎯 LDA Defence Classes के साथ जुड़ें
        </h3>
        <p className="text-muted-foreground text-sm mt-1">
          Mahendra Sir ke personal guidance mein taiyari karo — Army · SSC ·
          Police · Railway
        </p>
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white bg-green-600 hover:bg-green-700 transition-colors shadow-md w-full sm:w-auto"
          onClick={() =>
            window.open(
              `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("LDA Defence Classes ke courses ke baare mein jaankaari chahiye")}`,
              "_blank",
            )
          }
          data-ocid="bottom-whatsapp-button"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp Support: 7049023083
        </button>
        <button
          type="button"
          className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-md w-full sm:w-auto"
          onClick={() => window.open(TELEGRAM_LINK, "_blank")}
          data-ocid="bottom-telegram-button"
        >
          <Send className="w-4 h-4" />
          Join LDA Defence Classes Telegram
        </button>
      </div>
      <p className="text-xs text-muted-foreground">
        UPI Payment:{" "}
        <span className="font-mono font-bold text-foreground">{UPI_ID}</span> •
        After payment, share screenshot on WhatsApp for instant activation
      </p>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
type PageView = "batches" | "allCourses";

export default function Courses() {
  const navigate = useNavigate();
  const { isTeacher } = useAuth();
  const [query, setQuery] = useState("");
  const [paymentBatch, setPaymentBatch] = useState<CourseBatch | null>(null);
  const [paymentTier, setPaymentTier] = useState<"standard" | "premium">(
    "standard",
  );
  const [pageView, setPageView] = useState<PageView>("batches");
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [showTestSeries, setShowTestSeries] = useState(false);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [teacherCourses, setTeacherCourses] = useState<TeacherCourse[]>(() =>
    getTeacherCourses(),
  );
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState<string | null>(null);

  // Sync teacher courses from localStorage on mount (ensures persistence after reload)
  useEffect(() => {
    setTeacherCourses(getTeacherCourses());
  }, []);

  const isValidTab = (t: string): t is CourseTab =>
    COURSE_CATEGORIES_8.some((c) => c.key === t);
  const [activeTab, setActiveTab] = useState<CourseTab>(() => {
    if (typeof window === "undefined") return "army";
    const raw =
      new URLSearchParams(window.location.search).get("tab") ?? "army";
    return isValidTab(raw) ? raw : "army";
  });

  const setTab = (tab: CourseTab) => {
    setActiveTab(tab);
    setShowTestSeries(false);
    void navigate({ to: `/courses?tab=${tab}` as "/courses", replace: true });
  };

  const [enrolledIds, setEnrolledIds] = useState<string[]>(() =>
    getEnrolledIds(),
  );
  const refreshEnrolled = useCallback(
    () => setEnrolledIds(getEnrolledIds()),
    [],
  );

  useEffect(() => {
    window.addEventListener("storage", refreshEnrolled);
    window.addEventListener("focus", refreshEnrolled);
    return () => {
      window.removeEventListener("storage", refreshEnrolled);
      window.removeEventListener("focus", refreshEnrolled);
    };
  }, [refreshEnrolled]);

  const handleEnrollFree = useCallback(
    (batchId: string) => {
      enrollBatch(batchId);
      refreshEnrolled();
    },
    [refreshEnrolled],
  );
  const handlePaymentSuccess = useCallback(
    (_batchId: string) => {
      refreshEnrolled();
    },
    [refreshEnrolled],
  );
  const handleBuyNow = useCallback(
    (batch: CourseBatch, tier: "standard" | "premium" = "standard") => {
      setPaymentBatch(batch);
      setPaymentTier(tier);
    },
    [],
  );

  const filteredBatchCourses = useMemo(() => {
    return BATCH_COURSES.filter(
      (c) => selectedCourses.length === 0 || selectedCourses.includes(c.id),
    );
  }, [selectedCourses]);

  const toggleCourseFilter = (courseId: string) => {
    setSelectedCourses((prev) =>
      prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId],
    );
  };

  const allCoursesFlat = useMemo(() => Object.values(allCourses).flat(), []);
  const tabCourses = useMemo(() => {
    const courses = allCourses[activeTab] ?? [];
    if (!query) return courses;
    return courses.filter(
      (c) =>
        c.title.toLowerCase().includes(query.toLowerCase()) ||
        c.instructor.toLowerCase().includes(query.toLowerCase()) ||
        c.subCategory.toLowerCase().includes(query.toLowerCase()),
    );
  }, [activeTab, query]);

  const enrolledCourses = useMemo(
    () => allCoursesFlat.filter((c) => enrolledIds.includes(c.id)),
    [allCoursesFlat, enrolledIds],
  );

  const hasResults = useMemo(() => {
    if (!query && selectedCourses.length === 0) return true;
    return filteredBatchCourses.some((course) => {
      if (!query) return true;
      return course.batches.some(
        (b) =>
          b.batchName.toLowerCase().includes(query.toLowerCase()) ||
          b.courseName.toLowerCase().includes(query.toLowerCase()) ||
          b.description.toLowerCase().includes(query.toLowerCase()),
      );
    });
  }, [filteredBatchCourses, query, selectedCourses]);

  const handleFeaturedEnroll = (courseId: string) => {
    const msg = encodeURIComponent(
      `Mujhe course ${courseId} ke baare mein jaankaari chahiye`,
    );
    window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank");
  };

  const handleCourseUploadSuccess = useCallback((course: TeacherCourse) => {
    setTeacherCourses((prev) => {
      const updated = [course, ...prev];
      saveTeacherCourses(updated);
      return updated;
    });
    setShowUploadForm(false);
    setUploadSuccessMsg(`"${course.title}" successfully upload ho gaya! ✅`);
    setTimeout(() => setUploadSuccessMsg(null), 6000);
  }, []);

  const handleDeleteTeacherCourse = useCallback((id: string) => {
    setTeacherCourses((prev) => {
      const updated = prev.filter((c) => c.id !== id);
      saveTeacherCourses(updated);
      return updated;
    });
  }, []);

  return (
    <Layout>
      {/* ── Bold Stats Banner ── */}{" "}
      <div
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.18 0.05 139) 0%, oklch(0.12 0.03 139) 50%, oklch(0.08 0 0) 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            background:
              "repeating-linear-gradient(-45deg, transparent, transparent 20px, oklch(0.74 0.16 66 / 0.3) 20px, oklch(0.74 0.16 66 / 0.3) 21px)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Shield className="w-5 h-5 text-accent" />
                <span className="text-accent font-bold text-xs uppercase tracking-widest">
                  LDA Defence Classes
                </span>
              </div>
              <h1 className="font-display font-black text-2xl sm:text-3xl text-white leading-tight">
                All Courses &amp; Batches
              </h1>
              <p className="text-white/60 text-sm mt-1">
                Mahendra Sir ke saath karo taiyari — Army, SSC, Police, sab
                exams
              </p>
            </div>
            <div className="sm:ml-auto flex gap-2 flex-wrap">
              <Button
                size="sm"
                className={`h-8 text-xs font-bold px-3 transition-all ${pageView === "batches" ? "bg-accent text-accent-foreground" : "bg-white/10 text-white hover:bg-white/20"}`}
                onClick={() => setPageView("batches")}
                data-ocid="view-batches-btn"
              >
                🎯 Batch System
              </Button>
              <Button
                size="sm"
                className={`h-8 text-xs font-bold px-3 transition-all ${pageView === "allCourses" ? "bg-accent text-accent-foreground" : "bg-white/10 text-white hover:bg-white/20"}`}
                onClick={() => setPageView("allCourses")}
                data-ocid="view-all-courses-btn"
              >
                📚 All Courses
              </Button>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 px-3 py-3"
              >
                <div className="text-accent shrink-0">{stat.icon}</div>
                <div>
                  <div className="font-display font-black text-white text-lg leading-none">
                    {stat.value}
                  </div>
                  <div className="text-white/50 text-[10px] mt-0.5">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* ── Sticky Controls ── */}
      <div className="bg-card border-b border-border sticky top-14 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 space-y-2.5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder={
                pageView === "batches"
                  ? "Search batches, courses, instructors..."
                  : "Search courses, teachers..."
              }
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9 h-9 text-sm bg-background"
              data-ocid="courses-search.search_input"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 hover:bg-muted transition-colors"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5 text-muted-foreground" />
              </button>
            )}
          </div>

          {/* Course filter chips (batches view) or Tab bar (all courses view) */}
          {pageView === "batches" ? (
            <div
              className="flex gap-1.5 overflow-x-auto pb-0.5 scrollbar-none"
              data-ocid="course-filters"
            >
              <button
                type="button"
                onClick={() => {
                  setSelectedCourses([]);
                  setShowTestSeries(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border shrink-0 ${
                  selectedCourses.length === 0 && !showTestSeries
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-background text-foreground border-border hover:border-primary/40 hover:text-primary"
                }`}
                data-ocid="filter-all"
              >
                All Courses
              </button>
              {BATCH_COURSES.map((course) => (
                <button
                  type="button"
                  key={course.id}
                  onClick={() => {
                    setShowTestSeries(false);
                    toggleCourseFilter(course.id);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border shrink-0 ${
                    selectedCourses.includes(course.id)
                      ? "bg-primary text-primary-foreground border-primary shadow-sm"
                      : "bg-background text-foreground border-border hover:border-primary/40 hover:text-primary"
                  }`}
                  data-ocid={`filter-${course.id}`}
                >
                  {course.emoji} {course.name}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setShowTestSeries(true);
                  setSelectedCourses([]);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border shrink-0 ${
                  showTestSeries
                    ? "bg-accent text-accent-foreground border-accent shadow-sm"
                    : "bg-background text-foreground border-border hover:border-accent/40 hover:text-accent"
                }`}
                data-ocid="filter-test-series.tab"
              >
                🧪 Test Series
              </button>
            </div>
          ) : (
            <div
              className="flex gap-1.5 overflow-x-auto pb-0.5 scrollbar-none"
              data-ocid="courses-tabs"
            >
              {COURSE_CATEGORIES_8.map((cat) => {
                const isActive = cat.key === activeTab;
                return (
                  <button
                    type="button"
                    key={cat.key}
                    onClick={() => setTab(cat.key)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border shrink-0 ${
                      isActive
                        ? "bg-primary text-primary-foreground border-primary shadow-sm"
                        : "bg-background text-foreground border-border hover:border-primary/40 hover:text-primary"
                    }`}
                    data-ocid={`courses-tab-${cat.key}`}
                  >
                    {TAB_ICONS[cat.key]}
                    {TAB_LABELS[cat.key]}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
      {/* ── Page Content ── */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {pageView === "batches" ? (
          showTestSeries ? (
            <TestSeriesTab />
          ) : (
            <div className="space-y-10">
              {/* Teacher Upload Button + Form (teacher-only) */}
              {isTeacher && (
                <div className="space-y-3" data-ocid="teacher-upload-panel">
                  {uploadSuccessMsg && (
                    <div
                      className="flex items-center gap-2 bg-emerald-900/20 border border-emerald-700/40 rounded-xl px-4 py-3"
                      data-ocid="teacher-course.success_state"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                      <p className="text-sm font-semibold text-emerald-400">
                        {uploadSuccessMsg}
                      </p>
                    </div>
                  )}
                  {!showUploadForm ? (
                    <Button
                      size="sm"
                      className="h-9 px-5 text-xs font-bold bg-accent hover:bg-accent/90 text-accent-foreground gap-2 shadow-sm"
                      onClick={() => setShowUploadForm(true)}
                      data-ocid="teacher-course.open_modal_button"
                    >
                      <Plus className="w-4 h-4" />
                      Upload Karo / Add Course
                    </Button>
                  ) : (
                    <CourseUploadForm
                      onSuccess={handleCourseUploadSuccess}
                      onCancel={() => setShowUploadForm(false)}
                    />
                  )}
                </div>
              )}

              {/* Army GD 2026 Featured Card */}
              <ArmyGdBatch2026Card />

              {/* Featured Banner */}
              <FeaturedBanner
                onEnroll={() => {
                  const armyBatch = BATCH_COURSES[0]?.batches[0];
                  if (armyBatch) handleBuyNow(armyBatch, "standard");
                }}
              />

              {/* Featured Courses 2026 Grid */}
              <FeaturedCoursesGrid onEnroll={handleFeaturedEnroll} />

              {/* Study Chapters Section */}
              <div className="space-y-3" data-ocid="study-chapters.section">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-900/40 border border-blue-700/40 flex items-center justify-center text-xl shrink-0">
                    📘
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display font-bold text-foreground text-lg leading-tight">
                      Study Chapters — Free
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Topic-wise interactive chapters with quiz — Exam-ready
                      notes
                    </p>
                  </div>
                  <span className="ml-auto shrink-0 text-[10px] font-black px-2.5 py-1 rounded-full bg-green-700 text-white">
                    🆓 FREE
                  </span>
                </div>
                <Link
                  to="/number-system"
                  className="block group"
                  data-ocid="study-chapter-number-system.link"
                >
                  <div
                    className="relative overflow-hidden rounded-2xl border border-blue-700/40 p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                    style={{
                      background:
                        "linear-gradient(135deg, #0a1f0a 0%, #1B5E20 60%, #000 100%)",
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-blue-900/60 border border-blue-600/40 flex items-center justify-center text-3xl shrink-0">
                        🔢
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-green-700 text-white">
                            🆓 FREE
                          </span>
                          <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-blue-700 text-white">
                            CHAPTER 1
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-white text-base leading-tight mb-0.5">
                          Number System — संख्या पद्धति
                        </h3>
                        <p className="text-white/60 text-xs mb-3">
                          Army GD · SSC GD · MP Police | 4 Topics · 15 MCQs · 45
                          Min
                        </p>
                        <div
                          className="inline-flex items-center gap-1.5 font-bold text-xs rounded-lg px-4 py-2 group-hover:scale-105 transition-smooth"
                          style={{
                            background: "oklch(0.74 0.16 66)",
                            color: "#000",
                          }}
                        >
                          Padhai Shuru Karo →
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>

              {/* Free Courses Banner */}
              <Link to="/free-courses" data-ocid="free-courses-banner.link">
                <div className="relative overflow-hidden rounded-2xl border border-green-600/40 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.12 0.05 139) 0%, oklch(0.16 0.07 139) 60%, oklch(0.10 0.04 66) 100%)",
                    }}
                  />
                  <div
                    className="absolute inset-0 opacity-5 pointer-events-none"
                    style={{
                      background:
                        "repeating-linear-gradient(-45deg, transparent, transparent 15px, oklch(0.60 0.18 139) 15px, oklch(0.60 0.18 139) 16px)",
                    }}
                  />
                  <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-green-500/20 blur-2xl pointer-events-none" />
                  <div className="relative flex flex-col sm:flex-row sm:items-center gap-4 p-5">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="text-[11px] font-black uppercase text-white bg-green-600 px-2.5 py-0.5 rounded-full">
                          🎓 100% FREE
                        </span>
                        <span className="text-[11px] font-bold text-black bg-yellow-400 px-2.5 py-0.5 rounded-full">
                          6 Courses Available
                        </span>
                      </div>
                      <h3 className="font-display font-black text-lg text-white leading-snug">
                        Free Courses Available! 🎁
                      </h3>
                      <p
                        className="text-sm font-semibold mt-0.5"
                        style={{ color: "oklch(0.74 0.16 66)" }}
                      >
                        SMP, Static GK, Maths, Career Guidance &amp; more —
                        Bilkul FREE
                      </p>
                      <p className="text-white/60 text-xs mt-1">
                        By Mahendra Sir | Ex-Retired Army Officer | No. 1
                        Defence Teacher
                      </p>
                    </div>
                    <div className="shrink-0 flex flex-col items-start sm:items-end gap-2">
                      <span className="font-display font-black text-2xl text-green-400">
                        ₹0
                      </span>
                      <div
                        className="flex items-center gap-2 font-bold text-sm px-5 py-2.5 rounded-xl shadow-md text-white"
                        style={{ background: "oklch(0.40 0.16 139)" }}
                      >
                        View All Free Courses →
                      </div>
                    </div>
                  </div>
                </div>
              </Link>

              {!hasResults && (
                <div
                  className="rounded-xl border border-dashed border-border bg-muted/30 px-5 py-10 text-center"
                  data-ocid="batches.empty_state"
                >
                  <Search className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="font-semibold text-foreground text-sm mb-1">
                    No batches found
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Try a different search term
                  </p>
                </div>
              )}

              {filteredBatchCourses.map((course) => (
                <CourseSection
                  key={course.id}
                  course={course}
                  query={query}
                  enrolledIds={enrolledIds}
                  onBuyNow={handleBuyNow}
                  onEnroll={handleEnrollFree}
                />
              ))}

              {/* Mahendra Sir ke Courses (teacher-uploaded) */}
              <TeacherCoursesSection
                courses={teacherCourses}
                isTeacher={isTeacher}
                onDelete={handleDeleteTeacherCourse}
              />

              {/* Bottom CTA */}
              <BottomCTA />
            </div>
          )
        ) : (
          /* ── All Courses Tab View ── */
          <div className="space-y-6">
            {enrolledCourses.length > 0 && (
              <section data-ocid="my-courses-section">
                <div className="flex items-center gap-2 mb-3">
                  <h2 className="font-display font-bold text-foreground text-base">
                    📚 My Courses
                  </h2>
                  <Badge className="bg-primary/10 text-primary border-primary/20 text-xs font-bold px-2">
                    {enrolledCourses.length}
                  </Badge>
                </div>
                <div
                  className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
                  data-ocid="my-courses-grid"
                >
                  {enrolledCourses.map((course) => (
                    <EnrolledCourseCard key={course.id} course={course} />
                  ))}
                </div>
                <div className="border-t border-border mt-6" />
              </section>
            )}

            <section>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <h2 className="font-display font-bold text-foreground text-base">
                    {TAB_LABELS[activeTab]} Courses
                  </h2>
                  <Badge className="bg-muted text-muted-foreground border-border text-xs">
                    {tabCourses.length} courses
                  </Badge>
                </div>
                {query && (
                  <button
                    type="button"
                    className="text-xs text-primary hover:underline"
                    onClick={() => setQuery("")}
                    data-ocid="courses-clear-search"
                  >
                    Clear search
                  </button>
                )}
              </div>

              {tabCourses.length === 0 ? (
                <div
                  className="rounded-xl border border-dashed border-border bg-muted/30 px-5 py-8 text-center"
                  data-ocid="courses.empty_state"
                >
                  <Search className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="font-semibold text-foreground text-sm mb-1">
                    No courses found
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Try a different search term
                  </p>
                </div>
              ) : (
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                  data-ocid="courses-grid"
                >
                  {tabCourses.map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              )}
            </section>

            {/* Bottom CTA */}
            <BottomCTA />
          </div>
        )}
      </div>
      {/* ── Payment Modal ── */}
      {paymentBatch && (
        <PaymentModal
          batch={paymentBatch}
          tier={paymentTier}
          onClose={() => setPaymentBatch(null)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </Layout>
  );
}

// ── Enrolled Course Card ──────────────────────────────────────────────────────
function EnrolledCourseCard({ course }: { course: Course }) {
  return (
    <div className="relative">
      <div className="absolute top-2 left-2 z-10 flex items-center gap-1 bg-green-600/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
        ✓ Enrolled
      </div>
      <Link
        to="/courses/$courseId"
        params={{ courseId: course.id }}
        className="block"
        data-ocid={`course-link-${course.id}`}
      >
        <div className="card-base overflow-hidden flex flex-col group hover:shadow-md transition-smooth">
          <div className="relative overflow-hidden aspect-[16/8] bg-primary/5">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
          <div className="p-3 gap-1.5 flex flex-col">
            <h3 className="font-display font-bold text-sm text-card-foreground line-clamp-2 leading-tight">
              {course.title}
            </h3>
            <p className="text-xs text-muted-foreground line-clamp-1">
              {course.instructor}
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
}
