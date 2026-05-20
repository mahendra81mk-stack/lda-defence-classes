import { a as useAuth, u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-D6SaW0W4.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { L as LoaderCircle } from "./loader-circle-CdFP-jMu.js";
import { A as ArrowLeft } from "./arrow-left-PtgXmc2C.js";
import { S as ShieldCheck } from "./shield-check-Cdj6bDBw.js";
import { S as Shield } from "./shield-GTigbCRV.js";
import { S as Star } from "./star-BG-dzhit.js";
import { c as createLucideIcon } from "./createLucideIcon-CMLNKG8j.js";
import "./index-B7OTdhg-.js";
import "./index-BbqZuTX2.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m10 17 5-5-5-5", key: "1bsop3" }],
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }]
];
const LogIn = createLucideIcon("log-in", __iconNode);
function TeacherLogin() {
  const { isTeacher, isLoading, principal, login } = useAuth();
  const navigate = useNavigate();
  const [isLoggingIn, setIsLoggingIn] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const [showSuccess, setShowSuccess] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!isLoading && isTeacher) {
      setShowSuccess(true);
      const t = setTimeout(() => navigate({ to: "/teacher-dashboard" }), 1200);
      return () => clearTimeout(t);
    }
  }, [isTeacher, isLoading, navigate]);
  async function handleLogin() {
    setError(null);
    setIsLoggingIn(true);
    try {
      await login();
    } catch {
      setError("Login failed. Dobara try karein.");
    } finally {
      setIsLoggingIn(false);
    }
  }
  const principalShort = principal ? `${principal.toString().slice(0, 10)}...` : null;
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-8 h-8 text-accent animate-spin" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col items-center justify-center bg-background px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-w-sm mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "a",
      {
        href: "/",
        className: "inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors",
        "data-ocid": "teacher_login.back_home_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-3.5 h-3.5" }),
          "Wapas Home"
        ]
      }
    ) }),
    showSuccess && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "w-full max-w-sm mb-3 flex items-center gap-2 bg-emerald-900/30 border border-emerald-700/40 rounded-xl px-4 py-3",
        "data-ocid": "teacher_login.success_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-5 h-5 text-emerald-400 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-emerald-400", children: "Login successful! Dashboard khul raha hai..." }),
            principalShort && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground mt-0.5", children: [
              "Principal: ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: principalShort })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm bg-card border border-border rounded-2xl shadow-lg overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary px-6 py-5 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2.5 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/assets/images/lda-logo.png",
              alt: "LDA Defence Classes",
              className: "h-10 w-auto shrink-0"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left leading-tight", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-white text-sm tracking-wide", children: "LDA Defence" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent text-[10px] font-semibold tracking-widest uppercase", children: "Classes" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-white font-bold text-lg", children: "Teacher Portal" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-xs", children: "Sirf Mahendra Sir ke liye — secure upload access" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-6 space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 bg-muted/60 rounded-xl p-4 border border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-accent/20 border-2 border-accent/40 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-6 h-6 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-sm text-foreground", children: "Mahendra Sir" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-accent font-semibold", children: "Ex-Retired Army Officer" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "No. 1 Defence Teacher" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-amber-900/20 border border-amber-700/40 rounded-lg px-4 py-3 flex gap-2 items-start", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-amber-400 shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-300 leading-relaxed", children: "Internet Identity se login karein. Sirf registered teacher principal ko upload access milta hai." })
        ] }),
        principal && !isTeacher && !showSuccess && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-red-900/20 border border-red-700/40 rounded-lg px-4 py-3",
            "data-ocid": "teacher_login.not_authorized_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-red-400 font-semibold", children: "⚠️ Access Denied" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-1", children: "Aap registered teacher nahi hain. Sirf Mahendra Sir upload kar sakte hain." }),
              principalShort && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground/70 mt-1 font-mono", children: [
                "Principal: ",
                principalShort
              ] })
            ]
          }
        ),
        error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: "text-xs text-red-400 bg-red-900/20 rounded-lg px-3 py-2 border border-red-800/40",
            "data-ocid": "teacher_login.error_state",
            children: [
              "⚠️ ",
              error
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleLogin,
            disabled: isLoggingIn,
            className: "w-full h-11 font-bold text-sm bg-accent hover:bg-accent/90 text-accent-foreground",
            "data-ocid": "teacher_login.login_button",
            children: isLoggingIn ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
              "Connecting..."
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-4 h-4 mr-2" }),
              "Login with Internet Identity"
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground text-center", children: "Internet Identity — powered by Internet Computer (ICP)" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-6 text-xs text-muted-foreground", children: [
      "Student hain?",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "text-accent hover:underline", children: "Home par jao →" })
    ] })
  ] });
}
export {
  TeacherLogin as default
};
