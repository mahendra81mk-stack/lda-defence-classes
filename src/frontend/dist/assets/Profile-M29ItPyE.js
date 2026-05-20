import { r as reactExports, j as jsxRuntimeExports } from "./index-D6SaW0W4.js";
import { L as Layout, M as MessageCircle } from "./Layout-BnHikjL_.js";
import { B as Badge } from "./badge-CtSi_8T9.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-HHlAP3Wh.js";
import { c as WHATSAPP_NUMBER, W as WHATSAPP_LINK, M as MOCK_COURSES, U as UPI_ID } from "./mock-DkOY7sHS.js";
import { u as ue } from "./index-XdKXWg6c.js";
import { T as Target } from "./target-pvvGEndm.js";
import { S as Star } from "./star-BG-dzhit.js";
import { T as Trophy } from "./trophy-BuRSeeKl.js";
import { B as BookOpen } from "./book-open-Cemyiik-.js";
import { c as createLucideIcon } from "./createLucideIcon-CMLNKG8j.js";
import { C as CircleCheckBig } from "./circle-check-big-D1xhz9bI.js";
import { B as Bell } from "./bell-BEgxKq_F.js";
import { C as ChevronRight } from "./chevron-right-BPIGttBl.js";
import { C as Crown } from "./crown-BjhbUeGB.js";
import { X } from "./x-BWxp86Sn.js";
import { U as Upload } from "./upload-B3KtbesL.js";
import { S as ShieldCheck } from "./shield-check-Cdj6bDBw.js";
import { P as Phone } from "./phone-BPRIT6x2.js";
import "./index-DCHnf1ki.js";
import "./index-BbqZuTX2.js";
import "./log-out-DO7yujd4.js";
import "./shield-GTigbCRV.js";
import "./index-B7OTdhg-.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
  ["path", { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2", key: "4jdomd" }],
  ["path", { d: "M16 4h2a2 2 0 0 1 2 2v4", key: "3hqy98" }],
  ["path", { d: "M21 14H11", key: "1bme5i" }],
  ["path", { d: "m15 10-4 4 4 4", key: "5dvupr" }]
];
const ClipboardCopy = createLucideIcon("clipboard-copy", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { x: "3", y: "8", width: "18", height: "4", rx: "1", key: "bkv52" }],
  ["path", { d: "M12 8v13", key: "1c76mn" }],
  ["path", { d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7", key: "6wjy6b" }],
  [
    "path",
    {
      d: "M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5",
      key: "1ihvrl"
    }
  ]
];
const Gift = createLucideIcon("gift", __iconNode);
const ENROLLED_COURSES = MOCK_COURSES.slice(0, 3);
const PREMIUM_COURSES = MOCK_COURSES.filter(
  (c) => c.isPremium && !c.isFree
).slice(0, 6);
const STATS = [
  { label: "Tests Taken", value: "12", icon: Target, color: "text-primary" },
  { label: "Avg Score", value: "68%", icon: Star, color: "text-accent" },
  { label: "Best Rank", value: "#3", icon: Trophy, color: "text-yellow-500" },
  {
    label: "Courses Enrolled",
    value: "3",
    icon: BookOpen,
    color: "text-primary"
  }
];
const NOTIFICATIONS = [
  {
    text: "Army Agniveer 2026 recruitment rally starts May 15",
    time: "2h ago",
    dot: "bg-primary"
  },
  {
    text: "Your SSC GD mock test result is ready — Score: 72/100",
    time: "1d ago",
    dot: "bg-accent"
  },
  {
    text: "New notes uploaded: Maths Formula Sheet (PDF)",
    time: "2d ago",
    dot: "bg-blue-500"
  },
  {
    text: "NDA Paper I Solution PDF now available for download",
    time: "3d ago",
    dot: "bg-yellow-500"
  }
];
const PRICE_LABEL = {
  99: "Starter",
  199: "Popular",
  499: "Premium",
  799: "Advanced",
  999: "Master"
};
function UPIModal({ course, onClose }) {
  const [copied, setCopied] = reactExports.useState(false);
  const [screenshot, setScreenshot] = reactExports.useState(null);
  const [previewUrl, setPreviewUrl] = reactExports.useState(null);
  const [submitted, setSubmitted] = reactExports.useState(false);
  const [dragging, setDragging] = reactExports.useState(false);
  const fileRef = reactExports.useRef(null);
  const handleCopy = () => {
    navigator.clipboard.writeText(UPI_ID);
    setCopied(true);
    ue.success("UPI ID copied!");
    setTimeout(() => setCopied(false), 2500);
  };
  const handleFile = (file) => {
    setScreenshot(file);
    setPreviewUrl(URL.createObjectURL(file));
  };
  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file == null ? void 0 : file.type.startsWith("image/")) handleFile(file);
  };
  const handleSubmit = () => {
    if (!screenshot) {
      ue.error("Please upload your payment screenshot");
      return;
    }
    setSubmitted(true);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: true, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md w-full p-0 overflow-hidden rounded-xl border-border", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary px-5 py-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { className: "space-y-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "text-primary-foreground font-display font-bold text-lg", children: "Pay via UPI" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/70 text-xs mt-0.5 font-body", children: course.title })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-1 rounded-full hover:bg-primary-foreground/10 transition-smooth text-primary-foreground/80",
          "aria-label": "Close",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-4 space-y-4 max-h-[80vh] overflow-y-auto", children: !submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Amount to Pay" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-2xl font-display font-bold text-destructive", children: [
          "₹",
          course.price
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-2 border-dashed border-primary/40 rounded-xl bg-primary/5 flex flex-col items-center justify-center py-4 px-4 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: "/assets/images/upi-qr.jpg",
            alt: "Scan & Pay - UPI QR Code",
            className: "w-40 h-40 object-contain rounded-lg mb-2"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold text-foreground mt-1", children: "Scan & Pay — Google Pay / PhonePe / Paytm / BHIM" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-primary mt-0.5 break-all", children: UPI_ID })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 border border-border rounded-lg p-3 flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-semibold uppercase tracking-wide", children: "UPI ID" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm font-bold text-foreground", children: UPI_ID })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: handleCopy,
            className: `flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-smooth border ${copied ? "border-green-500 text-green-600 bg-green-50" : "border-primary text-primary hover:bg-primary/10"}`,
            "data-ocid": "copy-upi-btn",
            "aria-label": "Copy UPI ID",
            children: [
              copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardCopy, { className: "w-3.5 h-3.5" }),
              copied ? "Copied!" : "Copy"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "space-y-2 list-none", children: [
        ["1", "Open Google Pay / PhonePe / Paytm"],
        ["2", `Send ₹${course.price} to the UPI ID above`],
        ["3", "Take a screenshot of payment success"],
        ["4", "Upload screenshot below & submit"]
      ].map(([num, step]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "li",
        {
          className: "flex items-start gap-2.5 text-sm text-foreground",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5", children: num }),
            step
          ]
        },
        num
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground mb-1.5", children: "Upload Payment Screenshot *" }),
        previewUrl ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-lg overflow-hidden border border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: previewUrl,
              alt: "Payment screenshot",
              className: "w-full max-h-40 object-contain bg-muted/30"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setScreenshot(null);
                setPreviewUrl(null);
              },
              className: "absolute top-2 right-2 w-6 h-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center",
              "aria-label": "Remove screenshot",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" })
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "label",
          {
            onDragOver: (e) => {
              e.preventDefault();
              setDragging(true);
            },
            onDragLeave: () => setDragging(false),
            onDrop: handleDrop,
            className: `w-full border-2 border-dashed rounded-lg p-5 text-center cursor-pointer transition-smooth block ${dragging ? "border-primary bg-primary/10" : "border-border hover:border-primary/50 hover:bg-muted/40"}`,
            "aria-label": "Upload payment screenshot",
            "data-ocid": "screenshot-upload-area",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-6 h-6 mx-auto text-muted-foreground mb-1.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                "Drag & drop or",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold", children: "browse" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mt-0.5", children: "PNG, JPG up to 5MB" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: fileRef,
                  type: "file",
                  accept: "image/*",
                  className: "hidden",
                  onChange: (e) => {
                    var _a;
                    const f = (_a = e.target.files) == null ? void 0 : _a[0];
                    if (f) handleFile(f);
                  },
                  "data-ocid": "payment-screenshot-input"
                }
              )
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          className: "w-full btn-primary h-11 text-sm font-bold",
          onClick: handleSubmit,
          "data-ocid": "submit-payment-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4 mr-2" }),
            "Submit for Verification"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground text-center", children: "Payment submitted? Contact admin or upload screenshot above." })
    ] }) : (
      /* ── Success state ── */
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center text-center space-y-4 py-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-green-100 border-2 border-green-400 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-9 h-9 text-green-500" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg text-foreground", children: "Screenshot Submitted!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1 max-w-xs mx-auto leading-relaxed", children: [
            "Payment screenshot submitted! Course will be unlocked within",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "24 hours" }),
            ". For instant unlock contact admin."
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-2 w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: WHATSAPP_LINK,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-md text-white font-semibold text-sm hover:opacity-90 transition-smooth",
              style: { background: "#25D366" },
              "data-ocid": "whatsapp-admin-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
                "WhatsApp Admin"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: `tel:+91${WHATSAPP_NUMBER}`,
              className: "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-md border border-primary text-primary font-semibold text-sm hover:bg-primary/10 transition-smooth",
              "data-ocid": "call-admin-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4" }),
                "Call Admin"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            className: "text-xs",
            onClick: () => {
              setSubmitted(false);
              setScreenshot(null);
              setPreviewUrl(null);
            },
            children: "Submit Another Payment"
          }
        )
      ] })
    ) })
  ] }) });
}
function Profile() {
  const [activeTab, setActiveTab] = reactExports.useState("overview");
  const [payModalCourse, setPayModalCourse] = reactExports.useState(null);
  const [trialUnlocked, setTrialUnlocked] = reactExports.useState(false);
  const handleFreeTrial = () => {
    setTrialUnlocked(true);
    ue.success(
      "🎉 Free trial unlocked! Army GD Complete Batch is now active for 7 days."
    );
  };
  const TABS = [
    { id: "overview", label: "Overview" },
    { id: "courses", label: "My Courses" },
    { id: "premium", label: "Premium" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 py-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "w-16 h-16 rounded-full bg-primary flex items-center justify-center shrink-0 ring-4 ring-primary/20 shadow-md",
          "aria-label": "User avatar",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground font-display font-bold text-xl", children: "LDA" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground leading-tight", children: "Demo Student" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "@demo123" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 mt-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/10 text-primary border border-primary/20 text-[10px] px-2", children: "Free Plan" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-accent/20 text-accent-foreground border border-accent/30 text-[10px] px-2", children: "Defence Aspirant" })
        ] })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "bg-primary/5 border-b border-border",
        "data-ocid": "profile-stats",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: STATS.map(({ label, value, icon: Icon, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center text-center py-1",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-4 h-4 mb-1 ${color}` }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: `font-display font-bold text-lg leading-tight ${color}`,
                  children: value
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground leading-tight mt-0.5", children: label })
            ]
          },
          label
        )) }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border sticky top-0 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0", role: "tablist", children: TABS.map(({ id, label }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": activeTab === id,
        onClick: () => setActiveTab(id),
        className: `flex-1 py-3 text-sm font-semibold border-b-2 transition-smooth text-center ${activeTab === id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`,
        "data-ocid": `profile-tab-${id}`,
        children: label
      },
      id
    )) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 py-4 pb-24", children: [
      activeTab === "overview" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "w-4 h-4 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-sm text-foreground", children: "Free Trial Available" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Try 1 course free for 7 days — no payment needed" })
          ] }),
          !trialUnlocked ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              size: "sm",
              className: "btn-primary h-9 text-xs font-bold whitespace-nowrap shrink-0",
              onClick: handleFreeTrial,
              "data-ocid": "free-trial-btn",
              children: "Unlock Free Trial"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-green-600 text-xs font-semibold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4" }),
            "Trial Active!"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-base p-4 space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-foreground flex items-center gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-4 h-4 text-primary" }),
            "Notifications",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-[10px] bg-destructive text-destructive-foreground rounded-full px-2 py-0.5 font-bold", children: NOTIFICATIONS.length })
          ] }),
          NOTIFICATIONS.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-start gap-3 py-2.5 border-b border-border last:border-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `w-2 h-2 rounded-full shrink-0 mt-1.5 ${n.dot}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-snug", children: n.text }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: n.time })
                ] })
              ]
            },
            n.text
          ))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: [
          { label: "My Test Results", icon: Target, href: "/results" },
          { label: "Download Notes", icon: BookOpen, href: "/notes" }
        ].map(({ label, icon: Icon, href }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "a",
          {
            href,
            className: "card-base p-3.5 flex items-center gap-3 hover:border-primary/40",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground ml-auto" })
            ]
          },
          label
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-xl border border-border bg-card p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4",
            "data-ocid": "whatsapp-support-card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-11 h-11 rounded-full flex items-center justify-center shrink-0",
                  style: { background: "#25D366" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5 text-white" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground leading-tight", children: "Doubt Support on WhatsApp" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Ask faculty doubts, payment help & course queries" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-foreground mt-1", children: [
                  "+91 ",
                  WHATSAPP_NUMBER
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: WHATSAPP_LINK,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-white transition-smooth hover:opacity-90 shrink-0",
                  style: { background: "#25D366" },
                  "data-ocid": "overview-whatsapp-btn",
                  "aria-label": "Chat on WhatsApp",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
                    "Chat Now"
                  ]
                }
              )
            ]
          }
        )
      ] }),
      activeTab === "courses" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-ocid": "profile-courses", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-foreground flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 text-primary" }),
          "Enrolled Courses",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-xs text-muted-foreground", children: "3 courses" })
        ] }),
        ENROLLED_COURSES.map((course, idx) => {
          const progress = [35, 60, 18][idx];
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-base p-3.5 flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: course.thumbnail,
                alt: course.title,
                className: "w-20 h-14 rounded-md object-cover shrink-0 bg-muted",
                loading: "lazy"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground line-clamp-2 leading-snug", children: course.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-[9px] bg-primary/10 text-primary border-primary/20 shrink-0", children: course.subCategory })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: course.instructor }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[10px] text-muted-foreground mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Progress" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    progress,
                    "% complete"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-full bg-primary rounded-full transition-all duration-500",
                    style: { width: `${progress}%` }
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  size: "sm",
                  className: "btn-primary h-7 text-[11px] mt-2",
                  "data-ocid": `continue-course-${course.id}`,
                  children: [
                    "Continue",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3 ml-0.5" })
                  ]
                }
              )
            ] })
          ] }, course.id);
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-base border-dashed p-4 text-center space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-6 h-6 mx-auto text-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Want more courses?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Unlock premium courses via UPI payment" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              size: "sm",
              className: "btn-primary h-8 text-xs",
              onClick: () => setActiveTab("premium"),
              "data-ocid": "go-premium-cta",
              children: "View Premium Courses"
            }
          )
        ] })
      ] }),
      activeTab === "premium" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "profile-premium", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-5 h-5 text-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "Unlock Premium Courses" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground -mt-2", children: "Pay via UPI and get instant access to India's top defence exam preparation content." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: PREMIUM_COURSES.map((course) => {
          const tier = PRICE_LABEL[course.price] ?? "Premium";
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "card-base p-3.5 flex gap-3 items-start",
              "data-ocid": `premium-course-${course.id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: course.thumbnail,
                    alt: course.title,
                    className: "w-20 h-14 rounded-md object-cover shrink-0 bg-muted",
                    loading: "lazy"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-1 mb-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground line-clamp-2 leading-snug", children: course.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-premium shrink-0", children: tier })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: course.instructor }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-2 gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-destructive text-base", children: [
                        "₹",
                        course.price
                      ] }),
                      course.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted-foreground line-through ml-1", children: [
                        "₹",
                        course.originalPrice
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "button",
                        size: "sm",
                        className: "btn-primary h-8 text-xs font-bold px-3 shrink-0",
                        onClick: () => setPayModalCourse(course),
                        "data-ocid": `pay-upi-btn-${course.id}`,
                        children: "Pay via UPI"
                      }
                    )
                  ] })
                ] })
              ]
            },
            course.id
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/5 border border-primary/20 rounded-xl p-4 text-center space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "w-8 h-8 mx-auto text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground", children: "Not sure? Try Free First" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground max-w-xs mx-auto", children: "Get 7-day free access to Army GD Complete Batch — no payment required" }),
          !trialUnlocked ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              className: "btn-primary h-10 text-sm font-bold",
              onClick: handleFreeTrial,
              "data-ocid": "free-trial-premium-btn",
              children: "Try 1 Course Free for 7 Days"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 text-green-600 font-semibold text-sm bg-green-50 px-4 py-2 rounded-lg border border-green-200", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4" }),
            "Free trial is active!"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-lg p-3 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground", children: [
            "After payment, upload screenshot for verification. Course unlocked within",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "24 hours" }),
            "."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: "For instant unlock contact admin on WhatsApp or call." })
        ] })
      ] })
    ] }),
    payModalCourse && /* @__PURE__ */ jsxRuntimeExports.jsx(
      UPIModal,
      {
        course: payModalCourse,
        onClose: () => setPayModalCourse(null)
      }
    )
  ] });
}
export {
  Profile as default
};
