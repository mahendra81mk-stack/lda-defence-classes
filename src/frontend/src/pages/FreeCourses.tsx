import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import {
  BookOpen,
  GraduationCap,
  Loader2,
  Lock,
  Play,
  Upload,
  Video,
  X,
} from "lucide-react";
import { useState } from "react";

// ── Types ──────────────────────────────────────────────────────────────────────
interface FreeCourseVideo {
  id: string;
  courseId: string;
  title: string;
  videoUrl: string; // blob URL for local preview
  uploadedAt: number;
}

const FREE_COURSE_VIDEOS_KEY = "FREE_COURSE_VIDEOS";

function getFreeCourseVideos(): FreeCourseVideo[] {
  try {
    return JSON.parse(
      localStorage.getItem(FREE_COURSE_VIDEOS_KEY) ?? "[]",
    ) as FreeCourseVideo[];
  } catch {
    return [];
  }
}

function saveFreeCourseVideos(videos: FreeCourseVideo[]) {
  localStorage.setItem(FREE_COURSE_VIDEOS_KEY, JSON.stringify(videos));
}

// ── Free Course Data ───────────────────────────────────────────────────────────
const FREE_COURSES = [
  {
    id: "fc-smp",
    title: "SMP Selection Monitoring Program",
    subtitle: "Online Course",
    description:
      "Mahendra Sir dwara specially designed program jo selection process ko monitor karta hai — Army GD, SSC GD, aur baaki defence exams ke liye.",
    icon: "🎯",
    color: "from-green-900/40 to-green-950/60",
    borderColor: "border-green-700/30",
    tagColor: "bg-green-600/20 text-green-400 border-green-600/30",
  },
  {
    id: "fc-static-gk",
    title: "Static GK Free Online Course",
    subtitle: "Free Online Course",
    description:
      "India ka geography, history, polity, aur awards — sab kuch ek jagah. Army GD, SSC GD, NDA ke liye zaroori Static GK complete karein.",
    icon: "🗺️",
    color: "from-blue-900/40 to-blue-950/60",
    borderColor: "border-blue-700/30",
    tagColor: "bg-blue-600/20 text-blue-400 border-blue-600/30",
  },
  {
    id: "fc-maths",
    title: "Maths Free Practice Batch",
    subtitle: "Free Practice Batch",
    description:
      "Percentage, Profit & Loss, Time & Work, Number System — shortcut tricks aur daily practice sets ke saath exam-ready maths preparation.",
    icon: "🔢",
    color: "from-amber-900/40 to-amber-950/60",
    borderColor: "border-amber-700/30",
    tagColor: "bg-amber-600/20 text-amber-400 border-amber-600/30",
  },
  {
    id: "fc-career",
    title: "Career Guidance Seminar",
    subtitle: "Free Seminar",
    description:
      "Kaunsa exam aapke liye best hai? Age limit, eligibility, syllabus — sab kuch Mahendra Sir samjhayenge. Defence career roadmap banao.",
    icon: "🧭",
    color: "from-purple-900/40 to-purple-950/60",
    borderColor: "border-purple-700/30",
    tagColor: "bg-purple-600/20 text-purple-400 border-purple-600/30",
  },
  {
    id: "fc-interview",
    title: "Selected Student Interview",
    subtitle: "Success Stories",
    description:
      "LDA Defence Classes ke selected students ke saath interview — unki strategy, preparation tips, aur motivational journey suno.",
    icon: "🏆",
    color: "from-rose-900/40 to-rose-950/60",
    borderColor: "border-rose-700/30",
    tagColor: "bg-rose-600/20 text-rose-400 border-rose-600/30",
  },
  {
    id: "fc-ramayan-english",
    title: "Ramayan Concept से सीखिए English Grammar",
    subtitle: "Free Grammar Course",
    description:
      "Ramayan ke characters aur stories se English Grammar seekho — Tenses, Voices, Parts of Speech — ekdum nayi aur interesting tarike se.",
    icon: "📖",
    color: "from-orange-900/40 to-orange-950/60",
    borderColor: "border-orange-700/30",
    tagColor: "bg-orange-600/20 text-orange-400 border-orange-600/30",
  },
];

// ── Video Content Modal ────────────────────────────────────────────────────────
interface ContentModalProps {
  course: (typeof FREE_COURSES)[number];
  videos: FreeCourseVideo[];
  onClose: () => void;
}

function ContentModal({ course, videos, onClose }: ContentModalProps) {
  const courseVideos = videos.filter((v) => v.courseId === course.id);

  return (
    <dialog
      open
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-transparent border-none outline-none w-full h-full max-w-none max-h-none m-0"
      aria-label={`${course.title} content`}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        onKeyDown={(e) => e.key === "Enter" && onClose()}
        role="button"
        tabIndex={0}
        aria-label="Close modal"
      />

      {/* Panel */}
      <div
        className="relative w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl border border-border bg-card shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
        data-ocid="free-course-content.dialog"
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between gap-3 p-4 border-b border-border bg-gradient-to-r ${course.color}`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-2xl shrink-0">{course.icon}</span>
            <div className="min-w-0">
              <h3 className="font-display font-bold text-sm text-card-foreground leading-tight truncate">
                {course.title}
              </h3>
              <p className="text-[11px] text-muted-foreground">
                {courseVideos.length} video
                {courseVideos.length !== 1 ? "s" : ""} available
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 w-8 h-8 rounded-full bg-muted/60 hover:bg-muted flex items-center justify-center transition-colors"
            aria-label="Close"
            data-ocid="free-course-content.close_button"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-4">
          {courseVideos.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-12 text-center gap-3"
              data-ocid="free-course-content.empty_state"
            >
              <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center text-3xl">
                📭
              </div>
              <div>
                <p className="font-semibold text-sm text-foreground">
                  Abhi koi video nahi hai
                </p>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed max-w-xs">
                  Mahendra Sir abhi tak koi video upload nahi ki hai. Jald hi
                  content available hoga!
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {courseVideos.map((video, i) => (
                <div
                  key={video.id}
                  className="flex items-center gap-3 rounded-xl border border-border bg-muted/20 p-3 hover:bg-muted/40 transition-colors"
                  data-ocid={`free-course-video.item.${i + 1}`}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <Play className="w-4 h-4 text-primary fill-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">
                      {video.title}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {new Date(video.uploadedAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <a
                    href={video.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0"
                    data-ocid={`free-course-video.play_button.${i + 1}`}
                  >
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 text-xs font-bold border-primary/40 text-primary hover:bg-primary/10"
                    >
                      <Video className="w-3 h-3 mr-1" />
                      Watch
                    </Button>
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}

// ── Teacher Video Upload Form ──────────────────────────────────────────────────
interface VideoUploadFormProps {
  onUploaded: (video: FreeCourseVideo) => void;
}

function VideoUploadForm({ onUploaded }: VideoUploadFormProps) {
  const [courseId, setCourseId] = useState(FREE_COURSES[0].id);
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    if (!title.trim()) {
      setError("Video title zaroori hai.");
      return;
    }
    if (!file) {
      setError("Video file select karo (MP4/WebM).");
      return;
    }
    setIsUploading(true);
    try {
      const videoUrl = URL.createObjectURL(file);
      const newVideo: FreeCourseVideo = {
        id: `fcv-${Date.now()}`,
        courseId,
        title: title.trim(),
        videoUrl,
        uploadedAt: Date.now(),
      };
      const existing = getFreeCourseVideos();
      saveFreeCourseVideos([newVideo, ...existing]);
      onUploaded(newVideo);
      setTitle("");
      setFile(null);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch {
      setError("Upload fail hua. Dobara try karo.");
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div
      className="rounded-xl border border-dashed border-accent/40 bg-card/60 p-5 space-y-4"
      data-ocid="teacher-free-course-upload-section"
    >
      {/* Teacher-only banner */}
      <div className="flex items-center gap-2 bg-amber-900/20 border border-amber-700/40 rounded-lg px-3 py-2">
        <Lock className="w-4 h-4 text-amber-400 shrink-0" />
        <p className="text-xs font-semibold text-amber-400">
          Teacher / Admin Only — Sirf Mahendra Sir ya Admin upload kar sakte
          hain
        </p>
      </div>

      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
          <Upload className="w-4 h-4 text-accent" />
        </div>
        <div>
          <h3 className="font-semibold text-sm text-foreground">
            📤 Free Course Video Upload Karo
          </h3>
          <p className="text-[11px] text-muted-foreground">
            Video upload karein — students ko automatically dikhega
          </p>
        </div>
      </div>

      <form onSubmit={handleUpload} className="space-y-3">
        {/* Course select */}
        <div className="space-y-1.5">
          <Label
            htmlFor="fc-course-select"
            className="text-xs text-muted-foreground font-medium"
          >
            Course *
          </Label>
          <select
            id="fc-course-select"
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
            className="w-full h-9 rounded-md border border-border bg-background text-foreground text-sm px-3 focus:outline-none focus:border-accent/60"
            data-ocid="teacher-free-course.course_select"
          >
            {FREE_COURSES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </div>

        {/* Title */}
        <div className="space-y-1.5">
          <Label
            htmlFor="fc-video-title"
            className="text-xs text-muted-foreground font-medium"
          >
            Video Title *
          </Label>
          <Input
            id="fc-video-title"
            placeholder="e.g. Lesson 1 — Introduction"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="h-9 text-sm bg-background border-border focus-visible:border-accent/60"
            data-ocid="teacher-free-course.title_input"
          />
        </div>

        {/* File input */}
        <div className="space-y-1.5">
          <Label
            htmlFor="fc-video-file"
            className="text-xs text-muted-foreground font-medium"
          >
            Video File (MP4 / WebM) *
          </Label>
          <input
            id="fc-video-file"
            type="file"
            accept="video/mp4,video/webm,video/*"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="w-full text-sm text-muted-foreground file:mr-3 file:h-8 file:cursor-pointer file:rounded-md file:border file:border-accent/40 file:bg-accent/10 file:px-3 file:text-xs file:font-semibold file:text-accent hover:file:bg-accent/20 transition-colors"
            data-ocid="teacher-free-course.upload_button"
          />
          {file && (
            <p className="text-[11px] text-green-500">
              ✅ Selected: {file.name}
            </p>
          )}
        </div>

        {error && (
          <p
            className="text-xs text-red-400 bg-red-900/20 rounded-lg px-3 py-2 border border-red-800/40"
            data-ocid="teacher-free-course.error_state"
          >
            ⚠️ {error}
          </p>
        )}
        {success && (
          <p
            className="text-xs text-green-400 bg-green-900/20 rounded-lg px-3 py-2 border border-green-800/40"
            data-ocid="teacher-free-course.success_state"
          >
            ✅ Video successfully upload ho gayi!
          </p>
        )}

        <Button
          type="submit"
          disabled={isUploading}
          className="w-full h-10 text-sm font-bold bg-accent hover:bg-accent/90 text-accent-foreground disabled:opacity-60"
          data-ocid="teacher-free-course.submit_button"
        >
          {isUploading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Upload ho raha hai...
            </>
          ) : (
            <>
              <Upload className="w-4 h-4 mr-2" />
              Video Upload Karo
            </>
          )}
        </Button>
      </form>
    </div>
  );
}

// ── Free Course Card ───────────────────────────────────────────────────────────
interface FreeCourseCardProps {
  course: (typeof FREE_COURSES)[number];
  index: number;
  videoCount: number;
  onViewContent: () => void;
  onViewDetails: () => void;
}

function FreeCourseCard({
  course,
  index,
  videoCount,
  onViewContent,
  onViewDetails,
}: FreeCourseCardProps) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl border ${course.borderColor} bg-card overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-200`}
      data-ocid={`free-course.item.${index}`}
    >
      {/* Gold top accent */}
      <div className="h-0.5 w-full bg-gradient-to-r from-accent/40 via-accent to-accent/40" />

      {/* FREE badge */}
      <div className="absolute top-3 right-3 z-10">
        <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-green-600 text-white shadow-sm">
          FREE
        </span>
      </div>

      {/* Gradient header */}
      <div
        className={`bg-gradient-to-br ${course.color} px-4 pt-5 pb-8 flex items-center gap-3`}
      >
        <div className="w-12 h-12 rounded-xl bg-background/10 border border-white/10 flex items-center justify-center text-2xl shrink-0 shadow-sm">
          {course.icon}
        </div>
        <div className="min-w-0 flex-1">
          <span
            className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border mb-1 ${course.tagColor}`}
          >
            {course.subtitle}
          </span>
          <h3 className="font-display font-bold text-sm text-card-foreground leading-snug">
            {course.title}
          </h3>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 px-4 pt-3 pb-4 gap-3 -mt-4">
        {/* Card overlap */}
        <div className="rounded-xl border border-border bg-card/80 px-3 py-2.5 shadow-sm">
          {/* Teacher row */}
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center text-[9px] font-black text-accent-foreground shrink-0 shadow-sm">
              MR
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-accent leading-none">
                Mahendra Sir
              </p>
              <p className="text-[9px] text-muted-foreground leading-snug">
                Ex-Retired Army Officer | No. 1 Defence Teacher
              </p>
            </div>
          </div>

          <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-3">
            {course.description}
          </p>
        </div>

        {/* Video count chip */}
        <div className="flex items-center gap-1.5">
          <Video className="w-3 h-3 text-muted-foreground" />
          <span className="text-[10px] font-semibold text-muted-foreground">
            {videoCount > 0
              ? `${videoCount} video${videoCount !== 1 ? "s" : ""} available`
              : "Content jald aayega"}
          </span>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 mt-auto">
          <Button
            size="sm"
            className="flex-1 h-9 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={onViewContent}
            data-ocid={`free-course.view_content_button.${index}`}
          >
            <Play className="w-3 h-3 mr-1.5" />
            View Content
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="flex-1 h-9 text-xs font-semibold border-border hover:border-accent/60 hover:text-accent"
            onClick={onViewDetails}
            data-ocid={`free-course.view_details_button.${index}`}
          >
            <BookOpen className="w-3 h-3 mr-1.5" />
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function FreeCourses() {
  const { isTeacher } = useAuth();
  const [videos, setVideos] = useState<FreeCourseVideo[]>(getFreeCourseVideos);
  const [openCourse, setOpenCourse] = useState<
    (typeof FREE_COURSES)[number] | null
  >(null);

  function handleVideoUploaded(video: FreeCourseVideo) {
    setVideos((prev) => [video, ...prev]);
  }

  function getVideoCount(courseId: string) {
    return videos.filter((v) => v.courseId === courseId).length;
  }

  function handleViewDetails(course: (typeof FREE_COURSES)[number]) {
    // Scroll to course or show simple alert-style info
    alert(
      `📚 ${course.title}\n\n${course.description}\n\nBilkul FREE — Mahendra Sir ke saath seekho!\n\nWhatsApp pe join karo: 7049023083`,
    );
  }

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-8">
        {/* Page header */}
        <section
          className="relative overflow-hidden rounded-2xl border border-accent/30 shadow-lg"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.15 0.06 139) 0%, oklch(0.10 0.04 139) 60%, oklch(0.08 0.02 66) 100%)",
          }}
          data-ocid="free-courses.page"
        >
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              background:
                "repeating-linear-gradient(-45deg, transparent, transparent 18px, oklch(0.74 0.16 66) 18px, oklch(0.74 0.16 66) 19px)",
            }}
          />
          <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-accent/20 blur-3xl pointer-events-none" />

          <div className="relative p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-black uppercase text-white bg-green-600 px-2.5 py-0.5 rounded-full">
                  🎓 100% FREE
                </span>
                <span className="text-[11px] font-black uppercase text-black bg-yellow-400 px-2.5 py-0.5 rounded-full">
                  6 Courses
                </span>
              </div>
              <h1 className="font-display font-black text-2xl sm:text-3xl text-white leading-tight">
                Free Courses 🎓
              </h1>
              <p
                className="font-semibold text-sm mt-1"
                style={{ color: "oklch(0.74 0.16 66)" }}
              >
                Bilkul FREE — Mahendra Sir ke saath seekho!
              </p>
              <p className="text-white/60 text-xs mt-1.5">
                SMP, Static GK, Maths, Career Guidance, Student Interviews,
                English Grammar
              </p>
            </div>
            <div className="shrink-0 flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/20 border border-accent/30 text-3xl">
              🎁
            </div>
          </div>
        </section>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: "🎓", value: "6", label: "Free Courses" },
            { icon: "👨‍🏫", value: "1", label: "Expert Teacher" },
            { icon: "💯", value: "₹0", label: "Bilkul Free" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-card px-3 py-3 text-center"
            >
              <div className="text-xl mb-0.5">{stat.icon}</div>
              <div className="font-display font-black text-base text-foreground leading-none">
                {stat.value}
              </div>
              <div className="text-[10px] text-muted-foreground mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Course grid */}
        <section className="space-y-4" data-ocid="free-courses.section">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display font-black text-xl text-foreground flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-accent" />
                Sabhi Free Courses
              </h2>
              <p className="text-muted-foreground text-xs mt-0.5">
                Kisi bhi course ka content dekhne ke liye "View Content" dabao
              </p>
            </div>
            <Badge className="bg-green-600/20 text-green-500 border-green-600/30 text-xs font-bold shrink-0">
              All FREE
            </Badge>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            data-ocid="free-courses.list"
          >
            {FREE_COURSES.map((course, i) => (
              <FreeCourseCard
                key={course.id}
                course={course}
                index={i + 1}
                videoCount={getVideoCount(course.id)}
                onViewContent={() => setOpenCourse(course)}
                onViewDetails={() => handleViewDetails(course)}
              />
            ))}
          </div>
        </section>

        {/* Teacher upload section — only visible to teacher */}
        {isTeacher && (
          <section className="space-y-3" data-ocid="teacher-upload.section">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                <Upload className="w-4 h-4 text-accent" />
              </div>
              <div>
                <h2 className="font-display font-bold text-base text-foreground">
                  Teacher Upload Panel
                </h2>
                <p className="text-[11px] text-muted-foreground">
                  Free course mein video add karo
                </p>
              </div>
            </div>
            <VideoUploadForm onUploaded={handleVideoUploaded} />
          </section>
        )}

        {/* Bottom CTA */}
        <section
          className="rounded-2xl border border-border bg-muted/30 p-5 text-center space-y-3"
          data-ocid="free-courses-cta.section"
        >
          <p className="text-sm font-bold text-foreground">
            🔥 Premium Courses bhi available hain!
          </p>
          <p className="text-xs text-muted-foreground">
            Full syllabus, live classes, mock tests, aur Mahendra Sir ki direct
            mentoring ke liye premium batches join karo.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-2">
            <a href="/courses" data-ocid="free-courses-cta.primary_button">
              <Button className="h-9 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto">
                📚 All Courses Dekho
              </Button>
            </a>
            <a
              href="https://wa.me/917049023083"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="free-courses-cta.secondary_button"
            >
              <Button
                variant="outline"
                className="h-9 text-xs font-semibold border-green-600/40 text-green-500 hover:bg-green-600/10 w-full sm:w-auto"
              >
                💬 WhatsApp Karo
              </Button>
            </a>
          </div>
        </section>
      </div>

      {/* Video content modal */}
      {openCourse && (
        <ContentModal
          course={openCourse}
          videos={videos}
          onClose={() => setOpenCourse(null)}
        />
      )}
    </Layout>
  );
}
