import type { AIGeneratedTest, Question } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { Clock, RefreshCw, Sparkles, Trophy } from "lucide-react";

interface AITestCardProps {
  test: AIGeneratedTest;
  index: number;
  onRegenerate: () => void;
}

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr ago`;
  return `${Math.floor(hrs / 24)} day ago`;
}

function subjectScore(questions: Question[]): string {
  const subjects = new Set(questions.map((q) => q.subject));
  return [...subjects].slice(0, 2).join(", ");
}

export default function AITestCard({
  test,
  index,
  onRegenerate,
}: AITestCardProps) {
  const navigate = useNavigate();

  const handleStart = () => {
    localStorage.setItem(
      `ai_questions_${test.id}`,
      JSON.stringify(test.questions),
    );
    navigate({ to: `/tests/${test.id}/exam` });
  };

  const difficultyColor =
    test.difficulty === "easy"
      ? "text-green-400"
      : test.difficulty === "medium"
        ? "text-accent"
        : "text-red-400";

  return (
    <div
      className="relative bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-smooth"
      data-ocid={`ai_tests.item.${index}`}
    >
      {/* AI Generated badge */}
      <div className="absolute top-3 right-3 z-10">
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gradient-to-r from-violet-600 to-purple-500 text-white shadow-sm">
          🤖 AI GENERATED
        </span>
      </div>

      <div className="p-4">
        {/* Header row */}
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-lg bg-violet-500/15 border border-violet-500/30 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-violet-400" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-foreground truncate">
              {test.exam}
            </p>
            <p className="text-[10px] text-violet-400 font-medium">
              Fresh Every Time ✨
            </p>
          </div>
        </div>

        {/* Subject + difficulty */}
        <h3 className="font-display font-bold text-sm text-foreground mb-1 pr-20 line-clamp-1">
          {test.subject} — {test.exam}
        </h3>
        <p className="text-xs text-muted-foreground mb-3 line-clamp-1">
          Topics: {subjectScore(test.questions)}
        </p>

        {/* Meta row */}
        <div className="flex items-center gap-3 mb-3 flex-wrap">
          <span className={`text-xs font-bold capitalize ${difficultyColor}`}>
            ● {test.difficulty}
          </span>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Trophy className="w-3 h-3" />
            {test.questions.length} Qs
          </span>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {Math.ceil(test.questions.length * 1.5)} min
          </span>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            🕐 {timeAgo(test.generatedAt)}
          </span>
        </div>

        {/* CTA row */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleStart}
            className="flex-1 h-9 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-smooth"
            data-ocid={`ai_tests.start_button.${index}`}
          >
            ▶ Start Test
          </button>
          <button
            type="button"
            onClick={onRegenerate}
            className="h-9 px-3 rounded-lg border border-border text-muted-foreground text-xs font-medium hover:border-violet-400 hover:text-violet-400 transition-smooth flex items-center gap-1"
            data-ocid={`ai_tests.regenerate_button.${index}`}
            title="Generate New Test"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            New
          </button>
        </div>
      </div>
    </div>
  );
}
