import { a as useAuth, r as reactExports, j as jsxRuntimeExports } from "./index-D6SaW0W4.js";
import { L as Layout } from "./Layout-BnHikjL_.js";
import { B as Badge } from "./badge-CtSi_8T9.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { I as Input } from "./input-xJsHQiPU.js";
import { L as Label } from "./label-BLtBEdaT.js";
import { G as GraduationCap } from "./graduation-cap-DZG-d_8c.js";
import { U as Upload } from "./upload-B3KtbesL.js";
import { V as Video } from "./video-rVokilUD.js";
import { P as Play } from "./play-BzuS4nAu.js";
import { B as BookOpen } from "./book-open-Cemyiik-.js";
import { L as Lock } from "./lock-BkgsmBUv.js";
import { L as LoaderCircle } from "./loader-circle-CdFP-jMu.js";
import { X } from "./x-BWxp86Sn.js";
import "./mock-DkOY7sHS.js";
import "./createLucideIcon-CMLNKG8j.js";
import "./index-DCHnf1ki.js";
import "./index-BbqZuTX2.js";
import "./star-BG-dzhit.js";
import "./bell-BEgxKq_F.js";
import "./log-out-DO7yujd4.js";
import "./shield-GTigbCRV.js";
import "./chevron-right-BPIGttBl.js";
import "./index-B7OTdhg-.js";
import "./index-BBcHc7k3.js";
const FREE_COURSE_VIDEOS_KEY = "FREE_COURSE_VIDEOS";
function getFreeCourseVideos() {
  try {
    return JSON.parse(
      localStorage.getItem(FREE_COURSE_VIDEOS_KEY) ?? "[]"
    );
  } catch {
    return [];
  }
}
function saveFreeCourseVideos(videos) {
  localStorage.setItem(FREE_COURSE_VIDEOS_KEY, JSON.stringify(videos));
}
const FREE_COURSES = [
  {
    id: "fc-smp",
    title: "SMP Selection Monitoring Program",
    subtitle: "Online Course",
    description: "Mahendra Sir dwara specially designed program jo selection process ko monitor karta hai — Army GD, SSC GD, aur baaki defence exams ke liye.",
    icon: "🎯",
    color: "from-green-900/40 to-green-950/60",
    borderColor: "border-green-700/30",
    tagColor: "bg-green-600/20 text-green-400 border-green-600/30"
  },
  {
    id: "fc-static-gk",
    title: "Static GK Free Online Course",
    subtitle: "Free Online Course",
    description: "India ka geography, history, polity, aur awards — sab kuch ek jagah. Army GD, SSC GD, NDA ke liye zaroori Static GK complete karein.",
    icon: "🗺️",
    color: "from-blue-900/40 to-blue-950/60",
    borderColor: "border-blue-700/30",
    tagColor: "bg-blue-600/20 text-blue-400 border-blue-600/30"
  },
  {
    id: "fc-maths",
    title: "Maths Free Practice Batch",
    subtitle: "Free Practice Batch",
    description: "Percentage, Profit & Loss, Time & Work, Number System — shortcut tricks aur daily practice sets ke saath exam-ready maths preparation.",
    icon: "🔢",
    color: "from-amber-900/40 to-amber-950/60",
    borderColor: "border-amber-700/30",
    tagColor: "bg-amber-600/20 text-amber-400 border-amber-600/30"
  },
  {
    id: "fc-career",
    title: "Career Guidance Seminar",
    subtitle: "Free Seminar",
    description: "Kaunsa exam aapke liye best hai? Age limit, eligibility, syllabus — sab kuch Mahendra Sir samjhayenge. Defence career roadmap banao.",
    icon: "🧭",
    color: "from-purple-900/40 to-purple-950/60",
    borderColor: "border-purple-700/30",
    tagColor: "bg-purple-600/20 text-purple-400 border-purple-600/30"
  },
  {
    id: "fc-interview",
    title: "Selected Student Interview",
    subtitle: "Success Stories",
    description: "LDA Defence Classes ke selected students ke saath interview — unki strategy, preparation tips, aur motivational journey suno.",
    icon: "🏆",
    color: "from-rose-900/40 to-rose-950/60",
    borderColor: "border-rose-700/30",
    tagColor: "bg-rose-600/20 text-rose-400 border-rose-600/30"
  },
  {
    id: "fc-ramayan-english",
    title: "Ramayan Concept से सीखिए English Grammar",
    subtitle: "Free Grammar Course",
    description: "Ramayan ke characters aur stories se English Grammar seekho — Tenses, Voices, Parts of Speech — ekdum nayi aur interesting tarike se.",
    icon: "📖",
    color: "from-orange-900/40 to-orange-950/60",
    borderColor: "border-orange-700/30",
    tagColor: "bg-orange-600/20 text-orange-400 border-orange-600/30"
  }
];
function ContentModal({ course, videos, onClose }) {
  const courseVideos = videos.filter((v) => v.courseId === course.id);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "dialog",
    {
      open: true,
      className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-transparent border-none outline-none w-full h-full max-w-none max-h-none m-0",
      "aria-label": `${course.title} content`,
      onKeyDown: (e) => e.key === "Escape" && onClose(),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 bg-black/70 backdrop-blur-sm",
            onClick: onClose,
            onKeyDown: (e) => e.key === "Enter" && onClose(),
            role: "button",
            tabIndex: 0,
            "aria-label": "Close modal"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl border border-border bg-card shadow-2xl overflow-hidden max-h-[85vh] flex flex-col",
            "data-ocid": "free-course-content.dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `flex items-center justify-between gap-3 p-4 border-b border-border bg-gradient-to-r ${course.color}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl shrink-0", children: course.icon }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm text-card-foreground leading-tight truncate", children: course.title }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground", children: [
                          courseVideos.length,
                          " video",
                          courseVideos.length !== 1 ? "s" : "",
                          " available"
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: onClose,
                        className: "shrink-0 w-8 h-8 rounded-full bg-muted/60 hover:bg-muted flex items-center justify-center transition-colors",
                        "aria-label": "Close",
                        "data-ocid": "free-course-content.close_button",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4 text-muted-foreground" })
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto p-4", children: courseVideos.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center justify-center py-12 text-center gap-3",
                  "data-ocid": "free-course-content.empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center text-3xl", children: "📭" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: "Abhi koi video nahi hai" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed max-w-xs", children: "Mahendra Sir abhi tak koi video upload nahi ki hai. Jald hi content available hoga!" })
                    ] })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: courseVideos.map((video, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-3 rounded-xl border border-border bg-muted/20 p-3 hover:bg-muted/40 transition-colors",
                  "data-ocid": `free-course-video.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-4 h-4 text-primary fill-primary" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: video.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: new Date(video.uploadedAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric"
                      }) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "a",
                      {
                        href: video.videoUrl,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "shrink-0",
                        "data-ocid": `free-course-video.play_button.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Button,
                          {
                            size: "sm",
                            variant: "outline",
                            className: "h-8 text-xs font-bold border-primary/40 text-primary hover:bg-primary/10",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-3 h-3 mr-1" }),
                              "Watch"
                            ]
                          }
                        )
                      }
                    )
                  ]
                },
                video.id
              )) }) })
            ]
          }
        )
      ]
    }
  );
}
function VideoUploadForm({ onUploaded }) {
  const [courseId, setCourseId] = reactExports.useState(FREE_COURSES[0].id);
  const [title, setTitle] = reactExports.useState("");
  const [file, setFile] = reactExports.useState(null);
  const [isUploading, setIsUploading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const [success, setSuccess] = reactExports.useState(false);
  async function handleUpload(e) {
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
      const newVideo = {
        id: `fcv-${Date.now()}`,
        courseId,
        title: title.trim(),
        videoUrl,
        uploadedAt: Date.now()
      };
      const existing = getFreeCourseVideos();
      saveFreeCourseVideos([newVideo, ...existing]);
      onUploaded(newVideo);
      setTitle("");
      setFile(null);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3e3);
    } catch {
      setError("Upload fail hua. Dobara try karo.");
    } finally {
      setIsUploading(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border border-dashed border-accent/40 bg-card/60 p-5 space-y-4",
      "data-ocid": "teacher-free-course-upload-section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-amber-900/20 border border-amber-700/40 rounded-lg px-3 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4 text-amber-400 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-amber-400", children: "Teacher / Admin Only — Sirf Mahendra Sir ya Admin upload kar sakte hain" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-foreground", children: "📤 Free Course Video Upload Karo" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Video upload karein — students ko automatically dikhega" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleUpload, className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "fc-course-select",
                className: "text-xs text-muted-foreground font-medium",
                children: "Course *"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "select",
              {
                id: "fc-course-select",
                value: courseId,
                onChange: (e) => setCourseId(e.target.value),
                className: "w-full h-9 rounded-md border border-border bg-background text-foreground text-sm px-3 focus:outline-none focus:border-accent/60",
                "data-ocid": "teacher-free-course.course_select",
                children: FREE_COURSES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id, children: c.title }, c.id))
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "fc-video-title",
                className: "text-xs text-muted-foreground font-medium",
                children: "Video Title *"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "fc-video-title",
                placeholder: "e.g. Lesson 1 — Introduction",
                value: title,
                onChange: (e) => setTitle(e.target.value),
                className: "h-9 text-sm bg-background border-border focus-visible:border-accent/60",
                "data-ocid": "teacher-free-course.title_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "fc-video-file",
                className: "text-xs text-muted-foreground font-medium",
                children: "Video File (MP4 / WebM) *"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "fc-video-file",
                type: "file",
                accept: "video/mp4,video/webm,video/*",
                onChange: (e) => {
                  var _a;
                  return setFile(((_a = e.target.files) == null ? void 0 : _a[0]) ?? null);
                },
                className: "w-full text-sm text-muted-foreground file:mr-3 file:h-8 file:cursor-pointer file:rounded-md file:border file:border-accent/40 file:bg-accent/10 file:px-3 file:text-xs file:font-semibold file:text-accent hover:file:bg-accent/20 transition-colors",
                "data-ocid": "teacher-free-course.upload_button"
              }
            ),
            file && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-green-500", children: [
              "✅ Selected: ",
              file.name
            ] })
          ] }),
          error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "text-xs text-red-400 bg-red-900/20 rounded-lg px-3 py-2 border border-red-800/40",
              "data-ocid": "teacher-free-course.error_state",
              children: [
                "⚠️ ",
                error
              ]
            }
          ),
          success && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-green-400 bg-green-900/20 rounded-lg px-3 py-2 border border-green-800/40",
              "data-ocid": "teacher-free-course.success_state",
              children: "✅ Video successfully upload ho gayi!"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              disabled: isUploading,
              className: "w-full h-10 text-sm font-bold bg-accent hover:bg-accent/90 text-accent-foreground disabled:opacity-60",
              "data-ocid": "teacher-free-course.submit_button",
              children: isUploading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
                "Upload ho raha hai..."
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 mr-2" }),
                "Video Upload Karo"
              ] })
            }
          )
        ] })
      ]
    }
  );
}
function FreeCourseCard({
  course,
  index,
  videoCount,
  onViewContent,
  onViewDetails
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `relative flex flex-col rounded-2xl border ${course.borderColor} bg-card overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-200`,
      "data-ocid": `free-course.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-0.5 w-full bg-gradient-to-r from-accent/40 via-accent to-accent/40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-black px-2.5 py-1 rounded-full bg-green-600 text-white shadow-sm", children: "FREE" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `bg-gradient-to-br ${course.color} px-4 pt-5 pb-8 flex items-center gap-3`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-background/10 border border-white/10 flex items-center justify-center text-2xl shrink-0 shadow-sm", children: course.icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border mb-1 ${course.tagColor}`,
                    children: course.subtitle
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm text-card-foreground leading-snug", children: course.title })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col flex-1 px-4 pt-3 pb-4 gap-3 -mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card/80 px-3 py-2.5 shadow-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-accent flex items-center justify-center text-[9px] font-black text-accent-foreground shrink-0 shadow-sm", children: "MR" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-bold text-accent leading-none", children: "Mahendra Sir" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[9px] text-muted-foreground leading-snug", children: "Ex-Retired Army Officer | No. 1 Defence Teacher" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground leading-relaxed line-clamp-3", children: course.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-3 h-3 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold text-muted-foreground", children: videoCount > 0 ? `${videoCount} video${videoCount !== 1 ? "s" : ""} available` : "Content jald aayega" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                className: "flex-1 h-9 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90",
                onClick: onViewContent,
                "data-ocid": `free-course.view_content_button.${index}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-3 h-3 mr-1.5" }),
                  "View Content"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "outline",
                className: "flex-1 h-9 text-xs font-semibold border-border hover:border-accent/60 hover:text-accent",
                onClick: onViewDetails,
                "data-ocid": `free-course.view_details_button.${index}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3 h-3 mr-1.5" }),
                  "View Details"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function FreeCourses() {
  const { isTeacher } = useAuth();
  const [videos, setVideos] = reactExports.useState(getFreeCourseVideos);
  const [openCourse, setOpenCourse] = reactExports.useState(null);
  function handleVideoUploaded(video) {
    setVideos((prev) => [video, ...prev]);
  }
  function getVideoCount(courseId) {
    return videos.filter((v) => v.courseId === courseId).length;
  }
  function handleViewDetails(course) {
    alert(
      `📚 ${course.title}

${course.description}

Bilkul FREE — Mahendra Sir ke saath seekho!

WhatsApp pe join karo: 7049023083`
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "relative overflow-hidden rounded-2xl border border-accent/30 shadow-lg",
          style: {
            background: "linear-gradient(135deg, oklch(0.15 0.06 139) 0%, oklch(0.10 0.04 139) 60%, oklch(0.08 0.02 66) 100%)"
          },
          "data-ocid": "free-courses.page",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute inset-0 opacity-5 pointer-events-none",
                style: {
                  background: "repeating-linear-gradient(-45deg, transparent, transparent 18px, oklch(0.74 0.16 66) 18px, oklch(0.74 0.16 66) 19px)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-10 -top-10 w-40 h-40 rounded-full bg-accent/20 blur-3xl pointer-events-none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-black uppercase text-white bg-green-600 px-2.5 py-0.5 rounded-full", children: "🎓 100% FREE" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-black uppercase text-black bg-yellow-400 px-2.5 py-0.5 rounded-full", children: "6 Courses" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-2xl sm:text-3xl text-white leading-tight", children: "Free Courses 🎓" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "font-semibold text-sm mt-1",
                    style: { color: "oklch(0.74 0.16 66)" },
                    children: "Bilkul FREE — Mahendra Sir ke saath seekho!"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-xs mt-1.5", children: "SMP, Static GK, Maths, Career Guidance, Student Interviews, English Grammar" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/20 border border-accent/30 text-3xl", children: "🎁" })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: [
        { icon: "🎓", value: "6", label: "Free Courses" },
        { icon: "👨‍🏫", value: "1", label: "Expert Teacher" },
        { icon: "💯", value: "₹0", label: "Bilkul Free" }
      ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl border border-border bg-card px-3 py-3 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xl mb-0.5", children: stat.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-black text-base text-foreground leading-none", children: stat.value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground mt-0.5", children: stat.label })
          ]
        },
        stat.label
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-4", "data-ocid": "free-courses.section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-black text-xl text-foreground flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-5 h-5 text-accent" }),
              "Sabhi Free Courses"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-0.5", children: 'Kisi bhi course ka content dekhne ke liye "View Content" dabao' })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-green-600/20 text-green-500 border-green-600/30 text-xs font-bold shrink-0", children: "All FREE" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
            "data-ocid": "free-courses.list",
            children: FREE_COURSES.map((course, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              FreeCourseCard,
              {
                course,
                index: i + 1,
                videoCount: getVideoCount(course.id),
                onViewContent: () => setOpenCourse(course),
                onViewDetails: () => handleViewDetails(course)
              },
              course.id
            ))
          }
        )
      ] }),
      isTeacher && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-3", "data-ocid": "teacher-upload.section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-base text-foreground", children: "Teacher Upload Panel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Free course mein video add karo" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(VideoUploadForm, { onUploaded: handleVideoUploaded })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "rounded-2xl border border-border bg-muted/30 p-5 text-center space-y-3",
          "data-ocid": "free-courses-cta.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground", children: "🔥 Premium Courses bhi available hain!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Full syllabus, live classes, mock tests, aur Mahendra Sir ki direct mentoring ke liye premium batches join karo." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row justify-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/courses", "data-ocid": "free-courses-cta.primary_button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "h-9 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto", children: "📚 All Courses Dekho" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: "https://wa.me/917049023083",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  "data-ocid": "free-courses-cta.secondary_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "outline",
                      className: "h-9 text-xs font-semibold border-green-600/40 text-green-500 hover:bg-green-600/10 w-full sm:w-auto",
                      children: "💬 WhatsApp Karo"
                    }
                  )
                }
              )
            ] })
          ]
        }
      )
    ] }),
    openCourse && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ContentModal,
      {
        course: openCourse,
        videos,
        onClose: () => setOpenCourse(null)
      }
    )
  ] });
}
export {
  FreeCourses as default
};
