const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/backend-O-_P7x0a.js","assets/index-D6SaW0W4.js","assets/index-CnPyudGZ.css"])))=>i.map(i=>d[i]);
import { a as useAuth, u as useNavigate, r as reactExports, j as jsxRuntimeExports, _ as __vitePreload } from "./index-D6SaW0W4.js";
import { L as LoaderCircle } from "./loader-circle-CdFP-jMu.js";
import { S as Star } from "./star-BG-dzhit.js";
import { L as LogOut } from "./log-out-DO7yujd4.js";
import { F as FileText } from "./file-text-DEGsEMsR.js";
import { B as BookOpen } from "./book-open-Cemyiik-.js";
import { G as GraduationCap } from "./graduation-cap-DZG-d_8c.js";
import { V as Video } from "./video-rVokilUD.js";
import { C as ClipboardList } from "./clipboard-list-DA50lqA_.js";
import { U as Upload } from "./upload-B3KtbesL.js";
import { C as CircleCheckBig } from "./circle-check-big-D1xhz9bI.js";
import { X } from "./x-BWxp86Sn.js";
import { T as Trash2 } from "./trash-2-ClvZ_ct6.js";
import "./createLucideIcon-CMLNKG8j.js";
const __vite_import_meta_env__ = { "BASE_URL": "/", "DEV": false, "MODE": "production", "PROD": true, "SSR": false };
var define_process_env_default = {};
function lsGet(key) {
  try {
    const r = localStorage.getItem(key);
    return r ? JSON.parse(r) : [];
  } catch {
    return [];
  }
}
function lsSet(key, arr) {
  localStorage.setItem(key, JSON.stringify(arr));
}
function fmtSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
function fmtDate(ts) {
  return new Date(ts).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function parsePdfTextForMCQs(text) {
  const questions = [];
  const lines = text.split(/\n/).map((l) => l.trim()).filter(Boolean);
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const qMatch = line.match(/^(?:Q\.?\s*)?(\d+)[.)]\s*(.+)/i);
    if (qMatch) {
      const questionText = qMatch[2].trim();
      const options = [];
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
          correctOptionIndex: -1
        });
        i = j;
        continue;
      }
    }
    i++;
  }
  return questions;
}
function StatCard({
  icon,
  label,
  count,
  href
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "a",
    {
      href,
      className: "block bg-gray-800 border border-gray-700 rounded-xl p-4 hover:border-yellow-500/50 transition-colors group",
      "data-ocid": `teacher_dashboard.stat-${label.toLowerCase().replace(/\s+/g, "-")}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-yellow-500/15 flex items-center justify-center text-yellow-400 group-hover:bg-yellow-500/25 transition-colors", children: icon }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-bold text-yellow-400", children: count })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-300 font-medium", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-yellow-500/70 mt-0.5 group-hover:text-yellow-400 transition-colors", children: "Manage →" })
      ]
    }
  );
}
function SuccessMsg({ msg, onClose }) {
  reactExports.useEffect(() => {
    const t = setTimeout(onClose, 4e3);
    return () => clearTimeout(t);
  }, [onClose]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-2 bg-green-900/80 border border-green-600/50 rounded-lg px-4 py-3 mb-4",
      "data-ocid": "teacher_dashboard.success_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4 text-green-400 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-green-300 font-medium", children: msg }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: onClose,
            className: "ml-auto text-green-500 hover:text-green-300",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
          }
        )
      ]
    }
  );
}
const inputCls = "w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-500/60";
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
  "Other"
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
  "Other"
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
  "Other"
];
const SUBJECT_OPTS = [
  "Maths",
  "Reasoning",
  "GK",
  "Science",
  "English",
  "Hindi",
  "Current Affairs"
];
const LEVEL_OPTS = ["Beginner", "Intermediate", "Advanced"];
const DIFFICULTY_OPTS = ["Easy", "Medium", "Hard", "Mixed"];
const FREE_COURSES = [
  { id: "fc-smp", label: "SMP Selection Monitoring Program" },
  { id: "fc-gk", label: "Static GK Free Course" },
  { id: "fc-maths", label: "Maths Free Practice Batch" },
  { id: "fc-career", label: "Career Guidance Seminar" },
  { id: "fc-interview", label: "Selected Student Interview" },
  { id: "fc-ramayan", label: "Ramayan Concept English Grammar" }
];
function Field({
  id,
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: id, className: labelCls, children: label }),
    children
  ] });
}
function TeacherBanner() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-amber-900/30 border border-amber-700/40 rounded-lg px-4 py-2.5 flex items-center gap-2 mb-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: "🔒" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-300 font-medium", children: "Teacher Upload Panel — Sirf Mahendra Sir ke liye" })
  ] });
}
function SamplePapersForm({ onSuccess }) {
  const [title, setTitle] = reactExports.useState("");
  const [exam, setExam] = reactExports.useState(EXAM_OPTS[0]);
  const [subject, setSubject] = reactExports.useState("");
  const [year, setYear] = reactExports.useState("");
  const [desc, setDesc] = reactExports.useState("");
  const [file, setFile] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(false);
  const fileRef = reactExports.useRef(null);
  const [papers, setPapers] = reactExports.useState(
    () => lsGet("lda_sample_papers")
  );
  function handleSubmit(e) {
    e.preventDefault();
    if (!title || !file) return;
    setBusy(true);
    const fileUrl = URL.createObjectURL(file);
    const paper = {
      id: `sp-${Date.now()}`,
      title,
      exam,
      subject,
      year,
      description: desc,
      fileUrl,
      fileSize: fmtSize(file.size),
      downloadCount: 0,
      isUploaded: true
    };
    const updated = [...lsGet("lda_sample_papers"), paper];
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
  function handleDelete(id) {
    const updated = papers.filter((p) => p.id !== id);
    lsSet("lda_sample_papers", updated);
    setPapers(updated);
  }
  const BADGE_COLORS = {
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
    Other: "bg-gray-800 text-gray-300 border-gray-600"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TeacherBanner, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "sp-title", label: "Title *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "sp-title",
            value: title,
            onChange: (e) => setTitle(e.target.value),
            className: inputCls,
            placeholder: "e.g. Army GD 2024 Paper",
            required: true,
            "data-ocid": "teacher_dashboard.sample_paper_title_input"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "sp-exam", label: "Exam Category *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            id: "sp-exam",
            value: exam,
            onChange: (e) => setExam(e.target.value),
            className: `${inputCls} cursor-pointer`,
            "data-ocid": "teacher_dashboard.sample_paper_exam_select",
            children: EXAM_OPTS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: o }, o))
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "sp-subject", label: "Subject", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "sp-subject",
            value: subject,
            onChange: (e) => setSubject(e.target.value),
            className: inputCls,
            placeholder: "e.g. Maths, GK",
            "data-ocid": "teacher_dashboard.sample_paper_subject_input"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "sp-year", label: "Year", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "sp-year",
            value: year,
            onChange: (e) => setYear(e.target.value),
            className: inputCls,
            placeholder: "e.g. 2025",
            "data-ocid": "teacher_dashboard.sample_paper_year_input"
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "sp-desc", label: "Description (optional)", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          id: "sp-desc",
          value: desc,
          onChange: (e) => setDesc(e.target.value),
          className: `${inputCls} resize-none`,
          rows: 2,
          placeholder: "Short description...",
          "data-ocid": "teacher_dashboard.sample_paper_desc_textarea"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "sp-file", label: "PDF File *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "sp-file",
          ref: fileRef,
          type: "file",
          accept: ".pdf",
          onChange: (e) => {
            var _a;
            return setFile(((_a = e.target.files) == null ? void 0 : _a[0]) ?? null);
          },
          className: `${inputCls} file:mr-3 file:py-1 file:px-2 file:rounded file:bg-yellow-500/20 file:text-yellow-400 file:border-0 file:text-xs cursor-pointer`,
          required: true,
          "data-ocid": "teacher_dashboard.sample_paper_file_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "submit",
          disabled: busy,
          className: "w-full py-2.5 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold rounded-lg text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-60",
          "data-ocid": "teacher_dashboard.sample_paper_upload_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4" }),
            busy ? "Upload ho raha hai..." : "Upload Karo"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "space-y-3",
        "data-ocid": "teacher_dashboard.sample_papers_list",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "📄 Uploaded Papers" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold text-yellow-400", children: [
              "Total: ",
              papers.length,
              " paper",
              papers.length !== 1 ? "s" : ""
            ] })
          ] }),
          papers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-muted-foreground text-center py-4 bg-gray-800/50 rounded-lg border border-gray-700",
              "data-ocid": "teacher_dashboard.sample_papers_empty",
              children: "Abhi koi paper upload nahi hua hai."
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: papers.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5",
              "data-ocid": `teacher_dashboard.sample_paper_row.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 text-yellow-400 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-white truncate", children: p.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${BADGE_COLORS[p.exam] ?? "bg-gray-800 text-gray-300 border-gray-600"}`,
                        children: p.exam
                      }
                    ),
                    p.year && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: p.year }),
                    p.subject && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground truncate", children: [
                      "· ",
                      p.subject
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleDelete(p.id),
                    className: "shrink-0 w-7 h-7 flex items-center justify-center rounded-lg bg-red-900/30 border border-red-800/50 text-red-400 hover:bg-red-900/60 transition-colors",
                    "aria-label": `Delete ${p.title}`,
                    "data-ocid": `teacher_dashboard.sample_paper_delete.${i + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                  }
                )
              ]
            },
            p.id
          )) })
        ]
      }
    )
  ] });
}
function EbooksForm({ onSuccess }) {
  const [title, setTitle] = reactExports.useState("");
  const [author, setAuthor] = reactExports.useState("Mahendra Sir");
  const [category, setCategory] = reactExports.useState(EBOOK_CAT_OPTS[0]);
  const [subject, setSubject] = reactExports.useState("");
  const [desc, setDesc] = reactExports.useState("");
  const [tags, setTags] = reactExports.useState("");
  const [file, setFile] = reactExports.useState(null);
  const fileRef = reactExports.useRef(null);
  function handleSubmit(e) {
    e.preventDefault();
    if (!title || !file) return;
    const ts = Date.now();
    const ebook = {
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
      uploadedAt: ts
    };
    lsSet("lda_ebooks", [...lsGet("lda_ebooks"), ebook]);
    setTitle("");
    setAuthor("Mahendra Sir");
    setSubject("");
    setDesc("");
    setTags("");
    setFile(null);
    if (fileRef.current) fileRef.current.value = "";
    onSuccess(`✅ Ebook "${ebook.title}" upload ho gaya!`);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TeacherBanner, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "eb-title", label: "Title *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "eb-title",
          value: title,
          onChange: (e) => setTitle(e.target.value),
          className: inputCls,
          placeholder: "e.g. Army GD Complete Guide",
          required: true,
          "data-ocid": "teacher_dashboard.ebook_title_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "eb-author", label: "Author", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "eb-author",
          value: author,
          onChange: (e) => setAuthor(e.target.value),
          className: inputCls,
          "data-ocid": "teacher_dashboard.ebook_author_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "eb-cat", label: "Category *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          id: "eb-cat",
          value: category,
          onChange: (e) => setCategory(e.target.value),
          className: `${inputCls} cursor-pointer`,
          "data-ocid": "teacher_dashboard.ebook_category_select",
          children: EBOOK_CAT_OPTS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: o }, o))
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "eb-subject", label: "Subject", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "eb-subject",
          value: subject,
          onChange: (e) => setSubject(e.target.value),
          className: inputCls,
          placeholder: "e.g. General Knowledge",
          "data-ocid": "teacher_dashboard.ebook_subject_input"
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "eb-desc", label: "Description (optional)", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "textarea",
      {
        id: "eb-desc",
        value: desc,
        onChange: (e) => setDesc(e.target.value),
        className: `${inputCls} resize-none`,
        rows: 2,
        "data-ocid": "teacher_dashboard.ebook_desc_textarea"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "eb-tags", label: "Tags (comma-separated, optional)", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id: "eb-tags",
        value: tags,
        onChange: (e) => setTags(e.target.value),
        className: inputCls,
        placeholder: "army, gd, maths",
        "data-ocid": "teacher_dashboard.ebook_tags_input"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "eb-file", label: "PDF File *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id: "eb-file",
        ref: fileRef,
        type: "file",
        accept: ".pdf",
        onChange: (e) => {
          var _a;
          return setFile(((_a = e.target.files) == null ? void 0 : _a[0]) ?? null);
        },
        className: `${inputCls} file:mr-3 file:py-1 file:px-2 file:rounded file:bg-yellow-500/20 file:text-yellow-400 file:border-0 file:text-xs cursor-pointer`,
        required: true,
        "data-ocid": "teacher_dashboard.ebook_file_input"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "submit",
        className: "w-full py-2.5 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold rounded-lg text-sm flex items-center justify-center gap-2 transition-colors",
        "data-ocid": "teacher_dashboard.ebook_upload_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4" }),
          "Upload Karo"
        ]
      }
    )
  ] });
}
let _tdActor = null;
async function getTdActor() {
  if (_tdActor) return _tdActor;
  try {
    const { createActor } = await __vitePreload(async () => {
      const { createActor: createActor2 } = await import("./backend-O-_P7x0a.js");
      return { createActor: createActor2 };
    }, true ? __vite__mapDeps([0,1,2]) : void 0);
    const canisterId = (
      // @ts-ignore
      typeof import.meta !== "undefined" && (__vite_import_meta_env__ == null ? void 0 : __vite_import_meta_env__.CANISTER_ID_BACKEND) || typeof process !== "undefined" && (define_process_env_default == null ? void 0 : define_process_env_default.CANISTER_ID_BACKEND) || ""
    );
    if (!canisterId) return null;
    _tdActor = createActor(
      canisterId,
      async () => new Uint8Array(),
      async () => {
        throw new Error("download not supported");
      }
    );
    return _tdActor;
  } catch {
    return null;
  }
}
function AnswerNotesForm({ onSuccess }) {
  const [title, setTitle] = reactExports.useState("");
  const [category, setCategory] = reactExports.useState(EXAM_OPTS[0]);
  const [batchName, setBatchName] = reactExports.useState("");
  const [topics, setTopics] = reactExports.useState("");
  const [desc, setDesc] = reactExports.useState("");
  const [file, setFile] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(false);
  const fileRef = reactExports.useRef(null);
  async function handleSubmit(e) {
    e.preventDefault();
    if (!title || !file) return;
    setBusy(true);
    const ts = Date.now();
    const noteId = `an-${ts}`;
    const note = {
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
      uploadedAt: ts
    };
    lsSet("lda_answer_notes", [note, ...lsGet("lda_answer_notes")]);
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
          fileUrl: ""
        });
      } catch {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TeacherBanner, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "an-title", label: "Title *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "an-title",
          value: title,
          onChange: (e) => setTitle(e.target.value),
          className: inputCls,
          placeholder: "e.g. Maths Answer Class Notes",
          required: true,
          "data-ocid": "teacher_dashboard.answer_note_title_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "an-exam", label: "Exam/Category *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          id: "an-exam",
          value: category,
          onChange: (e) => setCategory(e.target.value),
          className: `${inputCls} cursor-pointer`,
          "data-ocid": "teacher_dashboard.answer_note_exam_select",
          children: EXAM_OPTS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: o }, o))
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "an-batch", label: "Batch Name", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "an-batch",
          value: batchName,
          onChange: (e) => setBatchName(e.target.value),
          className: inputCls,
          placeholder: "e.g. Foundation Batch",
          "data-ocid": "teacher_dashboard.answer_note_batch_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "an-topics", label: "Topics Covered", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "an-topics",
          value: topics,
          onChange: (e) => setTopics(e.target.value),
          className: inputCls,
          placeholder: "e.g. Number System, HCF/LCM",
          "data-ocid": "teacher_dashboard.answer_note_topics_input"
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "an-desc", label: "Description (optional)", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "textarea",
      {
        id: "an-desc",
        value: desc,
        onChange: (e) => setDesc(e.target.value),
        className: `${inputCls} resize-none`,
        rows: 2,
        "data-ocid": "teacher_dashboard.answer_note_desc_textarea"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "an-file", label: "PDF File *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id: "an-file",
        ref: fileRef,
        type: "file",
        accept: ".pdf",
        onChange: (e) => {
          var _a;
          return setFile(((_a = e.target.files) == null ? void 0 : _a[0]) ?? null);
        },
        className: `${inputCls} file:mr-3 file:py-1 file:px-2 file:rounded file:bg-yellow-500/20 file:text-yellow-400 file:border-0 file:text-xs cursor-pointer`,
        required: true,
        "data-ocid": "teacher_dashboard.answer_note_file_input"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "submit",
        disabled: busy,
        className: "w-full py-2.5 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold rounded-lg text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-60",
        "data-ocid": "teacher_dashboard.answer_note_upload_button",
        children: [
          busy ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4" }),
          busy ? "Upload ho raha hai..." : "Upload Karo"
        ]
      }
    )
  ] });
}
function LiveVideosForm({ onSuccess }) {
  const [title, setTitle] = reactExports.useState("");
  const [subject, setSubject] = reactExports.useState(SUBJECT_OPTS[0]);
  const [level, setLevel] = reactExports.useState(LEVEL_OPTS[0]);
  const [desc, setDesc] = reactExports.useState("");
  const [scheduled, setScheduled] = reactExports.useState("");
  const [file, setFile] = reactExports.useState(null);
  const fileRef = reactExports.useRef(null);
  function handleSubmit(e) {
    e.preventDefault();
    if (!title || !file) return;
    const fileUrl = URL.createObjectURL(file);
    const lesson = {
      id: `vl-${Date.now()}`,
      title,
      instructor: "Mahendra Sir",
      description: desc,
      subject,
      level,
      duration: "",
      scheduledAt: scheduled,
      fileUrl
    };
    lsSet("lda_live_videos", [
      ...lsGet("lda_live_videos"),
      lesson
    ]);
    setTitle("");
    setDesc("");
    setScheduled("");
    setFile(null);
    if (fileRef.current) fileRef.current.value = "";
    onSuccess(`✅ Live video "${lesson.title}" upload ho gaya!`);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TeacherBanner, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "lv-title", label: "Title *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "lv-title",
          value: title,
          onChange: (e) => setTitle(e.target.value),
          className: inputCls,
          placeholder: "e.g. Maths Class - Number System",
          required: true,
          "data-ocid": "teacher_dashboard.live_video_title_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "lv-subject", label: "Subject *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          id: "lv-subject",
          value: subject,
          onChange: (e) => setSubject(e.target.value),
          className: `${inputCls} cursor-pointer`,
          "data-ocid": "teacher_dashboard.live_video_subject_select",
          children: SUBJECT_OPTS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: o }, o))
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "lv-level", label: "Level", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          id: "lv-level",
          value: level,
          onChange: (e) => setLevel(e.target.value),
          className: `${inputCls} cursor-pointer`,
          "data-ocid": "teacher_dashboard.live_video_level_select",
          children: LEVEL_OPTS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: o }, o))
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "lv-schedule", label: "Scheduled Date & Time", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "lv-schedule",
          type: "datetime-local",
          value: scheduled,
          onChange: (e) => setScheduled(e.target.value),
          className: inputCls,
          "data-ocid": "teacher_dashboard.live_video_schedule_input"
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "lv-desc", label: "Description (optional)", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "textarea",
      {
        id: "lv-desc",
        value: desc,
        onChange: (e) => setDesc(e.target.value),
        className: `${inputCls} resize-none`,
        rows: 2,
        "data-ocid": "teacher_dashboard.live_video_desc_textarea"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "lv-file", label: "Video File *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id: "lv-file",
        ref: fileRef,
        type: "file",
        accept: "video/*",
        onChange: (e) => {
          var _a;
          return setFile(((_a = e.target.files) == null ? void 0 : _a[0]) ?? null);
        },
        className: `${inputCls} file:mr-3 file:py-1 file:px-2 file:rounded file:bg-yellow-500/20 file:text-yellow-400 file:border-0 file:text-xs cursor-pointer`,
        required: true,
        "data-ocid": "teacher_dashboard.live_video_file_input"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "submit",
        className: "w-full py-2.5 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold rounded-lg text-sm flex items-center justify-center gap-2 transition-colors",
        "data-ocid": "teacher_dashboard.live_video_upload_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4" }),
          "Upload Karo"
        ]
      }
    )
  ] });
}
function CoursesForm({ onSuccess }) {
  const [title, setTitle] = reactExports.useState("");
  const [subtitle, setSubtitle] = reactExports.useState("");
  const [category, setCategory] = reactExports.useState(COURSE_CAT_OPTS[0]);
  const [price, setPrice] = reactExports.useState("");
  const [origPrice, setOrigPrice] = reactExports.useState("");
  const [durationWeeks, setDurationWeeks] = reactExports.useState("");
  const [level, setLevel] = reactExports.useState(LEVEL_OPTS[0]);
  const [startDate, setStartDate] = reactExports.useState("");
  const [desc, setDesc] = reactExports.useState("");
  const [examTags, setExamTags] = reactExports.useState("");
  const [thumbFile, setThumbFile] = reactExports.useState(null);
  const fileRef = reactExports.useRef(null);
  function handleSubmit(e) {
    e.preventDefault();
    if (!title) return;
    const thumbnailUrl = thumbFile ? URL.createObjectURL(thumbFile) : "";
    const course = {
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
      examTags: examTags.split(",").map((t) => t.trim()).filter(Boolean),
      thumbnailUrl,
      uploadedAt: Date.now()
    };
    lsSet("lda_teacher_courses", [
      ...lsGet("lda_teacher_courses"),
      course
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TeacherBanner, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "tc-title", label: "Title *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "tc-title",
          value: title,
          onChange: (e) => setTitle(e.target.value),
          className: inputCls,
          placeholder: "e.g. Army GD Complete Batch 2026",
          required: true,
          "data-ocid": "teacher_dashboard.course_title_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "tc-subtitle", label: "Subtitle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "tc-subtitle",
          value: subtitle,
          onChange: (e) => setSubtitle(e.target.value),
          className: inputCls,
          placeholder: "e.g. CEE + Physical",
          "data-ocid": "teacher_dashboard.course_subtitle_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "tc-cat", label: "Category *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          id: "tc-cat",
          value: category,
          onChange: (e) => setCategory(e.target.value),
          className: `${inputCls} cursor-pointer`,
          "data-ocid": "teacher_dashboard.course_category_select",
          children: COURSE_CAT_OPTS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: o }, o))
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "tc-level", label: "Level", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          id: "tc-level",
          value: level,
          onChange: (e) => setLevel(e.target.value),
          className: `${inputCls} cursor-pointer`,
          "data-ocid": "teacher_dashboard.course_level_select",
          children: LEVEL_OPTS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: o }, o))
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "tc-price", label: "Price ₹", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "tc-price",
          type: "number",
          value: price,
          onChange: (e) => setPrice(e.target.value),
          className: inputCls,
          placeholder: "999",
          "data-ocid": "teacher_dashboard.course_price_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "tc-orig", label: "Original Price ₹", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "tc-orig",
          type: "number",
          value: origPrice,
          onChange: (e) => setOrigPrice(e.target.value),
          className: inputCls,
          placeholder: "9000",
          "data-ocid": "teacher_dashboard.course_orig_price_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "tc-dur", label: "Duration (weeks)", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "tc-dur",
          type: "number",
          value: durationWeeks,
          onChange: (e) => setDurationWeeks(e.target.value),
          className: inputCls,
          placeholder: "12",
          "data-ocid": "teacher_dashboard.course_duration_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "tc-start", label: "Batch Start Date", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "tc-start",
          type: "date",
          value: startDate,
          onChange: (e) => setStartDate(e.target.value),
          className: inputCls,
          "data-ocid": "teacher_dashboard.course_start_date_input"
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "tc-desc", label: "Description", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "textarea",
      {
        id: "tc-desc",
        value: desc,
        onChange: (e) => setDesc(e.target.value),
        className: `${inputCls} resize-none`,
        rows: 2,
        "data-ocid": "teacher_dashboard.course_desc_textarea"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "tc-tags", label: "Exam Tags (comma-separated)", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id: "tc-tags",
        value: examTags,
        onChange: (e) => setExamTags(e.target.value),
        className: inputCls,
        placeholder: "Army GD, SSC GD",
        "data-ocid": "teacher_dashboard.course_tags_input"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "tc-thumb", label: "Thumbnail Image", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id: "tc-thumb",
        ref: fileRef,
        type: "file",
        accept: "image/*",
        onChange: (e) => {
          var _a;
          return setThumbFile(((_a = e.target.files) == null ? void 0 : _a[0]) ?? null);
        },
        className: `${inputCls} file:mr-3 file:py-1 file:px-2 file:rounded file:bg-yellow-500/20 file:text-yellow-400 file:border-0 file:text-xs cursor-pointer`,
        "data-ocid": "teacher_dashboard.course_thumbnail_input"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "submit",
        className: "w-full py-2.5 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold rounded-lg text-sm flex items-center justify-center gap-2 transition-colors",
        "data-ocid": "teacher_dashboard.course_upload_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4" }),
          "Upload Karo"
        ]
      }
    )
  ] });
}
function FreeCourseVideosForm({
  onSuccess
}) {
  const [courseId, setCourseId] = reactExports.useState(FREE_COURSES[0].id);
  const [videoTitle, setVideoTitle] = reactExports.useState("");
  const [file, setFile] = reactExports.useState(null);
  const fileRef = reactExports.useRef(null);
  function handleSubmit(e) {
    e.preventDefault();
    if (!videoTitle || !file) return;
    const fcv = {
      id: `fcv-${Date.now()}`,
      courseId,
      title: videoTitle,
      videoUrl: URL.createObjectURL(file),
      uploadedAt: Date.now()
    };
    lsSet("FREE_COURSE_VIDEOS", [
      ...lsGet("FREE_COURSE_VIDEOS"),
      fcv
    ]);
    setVideoTitle("");
    setFile(null);
    if (fileRef.current) fileRef.current.value = "";
    onSuccess(`✅ Free video "${fcv.title}" upload ho gaya!`);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TeacherBanner, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "fcv-course", label: "Course *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "select",
      {
        id: "fcv-course",
        value: courseId,
        onChange: (e) => setCourseId(e.target.value),
        className: `${inputCls} cursor-pointer`,
        "data-ocid": "teacher_dashboard.free_video_course_select",
        children: FREE_COURSES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id, children: c.label }, c.id))
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "fcv-title", label: "Video Title *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id: "fcv-title",
        value: videoTitle,
        onChange: (e) => setVideoTitle(e.target.value),
        className: inputCls,
        placeholder: "e.g. Maths Chapter 1 - Number System",
        required: true,
        "data-ocid": "teacher_dashboard.free_video_title_input"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "fcv-file", label: "Video File *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id: "fcv-file",
        ref: fileRef,
        type: "file",
        accept: "video/*",
        onChange: (e) => {
          var _a;
          return setFile(((_a = e.target.files) == null ? void 0 : _a[0]) ?? null);
        },
        className: `${inputCls} file:mr-3 file:py-1 file:px-2 file:rounded file:bg-yellow-500/20 file:text-yellow-400 file:border-0 file:text-xs cursor-pointer`,
        required: true,
        "data-ocid": "teacher_dashboard.free_video_file_input"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "submit",
        className: "w-full py-2.5 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold rounded-lg text-sm flex items-center justify-center gap-2 transition-colors",
        "data-ocid": "teacher_dashboard.free_video_upload_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4" }),
          "Upload Karo"
        ]
      }
    )
  ] });
}
function MockTestsForm({ onSuccess }) {
  const [title, setTitle] = reactExports.useState("");
  const [examCategory, setExamCategory] = reactExports.useState(MOCK_TEST_EXAM_OPTS[0]);
  const [totalQuestions, setTotalQuestions] = reactExports.useState("");
  const [duration, setDuration] = reactExports.useState("60");
  const [desc, setDesc] = reactExports.useState("");
  const [difficulty, setDifficulty] = reactExports.useState(DIFFICULTY_OPTS[3]);
  const [isPaid, setIsPaid] = reactExports.useState(false);
  const [price, setPrice] = reactExports.useState("");
  const [file, setFile] = reactExports.useState(null);
  const [dragOver, setDragOver] = reactExports.useState(false);
  const [progress, setProgress] = reactExports.useState(0);
  const [uploading, setUploading] = reactExports.useState(false);
  const [uploadedTests, setUploadedTests] = reactExports.useState([]);
  const fileRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    setUploadedTests(lsGet("lda_mock_tests"));
  }, []);
  function handleFileSelect(selected) {
    if (!selected) return;
    if (selected.size > 20 * 1024 * 1024) {
      alert("File size must be under 20MB");
      return;
    }
    setFile(selected);
    if (!totalQuestions) setTotalQuestions("25");
  }
  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if ((dropped == null ? void 0 : dropped.type) === "application/pdf") handleFileSelect(dropped);
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!title || !file) return;
    setUploading(true);
    setProgress(10);
    const tick = setInterval(() => {
      setProgress((p) => Math.min(p + Math.random() * 20, 85));
    }, 300);
    let parsedQuestions = [];
    let isPdfMode = true;
    try {
      const text = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (ev) => {
          var _a;
          return resolve(((_a = ev.target) == null ? void 0 : _a.result) ?? "");
        };
        reader.readAsText(file);
      });
      const qs = parsePdfTextForMCQs(text);
      if (qs.length >= 3) {
        parsedQuestions = qs;
        isPdfMode = false;
      }
    } catch {
    }
    clearInterval(tick);
    setProgress(95);
    const fileUrl = URL.createObjectURL(file);
    const ts = Date.now();
    const entry = {
      id: `mt-${ts}`,
      title,
      examCategory,
      totalQuestions: parsedQuestions.length || Number.parseInt(totalQuestions) || 25,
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
      downloadCount: 0
    };
    const existing = lsGet("lda_mock_tests");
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
        `✅ Mock Test "${entry.title}" upload ho gaya! ${parsedQuestions.length > 0 ? `${parsedQuestions.length} MCQ questions parsed.` : "PDF viewer mode activated."}`
      );
    }, 600);
  }
  function deleteTest(id) {
    const updated = uploadedTests.filter((t) => t.id !== id);
    lsSet("lda_mock_tests", updated);
    setUploadedTests(updated);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TeacherBanner, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "mt-title", label: "Test Title *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "mt-title",
            value: title,
            onChange: (e) => setTitle(e.target.value),
            className: inputCls,
            placeholder: "e.g. Army GD Full Mock Test 2026",
            required: true,
            "data-ocid": "teacher_dashboard.mock_test_title_input"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "mt-exam", label: "Exam Category *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            id: "mt-exam",
            value: examCategory,
            onChange: (e) => setExamCategory(e.target.value),
            className: `${inputCls} cursor-pointer`,
            "data-ocid": "teacher_dashboard.mock_test_exam_select",
            children: MOCK_TEST_EXAM_OPTS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: o }, o))
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "mt-questions", label: "Total Questions", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "mt-questions",
            type: "number",
            value: totalQuestions,
            onChange: (e) => setTotalQuestions(e.target.value),
            className: inputCls,
            placeholder: "Auto-filled after upload",
            min: "1",
            "data-ocid": "teacher_dashboard.mock_test_questions_input"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "mt-duration", label: "Duration (minutes)", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "mt-duration",
            type: "number",
            value: duration,
            onChange: (e) => setDuration(e.target.value),
            className: inputCls,
            placeholder: "60",
            min: "5",
            "data-ocid": "teacher_dashboard.mock_test_duration_input"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "mt-difficulty", label: "Difficulty Level", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            id: "mt-difficulty",
            value: difficulty,
            onChange: (e) => setDifficulty(e.target.value),
            className: `${inputCls} cursor-pointer`,
            "data-ocid": "teacher_dashboard.mock_test_difficulty_select",
            children: DIFFICULTY_OPTS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: o }, o))
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: labelCls, children: "Price" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setIsPaid(false),
                className: `flex-1 py-2 rounded-lg text-xs font-bold border transition-colors ${!isPaid ? "bg-green-700 border-green-600 text-white" : "bg-gray-900 border-gray-700 text-gray-400 hover:border-gray-500"}`,
                "data-ocid": "teacher_dashboard.mock_test_free_toggle",
                children: "🆓 Free"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setIsPaid(true),
                className: `flex-1 py-2 rounded-lg text-xs font-bold border transition-colors ${isPaid ? "bg-yellow-600 border-yellow-500 text-gray-900" : "bg-gray-900 border-gray-700 text-gray-400 hover:border-gray-500"}`,
                "data-ocid": "teacher_dashboard.mock_test_paid_toggle",
                children: "💰 Paid"
              }
            )
          ] })
        ] })
      ] }),
      isPaid && /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "mt-price", label: "Price ₹ *", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "mt-price",
          type: "number",
          value: price,
          onChange: (e) => setPrice(e.target.value),
          className: inputCls,
          placeholder: "e.g. 99",
          required: isPaid,
          min: "1",
          "data-ocid": "teacher_dashboard.mock_test_price_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { id: "mt-desc", label: "Description (optional)", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          id: "mt-desc",
          value: desc,
          onChange: (e) => setDesc(e.target.value),
          className: `${inputCls} resize-none`,
          rows: 2,
          placeholder: "Test details, topics covered...",
          "data-ocid": "teacher_dashboard.mock_test_desc_textarea"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: labelCls, children: "PDF File * (max 20MB)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            onDragOver: (e) => {
              e.preventDefault();
              setDragOver(true);
            },
            onDragLeave: () => setDragOver(false),
            onDrop: handleDrop,
            className: `relative border-2 border-dashed rounded-xl text-center transition-all ${dragOver ? "border-yellow-400 bg-yellow-500/10" : file ? "border-green-500/60 bg-green-900/20" : "border-gray-600 bg-gray-900/40 hover:border-yellow-500/50 hover:bg-yellow-500/5"}`,
            "data-ocid": "teacher_dashboard.mock_test_dropzone",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: fileRef,
                  type: "file",
                  accept: ".pdf",
                  className: "sr-only",
                  onChange: (e) => {
                    var _a;
                    return handleFileSelect(((_a = e.target.files) == null ? void 0 : _a[0]) ?? null);
                  },
                  "data-ocid": "teacher_dashboard.mock_test_file_input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "w-full p-6",
                  onClick: () => {
                    var _a;
                    return (_a = fileRef.current) == null ? void 0 : _a.click();
                  },
                  "aria-label": "Select PDF file",
                  children: file ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-8 h-8 text-green-400" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-green-300 truncate max-w-full px-4", children: file.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-400", children: fmtSize(file.size) })
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-8 h-8 text-gray-500" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-gray-400", children: "PDF drag करें या click करें" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-600", children: "MCQ format detect होने पर auto-parse होगा" })
                  ] })
                }
              )
            ]
          }
        )
      ] }),
      uploading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "space-y-1.5",
          "data-ocid": "teacher_dashboard.mock_test_loading_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs text-gray-400", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Processing PDF..." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                Math.round(progress),
                "%"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full bg-gray-700 rounded-full h-2 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-2 bg-yellow-500 rounded-full transition-all duration-300",
                style: { width: `${progress}%` }
              }
            ) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "submit",
          disabled: uploading || !file || !title,
          className: "w-full py-2.5 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold rounded-lg text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
          "data-ocid": "teacher_dashboard.mock_test_upload_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-4 h-4" }),
            uploading ? "Processing..." : "Mock Test Upload Karo"
          ]
        }
      )
    ] }),
    uploadedTests.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2", children: [
        "Uploaded Mock Tests (",
        uploadedTests.length,
        ")"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "space-y-2",
          "data-ocid": "teacher_dashboard.mock_test_list",
          children: uploadedTests.map((test, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-3 bg-gray-900/60 border border-gray-700 rounded-lg px-3 py-2.5",
              "data-ocid": `teacher_dashboard.mock_test_item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-amber-900/40 border border-amber-700/40 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-4 h-4 text-amber-400" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-white truncate", children: test.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5 flex-wrap", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-900/50 text-amber-300 border border-amber-700/30", children: test.examCategory }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-gray-500", children: [
                      test.totalQuestions,
                      " Qs • ",
                      test.durationMinutes,
                      "m"
                    ] }),
                    test.isPaid ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-bold text-yellow-400", children: [
                      "₹",
                      test.price
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold text-green-400", children: "FREE" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `text-[10px] font-bold px-1.5 py-0.5 rounded ${test.isPdfMode ? "bg-blue-900/50 text-blue-300" : "bg-purple-900/50 text-purple-300"}`,
                        children: test.isPdfMode ? "PDF Mode" : `MCQ (${test.questions.length})`
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => deleteTest(test.id),
                    className: "shrink-0 w-7 h-7 flex items-center justify-center rounded-lg text-red-500 hover:bg-red-900/30 hover:text-red-400 transition-colors",
                    "aria-label": "Delete test",
                    "data-ocid": `teacher_dashboard.mock_test_delete_button.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                  }
                )
              ]
            },
            test.id
          ))
        }
      )
    ] }),
    uploadedTests.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-6 border border-dashed border-gray-700 rounded-xl",
        "data-ocid": "teacher_dashboard.mock_test_empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-8 h-8 text-gray-600 mx-auto mb-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500", children: "Abhi koi mock test upload nahi hua. PDF upload karo!" })
        ]
      }
    )
  ] });
}
const TABS = [
  { id: "papers", label: "📄 Sample Papers" },
  { id: "ebooks", label: "📚 Ebooks" },
  { id: "notes", label: "📝 Answer Notes" },
  { id: "videos", label: "🎥 Live Videos" },
  { id: "courses", label: "🎓 Courses" },
  { id: "free", label: "🆓 Free Videos" },
  { id: "mocktests", label: "📋 Mock Tests" }
];
function getRecentUploads() {
  const items = [];
  for (const p of lsGet("lda_sample_papers"))
    items.push({
      type: "Sample Paper",
      title: p.title,
      ts: Number.parseInt(p.id.replace("sp-", "")) || 0
    });
  for (const e of lsGet("lda_ebooks"))
    items.push({ type: "Ebook", title: e.title, ts: e.uploadedAt });
  for (const n of lsGet("lda_answer_notes"))
    items.push({ type: "Answer Note", title: n.title, ts: n.uploadedAt });
  for (const v of lsGet("lda_live_videos"))
    items.push({
      type: "Live Video",
      title: v.title,
      ts: Number.parseInt(v.id.replace("vl-", "")) || 0
    });
  for (const c of lsGet("lda_teacher_courses"))
    items.push({ type: "Course", title: c.title, ts: c.uploadedAt });
  for (const f of lsGet("FREE_COURSE_VIDEOS"))
    items.push({ type: "Free Video", title: f.title, ts: f.uploadedAt });
  for (const m of lsGet("lda_mock_tests"))
    items.push({
      type: "Mock Test",
      title: m.title,
      ts: new Date(m.uploadedAt).getTime()
    });
  return items.sort((a, b) => b.ts - a.ts).slice(0, 6);
}
const TYPE_COLORS = {
  "Sample Paper": "bg-blue-900/50 text-blue-300",
  Ebook: "bg-purple-900/50 text-purple-300",
  "Answer Note": "bg-amber-900/50 text-amber-300",
  "Live Video": "bg-red-900/50 text-red-300",
  Course: "bg-green-900/50 text-green-300",
  "Free Video": "bg-teal-900/50 text-teal-300",
  "Mock Test": "bg-yellow-900/50 text-yellow-300"
};
function TeacherDashboard() {
  const { isTeacher, isLoading, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = reactExports.useState("papers");
  const [successMsg, setSuccessMsg] = reactExports.useState(null);
  const [recentUploads, setRecentUploads] = reactExports.useState([]);
  const [counts, setCounts] = reactExports.useState({
    papers: 0,
    ebooks: 0,
    notes: 0,
    courses: 0,
    freeVideos: 0,
    mockTests: 0
  });
  reactExports.useEffect(() => {
    if (!isLoading && !isTeacher) {
      navigate({ to: "/teacher-login" });
    }
  }, [isTeacher, isLoading, navigate]);
  const refreshData = reactExports.useCallback(() => {
    setCounts({
      papers: lsGet("lda_sample_papers").length,
      ebooks: lsGet("lda_ebooks").length,
      notes: lsGet("lda_answer_notes").length,
      courses: lsGet("lda_teacher_courses").length,
      freeVideos: lsGet("FREE_COURSE_VIDEOS").length,
      mockTests: lsGet("lda_mock_tests").length
    });
    setRecentUploads(getRecentUploads());
  }, []);
  reactExports.useEffect(() => {
    refreshData();
  }, [refreshData]);
  function handleSuccess(msg) {
    setSuccessMsg(msg);
    refreshData();
  }
  async function handleLogout() {
    await logout();
    navigate({ to: "/" });
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center bg-gray-900", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-8 h-8 text-yellow-500 animate-spin" }) });
  }
  if (!isTeacher) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-gray-900 text-white", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-gray-950 border-b border-gray-800 px-4 py-3.5 flex items-center justify-between sticky top-0 z-40",
        "data-ocid": "teacher_dashboard.header",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-5 h-5 text-yellow-400" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-white", children: "🪖 Teacher Panel — Mahendra Sir" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-yellow-400/70", children: "Ex-Retired Army Officer | No. 1 Defence Teacher" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: handleLogout,
              className: "flex items-center gap-1.5 px-3 py-1.5 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-xs text-gray-300 transition-colors",
              "data-ocid": "teacher_dashboard.logout_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-3.5 h-3.5" }),
                "Logout"
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-5 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "teacher_dashboard.stats_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3", children: "Upload Overview" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4" }),
              label: "Sample Papers",
              count: counts.papers,
              href: "/sample-papers"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4" }),
              label: "Ebooks",
              count: counts.ebooks,
              href: "/ebooks"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4" }),
              label: "Answer Notes",
              count: counts.notes,
              href: "/answer-class-notes"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-4 h-4" }),
              label: "Courses",
              count: counts.courses,
              href: "/courses"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-4 h-4" }),
              label: "Free Videos",
              count: counts.freeVideos,
              href: "/free-courses"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-4 h-4" }),
              label: "Mock Tests",
              count: counts.mockTests,
              href: "/mock-test"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "teacher_dashboard.upload_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3", children: "Content Upload Karo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex gap-1.5 overflow-x-auto pb-2",
            role: "tablist",
            "aria-label": "Upload categories",
            "data-ocid": "teacher_dashboard.tabs",
            children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": activeTab === tab.id,
                onClick: () => setActiveTab(tab.id),
                className: `shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${activeTab === tab.id ? "bg-yellow-500 text-gray-900" : "bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white"}`,
                "data-ocid": `teacher_dashboard.tab.${tab.id}`,
                children: tab.label
              },
              tab.id
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 bg-gray-800 border border-gray-700 rounded-xl p-4 sm:p-5", children: [
          successMsg && /* @__PURE__ */ jsxRuntimeExports.jsx(
            SuccessMsg,
            {
              msg: successMsg,
              onClose: () => setSuccessMsg(null)
            }
          ),
          activeTab === "papers" && /* @__PURE__ */ jsxRuntimeExports.jsx(SamplePapersForm, { onSuccess: handleSuccess }),
          activeTab === "ebooks" && /* @__PURE__ */ jsxRuntimeExports.jsx(EbooksForm, { onSuccess: handleSuccess }),
          activeTab === "notes" && /* @__PURE__ */ jsxRuntimeExports.jsx(AnswerNotesForm, { onSuccess: handleSuccess }),
          activeTab === "videos" && /* @__PURE__ */ jsxRuntimeExports.jsx(LiveVideosForm, { onSuccess: handleSuccess }),
          activeTab === "courses" && /* @__PURE__ */ jsxRuntimeExports.jsx(CoursesForm, { onSuccess: handleSuccess }),
          activeTab === "free" && /* @__PURE__ */ jsxRuntimeExports.jsx(FreeCourseVideosForm, { onSuccess: handleSuccess }),
          activeTab === "mocktests" && /* @__PURE__ */ jsxRuntimeExports.jsx(MockTestsForm, { onSuccess: handleSuccess })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "teacher_dashboard.recent_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3", children: "Recent Uploads" }),
        recentUploads.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-gray-800 border border-gray-700 rounded-xl p-6 text-center",
            "data-ocid": "teacher_dashboard.recent_empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-8 h-8 text-gray-600 mx-auto mb-2" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500", children: "Abhi tak koi upload nahi hua. Upar se upload karo!" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-gray-800 border border-gray-700 rounded-xl divide-y divide-gray-700/50 overflow-hidden", children: recentUploads.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-3 px-4 py-3",
            "data-ocid": "teacher_dashboard.recent_item",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${TYPE_COLORS[item.type] ?? "bg-gray-700 text-gray-300"}`,
                  children: item.type
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-white flex-1 min-w-0 truncate", children: item.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-gray-500 shrink-0", children: item.ts > 0 ? fmtDate(item.ts) : "—" })
            ]
          },
          `${item.type}-${item.ts}-${item.title}`
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "pb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3", children: "Quick Navigation" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-2", children: [
          { href: "/sample-papers", label: "📄 Sample Papers" },
          { href: "/ebooks", label: "📚 Ebooks" },
          { href: "/answer-class-notes", label: "📝 Answer Notes" },
          { href: "/videos", label: "🎥 Live Classes" },
          { href: "/courses", label: "🎓 Courses" },
          { href: "/free-courses", label: "🆓 Free Courses" },
          { href: "/mock-test", label: "📋 Mock Tests" }
        ].map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: link.href,
            className: "bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-yellow-500/30 rounded-lg px-3 py-2.5 text-xs text-gray-300 font-medium transition-colors",
            "data-ocid": `teacher_dashboard.quicklink.${link.href.replace("/", "")}`,
            children: link.label
          },
          link.href
        )) })
      ] })
    ] })
  ] });
}
export {
  TeacherDashboard as default
};
