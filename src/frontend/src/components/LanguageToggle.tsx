import { useLanguage } from "@/contexts/LanguageContext";

interface LanguageToggleProps {
  size?: "sm" | "md";
  className?: string;
}

export default function LanguageToggle({
  size = "md",
  className = "",
}: LanguageToggleProps) {
  const { language, setLanguage } = useLanguage();

  const isSmall = size === "sm";

  return (
    <div
      className={`inline-flex items-center rounded-full border border-border bg-muted/60 p-0.5 gap-0.5 ${className}`}
      title="भाषा चुनें / Choose Language"
      data-ocid="language-toggle"
    >
      <button
        type="button"
        onClick={() => setLanguage("hindi")}
        className={`rounded-full font-bold transition-all duration-150 ${
          isSmall ? "px-2.5 py-0.5 text-[10px]" : "px-3 py-1 text-xs"
        } ${
          language === "hindi"
            ? "bg-accent text-accent-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        }`}
        data-ocid="language-toggle-hindi"
      >
        हिंदी
      </button>
      <button
        type="button"
        onClick={() => setLanguage("english")}
        className={`rounded-full font-bold transition-all duration-150 ${
          isSmall ? "px-2.5 py-0.5 text-[10px]" : "px-3 py-1 text-xs"
        } ${
          language === "english"
            ? "bg-accent text-accent-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        }`}
        data-ocid="language-toggle-english"
      >
        English
      </button>
    </div>
  );
}
