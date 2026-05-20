import { cn } from "@/lib/utils";

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}

export function Spinner({
  size = "md",
  className,
  label = "Loading...",
}: SpinnerProps) {
  const sizeClasses = {
    sm: "w-4 h-4 border-2",
    md: "w-8 h-8 border-2",
    lg: "w-12 h-12 border-[3px]",
  };

  return (
    <div
      className={cn("flex flex-col items-center gap-3", className)}
      aria-label={label}
    >
      <div
        className={cn(
          "rounded-full border-primary/20 border-t-primary animate-spin",
          sizeClasses[size],
        )}
      />
      {size !== "sm" && (
        <span className="text-xs text-muted-foreground">{label}</span>
      )}
    </div>
  );
}

export default Spinner;
