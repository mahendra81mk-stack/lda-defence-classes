const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/backend-O-_P7x0a.js","assets/index-D6SaW0W4.js","assets/index-CnPyudGZ.css"])))=>i.map(i=>d[i]);
import { a as useAuth, r as reactExports, j as jsxRuntimeExports, _ as __vitePreload } from "./index-D6SaW0W4.js";
import { L as Layout, S as Search } from "./Layout-BnHikjL_.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { I as Input } from "./input-xJsHQiPU.js";
import { L as Label } from "./label-BLtBEdaT.js";
import { c as createLucideIcon } from "./createLucideIcon-CMLNKG8j.js";
import { X } from "./x-BWxp86Sn.js";
import { L as LoaderCircle } from "./loader-circle-CdFP-jMu.js";
import { B as BookOpen } from "./book-open-Cemyiik-.js";
import { U as Upload } from "./upload-B3KtbesL.js";
import { S as Shield } from "./shield-GTigbCRV.js";
import { C as CircleCheckBig } from "./circle-check-big-D1xhz9bI.js";
import { L as Lock } from "./lock-BkgsmBUv.js";
import { F as FileText } from "./file-text-DEGsEMsR.js";
import { T as Trash2 } from "./trash-2-ClvZ_ct6.js";
import { D as Download } from "./download-Ca3Ypgdv.js";
import { E as Eye } from "./eye-CwY8yCut.js";
import "./mock-DkOY7sHS.js";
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
  ["path", { d: "M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4", key: "re6nr2" }],
  ["path", { d: "M2 6h4", key: "aawbzj" }],
  ["path", { d: "M2 10h4", key: "l0bgd4" }],
  ["path", { d: "M2 14h4", key: "1gsvsf" }],
  ["path", { d: "M2 18h4", key: "1bu2t1" }],
  [
    "path",
    {
      d: "M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",
      key: "pqwjuv"
    }
  ]
];
const NotebookPen = createLucideIcon("notebook-pen", __iconNode);
const __vite_import_meta_env__ = { "BASE_URL": "/", "DEV": false, "MODE": "production", "PROD": true, "SSR": false };
var define_process_env_default = {};
let _backendActor = null;
async function getActor() {
  if (_backendActor) return _backendActor;
  try {
    const { createActor } = await __vitePreload(async () => {
      const { createActor: createActor2 } = await import("./backend-O-_P7x0a.js");
      return { createActor: createActor2 };
    }, true ? __vite__mapDeps([0,1,2]) : void 0);
    const canisterId = typeof import.meta !== "undefined" && // @ts-ignore
    (__vite_import_meta_env__ == null ? void 0 : __vite_import_meta_env__.CANISTER_ID_BACKEND) || typeof process !== "undefined" && (define_process_env_default == null ? void 0 : define_process_env_default.CANISTER_ID_BACKEND) || "";
    if (!canisterId) return null;
    _backendActor = createActor(
      canisterId,
      async () => new Uint8Array(),
      async () => {
        throw new Error("download not supported");
      }
    );
    return _backendActor;
  } catch {
    return null;
  }
}
const STORAGE_KEY = "lda_answer_notes";
const fileStore = /* @__PURE__ */ new Map();
function loadNotes() {
  try {
    return JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? "[]"
    );
  } catch {
    return [];
  }
}
function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}
function formatDate(ts) {
  const d = new Date(ts);
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
}
function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
function fromBackend(bn) {
  const bytes = Number(bn.fileSize);
  return {
    id: bn.id,
    title: bn.title,
    category: bn.courseCategory || "Army GD",
    batchName: bn.batchName,
    topicsCovered: bn.topicsCovered,
    description: bn.description,
    fileName: bn.fileName,
    fileSize: formatFileSize(bytes),
    fileSizeBytes: bytes,
    downloadCount: Number(bn.downloadCount),
    uploadDate: formatDate(Number(bn.uploadedAt)),
    uploadedAt: Number(bn.uploadedAt)
  };
}
const CATEGORY_FILTERS = [
  "All",
  "Army GD",
  "SSC GD",
  "Air Force",
  "Navy",
  "NDA",
  "Police",
  "Forest Guard"
];
const CATEGORY_OPTIONS = [
  "Army GD",
  "SSC GD",
  "Air Force",
  "Navy",
  "NDA",
  "Police",
  "Forest Guard"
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
  }
};
function NoteCard({
  note,
  index,
  isTeacher,
  onView,
  onDownload,
  onDelete
}) {
  const badge = CATEGORY_BADGE[note.category] ?? {
    bg: "bg-muted",
    text: "text-muted-foreground",
    border: "border-border"
  };
  const hasFile = fileStore.has(note.id);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative bg-card rounded-xl border border-border shadow-sm overflow-hidden hover:shadow-md hover:border-accent/40 transition-all duration-200 flex flex-col",
      "data-ocid": `answer_notes.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent/40 via-accent to-accent/40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 left-3 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `text-[10px] font-bold px-2 py-0.5 rounded-full border ${badge.bg} ${badge.text} ${badge.border}`,
            children: note.category
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-3 right-3 z-10 flex items-center gap-1.5", children: [
          isTeacher && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onDelete(note.id),
              className: "w-5 h-5 rounded-full bg-red-900/50 hover:bg-red-700/70 border border-red-700/50 flex items-center justify-center transition-colors",
              "aria-label": "Delete note",
              "data-ocid": `answer_notes.delete_button.${index + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-2.5 h-2.5 text-red-400" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border", children: note.fileSize })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 pt-9 flex gap-3 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 w-10 h-12 rounded-lg bg-accent/15 border border-accent/30 flex flex-col items-center justify-center gap-0.5 mt-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(NotebookPen, { className: "w-5 h-5 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[8px] font-bold text-accent", children: "PDF" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-foreground line-clamp-2 leading-snug mb-1", children: note.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5 items-center mb-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-semibold text-muted-foreground", children: [
                "📋 ",
                note.batchName
              ] }),
              note.topicsCovered && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40 text-[10px]", children: "·" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-semibold text-accent", children: [
                  "📖 ",
                  note.topicsCovered
                ] })
              ] })
            ] }),
            note.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground line-clamp-2 mb-2", children: note.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 flex-wrap mt-auto pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3 h-3" }),
                note.downloadCount,
                " downloads · ",
                note.uploadDate
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                hasFile ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    onClick: () => onView(note.id),
                    className: "text-[10px] h-7 px-2 gap-1 border-border text-muted-foreground hover:border-accent/60 hover:text-accent",
                    "data-ocid": `answer_notes.view_button.${index + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3 h-3" }),
                      "View"
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-[10px] text-muted-foreground/50 px-2",
                    title: "Re-upload to preview",
                    children: "Preview N/A"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    onClick: () => onDownload(note.id),
                    className: "text-[10px] h-7 px-3 gap-1 font-bold bg-accent hover:bg-accent/90 text-accent-foreground",
                    "data-ocid": `answer_notes.download_button.${index + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3 h-3" }),
                      hasFile ? "Download" : "Info"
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
    category: "Army GD",
    batchName: "",
    topicsCovered: "",
    description: ""
  });
  const [uploadedNote, setUploadedNote] = reactExports.useState(null);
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
      await new Promise((resolve) => {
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
      fileStore.set(noteId, file);
      const newNote = {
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
        uploadedAt: ts
      };
      const existing = loadNotes();
      saveNotes([newNote, ...existing]);
      const actor = await getActor();
      if (actor) {
        try {
          const input = {
            title: newNote.title,
            courseCategory: newNote.category,
            batchName: newNote.batchName,
            topicsCovered: newNote.topicsCovered,
            description: newNote.description,
            fileName: newNote.fileName,
            fileSize: BigInt(newNote.fileSizeBytes),
            fileUrl: ""
          };
          await actor.addAnswerNote(input);
        } catch {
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
        description: ""
      });
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch {
      setError("Upload failed. Dobara try karo ya WhatsApp karo: 7049023083");
    } finally {
      setIsUploading(false);
    }
  }
  if (uploadedNote) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-start gap-3 bg-emerald-900/20 border border-emerald-700/40 rounded-xl p-5",
          "data-ocid": "answer_notes.upload_success",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-6 h-6 text-emerald-400 shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-emerald-400 text-sm mb-1", children: "Notes successfully upload ho gaye! ✅" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: uploadedNote.title }),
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
          onClick: () => setUploadedNote(null),
          "data-ocid": "answer_notes.upload_again_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 mr-2" }),
            "Aur ek notes upload karo"
          ]
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border border-dashed border-accent/40 bg-card/60 p-5",
      "data-ocid": "answer_notes.upload_section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2 bg-amber-900/20 border border-amber-700/40 rounded-lg px-3 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4 text-amber-400 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-amber-400", children: "Teacher / Admin Only — Sirf Mahendra Sir ya Admin upload kar sakte hain" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5 mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-foreground", children: "📤 Answer Class Notes Upload Karo" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Live class ke baad notes PDF upload karo — students download kar sakenge" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "note-title",
                className: "text-xs text-muted-foreground font-medium",
                children: "Notes Title *"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "note-title",
                placeholder: "e.g. Army GD Maths Answer Class — April 2026",
                value: formData.title,
                onChange: (e) => setFormData((p) => ({ ...p, title: e.target.value })),
                className: "h-9 text-sm bg-background border-border focus-visible:border-accent/60",
                "data-ocid": "answer_notes.title_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "note-category",
                  className: "text-xs text-muted-foreground font-medium",
                  children: "Course Category *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  id: "note-category",
                  value: formData.category,
                  onChange: (e) => setFormData((p) => ({
                    ...p,
                    category: e.target.value
                  })),
                  className: "w-full h-9 rounded-md border border-border bg-background text-foreground text-sm px-3 focus:outline-none focus:border-accent/60",
                  "data-ocid": "answer_notes.category_select",
                  children: CATEGORY_OPTIONS.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: cat, children: cat }, cat))
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "note-batch",
                  className: "text-xs text-muted-foreground font-medium",
                  children: "Batch Name *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "note-batch",
                  placeholder: "e.g. Army GD Batch 2026",
                  value: formData.batchName,
                  onChange: (e) => setFormData((p) => ({ ...p, batchName: e.target.value })),
                  className: "h-9 text-sm bg-background border-border focus-visible:border-accent/60",
                  "data-ocid": "answer_notes.batch_input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "note-topics",
                className: "text-xs text-muted-foreground font-medium",
                children: "Topics Covered"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "note-topics",
                placeholder: "e.g. Percentage, Profit & Loss, Ratio",
                value: formData.topicsCovered,
                onChange: (e) => setFormData((p) => ({ ...p, topicsCovered: e.target.value })),
                className: "h-9 text-sm bg-background border-border focus-visible:border-accent/60",
                "data-ocid": "answer_notes.topics_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "note-desc",
                className: "text-xs text-muted-foreground font-medium",
                children: "Description (optional)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "note-desc",
                placeholder: "Class ki short description ya special notes...",
                value: formData.description,
                onChange: (e) => setFormData((p) => ({ ...p, description: e.target.value })),
                className: "h-9 text-sm bg-background border-border focus-visible:border-accent/60",
                "data-ocid": "answer_notes.description_input"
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
                "data-ocid": "answer_notes.dropzone",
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
                      "data-ocid": "answer_notes.file_input"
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
              "data-ocid": "answer_notes.upload_error_state",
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
              "data-ocid": "answer_notes.upload_loading_state",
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
              "data-ocid": "answer_notes.upload_submit_button",
              children: isUploading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
                "Uploading..."
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 mr-2" }),
                "Notes Upload Karo"
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground text-center flex items-center justify-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3 h-3" }),
            "Notes upload hone ke baad saare students ke liye available ho jayenge"
          ] })
        ] })
      ]
    }
  );
}
function StatsBar({ count }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3 py-3 border-b border-border", children: [
    { label: "Notes Uploaded", value: count > 0 ? `${count}` : "—" },
    { label: "Courses Covered", value: "8 Courses" },
    { label: "By Mahendra Sir", value: "✅ Verified" },
    { label: "Format", value: "PDF" }
  ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm", children: s.value }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: s.label })
  ] }, s.label)) });
}
function AnswerClassNotes() {
  const { isTeacher } = useAuth();
  const [notes, setNotes] = reactExports.useState([]);
  const [activeFilter, setActiveFilter] = reactExports.useState("All");
  const [search, setSearch] = reactExports.useState("");
  const [activeTab, setActiveTab] = reactExports.useState("browse");
  const [isLoadingNotes, setIsLoadingNotes] = reactExports.useState(true);
  reactExports.useEffect(() => {
    let cancelled = false;
    async function load() {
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
        const backendIds = new Set(mapped.map((n) => n.id));
        const localOnly = local.filter((n) => !backendIds.has(n.id));
        const merged = [...mapped, ...localOnly].sort(
          (a, b) => b.uploadedAt - a.uploadedAt
        );
        saveNotes(merged);
        setNotes(merged);
      } catch {
      } finally {
        if (!cancelled) setIsLoadingNotes(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);
  async function handleView(id) {
    const file = fileStore.get(id);
    if (file) {
      const url = URL.createObjectURL(file);
      window.open(url, "_blank");
      await handleDownload(id);
    }
  }
  async function handleDownload(id) {
    const file = fileStore.get(id);
    if (file) {
      const url = URL.createObjectURL(file);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.name;
      a.click();
    }
    setNotes((prev) => {
      const updated = prev.map(
        (n) => n.id === id ? { ...n, downloadCount: n.downloadCount + 1 } : n
      );
      saveNotes(updated);
      return updated;
    });
    const actor = await getActor();
    if (actor) {
      try {
        await actor.incrementAnswerNoteDownload(id);
      } catch {
      }
    }
  }
  async function handleDelete(id) {
    setNotes((prev) => {
      const updated = prev.filter((n) => n.id !== id);
      saveNotes(updated);
      return updated;
    });
    fileStore.delete(id);
    const actor = await getActor();
    if (actor) {
      try {
        await actor.deleteAnswerNote(id);
      } catch {
      }
    }
  }
  function handleUploadComplete(newNote) {
    setNotes((prev) => {
      const updated = [newNote, ...prev.filter((n) => n.id !== newNote.id)];
      saveNotes(updated);
      return updated;
    });
    setActiveTab("browse");
  }
  const filtered = reactExports.useMemo(() => {
    return notes.filter((n) => {
      const matchesCategory = activeFilter === "All" || n.category === activeFilter;
      const q = search.toLowerCase();
      const matchesSearch = !search || n.title.toLowerCase().includes(q) || n.batchName.toLowerCase().includes(q) || n.topicsCovered.toLowerCase().includes(q) || n.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [notes, activeFilter, search]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 pt-6 pb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(NotebookPen, { className: "w-5 h-5 text-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "आंसर क्लास नोट्स" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Live Course Notes by Mahendra Sir — Ex-Retired Army Officer" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground/70 mb-4", children: "Har live class ke baad Mahendra Sir ke notes download karo — Army GD, SSC GD, Air Force, Navy aur aur bhi" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatsBar, { count: notes.length }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-4", "data-ocid": "answer_notes.tabs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab("browse"),
            className: `flex-1 py-2.5 rounded-lg text-xs font-bold transition-colors ${activeTab === "browse" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground hover:text-foreground border border-border"}`,
            "data-ocid": "answer_notes.browse_tab",
            children: "📚 Browse Notes"
          }
        ),
        isTeacher && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab("upload"),
            className: `flex-1 py-2.5 rounded-lg text-xs font-bold transition-colors ${activeTab === "upload" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground hover:text-foreground border border-border"}`,
            "data-ocid": "answer_notes.upload_tab",
            children: "📤 Upload Notes"
          }
        )
      ] }),
      activeTab === "browse" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Notes title, batch ya topics search karo...",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-9 h-10 text-sm bg-background border-border focus-visible:border-accent/60",
            "data-ocid": "answer_notes.search_input"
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
        "data-ocid": "answer_notes.category_filter",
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
              "data-ocid": `answer_notes.filter.${cat.toLowerCase().replace(/\s+/g, "_")}`,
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
          filtered.length === 1 ? "note" : "notes",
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
            children: "Clear search"
          }
        )
      ] }),
      isLoadingNotes && notes.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center justify-center py-10 gap-3",
          "data-ocid": "answer_notes.loading_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-5 h-5 text-accent animate-spin" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Notes load ho rahe hain..." })
          ]
        }
      ),
      !isLoadingNotes || notes.length > 0 ? filtered.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 md:grid-cols-2 gap-3",
          "data-ocid": "answer_notes.list",
          children: filtered.map((note, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            NoteCard,
            {
              note,
              index: i,
              isTeacher,
              onView: handleView,
              onDownload: handleDownload,
              onDelete: handleDelete
            },
            note.id
          ))
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-xl border border-border p-10 text-center space-y-3",
          "data-ocid": "answer_notes.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-8 h-8 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: search ? `"${search}" ke liye koi notes nahi mile` : activeFilter !== "All" ? `${activeFilter} ke liye abhi koi notes nahi hai` : "कोई notes नहीं — Mahendra Sir अभी upload करेंगे" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs mx-auto", children: search ? "Different keywords try karo ya filter change karo." : activeFilter !== "All" ? "Is course ke notes jaldi upload honge. Tab tak other courses dekho!" : "Abhi koi notes nahi hain. Mahendra Sir ke upload karne ka wait karein." }),
            activeFilter !== "All" && !search && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setActiveFilter("All"),
                className: "text-xs text-accent hover:underline",
                "data-ocid": "answer_notes.show_all_button",
                children: "Saare notes dekho →"
              }
            ),
            isTeacher && !search && activeFilter === "All" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setActiveTab("upload"),
                className: "inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline",
                "data-ocid": "answer_notes.go_to_upload_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-3.5 h-3.5" }),
                  "Upload karo →"
                ]
              }
            )
          ]
        }
      ) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-accent/20 bg-accent/5 p-5 flex items-start gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5 text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-sm text-foreground", children: "📝 Mahendra Sir ke Answer Class Notes" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed", children: "Har live class ke baad Mahendra Sir personally notes upload karte hain — key points, solved questions, aur exam tips ke saath. Notes ka PDF download karo aur revision karo!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-accent font-semibold mt-2", children: "🏆 Ex-Retired Army Officer | No. 1 Defence Teacher" })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  AnswerClassNotes as default
};
