import { b as useParams, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-D6SaW0W4.js";
import { L as Layout } from "./Layout-BnHikjL_.js";
import { B as Badge } from "./badge-CtSi_8T9.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { b as allCourses, M as MOCK_COURSES, B as BATCH_COURSES, c as WHATSAPP_NUMBER, W as WHATSAPP_LINK } from "./mock-DkOY7sHS.js";
import { A as ArrowLeft } from "./arrow-left-PtgXmc2C.js";
import { C as CircleCheckBig } from "./circle-check-big-D1xhz9bI.js";
import { C as Clock } from "./clock-USMx3tso.js";
import { C as CirclePlay } from "./circle-play-D7KGcvx5.js";
import { U as Users } from "./users-Bws3_Px2.js";
import { S as Star } from "./star-BG-dzhit.js";
import { S as Shield } from "./shield-GTigbCRV.js";
import { C as Calendar } from "./calendar-CbyFEwtw.js";
import { c as createLucideIcon } from "./createLucideIcon-CMLNKG8j.js";
import { B as BookOpen } from "./book-open-Cemyiik-.js";
import { C as ChevronUp } from "./chevron-up-DbhJSBRA.js";
import { C as ChevronDown } from "./chevron-down-D08dMRB4.js";
import { D as Download } from "./download-Ca3Ypgdv.js";
import { C as Copy } from "./copy-DP0cOSee.js";
import { X } from "./x-BWxp86Sn.js";
import { U as Upload } from "./upload-B3KtbesL.js";
import "./index-DCHnf1ki.js";
import "./index-BbqZuTX2.js";
import "./bell-BEgxKq_F.js";
import "./log-out-DO7yujd4.js";
import "./chevron-right-BPIGttBl.js";
import "./index-B7OTdhg-.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
];
const Layers = createLucideIcon("layers", __iconNode);
const ENROLLED_KEY = "lda_enrolled";
function getEnrolled() {
  try {
    return JSON.parse(localStorage.getItem(ENROLLED_KEY) ?? "[]");
  } catch {
    return [];
  }
}
function setEnrolledStorage(ids) {
  localStorage.setItem(ENROLLED_KEY, JSON.stringify(ids));
}
const SUBJECT_COLORS = {
  "GK/GS": "bg-green-500/10 text-green-700 border-green-300/30",
  Maths: "bg-blue-500/10 text-blue-700 border-blue-300/30",
  Reasoning: "bg-purple-500/10 text-purple-700 border-purple-300/30",
  English: "bg-orange-500/10 text-orange-700 border-orange-300/30",
  Science: "bg-teal-500/10 text-teal-700 border-teal-300/30",
  PYQ: "bg-rose-500/10 text-rose-700 border-rose-300/30",
  Test: "bg-yellow-500/10 text-yellow-700 border-yellow-300/30",
  Physical: "bg-primary/10 text-primary border-primary/20",
  SSB: "bg-indigo-500/10 text-indigo-700 border-indigo-300/30"
};
const DEFAULT_SYLLABUS = [
  {
    chapter: "General Knowledge & Current Affairs",
    subject: "GK/GS",
    lectures: 20
  },
  { chapter: "Indian History & Geography", subject: "GK/GS", lectures: 18 },
  {
    chapter: "Mathematics: Number System & Algebra",
    subject: "Maths",
    lectures: 25
  },
  {
    chapter: "Mathematics: Geometry & Mensuration",
    subject: "Maths",
    lectures: 20
  },
  {
    chapter: "Verbal & Non-Verbal Reasoning",
    subject: "Reasoning",
    lectures: 22
  },
  {
    chapter: "English Grammar & Comprehension",
    subject: "English",
    lectures: 18
  },
  { chapter: "Science: Physics & Chemistry", subject: "Science", lectures: 16 },
  { chapter: "Previous Year Question Papers", subject: "PYQ", lectures: 20 },
  {
    chapter: "Full Length Mock Tests + Analysis",
    subject: "Test",
    lectures: 15
  },
  {
    chapter: "Physical Preparation Strategy",
    subject: "Physical",
    lectures: 10
  }
];
const DEFAULT_FEATURES = [
  "HD video lectures",
  "Live + recorded classes",
  "PDF notes & study material",
  "Practice questions & mini tests",
  "Doubt resolution support",
  "Mobile & desktop access",
  "Progress tracking dashboard",
  "Certificate on completion"
];
function BatchAvailabilityTable({ batches }) {
  const [payingBatch, setPayingBatch] = reactExports.useState(null);
  if (batches.length === 0) return null;
  const statusConfig = {
    open: {
      label: "OPEN",
      cls: "bg-green-500/15 text-green-700 border-green-400/30"
    },
    full: {
      label: "FULL",
      cls: "bg-red-500/15 text-red-700 border-red-400/30"
    },
    closed: {
      label: "CLOSED",
      cls: "bg-muted text-muted-foreground border-border"
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-base p-4", "data-ocid": "batch-availability-section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-sm", children: "Batch Availability" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-normal ml-1", children: [
        "(",
        batches.length,
        " batch",
        batches.length !== 1 ? "es" : "",
        " available)"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: batches.map((batch, idx) => {
      const seatsLeft = batch.seatsTotal != null && batch.seatsFilled != null ? batch.seatsTotal - batch.seatsFilled : null;
      const pctFilled = batch.seatsTotal != null && batch.seatsFilled != null ? batch.seatsFilled / batch.seatsTotal * 100 : null;
      const pctLeft = pctFilled != null ? 100 - pctFilled : null;
      const barColor = pctLeft == null ? "bg-muted-foreground" : pctLeft > 50 ? "bg-green-500" : pctLeft > 20 ? "bg-yellow-500" : "bg-red-500";
      const almostFull = pctLeft != null && pctLeft <= 20 && pctLeft > 0;
      const status = batch.enrollmentStatus;
      const displayStatus = almostFull && status === "open" ? {
        label: "ALMOST FULL",
        cls: "bg-yellow-500/15 text-yellow-700 border-yellow-400/30"
      } : status ? statusConfig[status] : null;
      const isFull = status === "full";
      const isClosed = status === "closed";
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": `batch-row.item.${idx + 1}`,
          className: `rounded-xl border p-3 transition-all ${batch.isBestSeller ? "border-accent/50 bg-accent/5" : "border-border bg-card"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-wrap", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-sm text-foreground leading-tight", children: batch.batchName }),
                  batch.isBestSeller && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-0.5 text-[9px] font-bold bg-accent text-accent-foreground px-1.5 py-0.5 rounded-full", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-2.5 h-2.5 fill-current" }),
                    "Best Seller"
                  ] }),
                  displayStatus && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${displayStatus.cls}`,
                      children: displayStatus.label
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground mt-0.5 line-clamp-1", children: [
                  batch.instructor,
                  " · ",
                  batch.duration
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 text-right", children: batch.price === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-green-600 text-base", children: "FREE" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-foreground text-base", children: [
                  "₹",
                  batch.price
                ] }),
                batch.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground line-through block", children: [
                  "₹",
                  batch.originalPrice
                ] })
              ] }) })
            ] }),
            (batch.classTimings ?? batch.nextBatchDate) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5 mb-2", children: [
              batch.classTimings && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] font-semibold bg-primary/8 text-primary px-2 py-0.5 rounded-full border border-primary/20", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 shrink-0" }),
                batch.classTimings
              ] }),
              batch.nextBatchDate && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] font-semibold bg-accent/10 text-accent-foreground px-2 py-0.5 rounded-full border border-accent/20", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3 h-3 shrink-0" }),
                "Next: ",
                batch.nextBatchDate
              ] })
            ] }),
            batch.seatsTotal != null && batch.seatsFilled != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-[10px] mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3 h-3" }),
                  isFull ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-red-600", children: "Batch Full" }) : isClosed ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Enrollment Closed" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
                    seatsLeft,
                    " seat",
                    seatsLeft !== 1 ? "s" : "",
                    " left"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                  batch.seatsFilled,
                  "/",
                  batch.seatsTotal,
                  " filled"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 w-full bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `h-full rounded-full transition-all duration-300 ${barColor}`,
                  style: {
                    width: `${Math.min(100, batch.seatsFilled / batch.seatsTotal * 100)}%`
                  }
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-2", children: [
              isFull || isClosed ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  className: "flex-1 h-8 text-xs",
                  disabled: true,
                  "data-ocid": `batch-enroll-btn.${idx + 1}`,
                  children: isFull ? "Batch Full" : "Enrollment Closed"
                }
              ) : batch.price === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  className: "flex-1 h-8 text-xs font-bold bg-green-600 hover:bg-green-700 text-white",
                  "data-ocid": `batch-enroll-btn.${idx + 1}`,
                  children: "Enroll Free"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  className: `flex-1 h-8 text-xs font-bold ${batch.isBestSeller ? "bg-accent text-accent-foreground hover:bg-accent/90" : "bg-primary text-primary-foreground hover:bg-primary/90"}`,
                  onClick: () => setPayingBatch(batch),
                  "data-ocid": `batch-enroll-btn.${idx + 1}`,
                  children: [
                    "Enroll — ₹",
                    batch.price
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  className: "h-8 px-3 text-xs shrink-0",
                  onClick: () => window.open(batch.demoUrl ?? "#", "_blank"),
                  "data-ocid": `batch-demo-btn.${idx + 1}`,
                  children: "Demo"
                }
              )
            ] })
          ]
        },
        batch.id
      );
    }) }),
    payingBatch && /* @__PURE__ */ jsxRuntimeExports.jsx(
      BatchEnrollModal,
      {
        batch: payingBatch,
        onClose: () => setPayingBatch(null)
      }
    )
  ] });
}
function BatchEnrollModal({
  batch,
  onClose
}) {
  const UPI = "mahendra81.mk-1@okaxis";
  const [copied, setCopied] = reactExports.useState(false);
  const [screenshot, setScreenshot] = reactExports.useState(null);
  const [submitted, setSubmitted] = reactExports.useState(false);
  const fileRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  const copyUpi = () => {
    void navigator.clipboard.writeText(UPI);
    setCopied(true);
    setTimeout(() => setCopied(false), 2e3);
  };
  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(onClose, 3e3);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "dialog",
    {
      open: true,
      className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/70 backdrop-blur-sm m-0 max-w-none w-full h-full border-0 bg-transparent",
      onClick: (e) => e.target === e.currentTarget && onClose(),
      onKeyDown: (e) => e.key === "Escape" && onClose(),
      "aria-label": "Enroll in batch",
      "data-ocid": "batch-enroll-modal",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-sm", children: "Enroll in Batch" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground truncate", children: batch.batchName })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              className: "p-1.5 rounded-lg hover:bg-muted shrink-0",
              "aria-label": "Close",
              "data-ocid": "batch-modal-close",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4 text-muted-foreground" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", children: submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-4 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-10 h-10 text-green-500 mx-auto" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground", children: "Payment Submitted!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Batch access within 24 hours. WhatsApp:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold", children: "7049023083" })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-primary/8 border border-primary/20 rounded-xl px-4 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Amount" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-xl text-primary", children: [
              "₹",
              batch.price
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-muted border border-border rounded-xl px-3 py-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "flex-1 font-mono font-bold text-xs text-foreground truncate", children: UPI }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: copyUpi,
                className: `text-xs font-bold flex items-center gap-1 px-2 py-1 rounded-lg transition-colors ${copied ? "bg-green-100 text-green-700" : "bg-primary/10 text-primary hover:bg-primary/20"}`,
                "data-ocid": "batch-copy-upi",
                children: copied ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3 h-3" }),
                  "Copied"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3 h-3" }),
                  "Copy"
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                var _a;
                return (_a = fileRef.current) == null ? void 0 : _a.click();
              },
              className: `w-full border-2 border-dashed rounded-xl px-4 py-4 flex flex-col items-center gap-1.5 transition-colors ${screenshot ? "border-green-400 bg-green-50" : "border-border bg-background hover:border-primary/40"}`,
              "data-ocid": "batch-screenshot-upload",
              children: screenshot ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-5 h-5 text-green-600" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-green-700 truncate max-w-full", children: screenshot.name })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-5 h-5 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Upload payment screenshot" })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: fileRef,
              type: "file",
              accept: "image/*",
              className: "hidden",
              onChange: (e) => {
                var _a;
                return setScreenshot(((_a = e.target.files) == null ? void 0 : _a[0]) ?? null);
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "w-full h-10 font-bold text-sm",
              onClick: handleSubmit,
              disabled: !screenshot,
              "data-ocid": "batch-submit-payment",
              children: "Submit Payment"
            }
          )
        ] }) })
      ] })
    }
  );
}
function PaymentModal({ course, onClose, onSuccess }) {
  const [screenshot, setScreenshot] = reactExports.useState(null);
  const [submitted, setSubmitted] = reactExports.useState(false);
  const [copied, setCopied] = reactExports.useState(false);
  const [dragging, setDragging] = reactExports.useState(false);
  const fileInputRef = reactExports.useRef(null);
  const UPI_ID = "mahendra81.mk-1@okaxis";
  const handleCopy = () => {
    void navigator.clipboard.writeText(UPI_ID).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    });
  };
  const handleFile = (file) => {
    if (file.type.startsWith("image/")) setScreenshot(file);
  };
  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };
  const handleSubmit = () => {
    if (!screenshot) return;
    const current = getEnrolled();
    if (!current.includes(course.id)) {
      setEnrolledStorage([...current, course.id]);
    }
    setSubmitted(true);
    setTimeout(() => {
      onSuccess();
      onClose();
    }, 4e3);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4",
      "data-ocid": "payment-modal",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl shadow-xl w-full max-w-md relative overflow-y-auto max-h-[90vh]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-base leading-tight", children: "Complete Payment" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 line-clamp-1", children: course.title })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              className: "p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-smooth",
              "aria-label": "Close payment modal",
              "data-ocid": "close-payment-modal",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-5 space-y-5", children: submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-6 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-green-500/10 border-2 border-green-500/30 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-7 h-7 text-green-600" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-lg", children: "Payment Submitted!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
              "Our team will verify your payment and unlock the course within",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "2–4 hours." })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/5 border border-primary/20 rounded-xl p-3 text-xs text-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-primary mb-1", children: "📱 Need help?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              "Contact us on WhatsApp:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: WHATSAPP_LINK,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "font-bold text-primary hover:underline",
                  children: WHATSAPP_NUMBER
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Closing automatically…" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/5 border border-primary/20 rounded-xl px-4 py-3 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Amount to Pay" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-foreground text-2xl", children: [
              "₹",
              course.price
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "How to Pay" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "space-y-1.5 text-sm text-foreground", children: [
              "Open Google Pay / PhonePe / Paytm / BHIM",
              `Send ₹${course.price} to the UPI ID below`,
              "Upload your payment screenshot",
              "Click Submit — course unlocks in 2-4 hrs"
            ].map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 rounded-full bg-primary/10 text-primary text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5", children: i + 1 }),
              step
            ] }, step)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-2 border-dashed border-primary/40 rounded-xl bg-primary/5 flex flex-col items-center justify-center py-4 px-4 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: "/assets/images/upi-qr.jpg",
                alt: "Scan & Pay - UPI QR Code",
                className: "w-44 h-44 object-contain rounded-lg mb-2"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold text-foreground mt-1", children: "Scan & Pay — Google Pay / PhonePe / Paytm / BHIM" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-primary mt-0.5 break-all", children: UPI_ID })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "UPI ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-muted border border-border rounded-xl px-3 py-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "flex-1 font-mono font-bold text-sm text-foreground tracking-wide", children: UPI_ID }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: handleCopy,
                  className: "flex items-center gap-1 text-xs text-primary hover:text-primary/80 font-semibold transition-smooth shrink-0",
                  "data-ocid": "copy-upi-btn",
                  children: copied ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3.5 h-3.5" }),
                    "Copied!"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5" }),
                    "Copy"
                  ] })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Upload Payment Screenshot" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: `w-full border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-smooth ${dragging ? "border-primary bg-primary/5" : screenshot ? "border-green-400 bg-green-500/5" : "border-border hover:border-primary/40 bg-muted/30"}`,
                onDragOver: (e) => {
                  e.preventDefault();
                  setDragging(true);
                },
                onDragLeave: () => setDragging(false),
                onDrop: handleDrop,
                onClick: () => {
                  var _a;
                  return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                },
                "data-ocid": "screenshot-upload-area",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      ref: fileInputRef,
                      type: "file",
                      accept: "image/*",
                      className: "hidden",
                      onChange: (e) => {
                        var _a;
                        const f = (_a = e.target.files) == null ? void 0 : _a[0];
                        if (f) handleFile(f);
                      },
                      "data-ocid": "screenshot-file-input"
                    }
                  ),
                  screenshot ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-7 h-7 text-green-500 mx-auto" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-green-700", children: screenshot.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Click to change" })
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-7 h-7 text-muted-foreground mx-auto" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground font-medium", children: "Drag & drop or click to upload" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "PNG, JPG or JPEG screenshot" })
                  ] })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: "w-full btn-primary font-bold h-11 text-sm",
              disabled: !screenshot,
              onClick: handleSubmit,
              "data-ocid": "submit-payment-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4 mr-2" }),
                "Submit Payment"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground text-center", children: "Your course will be unlocked automatically after verification." })
        ] }) })
      ] })
    }
  );
}
function CourseDetail() {
  const { courseId } = useParams({ from: "/courses/$courseId" });
  const allFlat = Object.values(allCourses).flat();
  const course = allFlat.find((c) => c.id === courseId) ?? MOCK_COURSES.find((c) => c.id === courseId) ?? allFlat[0];
  const [isEnrolled, setIsEnrolled] = reactExports.useState(false);
  const [showModal, setShowModal] = reactExports.useState(false);
  const [enrollSuccess, setEnrollSuccess] = reactExports.useState(false);
  const [syllabusExpanded, setSyllabusExpanded] = reactExports.useState(false);
  reactExports.useEffect(() => {
    setIsEnrolled(getEnrolled().includes(course.id));
  }, [course.id]);
  const handleEnroll = reactExports.useCallback(() => {
    if (course.isFree) {
      const current = getEnrolled();
      if (!current.includes(course.id)) {
        setEnrolledStorage([...current, course.id]);
      }
      setIsEnrolled(true);
      setEnrollSuccess(true);
      setTimeout(() => setEnrollSuccess(false), 4e3);
    } else {
      setShowModal(true);
    }
  }, [course.id, course.isFree]);
  const handlePaymentSuccess = reactExports.useCallback(() => {
    setIsEnrolled(true);
    setEnrollSuccess(true);
    setTimeout(() => setEnrollSuccess(false), 5e3);
  }, []);
  const batchStartDate = /* @__PURE__ */ new Date();
  batchStartDate.setDate(batchStartDate.getDate() + 7);
  const formattedStart = batchStartDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
  const UPI_ID = "mahendra81.mk-1@okaxis";
  const syllabus = course.syllabus ?? DEFAULT_SYLLABUS;
  const features = course.features ?? DEFAULT_FEATURES.map(
    (f, i) => i === 0 ? `${course.totalLectures} ${f}` : f
  );
  const visibleSyllabus = syllabusExpanded ? syllabus : syllabus.slice(0, 6);
  const relatedBatches = BATCH_COURSES.flatMap(
    (bc) => bc.batches.filter(
      (b) => b.courseId === course.id || b.courseName.toLowerCase().includes(course.subCategory.toLowerCase()) || course.title.toLowerCase().includes(bc.name.toLowerCase().split(" ")[0])
    )
  ).slice(0, 4);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    showModal && /* @__PURE__ */ jsxRuntimeExports.jsx(
      PaymentModal,
      {
        course,
        onClose: () => setShowModal(false),
        onSuccess: handlePaymentSuccess
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/courses",
          className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4 transition-smooth",
          "data-ocid": "back-to-courses",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
            "Back to Courses"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl overflow-hidden border border-border mb-5 relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: course.thumbnail,
            alt: course.title,
            className: "w-full h-48 sm:h-64 object-cover"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" }),
        course.isPremium && !course.isFree && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3 flex items-center gap-1 bg-accent/90 text-accent-foreground text-[11px] font-bold px-2.5 py-1 rounded-full shadow-lg", children: "⭐ PREMIUM" }),
        course.isFree && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3 bg-green-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-lg", children: "FREE COURSE" }),
        isEnrolled && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-3 left-3 flex items-center gap-1 bg-green-600/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-lg", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3.5 h-3.5" }),
          "ENROLLED"
        ] }),
        course.badge && !isEnrolled && !course.isFree && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-lg ${course.badge === "Best Seller" ? "bg-accent text-accent-foreground" : course.badge === "Hot" ? "bg-red-500 text-white" : "bg-blue-500 text-white"}`,
            children: course.badge
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-0 left-0 right-0 p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-2 bg-primary/80 text-primary-foreground border-0 text-[10px] uppercase tracking-wide", children: course.subCategory }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-white text-xl sm:text-2xl leading-tight drop-shadow-lg", children: course.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-sm mt-1", children: course.subtitle })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-3 gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-base p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: [
            {
              icon: Clock,
              label: "Duration",
              value: course.duration ?? `${course.durationHours}h total`
            },
            {
              icon: CirclePlay,
              label: "Lectures",
              value: `${course.totalLectures} videos`
            },
            {
              icon: Users,
              label: "Students",
              value: course.students ?? `${(course.enrolledCount / 1e3).toFixed(1)}k enrolled`
            },
            {
              icon: Star,
              label: "Rating",
              value: `${course.rating} / 5.0`
            }
          ].map(({ icon: Icon, label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-1.5 bg-primary/10 rounded-md shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wide", children: label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground mt-0.5", children: value })
            ] })
          ] }, label)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-base p-4 bg-primary/5 border-primary/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-sm", children: "Batch Information" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Start Date" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground", children: formattedStart })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Teacher" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground", children: course.instructor })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Mode" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground", children: "Live + Recorded" })
                ] })
              ] })
            ] })
          ] }),
          course.description && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-base p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-sm", children: "About This Course" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: course.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-base p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-sm", children: "What You'll Get" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2", children: features.map((feat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "li",
              {
                className: "flex items-start gap-2 text-sm text-foreground",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5" }),
                  feat
                ]
              },
              feat
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-base p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "w-4 h-4 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-foreground text-sm", children: [
                "Course Syllabus",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-xs font-normal text-muted-foreground", children: [
                  "(",
                  syllabus.length,
                  " chapters ·",
                  " ",
                  syllabus.reduce((s, c) => s + c.lectures, 0),
                  " lectures)"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: visibleSyllabus.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between py-2 border-b border-border last:border-0 gap-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-mono text-muted-foreground w-5 shrink-0 text-right", children: String(idx + 1).padStart(2, "0") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground truncate", children: item.chapter })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `text-[10px] px-1.5 py-0.5 rounded border ${SUBJECT_COLORS[item.subject] ?? "bg-muted text-muted-foreground"}`,
                        children: item.subject
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground w-16 text-right", children: [
                      item.lectures,
                      " lectures"
                    ] })
                  ] })
                ]
              },
              item.chapter
            )) }),
            syllabus.length > 6 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setSyllabusExpanded((v) => !v),
                className: "mt-2 flex items-center gap-1 text-xs text-primary hover:underline font-semibold",
                "data-ocid": "syllabus-toggle",
                children: syllabusExpanded ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3.5 h-3.5" }),
                  " Show Less"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3.5 h-3.5" }),
                  " Show All",
                  " ",
                  syllabus.length,
                  " Chapters"
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(BatchAvailabilityTable, { batches: relatedBatches }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-base p-4 bg-muted/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-sm", children: "Study Material" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/notes",
                  className: "text-xs text-primary hover:underline",
                  children: "View all notes →"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2", children: [
              "Maths Formula Sheet",
              "Reasoning Quick Tricks",
              "GK/GS Annual Summary",
              "English Grammar Guide"
            ].map((note) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between bg-card border border-border rounded-lg px-3 py-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-foreground font-medium truncate", children: note }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "outline",
                      size: "sm",
                      className: "h-6 text-[10px] px-2 ml-2 shrink-0",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3 h-3 mr-1" }),
                        "PDF"
                      ]
                    }
                  )
                ]
              },
              note
            )) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-base p-4 space-y-4 sticky top-28", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center pb-3 border-b border-border", children: course.isFree ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-green-600 text-4xl", children: "FREE" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "No payment required" })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-foreground text-4xl", children: [
              "₹",
              course.price
            ] }),
            course.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground line-through text-lg ml-2", children: [
              "₹",
              course.originalPrice
            ] }),
            course.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-green-600 text-sm font-bold mt-0.5", children: [
              Math.round(
                (course.originalPrice - course.price) / course.originalPrice * 100
              ),
              "% OFF"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-1", children: "One-time payment · Lifetime access" })
          ] }) }),
          isEnrolled ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            enrollSuccess && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-green-500/10 text-green-700 border border-green-300/30 rounded-lg p-2 text-xs font-medium", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3.5 h-3.5 shrink-0" }),
              course.isFree ? "Enrollment confirmed! Start learning." : "Payment submitted! Unlocking your course."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 text-green-600 font-semibold text-sm py-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4" }),
              "You are enrolled!"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                className: "w-full btn-outline text-sm",
                "data-ocid": "go-to-course-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlay, { className: "w-4 h-4 mr-2" }),
                  "Continue Learning"
                ]
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "w-full btn-primary font-bold text-sm h-10",
                onClick: handleEnroll,
                "data-ocid": "enroll-now-btn",
                children: course.isFree ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlay, { className: "w-4 h-4 mr-2" }),
                  "Start Free Course"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  "Enroll Now — ₹",
                  course.price
                ] })
              }
            ),
            course.hasFreeDemo && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                className: "w-full btn-outline text-sm",
                "data-ocid": "demo-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlay, { className: "w-4 h-4 mr-2" }),
                  "Watch Free Demo"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-3 space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground uppercase tracking-wide font-semibold", children: "Instructor" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-sm shrink-0", children: course.instructor.charAt(0) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground leading-tight", children: course.instructor }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Defence Educator" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1 pt-0.5", children: course.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-[10px] px-1.5 py-0.5 bg-muted rounded text-muted-foreground border border-border",
                children: tag
              },
              tag
            )) })
          ] }),
          !course.isFree && !isEnrolled && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-3 space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-medium text-center", children: "Pay via UPI after clicking Enroll" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-muted rounded-lg px-2.5 py-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "flex-1 font-mono text-xs font-bold text-foreground truncate", children: UPI_ID }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    void navigator.clipboard.writeText(UPI_ID);
                  },
                  className: "text-primary",
                  "aria-label": "Copy UPI ID",
                  "data-ocid": "sidebar-copy-upi",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5" })
                }
              )
            ] })
          ] })
        ] }) })
      ] })
    ] })
  ] });
}
export {
  CourseDetail as default
};
