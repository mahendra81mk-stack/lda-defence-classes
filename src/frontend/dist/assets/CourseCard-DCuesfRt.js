import { j as jsxRuntimeExports, L as Link } from "./index-D6SaW0W4.js";
import { B as Button } from "./button-D9nqHXm_.js";
import { S as Star } from "./star-BG-dzhit.js";
import { U as Users } from "./users-Bws3_Px2.js";
const THUMB_GRADIENTS = {
  defence: "linear-gradient(135deg, oklch(0.18 0.07 139) 0%, oklch(0.24 0.1 139) 100%)",
  ssc: "linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%)",
  railway: "linear-gradient(135deg, #7c2d12 0%, #ea580c 100%)",
  police: "linear-gradient(135deg, #3b0764 0%, #7c3aed 100%)",
  subject: "linear-gradient(135deg, #134e4a 0%, #0d9488 100%)"
};
function CourseCard({ course, compact = false }) {
  const discountPercent = course.discountPercent ?? (course.originalPrice && course.price && !course.isFree ? Math.round(
    (course.originalPrice - course.price) / course.originalPrice * 100
  ) : null);
  const thumbGradient = THUMB_GRADIENTS[course.category] ?? THUMB_GRADIENTS.defence;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card rounded-2xl border border-border overflow-hidden flex flex-col group shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200",
      "data-ocid": `course-card-${course.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden", style: { aspectRatio: "16/8" }, children: [
          course.thumbnail ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: course.thumbnail,
              alt: course.title,
              className: "w-full h-full object-cover group-hover:scale-105 transition-all duration-300",
              loading: "lazy"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-full h-full flex items-center justify-center",
              style: { background: thumbGradient },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl opacity-50", children: "🎖" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" }),
          course.isFree ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-2 right-2 bg-green-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm", children: "FREE" }) : discountPercent ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute top-2 right-2 bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm", children: [
            discountPercent,
            "% OFF"
          ] }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-2 left-2 text-[10px] font-semibold bg-black/60 text-white px-2 py-0.5 rounded-full backdrop-blur-sm", children: course.subCategory })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col flex-1 p-3 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm text-card-foreground line-clamp-2 leading-snug", children: course.title }),
          !compact && course.subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground line-clamp-1 -mt-1", children: course.subtitle }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-[10px] text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 fill-amber-400 text-amber-400" }),
              course.rating ?? "4.8"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3 h-3" }),
              course.enrolledCount >= 1e3 ? `${(course.enrolledCount / 1e3).toFixed(1)}k` : course.enrolledCount
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-[9px] font-black text-white shadow-sm",
                style: {
                  background: "linear-gradient(135deg, oklch(0.28 0.1 139), oklch(0.38 0.14 139))"
                },
                "aria-label": "Mahendra Sir",
                children: "MR"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-bold text-amber-600 leading-none", children: "Mahendra Sir" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[9px] text-muted-foreground leading-none mt-0.5", children: "Ex-Retired Army Officer | No. 1 Defence Teacher" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between gap-2 mt-auto pt-1 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-baseline gap-1.5 flex-wrap", children: course.isFree ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-black text-green-600 text-sm", children: "FREE" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: "font-display font-black text-base leading-none",
                style: { color: "oklch(0.74 0.16 66)" },
                children: [
                  "₹",
                  course.price
                ]
              }
            ),
            course.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted-foreground line-through", children: [
              "₹",
              course.originalPrice
            ] }),
            discountPercent && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-bold text-red-500 bg-red-50 px-1.5 py-0.5 rounded-full leading-none", children: [
              discountPercent,
              "% OFF"
            ] })
          ] }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/courses/$courseId",
              params: { courseId: course.id },
              "data-ocid": `view-details-btn-${course.id}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  className: "w-full h-9 text-xs font-bold rounded-xl transition-all duration-200 hover:scale-[1.02]",
                  style: {
                    background: "oklch(0.74 0.16 66)",
                    color: "#000",
                    border: "none"
                  },
                  children: "View Details"
                }
              )
            }
          )
        ] })
      ]
    }
  );
}
export {
  CourseCard as C
};
