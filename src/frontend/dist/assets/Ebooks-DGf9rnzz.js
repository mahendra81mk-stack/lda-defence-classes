import { a as useAuth, r as reactExports, j as jsxRuntimeExports } from "./index-D6SaW0W4.js";
import { L as Layout, S as Search } from "./Layout-BnHikjL_.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { I as Input } from "./input-xJsHQiPU.js";
import { L as Label } from "./label-BLtBEdaT.js";
import { B as BookOpen } from "./book-open-Cemyiik-.js";
import { X } from "./x-BWxp86Sn.js";
import { U as Upload } from "./upload-B3KtbesL.js";
import { S as Shield } from "./shield-GTigbCRV.js";
import { C as CircleCheckBig } from "./circle-check-big-D1xhz9bI.js";
import { L as Lock } from "./lock-BkgsmBUv.js";
import { F as FileText } from "./file-text-DEGsEMsR.js";
import { L as LoaderCircle } from "./loader-circle-CdFP-jMu.js";
import { T as Trash2 } from "./trash-2-ClvZ_ct6.js";
import { D as Download } from "./download-Ca3Ypgdv.js";
import { E as Eye } from "./eye-CwY8yCut.js";
import "./mock-DkOY7sHS.js";
import "./createLucideIcon-CMLNKG8j.js";
import "./index-DCHnf1ki.js";
import "./index-BbqZuTX2.js";
import "./star-BG-dzhit.js";
import "./bell-BEgxKq_F.js";
import "./log-out-DO7yujd4.js";
import "./chevron-right-BPIGttBl.js";
import "./index-B7OTdhg-.js";
import "./index-BBcHc7k3.js";
const STORAGE_KEY = "lda_ebooks";
function loadEbooks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  } catch {
    return [];
  }
}
function saveEbooks(ebooks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ebooks));
}
function formatDate(ts) {
  const d = new Date(ts);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}
function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
const CATEGORY_FILTERS = [
  "All",
  "Army GD",
  "SSC GD",
  "Air Force",
  "Navy",
  "NDA",
  "Police",
  "Forest Guard",
  "Study Material"
];
const CATEGORY_OPTIONS = [
  "Army GD",
  "SSC GD",
  "Air Force",
  "Navy",
  "NDA",
  "Police",
  "Forest Guard",
  "Study Material"
];
const CATEGORY_BADGE = {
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
  "Study Material": {
    bg: "bg-purple-900/60",
    text: "text-purple-400",
    border: "border-purple-700/60"
  }
};
function EbookCard({
  ebook,
  index,
  isTeacher,
  onDownload,
  onDelete
}) {
  const badge = CATEGORY_BADGE[ebook.category] ?? {
    bg: "bg-muted",
    text: "text-muted-foreground",
    border: "border-border"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative bg-card rounded-xl border border-border shadow-sm overflow-hidden hover:shadow-md hover:border-accent/40 transition-all duration-200 flex flex-col",
      "data-ocid": `ebooks.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent/40 via-accent to-accent/40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 left-3 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `text-[10px] font-bold px-2 py-0.5 rounded-full border ${badge.bg} ${badge.text} ${badge.border}`,
            children: ebook.category
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-3 right-3 z-10 flex items-center gap-1.5", children: [
          isTeacher && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onDelete(ebook.id),
              className: "w-5 h-5 rounded-full bg-red-900/50 hover:bg-red-700/70 border border-red-700/50 flex items-center justify-center transition-colors",
              "aria-label": "Delete ebook",
              "data-ocid": `ebooks.delete_button.${index + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-2.5 h-2.5 text-red-400" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border", children: ebook.fileSize })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 pt-9 flex gap-3 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 w-10 h-12 rounded-lg bg-accent/15 border border-accent/30 flex flex-col items-center justify-center gap-0.5 mt-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[8px] font-bold text-accent", children: "PDF" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-foreground line-clamp-2 leading-snug mb-1", children: ebook.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5 items-center mb-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-semibold text-muted-foreground", children: [
                "✍️ ",
                ebook.author
              ] }),
              ebook.subject && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40 text-[10px]", children: "·" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-semibold text-accent", children: [
                  "📚 ",
                  ebook.subject
                ] })
              ] })
            ] }),
            ebook.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground line-clamp-2 mb-2", children: ebook.description }),
            ebook.tags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1 mb-2", children: ebook.tags.slice(0, 3).map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-[9px] font-semibold bg-accent/10 text-accent px-1.5 py-0.5 rounded-full border border-accent/20",
                children: tag
              },
              tag
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 flex-wrap mt-auto pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3 h-3" }),
                ebook.downloadCount,
                " downloads · ",
                ebook.uploadDate
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    onClick: () => onDownload(ebook.id),
                    className: "text-[10px] h-7 px-2 gap-1 border-border text-muted-foreground hover:border-accent/60 hover:text-accent",
                    "data-ocid": `ebooks.view_button.${index + 1}`,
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
                    onClick: () => onDownload(ebook.id),
                    className: "text-[10px] h-7 px-3 gap-1 font-bold bg-accent hover:bg-accent/90 text-accent-foreground",
                    "data-ocid": `ebooks.download_button.${index + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3 h-3" }),
                      "📥 Download"
                    ]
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
function UploadSection({
  onUploadComplete
}) {
  const [isUploading, setIsUploading] = reactExports.useState(false);
  const [progress, setProgress] = reactExports.useState(0);
  const [file, setFile] = reactExports.useState(null);
  const [formData, setFormData] = reactExports.useState({
    title: "",
    author: "Mahendra Sir",
    category: "Army GD",
    subject: "",
    description: "",
    tags: ""
  });
  const [uploadedEbook, setUploadedEbook] = reactExports.useState(null);
  const [error, setError] = reactExports.useState(null);
  const [dragOver, setDragOver] = reactExports.useState(false);
  const fileInputRef = reactExports.useRef(null);
  function handleFileDrop(e) {
    var _a;
    e.preventDefault();
    setDragOver(false);
    const f = (_a = e.dataTransfer.files) == null ? void 0 : _a[0];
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
  async function handleSubmit(e) {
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
      await new Promise((resolve) => {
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
      const tagsArray = formData.tags.split(",").map((t) => t.trim()).filter(Boolean);
      const newEbook = {
        id: `ebook-${Date.now()}`,
        title: formData.title.trim(),
        author: formData.author.trim(),
        category: formData.category,
        subject: formData.subject.trim() || "General",
        description: formData.description.trim() || `${formData.category} ebook — Mahendra Sir`,
        tags: tagsArray,
        fileName: file.name,
        fileSize: formatFileSize(file.size),
        downloadCount: 0,
        uploadDate: formatDate(Date.now()),
        uploadedAt: Date.now()
      };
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
        tags: ""
      });
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch {
      setError("Upload failed. Dobara try karo ya WhatsApp karo: 7049023083");
    } finally {
      setIsUploading(false);
    }
  }
  if (uploadedEbook) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-start gap-3 bg-emerald-900/20 border border-emerald-700/40 rounded-xl p-5",
          "data-ocid": "ebooks.upload_success",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-6 h-6 text-emerald-400 shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-emerald-400 text-sm mb-1", children: "Ebook successfully upload ho gayi! ✅" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: uploadedEbook.title }),
                " ",
                "ab Browse tab mein available hai — saare students download kar sakte hain."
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
          onClick: () => setUploadedEbook(null),
          "data-ocid": "ebooks.upload_again_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 mr-2" }),
            "Aur ek ebook upload karo"
          ]
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border border-dashed border-accent/40 bg-card/60 p-5",
      "data-ocid": "ebooks.upload_section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2 bg-amber-900/20 border border-amber-700/40 rounded-lg px-3 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4 text-amber-400 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-amber-400", children: "Teacher / Admin Only — Sirf Mahendra Sir ya Admin upload kar sakte hain" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5 mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-foreground", children: "📤 Ebook Upload Karo" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Apni ebook share karo — baaki students bhi padh payenge" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "ebook-title",
                className: "text-xs text-muted-foreground font-medium",
                children: "Ebook Title *"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "ebook-title",
                placeholder: "e.g. Army GD Complete Guide 2026",
                value: formData.title,
                onChange: (e) => setFormData((p) => ({ ...p, title: e.target.value })),
                className: "h-9 text-sm bg-background border-border focus-visible:border-accent/60",
                "data-ocid": "ebooks.title_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "ebook-author",
                className: "text-xs text-muted-foreground font-medium",
                children: "Author *"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "ebook-author",
                placeholder: "e.g. Mahendra Sir",
                value: formData.author,
                onChange: (e) => setFormData((p) => ({ ...p, author: e.target.value })),
                className: "h-9 text-sm bg-background border-border focus-visible:border-accent/60",
                "data-ocid": "ebooks.author_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "ebook-category",
                  className: "text-xs text-muted-foreground font-medium",
                  children: "Category *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  id: "ebook-category",
                  value: formData.category,
                  onChange: (e) => setFormData((p) => ({
                    ...p,
                    category: e.target.value
                  })),
                  className: "w-full h-9 rounded-md border border-border bg-background text-foreground text-sm px-3 focus:outline-none focus:border-accent/60",
                  "data-ocid": "ebooks.category_select",
                  children: CATEGORY_OPTIONS.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: cat, children: cat }, cat))
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "ebook-subject",
                  className: "text-xs text-muted-foreground font-medium",
                  children: "Subject"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "ebook-subject",
                  placeholder: "e.g. Maths + GK",
                  value: formData.subject,
                  onChange: (e) => setFormData((p) => ({ ...p, subject: e.target.value })),
                  className: "h-9 text-sm bg-background border-border focus-visible:border-accent/60",
                  "data-ocid": "ebooks.subject_input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "ebook-desc",
                className: "text-xs text-muted-foreground font-medium",
                children: "Description (optional)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "ebook-desc",
                placeholder: "Is ebook ke baare mein thodi information...",
                value: formData.description,
                onChange: (e) => setFormData((p) => ({ ...p, description: e.target.value })),
                className: "h-9 text-sm bg-background border-border focus-visible:border-accent/60",
                "data-ocid": "ebooks.description_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "ebook-tags",
                className: "text-xs text-muted-foreground font-medium",
                children: "Tags (comma separated)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "ebook-tags",
                placeholder: "e.g. army, gd, maths, 2026",
                value: formData.tags,
                onChange: (e) => setFormData((p) => ({ ...p, tags: e.target.value })),
                className: "h-9 text-sm bg-background border-border focus-visible:border-accent/60",
                "data-ocid": "ebooks.tags_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground font-medium", children: "PDF File * (Max 50MB)" }),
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
                "data-ocid": "ebooks.dropzone",
                children: [
                  file ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-5 h-5 text-emerald-400" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-emerald-400", children: file.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground", children: [
                      formatFileSize(file.size),
                      " · Click to change"
                    ] })
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-5 h-5 text-muted-foreground" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Click ya drag karke PDF select karo" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground/60", children: "PDF only · Max 50MB" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      ref: fileInputRef,
                      id: "ebook-pdf",
                      type: "file",
                      accept: ".pdf",
                      className: "sr-only",
                      onChange: (e) => {
                        var _a;
                        const f = (_a = e.target.files) == null ? void 0 : _a[0];
                        if (f) {
                          if (f.size > 50 * 1024 * 1024) {
                            setError("File size 50MB se zyada nahi honi chahiye.");
                            return;
                          }
                          setFile(f);
                          setError(null);
                        }
                      },
                      "data-ocid": "ebooks.file_input"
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
              "data-ocid": "ebooks.upload_error_state",
              children: [
                "⚠️ ",
                error
              ]
            }
          ),
          isUploading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", "data-ocid": "ebooks.upload_loading_state", children: [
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
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              disabled: isUploading,
              className: "w-full h-10 text-sm font-bold bg-accent hover:bg-accent/90 text-accent-foreground disabled:opacity-60",
              "data-ocid": "ebooks.upload_submit_button",
              children: isUploading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
                "Uploading..."
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 mr-2" }),
                "Ebook Upload Karo"
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground text-center flex items-center justify-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3 h-3" }),
            "Aapki ebook upload hone ke baad saare students ke liye available ho jayegi"
          ] })
        ] })
      ]
    }
  );
}
function StatsBar({ count }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3 py-3 border-b border-border", children: [
    { label: "Ebooks Available", value: count > 0 ? `${count}` : "—" },
    { label: "Categories", value: "9 Types" },
    { label: "Faculty", value: "Mahendra Sir" },
    { label: "Format", value: "PDF" }
  ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm", children: s.value }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: s.label })
  ] }, s.label)) });
}
function Ebooks() {
  const { isTeacher } = useAuth();
  const [ebooks, setEbooks] = reactExports.useState([]);
  const [activeFilter, setActiveFilter] = reactExports.useState("All");
  const [search, setSearch] = reactExports.useState("");
  const [activeTab, setActiveTab] = reactExports.useState("browse");
  reactExports.useEffect(() => {
    setEbooks(loadEbooks());
  }, []);
  function handleDownload(id) {
    setEbooks((prev) => {
      const updated = prev.map(
        (e) => e.id === id ? { ...e, downloadCount: e.downloadCount + 1 } : e
      );
      saveEbooks(updated);
      return updated;
    });
  }
  function handleDelete(id) {
    setEbooks((prev) => {
      const updated = prev.filter((e) => e.id !== id);
      saveEbooks(updated);
      return updated;
    });
  }
  function handleUploadComplete(newEbook) {
    setEbooks((prev) => [newEbook, ...prev]);
    setActiveTab("browse");
  }
  const filtered = reactExports.useMemo(() => {
    return ebooks.filter((e) => {
      const matchesCategory = activeFilter === "All" || e.category === activeFilter;
      const q = search.toLowerCase();
      const matchesSearch = !search || e.title.toLowerCase().includes(q) || e.author.toLowerCase().includes(q) || e.subject.toLowerCase().includes(q) || e.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [ebooks, activeFilter, search]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 pt-6 pb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5 text-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Ebooks & Study Material" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "Exam-wise PDF ebooks download karo — Army GD, SSC GD, Air Force, Navy aur aur bhi" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatsBar, { count: ebooks.length }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-4", "data-ocid": "ebooks.tabs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab("browse"),
            className: `flex-1 py-2.5 rounded-lg text-xs font-bold transition-colors ${activeTab === "browse" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground hover:text-foreground border border-border"}`,
            "data-ocid": "ebooks.browse_tab",
            children: "📥 Browse & Download"
          }
        ),
        isTeacher && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab("upload"),
            className: `flex-1 py-2.5 rounded-lg text-xs font-bold transition-colors ${activeTab === "upload" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground hover:text-foreground border border-border"}`,
            "data-ocid": "ebooks.upload_tab",
            children: "📤 Ebook Upload"
          }
        )
      ] }),
      activeTab === "browse" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Ebook title, author ya subject search karo...",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-9 h-10 text-sm bg-background border-border focus-visible:border-accent/60",
            "data-ocid": "ebooks.search_input"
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
      ] })
    ] }) }),
    activeTab === "browse" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background/90 backdrop-blur border-b border-border sticky top-[56px] z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-2 overflow-x-auto pb-0.5 -mx-4 px-4 no-scrollbar",
        role: "tablist",
        "data-ocid": "ebooks.category_filter",
        children: CATEGORY_FILTERS.map((cat) => {
          const isActive = activeFilter === cat;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": isActive,
              onClick: () => setActiveFilter(cat),
              className: `px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 border ${isActive ? "bg-accent text-accent-foreground border-accent shadow-sm" : "bg-card text-muted-foreground border-border hover:border-accent/40 hover:text-foreground"}`,
              "data-ocid": `ebooks.filter.${cat.toLowerCase().replace(/\s+/g, "_")}`,
              children: cat
            },
            cat
          );
        })
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 py-5 space-y-4", children: activeTab === "upload" ? /* @__PURE__ */ jsxRuntimeExports.jsx(UploadSection, { onUploadComplete: handleUploadComplete }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: filtered.length }),
          " ",
          filtered.length === 1 ? "ebook" : "ebooks",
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
            "data-ocid": "ebooks.clear_search",
            children: "Clear search"
          }
        )
      ] }),
      filtered.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
          "data-ocid": "ebooks.list",
          children: filtered.map((ebook, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            EbookCard,
            {
              ebook,
              index: i,
              isTeacher,
              onDownload: handleDownload,
              onDelete: handleDelete
            },
            ebook.id
          ))
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-xl border border-border p-10 text-center space-y-3",
          "data-ocid": "ebooks.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-muted flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-7 h-7 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: search ? `"${search}" ke liye koi ebook nahi mili` : activeFilter !== "All" ? `${activeFilter} ke liye abhi koi ebook nahi hai` : "Abhi koi ebook upload nahi hui" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs mx-auto", children: search ? "Different keywords try karo ya filter change karo." : activeFilter !== "All" ? "Is category ke ebooks jaldi upload honge. Tab tak other categories dekho!" : "Abhi koi ebook nahi hai. Mahendra Sir ke upload karne ka wait karein." }),
            activeFilter !== "All" && !search && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setActiveFilter("All"),
                className: "text-xs text-accent hover:underline",
                "data-ocid": "ebooks.show_all_button",
                children: "Saari ebooks dekho →"
              }
            ),
            isTeacher && !search && activeFilter === "All" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setActiveTab("upload"),
                className: "inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline",
                "data-ocid": "ebooks.go_to_upload_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-3.5 h-3.5" }),
                  "Upload karo →"
                ]
              }
            )
          ]
        }
      ),
      isTeacher && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl border-2 border-dashed border-accent/30 bg-accent/5 p-5 flex items-start gap-4",
          "data-ocid": "ebooks.upload_cta",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-5 h-5 text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-sm text-foreground", children: "Nayi ebook upload karo" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed", children: "Apni study material PDF share karo — baaki students ka fayda hoga. LDA Defence Classes community strong banao!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveTab("upload"),
                  className: "inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-accent hover:underline",
                  "data-ocid": "ebooks.go_to_upload_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-3.5 h-3.5" }),
                    "Upload karo →"
                  ]
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-accent/20 bg-accent/5 p-5 flex items-start gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5 text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-sm text-foreground", children: "📚 Mahendra Sir ke Ebooks" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed", children: "Sabhi ebooks Mahendra Sir ne personally prepare ki hain — Army GD, SSC GD, aur sabhi defence exams ke liye. PDF download karo aur offline bhi padho!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-accent font-semibold mt-2", children: "🏆 Ex-Retired Army Officer | No. 1 Defence Teacher" })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  Ebooks as default
};
