import { a as useAuth, r as reactExports, j as jsxRuntimeExports } from "./index-D6SaW0W4.js";
import { L as Layout, S as Search } from "./Layout-BnHikjL_.js";
import { B as Badge } from "./badge-CtSi_8T9.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { I as Input } from "./input-xJsHQiPU.js";
import { L as Label } from "./label-BLtBEdaT.js";
import { F as FileText } from "./file-text-DEGsEMsR.js";
import { X } from "./x-BWxp86Sn.js";
import { U as Upload } from "./upload-B3KtbesL.js";
import { C as CircleCheckBig } from "./circle-check-big-D1xhz9bI.js";
import { L as LoaderCircle } from "./loader-circle-CdFP-jMu.js";
import { S as Shield } from "./shield-GTigbCRV.js";
import { D as Download } from "./download-Ca3Ypgdv.js";
import { E as Eye } from "./eye-CwY8yCut.js";
import "./mock-DkOY7sHS.js";
import "./createLucideIcon-CMLNKG8j.js";
import "./book-open-Cemyiik-.js";
import "./index-DCHnf1ki.js";
import "./index-BbqZuTX2.js";
import "./star-BG-dzhit.js";
import "./bell-BEgxKq_F.js";
import "./log-out-DO7yujd4.js";
import "./chevron-right-BPIGttBl.js";
import "./index-B7OTdhg-.js";
import "./index-BBcHc7k3.js";
const EXAM_FILTERS = [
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
  "Other"
];
const EXAM_BADGE = {
  "Army GD": {
    bg: "bg-green-900/60",
    text: "text-green-400",
    border: "border-green-700/60"
  },
  "SSC GD": {
    bg: "bg-blue-900/60",
    text: "text-blue-400",
    border: "border-blue-700/60"
  },
  "Air Force": {
    bg: "bg-sky-900/60",
    text: "text-sky-400",
    border: "border-sky-700/60"
  },
  Navy: {
    bg: "bg-indigo-900/60",
    text: "text-indigo-400",
    border: "border-indigo-700/60"
  },
  NDA: {
    bg: "bg-amber-900/60",
    text: "text-amber-400",
    border: "border-amber-700/60"
  },
  Police: {
    bg: "bg-red-900/60",
    text: "text-red-400",
    border: "border-red-700/60"
  },
  "Forest Guard": {
    bg: "bg-emerald-900/60",
    text: "text-emerald-400",
    border: "border-emerald-700/60"
  },
  "Railway GD": {
    bg: "bg-orange-900/60",
    text: "text-orange-400",
    border: "border-orange-700/60"
  },
  "MP Govt": {
    bg: "bg-orange-900/60",
    text: "text-orange-400",
    border: "border-orange-700/60"
  },
  MPPSC: {
    bg: "bg-purple-900/60",
    text: "text-purple-400",
    border: "border-purple-700/60"
  },
  Banking: {
    bg: "bg-blue-900/60",
    text: "text-blue-400",
    border: "border-blue-700/60"
  },
  MPTET: {
    bg: "bg-teal-900/60",
    text: "text-teal-400",
    border: "border-teal-700/60"
  },
  Other: {
    bg: "bg-muted",
    text: "text-muted-foreground",
    border: "border-border"
  }
};
function PaperCard({
  paper,
  index,
  onDownload,
  onDelete,
  isTeacher
}) {
  const badge = EXAM_BADGE[paper.exam] ?? {
    bg: "bg-muted",
    text: "text-muted-foreground",
    border: "border-border"
  };
  function handleAction(action) {
    if (paper.fileUrl === "#" || !paper.fileUrl) {
      if (action === "download") onDownload(paper.id);
      return;
    }
    window.open(paper.fileUrl, "_blank", "noopener,noreferrer");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative bg-card rounded-xl border border-border shadow-sm overflow-hidden hover:shadow-md hover:border-accent/40 transition-all duration-200 flex flex-col",
      "data-ocid": `sample_papers.item.${index + 1}`,
      children: [
        paper.isUploaded && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent via-yellow-400 to-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 left-3 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `text-[10px] font-bold px-2 py-0.5 rounded-full border ${badge.bg} ${badge.text} ${badge.border}`,
            children: paper.exam
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-3 right-3 z-10 flex items-center gap-1", children: [
          paper.isUploaded && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-[9px] h-4 px-1.5 bg-accent text-accent-foreground border-0", children: "NEW" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border", children: paper.fileSize })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 pt-9 flex gap-3 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 w-10 h-12 rounded-lg bg-red-900/30 border border-red-800/40 flex flex-col items-center justify-center gap-0.5 mt-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-5 h-5 text-red-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[8px] font-bold text-red-400", children: "PDF" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-foreground line-clamp-2 leading-snug mb-1", children: paper.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5 items-center mb-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-semibold text-muted-foreground", children: [
                "📚 ",
                paper.subject
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40 text-[10px]", children: "·" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-semibold text-accent", children: [
                "📅 ",
                paper.year
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground line-clamp-2 mb-3", children: paper.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3 h-3" }),
                paper.downloadCount >= 1e3 ? `${(paper.downloadCount / 1e3).toFixed(1)}k downloads` : `${paper.downloadCount} downloads`
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    onClick: () => handleAction("view"),
                    variant: "outline",
                    className: "text-[10px] h-7 px-2 gap-1 border-border text-muted-foreground hover:border-accent/60 hover:text-accent",
                    "data-ocid": `sample_papers.view_button.${index + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3 h-3" }),
                      "View"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    onClick: () => handleAction("download"),
                    className: "text-[10px] h-7 px-3 gap-1 font-bold bg-accent hover:bg-accent/90 text-accent-foreground",
                    "data-ocid": `sample_papers.download_button.${index + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3 h-3" }),
                      "Download PDF"
                    ]
                  }
                ),
                isTeacher && onDelete && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    onClick: () => onDelete(paper.id),
                    className: "text-[10px] h-7 px-2 gap-1 border-red-800/50 text-red-400 hover:bg-red-900/30 hover:border-red-600",
                    "data-ocid": `sample_papers.delete_button.${index + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
                  }
                )
              ] })
            ] })
          ] })
        ] })
      ]
    }
  );
}
function UploadSection({ onUploadComplete }) {
  const [isUploading, setIsUploading] = reactExports.useState(false);
  const [progress, setProgress] = reactExports.useState(0);
  const [file, setFile] = reactExports.useState(null);
  const [formData, setFormData] = reactExports.useState({
    title: "",
    exam: "Army GD",
    subject: "",
    year: (/* @__PURE__ */ new Date()).getFullYear().toString(),
    description: ""
  });
  const [uploadedPaper, setUploadedPaper] = reactExports.useState(null);
  const [error, setError] = reactExports.useState(null);
  const [dragOver, setDragOver] = reactExports.useState(false);
  const fileInputRef = reactExports.useRef(null);
  const examOptions = [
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
    "Other"
  ];
  function handleFileDrop(e) {
    var _a;
    e.preventDefault();
    setDragOver(false);
    const droppedFile = (_a = e.dataTransfer.files) == null ? void 0 : _a[0];
    if (droppedFile && droppedFile.type === "application/pdf") {
      setFile(droppedFile);
    } else {
      setError("Sirf PDF files accept hoti hain.");
    }
  }
  async function handleSubmit(e) {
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
      await new Promise((resolve) => {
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
      const newPaper = {
        id: `uploaded-${Date.now()}`,
        title: formData.title,
        exam: formData.exam,
        subject: formData.subject || "General",
        year: formData.year,
        description: formData.description || `${formData.exam} sample paper — ${formData.year}`,
        fileUrl: `#uploaded-${Date.now()}`,
        fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        downloadCount: 0,
        isUploaded: true
      };
      setUploadedPaper(newPaper);
      onUploadComplete(newPaper);
      setFile(null);
      setFormData({
        title: "",
        exam: "Army GD",
        subject: "",
        year: (/* @__PURE__ */ new Date()).getFullYear().toString(),
        description: ""
      });
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch {
      setError("Upload failed. Dobara try karo ya WhatsApp karo: 7049023083");
    } finally {
      setIsUploading(false);
    }
  }
  if (uploadedPaper) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-start gap-3 bg-emerald-900/20 border border-emerald-700/40 rounded-xl p-5",
          "data-ocid": "sample_papers.upload_success",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-6 h-6 text-emerald-400 shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-emerald-400 text-sm mb-1", children: "🎉 Paper successfully upload ho gaya!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: uploadedPaper.title }),
                " ",
                "ab Browse tab mein available hai — saare students download kar sakte hain."
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(PaperCard, { paper: uploadedPaper, index: 0, onDownload: () => {
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "outline",
          className: "w-full text-sm border-border",
          onClick: () => setUploadedPaper(null),
          "data-ocid": "sample_papers.upload_again_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 mr-2" }),
            "Aur ek paper upload karo"
          ]
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border border-dashed border-accent/40 bg-card/60 p-5",
      "data-ocid": "sample_papers.upload_section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-foreground", children: "📤 Sample Paper Upload Karo" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Apna paper share karo — baaki students bhi practice kar payenge" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "paper-title",
                className: "text-xs text-muted-foreground font-medium",
                children: "Paper Title *"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "paper-title",
                placeholder: "e.g. Army GD CEE 2024 Sample Paper",
                value: formData.title,
                onChange: (e) => setFormData((p) => ({ ...p, title: e.target.value })),
                className: "h-9 text-sm bg-background border-border focus-visible:border-accent/60",
                "data-ocid": "sample_papers.title_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "exam-select",
                  className: "text-xs text-muted-foreground font-medium",
                  children: "Exam Category *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  id: "exam-select",
                  value: formData.exam,
                  onChange: (e) => setFormData((p) => ({
                    ...p,
                    exam: e.target.value
                  })),
                  className: "w-full h-9 rounded-md border border-border bg-background text-foreground text-sm px-3 focus:outline-none focus:border-accent/60",
                  "data-ocid": "sample_papers.exam_select",
                  children: examOptions.map((ex) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: ex, children: ex }, ex))
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "year-input",
                  className: "text-xs text-muted-foreground font-medium",
                  children: "Year"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "year-input",
                  placeholder: "2024",
                  value: formData.year,
                  onChange: (e) => setFormData((p) => ({ ...p, year: e.target.value })),
                  className: "h-9 text-sm bg-background border-border focus-visible:border-accent/60",
                  "data-ocid": "sample_papers.year_input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "subject-input",
                className: "text-xs text-muted-foreground font-medium",
                children: "Subject / Topics"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "subject-input",
                placeholder: "e.g. Maths + GK + Reasoning",
                value: formData.subject,
                onChange: (e) => setFormData((p) => ({ ...p, subject: e.target.value })),
                className: "h-9 text-sm bg-background border-border focus-visible:border-accent/60",
                "data-ocid": "sample_papers.subject_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "desc-input",
                className: "text-xs text-muted-foreground font-medium",
                children: "Description (optional)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "desc-input",
                placeholder: "Short description about this paper...",
                value: formData.description,
                onChange: (e) => setFormData((p) => ({ ...p, description: e.target.value })),
                className: "h-9 text-sm bg-background border-border focus-visible:border-accent/60",
                "data-ocid": "sample_papers.description_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "pdf-file",
                className: "text-xs text-muted-foreground font-medium",
                children: "PDF File *"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: `relative w-full min-h-[72px] rounded-lg border-2 border-dashed flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-colors px-4 py-3 ${dragOver ? "border-accent bg-accent/10" : file ? "border-emerald-500/60 bg-emerald-900/10" : "border-border bg-background/50 hover:border-accent/50"}`,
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
                "data-ocid": "sample_papers.dropzone",
                children: [
                  file ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-5 h-5 text-emerald-400" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-emerald-400", children: file.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground", children: [
                      (file.size / (1024 * 1024)).toFixed(1),
                      " MB · Click to change"
                    ] })
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-5 h-5 text-muted-foreground" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Click ya drag karke PDF select karo" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground/60", children: "PDF only · Max 10MB" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      ref: fileInputRef,
                      id: "pdf-file",
                      type: "file",
                      accept: ".pdf",
                      className: "sr-only",
                      onChange: (e) => {
                        var _a;
                        const f = (_a = e.target.files) == null ? void 0 : _a[0];
                        if (f) setFile(f);
                      },
                      "data-ocid": "sample_papers.file_input"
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
              "data-ocid": "sample_papers.upload_error_state",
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
              "data-ocid": "sample_papers.upload_loading_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3.5 h-3.5 text-accent animate-spin" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-accent font-medium", children: "Uploading..." })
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
              disabled: isUploading,
              className: "w-full h-10 text-sm font-bold bg-accent hover:bg-accent/90 text-accent-foreground disabled:opacity-60",
              "data-ocid": "sample_papers.upload_submit_button",
              children: isUploading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
                "Uploading..."
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 mr-2" }),
                "Upload Sample Paper"
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground text-center flex items-center justify-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3 h-3" }),
            "Aapka paper review ke baad saare students ke liye available ho jayega"
          ] })
        ] })
      ]
    }
  );
}
function StatsBar({ count }) {
  const stats = [
    { label: "Sample Papers", value: count > 0 ? `${count}` : "—" },
    { label: "Total Downloads", value: "—" },
    { label: "Exams Covered", value: "8 Exams" },
    { label: "Faculty", value: "Mahendra Sir" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3 py-3 border-b border-border", children: stats.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm", children: s.value }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: s.label })
  ] }, s.label)) });
}
const LS_KEY = "lda_sample_papers";
function SamplePapers() {
  const { isTeacher } = useAuth();
  const [papers, setPapers] = reactExports.useState([]);
  const [activeFilter, setActiveFilter] = reactExports.useState("All");
  const [search, setSearch] = reactExports.useState("");
  const [activeTab, setActiveTab] = reactExports.useState("browse");
  const [downloadedIds, setDownloadedIds] = reactExports.useState(/* @__PURE__ */ new Set());
  reactExports.useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setPapers(parsed);
      }
    } catch {
    }
  }, []);
  function handleDownload(id) {
    setDownloadedIds((prev) => new Set(prev).add(id));
    setPapers(
      (prev) => prev.map(
        (p) => p.id === id ? { ...p, downloadCount: p.downloadCount + 1 } : p
      )
    );
  }
  function handleUploadComplete(newPaper) {
    setPapers((prev) => {
      const updated = [newPaper, ...prev];
      try {
        localStorage.setItem(LS_KEY, JSON.stringify(updated));
      } catch {
      }
      return updated;
    });
  }
  function handleDelete(id) {
    setPapers((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      try {
        localStorage.setItem(LS_KEY, JSON.stringify(updated));
      } catch {
      }
      return updated;
    });
  }
  const filtered = reactExports.useMemo(() => {
    return papers.filter((p) => {
      const matchesExam = activeFilter === "All" || p.exam === activeFilter;
      const matchesSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.exam.toLowerCase().includes(search.toLowerCase()) || p.subject.toLowerCase().includes(search.toLowerCase());
      return matchesExam && matchesSearch;
    });
  }, [papers, activeFilter, search]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 pt-6 pb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-5 h-5 text-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Sample Papers" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "Exam-wise PDF papers download karo ya apna paper upload karo — Army GD, SSC GD, Air Force, Navy aur aur bhi" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatsBar, { count: papers.length }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-4", "data-ocid": "sample_papers.tabs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab("browse"),
            className: `flex-1 py-2.5 rounded-lg text-xs font-bold transition-colors ${activeTab === "browse" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground hover:text-foreground border border-border"}`,
            "data-ocid": "sample_papers.browse_tab",
            children: "📥 Browse & Download"
          }
        ),
        isTeacher && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab("upload"),
            className: `flex-1 py-2.5 rounded-lg text-xs font-bold transition-colors ${activeTab === "upload" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground hover:text-foreground border border-border"}`,
            "data-ocid": "sample_papers.upload_tab",
            children: "📤 Upload Paper"
          }
        )
      ] }),
      activeTab === "browse" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Exam, subject ya paper name search karo...",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-9 h-10 text-sm bg-background border-border focus-visible:border-accent/60",
            "data-ocid": "sample_papers.search_input"
          }
        ),
        search && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setSearch(""),
            className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
            "aria-label": "Clear search",
            "data-ocid": "sample_papers.search_clear",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
          }
        )
      ] })
    ] }) }),
    activeTab === "browse" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background/90 backdrop-blur border-b border-border sticky top-[56px] z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-2 overflow-x-auto pb-0.5 -mx-4 px-4 no-scrollbar",
        role: "tablist",
        "aria-label": "Exam category filter",
        "data-ocid": "sample_papers.exam_filter",
        children: EXAM_FILTERS.map((exam) => {
          const isActive = activeFilter === exam;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": isActive,
              onClick: () => setActiveFilter(exam),
              className: `px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 border ${isActive ? "bg-accent text-accent-foreground border-accent shadow-sm" : "bg-card text-muted-foreground border-border hover:border-accent/40 hover:text-foreground"}`,
              "data-ocid": `sample_papers.filter.${exam.toLowerCase().replace(/\s+/g, "_")}`,
              children: exam
            },
            exam
          );
        })
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 py-5 space-y-4", children: activeTab === "upload" ? /* @__PURE__ */ jsxRuntimeExports.jsx(UploadSection, { onUploadComplete: handleUploadComplete }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: filtered.length }),
          " ",
          "sample ",
          filtered.length === 1 ? "paper" : "papers",
          " available",
          activeFilter !== "All" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            " ",
            "·",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-accent", children: activeFilter })
          ] })
        ] }),
        search && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setSearch(""),
            className: "text-xs text-accent hover:underline",
            "data-ocid": "sample_papers.clear_search",
            children: "Clear search"
          }
        )
      ] }),
      filtered.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 md:grid-cols-2 gap-3",
          "data-ocid": "sample_papers.list",
          children: filtered.map((paper, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            PaperCard,
            {
              paper,
              index: i,
              onDownload: handleDownload,
              onDelete: handleDelete,
              isTeacher
            },
            paper.id
          ))
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-xl border border-border p-10 text-center space-y-3",
          "data-ocid": "sample_papers.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-muted flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-7 h-7 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: search ? `"${search}" ke liye koi paper nahi mila` : activeFilter !== "All" ? `${activeFilter} ke liye abhi koi paper nahi hai` : "Abhi koi sample paper upload nahi hua" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs mx-auto", children: search ? "Different keywords try karo ya filter change karo." : activeFilter !== "All" ? "Is exam ke papers jaldi upload honge. Tab tak other exams dekho!" : "Abhi koi sample paper upload nahi hua hai. Mahendra Sir jald hi add karenge." }),
            activeFilter !== "All" && !search && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setActiveFilter("All"),
                className: "text-xs text-accent hover:underline",
                "data-ocid": "sample_papers.show_all_button",
                children: "Saare papers dekho →"
              }
            )
          ]
        }
      ),
      isTeacher && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl border-2 border-dashed border-accent/30 bg-accent/5 p-5 flex items-start gap-4",
          "data-ocid": "sample_papers.upload_cta",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-5 h-5 text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-sm text-foreground", children: "Apna sample paper upload karo" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed", children: "Apne PDF papers share karo — baaki students ka fayda hoga. LDA Defence Classes community strong banao!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveTab("upload"),
                  className: "inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-accent hover:underline",
                  "data-ocid": "sample_papers.go_to_upload_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-3.5 h-3.5" }),
                    "Upload karo →"
                  ]
                }
              )
            ] })
          ]
        }
      )
    ] }) }),
    downloadedIds.size > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "sr-only", children: [
      downloadedIds.size,
      " papers downloaded"
    ] })
  ] });
}
export {
  SamplePapers as default
};
