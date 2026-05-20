import { d as useLanguage, j as jsxRuntimeExports } from "./index-D6SaW0W4.js";
function LanguageToggle({
  size = "md",
  className = ""
}) {
  const { language, setLanguage } = useLanguage();
  const isSmall = size === "sm";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `inline-flex items-center rounded-full border border-border bg-muted/60 p-0.5 gap-0.5 ${className}`,
      title: "भाषा चुनें / Choose Language",
      "data-ocid": "language-toggle",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setLanguage("hindi"),
            className: `rounded-full font-bold transition-all duration-150 ${isSmall ? "px-2.5 py-0.5 text-[10px]" : "px-3 py-1 text-xs"} ${language === "hindi" ? "bg-accent text-accent-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
            "data-ocid": "language-toggle-hindi",
            children: "हिंदी"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setLanguage("english"),
            className: `rounded-full font-bold transition-all duration-150 ${isSmall ? "px-2.5 py-0.5 text-[10px]" : "px-3 py-1 text-xs"} ${language === "english" ? "bg-accent text-accent-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
            "data-ocid": "language-toggle-english",
            children: "English"
          }
        )
      ]
    }
  );
}
export {
  LanguageToggle as L
};
