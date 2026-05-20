import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MOCK_FLASHCARDS } from "@/data/mock";
import type {
  FlashcardDifficulty,
  FlashcardProgress,
  FlashcardSubject,
} from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "lda_flashcards_progress";

type DiffFilter = "all" | FlashcardDifficulty;

function loadProgress(): Record<string, FlashcardProgress> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, FlashcardProgress>) : {};
  } catch {
    return {};
  }
}

function saveProgress(data: Record<string, FlashcardProgress>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

const SUBJECTS: FlashcardSubject[] = [
  "GK",
  "Vocabulary",
  "Science",
  "Current Affairs",
];
const SUBJECT_EMOJIS: Record<FlashcardSubject, string> = {
  GK: "🌍",
  Vocabulary: "📚",
  Science: "🔬",
  "Current Affairs": "📰",
};

const DIFF_COLORS: Record<FlashcardDifficulty, string> = {
  easy: "bg-green-100 text-green-800 border-green-200",
  medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  hard: "bg-red-100 text-red-800 border-red-200",
};

export default function FlashcardsPage() {
  const [subject, setSubject] = useState<FlashcardSubject>("GK");
  const [diffFilter, setDiffFilter] = useState<DiffFilter>("all");
  const [flipped, setFlipped] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [progress, setProgress] =
    useState<Record<string, FlashcardProgress>>(loadProgress);
  const [sessionCount, setSessionCount] = useState(0);

  const filtered = MOCK_FLASHCARDS.filter(
    (c) =>
      c.subject === subject &&
      (diffFilter === "all" || c.difficulty === diffFilter),
  );

  const card = filtered[currentIdx] ?? filtered[0];
  const masteredCount = MOCK_FLASHCARDS.filter(
    (c) => progress[c.id] === "mastered",
  ).length;

  const goNext = useCallback(() => {
    setFlipped(false);
    setTimeout(
      () => setCurrentIdx((i) => Math.min(i + 1, filtered.length - 1)),
      150,
    );
  }, [filtered.length]);

  const goPrev = useCallback(() => {
    setFlipped(false);
    setTimeout(() => setCurrentIdx((i) => Math.max(i - 1, 0)), 150);
  }, []);

  const prevSubjectRef = useState(() => `${subject}-${diffFilter}`);
  if (prevSubjectRef[0] !== `${subject}-${diffFilter}`) {
    prevSubjectRef[1](`${subject}-${diffFilter}`);
    setCurrentIdx(0);
    setFlipped(false);
  }

  useEffect(() => {
    document.title = "Flashcards — LDA Defence Classes";
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === " ") {
        e.preventDefault();
        setFlipped((f) => !f);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);

  function setCardProgress(p: FlashcardProgress) {
    if (!card) return;
    const next = { ...progress, [card.id]: p };
    setProgress(next);
    saveProgress(next);
    setSessionCount((s) => s + 1);
    goNext();
  }

  if (!card) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <BookOpen className="w-12 h-12 text-muted-foreground" />
        <p className="text-muted-foreground">
          इस category में कोई Flashcard नहीं है।
        </p>
        <Button variant="outline" onClick={() => setDiffFilter("all")}>
          सभी दिखाएं
        </Button>
      </div>
    );
  }

  const cardProgress = progress[card.id];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-40">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="p-1.5 rounded-lg hover:bg-muted transition-colors"
              aria-label="Back"
            >
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </Link>
            <div>
              <h1 className="font-display text-lg font-bold text-foreground leading-tight">
                Flashcards
              </h1>
              <p className="text-xs text-muted-foreground">
                Quick Revision — जल्दी याद करो
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setProgress({});
              saveProgress({});
              setSessionCount(0);
            }}
            className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
            aria-label="Reset progress"
            title="Reset Progress"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Subject Tabs */}
        <div className="max-w-2xl mx-auto px-4 pb-0 flex gap-1 overflow-x-auto">
          {SUBJECTS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSubject(s)}
              data-ocid={`fc-subject-${s.toLowerCase().replace(" ", "-")}`}
              className={`px-3 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors flex items-center gap-1.5 ${
                subject === s
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>{SUBJECT_EMOJIS[s]}</span>
              {s}
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-4 flex flex-col gap-4">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3" data-ocid="fc-stats-bar">
          {[
            {
              label: "Total Cards",
              value: MOCK_FLASHCARDS.length,
              color: "text-foreground",
            },
            {
              label: "Mastered ✅",
              value: masteredCount,
              color: "text-green-600",
            },
            {
              label: "This Session",
              value: sessionCount,
              color: "text-primary",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-card rounded-xl border border-border p-3 text-center"
            >
              <p className={`text-2xl font-display font-bold ${stat.color}`}>
                {stat.value}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Difficulty Filter */}
        <div className="flex gap-2 flex-wrap">
          {(["all", "easy", "medium", "hard"] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDiffFilter(d)}
              data-ocid={`fc-diff-${d}`}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors capitalize ${
                diffFilter === d
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {d === "all" ? "All Levels" : d}
            </button>
          ))}
          <span className="ml-auto text-xs text-muted-foreground self-center">
            {currentIdx + 1} / {filtered.length}
          </span>
        </div>

        {/* Flashcard */}
        <div
          className="flex-1 flex flex-col items-center justify-center"
          style={{ perspective: "1200px" }}
        >
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            data-ocid="fc-card-flip"
            aria-label={flipped ? "Show question" : "Show answer"}
            className="w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl"
            style={{ minHeight: 280 }}
          >
            <div
              className="relative w-full"
              style={{
                minHeight: 280,
                transformStyle: "preserve-3d",
                transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
                transition: "transform 0.45s cubic-bezier(0.4,0,0.2,1)",
              }}
            >
              {/* Front — Question */}
              <div
                className="absolute inset-0 rounded-2xl bg-card border-2 border-border shadow-md flex flex-col items-center justify-center p-6 text-center"
                style={{ backfaceVisibility: "hidden" }}
              >
                <div
                  className={`text-xs font-medium px-2.5 py-1 rounded-full border mb-4 ${DIFF_COLORS[card.difficulty]}`}
                >
                  {card.difficulty.toUpperCase()}
                </div>
                <p className="font-display text-lg font-semibold text-foreground leading-relaxed mb-4">
                  {card.question}
                </p>
                {cardProgress && (
                  <Badge
                    variant="outline"
                    className={`text-xs ${cardProgress === "mastered" ? "text-green-600 border-green-200" : cardProgress === "ok" ? "text-yellow-600 border-yellow-200" : "text-red-500 border-red-200"}`}
                  >
                    {cardProgress === "mastered"
                      ? "✅ Mastered"
                      : cardProgress === "ok"
                        ? "👍 OK"
                        : "🔁 Learning"}
                  </Badge>
                )}
                <p className="text-xs text-muted-foreground mt-4 flex items-center gap-1">
                  Click या Space दबाएं उत्तर देखने के लिए
                </p>
              </div>

              {/* Back — Answer */}
              <div
                className="absolute inset-0 rounded-2xl bg-primary/5 border-2 border-primary/30 shadow-md flex flex-col items-center justify-center p-6 text-center"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <p className="text-xs text-primary font-medium mb-3 uppercase tracking-wide">
                  ✓ उत्तर / Answer
                </p>
                <p className="font-display text-base font-semibold text-foreground leading-relaxed">
                  {card.answer}
                </p>
              </div>
            </div>
          </button>
        </div>

        {/* Progress Buttons */}
        <div className="grid grid-cols-3 gap-3 pb-2">
          <button
            type="button"
            onClick={() => setCardProgress("learning")}
            data-ocid="fc-btn-learning"
            className="flex flex-col items-center gap-1 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 transition-colors text-sm font-medium"
          >
            <span className="text-lg">🔁</span>
            दोबारा दिखाओ
            <span className="text-xs font-normal opacity-70">Learning</span>
          </button>
          <button
            type="button"
            onClick={() => setCardProgress("ok")}
            data-ocid="fc-btn-ok"
            className="flex flex-col items-center gap-1 py-3 rounded-xl bg-yellow-50 border border-yellow-200 text-yellow-700 hover:bg-yellow-100 transition-colors text-sm font-medium"
          >
            <span className="text-lg">👍</span>
            ठीक है
            <span className="text-xs font-normal opacity-70">OK</span>
          </button>
          <button
            type="button"
            onClick={() => setCardProgress("mastered")}
            data-ocid="fc-btn-mastered"
            className="flex flex-col items-center gap-1 py-3 rounded-xl bg-green-50 border border-green-200 text-green-700 hover:bg-green-100 transition-colors text-sm font-medium"
          >
            <span className="text-lg">✅</span>
            याद हो गया
            <span className="text-xs font-normal opacity-70">Mastered</span>
          </button>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={goPrev}
            disabled={currentIdx === 0}
            data-ocid="fc-nav-prev"
            className="gap-1.5"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </Button>
          <span className="text-xs text-muted-foreground">
            {SUBJECT_EMOJIS[subject]} {subject}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={goNext}
            disabled={currentIdx >= filtered.length - 1}
            data-ocid="fc-nav-next"
            className="gap-1.5"
          >
            Next <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </main>
    </div>
  );
}
