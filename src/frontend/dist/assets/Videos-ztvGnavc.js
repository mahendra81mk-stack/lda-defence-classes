import { a as useAuth, r as reactExports, j as jsxRuntimeExports } from "./index-D6SaW0W4.js";
import { L as Layout, S as Search } from "./Layout-BnHikjL_.js";
import { B as Badge } from "./badge-CtSi_8T9.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { I as Input } from "./input-xJsHQiPU.js";
import { L as Label } from "./label-BLtBEdaT.js";
import { W as WHATSAPP_LINK } from "./mock-DkOY7sHS.js";
import { R as Radio } from "./radio-BWi2jMQn.js";
import { X } from "./x-BWxp86Sn.js";
import { V as Video } from "./video-rVokilUD.js";
import { B as BookOpen } from "./book-open-Cemyiik-.js";
import { C as Calculator, N as Newspaper } from "./newspaper-yWJyqcmU.js";
import { B as Brain } from "./brain-CKIHhxf-.js";
import { G as Globe } from "./globe-kj9PWugj.js";
import { c as createLucideIcon } from "./createLucideIcon-CMLNKG8j.js";
import { P as Play } from "./play-BzuS4nAu.js";
import { L as Lock } from "./lock-BkgsmBUv.js";
import { C as CircleCheckBig } from "./circle-check-big-D1xhz9bI.js";
import { U as Upload } from "./upload-B3KtbesL.js";
import { L as LoaderCircle } from "./loader-circle-CdFP-jMu.js";
import { S as Shield } from "./shield-GTigbCRV.js";
import { C as Clock } from "./clock-USMx3tso.js";
import "./index-DCHnf1ki.js";
import "./index-BbqZuTX2.js";
import "./star-BG-dzhit.js";
import "./bell-BEgxKq_F.js";
import "./log-out-DO7yujd4.js";
import "./chevron-right-BPIGttBl.js";
import "./index-B7OTdhg-.js";
import "./index-BBcHc7k3.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5", key: "1osxxc" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M3 10h5", key: "r794hk" }],
  ["path", { d: "M17.5 17.5 16 16.3V14", key: "akvzfd" }],
  ["circle", { cx: "16", cy: "16", r: "6", key: "qoo3c4" }]
];
const CalendarClock = createLucideIcon("calendar-clock", __iconNode);
function getCountdownParts(scheduledAt) {
  const diff = new Date(scheduledAt).getTime() - Date.now();
  const isPast = diff <= 0;
  const isLive = isPast && diff > -54e5;
  if (isLive) return { display: "LIVE NOW", isPast: true, isLive: true };
  if (isPast) return { display: "Class Ended", isPast: true, isLive: false };
  const totalSec = Math.floor(diff / 1e3);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor(totalSec % 3600 / 60);
  const s = totalSec % 60;
  if (h >= 24) {
    const d = Math.floor(h / 24);
    const rh = h % 24;
    return { display: `${d}d ${rh}h ${m}m`, isPast: false, isLive: false };
  }
  const pad = (n) => String(n).padStart(2, "0");
  return {
    display: `${pad(h)}:${pad(m)}:${pad(s)}`,
    isPast: false,
    isLive: false
  };
}
function formatSchedule(scheduledAt) {
  const d = new Date(scheduledAt);
  const now = /* @__PURE__ */ new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const tomorrow = new Date(today.getTime() + 864e5);
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const timeStr = d.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
  if (target.getTime() === today.getTime()) return `Aaj ${timeStr}`;
  if (target.getTime() === tomorrow.getTime()) return `Kal ${timeStr}`;
  return `${d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short"
  })} ${timeStr}`;
}
const SUBJECT_TABS = [
  {
    key: "all",
    label: "All",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4" }),
    color: "bg-primary text-primary-foreground"
  },
  {
    key: "maths",
    label: "Maths",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "w-4 h-4" }),
    color: "bg-blue-700 text-white"
  },
  {
    key: "reasoning",
    label: "Reasoning",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "w-4 h-4" }),
    color: "bg-purple-700 text-white"
  },
  {
    key: "gk",
    label: "GK",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-4 h-4" }),
    color: "bg-yellow-600 text-white"
  },
  {
    key: "science",
    label: "Science",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4" }),
    color: "bg-cyan-700 text-white"
  },
  {
    key: "english",
    label: "English",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4" }),
    color: "bg-emerald-700 text-white"
  },
  {
    key: "hindi",
    label: "Hindi",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4" }),
    color: "bg-orange-700 text-white"
  },
  {
    key: "current-affairs",
    label: "Current Affairs",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Newspaper, { className: "w-4 h-4" }),
    color: "bg-red-700 text-white"
  }
];
const SUBJECT_BADGE = {
  maths: "bg-blue-900/60 text-blue-400 border-blue-700/60",
  reasoning: "bg-purple-900/60 text-purple-400 border-purple-700/60",
  gk: "bg-yellow-900/60 text-yellow-400 border-yellow-700/60",
  science: "bg-cyan-900/60 text-cyan-400 border-cyan-700/60",
  english: "bg-emerald-900/60 text-emerald-400 border-emerald-700/60",
  hindi: "bg-orange-900/60 text-orange-400 border-orange-700/60",
  "current-affairs": "bg-red-900/60 text-red-400 border-red-700/60"
};
const LEVEL_CHIPS = [
  { key: "all", label: "All Levels" },
  { key: "beginner", label: "Beginner" },
  { key: "intermediate", label: "Intermediate" },
  { key: "advanced", label: "Advanced" }
];
const SUBJECT_OPTIONS = [
  "maths",
  "reasoning",
  "gk",
  "science",
  "english",
  "hindi",
  "current-affairs"
];
function CountdownBadge({ scheduledAt }) {
  const [parts, setParts] = reactExports.useState(() => getCountdownParts(scheduledAt));
  reactExports.useEffect(() => {
    const id = setInterval(
      () => setParts(getCountdownParts(scheduledAt)),
      1e3
    );
    return () => clearInterval(id);
  }, [scheduledAt]);
  if (parts.isLive) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded bg-red-600 text-white animate-pulse", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-white inline-block animate-ping" }),
      "LIVE NOW"
    ] });
  }
  if (parts.isPast) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
      "Class Ended"
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded bg-red-600/20 text-red-400 border border-red-500/40 font-mono", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
    parts.display
  ] });
}
function InlinePlayer({
  video,
  onClose
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-2xl bg-card rounded-xl overflow-hidden shadow-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-b border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-foreground truncate", children: video.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          "👤 ",
          video.instructor
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "ml-3 shrink-0 w-8 h-8 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors",
          "aria-label": "Close player",
          "data-ocid": "live_classes.close_player_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
        }
      )
    ] }),
    video.fileUrl ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "video",
      {
        src: video.fileUrl,
        controls: true,
        autoPlay: true,
        className: "w-full aspect-video bg-black",
        "data-ocid": "live_classes.canvas_target",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("track", { kind: "captions" }),
          "Your browser does not support the video tag."
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video flex items-center justify-center bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Video file not available" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 text-xs text-muted-foreground", children: video.description })
  ] }) });
}
function VideoCard({
  video,
  index,
  onWatch
}) {
  const scheduled = video.scheduledAt;
  const isFuture = scheduled ? new Date(scheduled).getTime() > Date.now() : false;
  const isLive = scheduled ? new Date(scheduled).getTime() - Date.now() <= 0 && new Date(scheduled).getTime() - Date.now() > -54e5 : false;
  const canWatch = video.fileUrl && !isFuture;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "article",
    {
      className: "relative bg-card rounded-xl border border-border shadow-sm overflow-hidden hover:shadow-md hover:border-accent/40 transition-all duration-200 flex flex-col",
      "data-ocid": `live_classes.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-video overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `w-full h-full flex flex-col items-center justify-center ${isLive ? "bg-gradient-to-br from-red-900/90 to-red-800/80" : isFuture ? "bg-gradient-to-br from-primary/80 to-secondary/90" : "bg-gradient-to-br from-muted to-card"}`,
              children: [
                isLive ? /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { className: "w-10 h-10 text-red-300 animate-pulse mb-2" }) : isFuture ? /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarClock, { className: "w-10 h-10 text-accent mb-2" }) : canWatch ? /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-10 h-10 text-accent mb-2" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-10 h-10 text-muted-foreground/40 mb-2" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-foreground/70", children: isLive ? "🔴 LIVE NOW" : isFuture ? "Coming Soon" : "Watch Now" })
              ]
            }
          ),
          (isLive || isFuture) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: `absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 text-xs font-bold rounded ${isLive ? "bg-red-600 text-white" : "bg-accent/80 text-accent-foreground"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `w-1.5 h-1.5 rounded-full bg-white inline-block ${isLive ? "animate-ping" : ""}`
                  }
                ),
                isLive ? "LIVE" : "UPCOMING"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `absolute top-2 right-2 px-2 py-0.5 text-[10px] font-bold rounded border ${SUBJECT_BADGE[video.subject] ?? "bg-muted text-muted-foreground border-border"}`,
              children: video.subject === "current-affairs" ? "CA" : video.subject.toUpperCase()
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 flex flex-col flex-1 gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground line-clamp-2 min-w-0 leading-snug", children: video.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "👤 ",
            video.instructor,
            " · ⏱ ",
            video.duration
          ] }),
          scheduled && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarClock, { className: "w-3 h-3 flex-shrink-0" }),
              formatSchedule(scheduled)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CountdownBadge, { scheduledAt: scheduled })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: `w-fit text-xs px-1.5 py-0 ${video.level === "beginner" ? "border-emerald-500/40 text-emerald-400" : video.level === "advanced" ? "border-red-500/40 text-red-400" : "border-yellow-500/40 text-yellow-400"}`,
              children: video.level
            }
          ),
          video.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground line-clamp-2", children: video.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-auto pt-1", children: isFuture ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "w-full text-xs bg-emerald-700 hover:bg-emerald-600 text-white border-0",
              onClick: () => window.open(WHATSAPP_LINK, "_blank"),
              "data-ocid": `live_classes.join_button.${index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { className: "w-3 h-3 mr-1" }),
                "Join Live Class"
              ]
            }
          ) : canWatch ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "w-full text-xs font-bold border-0",
              style: {
                background: "linear-gradient(135deg, #b8962b 0%, #D4AF37 50%, #c9a830 100%)",
                color: "#0a0a0a"
              },
              onClick: () => onWatch(video),
              "data-ocid": `live_classes.watch_button.${index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-3 h-3 mr-1" }),
                "Watch Now"
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "w-full text-xs border-border text-muted-foreground cursor-not-allowed",
              disabled: true,
              "data-ocid": `live_classes.watch_button.${index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3 h-3 mr-1" }),
                "Video Coming Soon"
              ]
            }
          ) })
        ] })
      ]
    }
  );
}
function UploadSection({ onUploadComplete }) {
  const [isUploading, setIsUploading] = reactExports.useState(false);
  const [progress, setProgress] = reactExports.useState(0);
  const [file, setFile] = reactExports.useState(null);
  const [dragOver, setDragOver] = reactExports.useState(false);
  const [uploadedVideo, setUploadedVideo] = reactExports.useState(
    null
  );
  const [error, setError] = reactExports.useState(null);
  const fileInputRef = reactExports.useRef(null);
  const [formData, setFormData] = reactExports.useState({
    title: "",
    subject: "maths",
    level: "beginner",
    duration: "",
    scheduledAt: "",
    description: ""
  });
  function handleFileDrop(e) {
    var _a;
    e.preventDefault();
    setDragOver(false);
    const f = (_a = e.dataTransfer.files) == null ? void 0 : _a[0];
    if (f && (f.type.startsWith("video/") || f.name.endsWith(".mp4") || f.name.endsWith(".webm"))) {
      setFile(f);
      setError(null);
    } else {
      setError("Sirf MP4 ya WebM video files accept hoti hain.");
    }
  }
  const handleSubmit = reactExports.useCallback(
    async (e) => {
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
        await new Promise((resolve) => {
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
        const newVideo = {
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
          uploadedAt: Date.now()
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
            description: formData.description
          }
        });
        onUploadComplete(newVideo);
        setFile(null);
        setFormData({
          title: "",
          subject: "maths",
          level: "beginner",
          duration: "",
          scheduledAt: "",
          description: ""
        });
        if (fileInputRef.current) fileInputRef.current.value = "";
      } catch {
        setError(
          "Upload fail hua. Dobara try karo ya WhatsApp karo: 7049023083"
        );
      } finally {
        setIsUploading(false);
      }
    },
    [file, formData, onUploadComplete]
  );
  if (uploadedVideo) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-start gap-3 bg-emerald-900/20 border border-emerald-700/40 rounded-xl p-5",
          "data-ocid": "live_classes.upload_success",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-6 h-6 text-emerald-400 shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-emerald-400 text-sm mb-1", children: "🎉 Video successfully upload ho gayi!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: uploadedVideo.meta.title }),
                " ",
                "ab Live Classes tab mein available hai — students dekh sakte hain."
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "outline",
          className: "w-full text-sm border-border",
          onClick: () => setUploadedVideo(null),
          "data-ocid": "live_classes.upload_again_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 mr-2" }),
            "Aur ek video upload karo"
          ]
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border border-dashed border-accent/40 bg-card/60 p-5",
      "data-ocid": "live_classes.upload_section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3 bg-amber-900/20 border border-amber-700/40 rounded-lg px-3 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4 text-amber-400 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-amber-400", children: "Teacher / Admin Only — Sirf Mahendra Sir ya Admin upload kar sakte hain" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-foreground", children: "📹 Live Class Video Upload Karo" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "MP4 ya WebM video file + class details fill karo" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "vid-title",
                className: "text-xs text-muted-foreground font-medium",
                children: "Class Title *"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "vid-title",
                placeholder: "e.g. Army GD Maths — Percentage & Profit/Loss",
                value: formData.title,
                onChange: (e) => setFormData((p) => ({ ...p, title: e.target.value })),
                className: "h-9 text-sm bg-background border-border focus-visible:border-accent/60",
                "data-ocid": "live_classes.title_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "vid-subject",
                  className: "text-xs text-muted-foreground font-medium",
                  children: "Subject *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  id: "vid-subject",
                  value: formData.subject,
                  onChange: (e) => setFormData((p) => ({
                    ...p,
                    subject: e.target.value
                  })),
                  className: "w-full h-9 rounded-md border border-border bg-background text-foreground text-sm px-3 focus:outline-none focus:border-accent/60",
                  "data-ocid": "live_classes.subject_select",
                  children: SUBJECT_OPTIONS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s === "current-affairs" ? "Current Affairs" : s.charAt(0).toUpperCase() + s.slice(1) }, s))
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "vid-level",
                  className: "text-xs text-muted-foreground font-medium",
                  children: "Level *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  id: "vid-level",
                  value: formData.level,
                  onChange: (e) => setFormData((p) => ({
                    ...p,
                    level: e.target.value
                  })),
                  className: "w-full h-9 rounded-md border border-border bg-background text-foreground text-sm px-3 focus:outline-none focus:border-accent/60",
                  "data-ocid": "live_classes.level_select",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "beginner", children: "Beginner" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "intermediate", children: "Intermediate" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "advanced", children: "Advanced" })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "vid-duration",
                  className: "text-xs text-muted-foreground font-medium",
                  children: "Duration"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "vid-duration",
                  placeholder: "e.g. 45 min",
                  value: formData.duration,
                  onChange: (e) => setFormData((p) => ({ ...p, duration: e.target.value })),
                  className: "h-9 text-sm bg-background border-border focus-visible:border-accent/60",
                  "data-ocid": "live_classes.duration_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "vid-schedule",
                  className: "text-xs text-muted-foreground font-medium",
                  children: "Scheduled Date & Time *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "vid-schedule",
                  type: "datetime-local",
                  value: formData.scheduledAt,
                  onChange: (e) => setFormData((p) => ({ ...p, scheduledAt: e.target.value })),
                  className: "h-9 text-sm bg-background border-border focus-visible:border-accent/60",
                  "data-ocid": "live_classes.schedule_input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "vid-desc",
                className: "text-xs text-muted-foreground font-medium",
                children: "Description (optional)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                id: "vid-desc",
                placeholder: "Class ke baare mein short description...",
                value: formData.description,
                onChange: (e) => setFormData((p) => ({ ...p, description: e.target.value })),
                rows: 2,
                className: "w-full rounded-md border border-border bg-background text-foreground text-sm px-3 py-2 focus:outline-none focus:border-accent/60 resize-none",
                "data-ocid": "live_classes.description_textarea"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground font-medium", children: "Video File * (MP4 / WebM, Max 500MB)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: `relative w-full min-h-[80px] rounded-lg border-2 border-dashed flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-colors px-4 py-3 ${dragOver ? "border-accent bg-accent/10" : file ? "border-emerald-500/60 bg-emerald-900/10" : "border-border bg-background/50 hover:border-accent/50"}`,
                onClick: () => {
                  var _a;
                  return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                },
                onDragOver: (e) => {
                  e.preventDefault();
                  setDragOver(true);
                },
                onDragLeave: () => setDragOver(false),
                onDrop: handleFileDrop,
                "data-ocid": "live_classes.dropzone",
                children: [
                  file ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-5 h-5 text-emerald-400" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-emerald-400", children: file.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground", children: [
                      (file.size / (1024 * 1024)).toFixed(1),
                      " MB · Click to change"
                    ] })
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-5 h-5 text-muted-foreground" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Click ya drag karke MP4/WebM video select karo" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground/60", children: "MP4, WebM · Max 500MB" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      ref: fileInputRef,
                      type: "file",
                      accept: "video/mp4,video/webm,.mp4,.webm",
                      className: "sr-only",
                      onChange: (e) => {
                        var _a;
                        const f = (_a = e.target.files) == null ? void 0 : _a[0];
                        if (f) {
                          setFile(f);
                          setError(null);
                        }
                      },
                      "data-ocid": "live_classes.upload_button"
                    }
                  )
                ]
              }
            )
          ] }),
          error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "text-xs text-red-400 bg-red-900/20 rounded-lg px-3 py-2 border border-red-800/40",
              "data-ocid": "live_classes.upload_error_state",
              children: [
                "⚠️ ",
                error
              ]
            }
          ),
          isUploading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "space-y-1.5",
              "data-ocid": "live_classes.upload_loading_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3.5 h-3.5 text-accent animate-spin" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-accent font-medium", children: "Uploading video..." })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono font-bold text-accent", children: [
                    progress,
                    "%"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-full bg-accent rounded-full transition-all duration-300",
                    style: { width: `${progress}%` }
                  }
                ) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              disabled: isUploading || !file,
              className: "w-full h-10 text-sm font-bold bg-accent hover:bg-accent/90 text-accent-foreground disabled:opacity-60",
              "data-ocid": "live_classes.upload_submit_button",
              children: isUploading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
                "Uploading..."
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 mr-2" }),
                "Video Upload Karo"
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground text-center flex items-center justify-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3 h-3" }),
            "Video upload hone ke baad saare students ke liye available ho jayegi"
          ] })
        ] })
      ]
    }
  );
}
function LiveClasses() {
  const { isTeacher } = useAuth();
  const [activeTab, setActiveTab] = reactExports.useState("live");
  const [activeSubject, setActiveSubject] = reactExports.useState("all");
  const [activeLevel, setActiveLevel] = reactExports.useState("all");
  const [search, setSearch] = reactExports.useState("");
  const [videos, setVideos] = reactExports.useState([]);
  const [playingVideo, setPlayingVideo] = reactExports.useState(null);
  const handleUploadComplete = reactExports.useCallback((video) => {
    setVideos((prev) => [video, ...prev]);
    setActiveTab("live");
  }, []);
  const filtered = videos.filter((v) => {
    const matchSubject = activeSubject === "all" || v.subject === activeSubject;
    const matchLevel = activeLevel === "all" || v.level === activeLevel;
    const matchSearch = !search || v.title.toLowerCase().includes(search.toLowerCase());
    return matchSubject && matchLevel && matchSearch;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border py-8 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center border border-accent/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { className: "w-5 h-5 text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-bold text-foreground", children: "Live Classes" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Mahendra Sir ke saath real-time live classes — Hinglish mein" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-4", "data-ocid": "live_classes.tabs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab("live"),
            className: `flex-1 py-2.5 rounded-lg text-xs font-bold transition-colors ${activeTab === "live" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground hover:text-foreground border border-border"}`,
            "data-ocid": "live_classes.browse_tab",
            children: "📺 Live Classes"
          }
        ),
        isTeacher && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab("upload"),
            className: `flex-1 py-2.5 rounded-lg text-xs font-bold transition-colors ${activeTab === "upload" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground hover:text-foreground border border-border"}`,
            "data-ocid": "live_classes.upload_tab",
            children: [
              "📤 Upload Class",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] opacity-70", children: "(Teacher Only)" })
            ]
          }
        )
      ] })
    ] }) }),
    activeTab === "live" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background/90 backdrop-blur border-b border-border sticky top-[56px] z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-2.5 space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              placeholder: "Live class search karein...",
              value: search,
              onChange: (e) => setSearch(e.target.value),
              className: "w-full h-9 bg-background border border-border rounded-md pl-9 pr-8 text-sm text-foreground focus:outline-none focus:border-accent/60",
              "data-ocid": "live_classes.search_input"
            }
          ),
          search && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setSearch(""),
              className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
              "aria-label": "Clear search",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex gap-2 overflow-x-auto pb-0.5 -mx-4 px-4 no-scrollbar",
            "data-ocid": "live_classes.subject_tabs",
            children: SUBJECT_TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setActiveSubject(tab.key),
                className: `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all shrink-0 border ${activeSubject === tab.key ? `${tab.color} border-transparent shadow` : "bg-card text-muted-foreground border-border hover:bg-muted"}`,
                "data-ocid": `live_classes.subject_tab.${tab.key}`,
                children: [
                  tab.icon,
                  tab.label
                ]
              },
              tab.key
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: LEVEL_CHIPS.map((chip) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setActiveLevel(chip.key),
            className: `px-3 py-1 rounded-full text-xs font-medium transition-all border ${activeLevel === chip.key ? "bg-accent text-accent-foreground border-transparent" : "bg-card text-muted-foreground border-border hover:bg-muted"}`,
            "data-ocid": `live_classes.level_filter.${chip.key}`,
            children: chip.label
          },
          chip.key
        )) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-5 space-y-4", children: [
        filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card rounded-xl border border-border p-12 text-center space-y-4",
            "data-ocid": "live_classes.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted/60 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-8 h-8 text-muted-foreground/40" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground text-base mb-2", children: search || activeSubject !== "all" || activeLevel !== "all" ? "Koi class nahi mili" : "Abhi koi video upload nahi hua" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs mx-auto leading-relaxed", children: search || activeSubject !== "all" || activeLevel !== "all" ? "Search ya filter change karein — ya saari classes dekhne ke liye reset karein." : "Mahendra Sir jald hi class upload karenge! Tab tak WhatsApp group join karein aur class ka wait karein." })
              ] }),
              search || activeSubject !== "all" || activeLevel !== "all" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  className: "text-xs",
                  onClick: () => {
                    setSearch("");
                    setActiveSubject("all");
                    setActiveLevel("all");
                  },
                  "data-ocid": "live_classes.reset_filters_button",
                  children: "Saare filters hatao"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  className: "text-xs bg-emerald-700 hover:bg-emerald-600 text-white border-0",
                  onClick: () => window.open(WHATSAPP_LINK, "_blank"),
                  "data-ocid": "live_classes.whatsapp_button",
                  children: "Join WhatsApp Group (7049023083)"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: filtered.length }),
            " ",
            "live ",
            filtered.length === 1 ? "class" : "classes",
            " available"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-2 md:grid-cols-3 gap-4",
              "data-ocid": "live_classes.list",
              children: filtered.map((video, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                VideoCard,
                {
                  video,
                  index: i + 1,
                  onWatch: setPlayingVideo
                },
                video.id
              ))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-emerald-600/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { className: "w-5 h-5 text-emerald-400" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-sm text-foreground", children: "Zyada live classes ke liye join karein" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "WhatsApp group mein daily class schedule, reminder aur Mahendra Sir ke notes milte hain — free mein." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              className: "bg-emerald-700 hover:bg-emerald-600 text-white border-0 text-xs shrink-0",
              onClick: () => window.open(WHATSAPP_LINK, "_blank"),
              "data-ocid": "live_classes.whatsapp_cta_button",
              children: "Join WhatsApp Group"
            }
          )
        ] })
      ] })
    ] }),
    activeTab === "upload" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-lg mx-auto px-4 py-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UploadSection, { onUploadComplete: handleUploadComplete }) }),
    playingVideo && /* @__PURE__ */ jsxRuntimeExports.jsx(
      InlinePlayer,
      {
        video: playingVideo,
        onClose: () => setPlayingVideo(null)
      }
    )
  ] });
}
export {
  LiveClasses as default
};
