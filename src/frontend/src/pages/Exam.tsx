import LanguageToggle from "@/components/LanguageToggle";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/LanguageContext";
import { MOCK_QUESTIONS, MOCK_TEST_SERIES } from "@/data/mock";
import type { Question, QuestionStatus } from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import {
  Award,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Maximize,
  Minimize,
  RotateCcw,
  Star,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

/* ─── constants ──────────────────────────────────────────── */
const PALETTE_CLASSES: Record<QuestionStatus, string> = {
  unvisited: "palette-unvisited",
  unanswered: "palette-unanswered",
  answered: "palette-answered",
  marked: "palette-marked",
};

const LEGEND: { status: QuestionStatus; label: string; bg: string }[] = [
  { status: "answered", label: "Answered", bg: "bg-green-500" },
  { status: "unanswered", label: "Not Answered", bg: "bg-red-500" },
  { status: "marked", label: "Marked", bg: "bg-yellow-500" },
  { status: "unvisited", label: "Not Visited", bg: "bg-muted-foreground/40" },
];

/* ─── helpers ────────────────────────────────────────────── */
function playBeep() {
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "square";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
    osc.start();
    osc.stop(ctx.currentTime + 1.2);
  } catch {
    /* silent fallback */
  }
}

function formatTime(secs: number) {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(s).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

function getStorageKey(testId: string) {
  return `lda_exam_${testId}`;
}

function getBookmarkKey(testId: string) {
  return `lda_bookmarks_${testId}`;
}

function loadBookmarks(testId: string): Set<string> {
  try {
    const raw = localStorage.getItem(getBookmarkKey(testId));
    if (!raw) return new Set();
    const arr = JSON.parse(raw) as string[];
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

function saveBookmarks(testId: string, bookmarks: Set<string>) {
  localStorage.setItem(getBookmarkKey(testId), JSON.stringify([...bookmarks]));
}

/* ─── result screen ──────────────────────────────────────── */
interface ResultProps {
  test: (typeof MOCK_TEST_SERIES)[0];
  result: { score: number; correct: number; wrong: number; total: number };
  answers: Record<number, string>;
  questions: Question[];
  language: "hindi" | "english";
  onRetake: () => void;
}

function ResultScreen({
  test,
  result,
  answers,
  questions,
  language,
  onRetake,
}: ResultProps) {
  const [showReview, setShowReview] = useState(false);
  const rank = Math.max(
    1,
    Math.round(test.totalAttempts * (1 - result.score / 100) * 0.3),
  );
  const unanswered = result.total - result.correct - result.wrong;
  const pct = result.score;
  const passMark = 40;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top bar */}
      <div className="bg-card border-b border-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img
            src="/assets/images/lda-logo.png"
            alt="LDA Defence Classes"
            className="h-8 w-auto object-contain"
          />
          <span className="font-display font-bold text-sm text-foreground">
            LDA Defence Classes
          </span>
        </div>
        <Link
          to="/tests"
          className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
        >
          <X className="w-3.5 h-3.5" /> Close
        </Link>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
          {/* Score card */}
          <div className="card-base overflow-hidden">
            <div className="bg-primary px-6 py-5 text-center">
              <p className="text-primary-foreground/70 text-sm mb-1">
                {test.title}
              </p>
              <div className="relative inline-flex items-center justify-center w-28 h-28 mx-auto my-3">
                <svg
                  className="w-28 h-28 -rotate-90"
                  viewBox="0 0 100 100"
                  role="img"
                  aria-label={`Score ${pct}%`}
                >
                  <title>Score {pct}%</title>
                  <circle
                    cx="50"
                    cy="50"
                    r="44"
                    fill="none"
                    stroke="rgba(255,255,255,0.15)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="44"
                    fill="none"
                    stroke={pct >= passMark ? "#22c55e" : "#ef4444"}
                    strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 44}`}
                    strokeDashoffset={`${2 * Math.PI * 44 * (1 - pct / 100)}`}
                    strokeLinecap="round"
                    style={{ transition: "stroke-dashoffset 1s ease" }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display font-bold text-3xl text-primary-foreground leading-none">
                    {pct}%
                  </span>
                  <span className="text-xs text-primary-foreground/60 mt-0.5">
                    Score
                  </span>
                </div>
              </div>
              <p
                className={`font-bold text-lg ${pct >= passMark ? "text-green-300" : "text-red-300"}`}
              >
                {pct >= passMark
                  ? "🎉 Congratulations!"
                  : "💪 Keep Practising!"}
              </p>
            </div>

            <div className="p-4 grid grid-cols-3 gap-3">
              <div className="text-center p-3 bg-green-900/30 border border-green-800 rounded-lg">
                <p className="text-2xl font-bold text-green-400">
                  {result.correct}
                </p>
                <p className="text-xs text-green-500 font-medium">Correct</p>
              </div>
              <div className="text-center p-3 bg-red-900/30 border border-red-800 rounded-lg">
                <p className="text-2xl font-bold text-red-400">
                  {result.wrong}
                </p>
                <p className="text-xs text-red-500 font-medium">Wrong</p>
              </div>
              <div className="text-center p-3 bg-muted border border-border rounded-lg">
                <p className="text-2xl font-bold text-muted-foreground">
                  {unanswered}
                </p>
                <p className="text-xs text-muted-foreground font-medium">
                  Skipped
                </p>
              </div>
            </div>
          </div>

          {/* Rank & meta */}
          <div className="grid grid-cols-2 gap-3">
            <div className="card-base p-4 flex items-center gap-3">
              <Award className="w-8 h-8 text-accent shrink-0" />
              <div>
                <p className="font-bold text-lg text-foreground">#{rank}</p>
                <p className="text-xs text-muted-foreground">Est. Rank</p>
              </div>
            </div>
            <div className="card-base p-4 flex items-center gap-3">
              <Clock className="w-8 h-8 text-primary shrink-0" />
              <div>
                <p className="font-bold text-lg text-foreground">
                  {test.durationMinutes} min
                </p>
                <p className="text-xs text-muted-foreground">Allotted Time</p>
              </div>
            </div>
          </div>

          {/* Review answers */}
          <div className="card-base overflow-hidden">
            <button
              type="button"
              onClick={() => setShowReview((v) => !v)}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors"
              data-ocid="toggle-review"
            >
              <span className="font-semibold text-sm text-foreground">
                Review Answers
              </span>
              <ChevronRight
                className={`w-4 h-4 text-muted-foreground transition-transform ${showReview ? "rotate-90" : ""}`}
              />
            </button>
            {showReview && (
              <div className="border-t border-border divide-y divide-border">
                {questions.map((q, i) => {
                  const userAns = answers[i];
                  const isCorrect = userAns === q.correctOptionId;
                  const isWrong = userAns && !isCorrect;
                  return (
                    <div key={q.id} className="p-4">
                      <div className="flex items-start gap-2 mb-2">
                        <span
                          className={`text-xs font-bold px-2 py-0.5 rounded shrink-0 ${
                            !userAns
                              ? "bg-muted text-muted-foreground"
                              : isCorrect
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-600"
                          }`}
                        >
                          Q{i + 1}
                        </span>
                        <p className="text-sm text-foreground leading-relaxed">
                          {language === "hindi" && q.textHindi
                            ? q.textHindi
                            : q.text}
                        </p>
                      </div>
                      <div className="ml-8 space-y-1">
                        {q.options.map((opt) => (
                          <div
                            key={opt.id}
                            className={`flex items-center gap-2 text-xs px-2 py-1 rounded ${
                              opt.id === q.correctOptionId
                                ? "bg-green-100 dark:bg-green-950/40 text-green-700 dark:text-green-400 font-medium"
                                : isWrong && opt.id === userAns
                                  ? "bg-red-100 dark:bg-red-950/40 text-red-600 dark:text-red-400"
                                  : "text-muted-foreground"
                            }`}
                          >
                            <span className="font-bold uppercase w-4 shrink-0">
                              {opt.id}.
                            </span>
                            {language === "hindi" && opt.textHindi
                              ? opt.textHindi
                              : opt.text}
                            {opt.id === q.correctOptionId && (
                              <span className="ml-auto text-[10px] font-bold text-green-600">
                                ✓ CORRECT
                              </span>
                            )}
                            {isWrong && opt.id === userAns && (
                              <span className="ml-auto text-[10px] font-bold text-red-500">
                                ✗ YOUR ANS
                              </span>
                            )}
                          </div>
                        ))}
                        {(q.explanation || q.explanationHindi) && (
                          <p className="text-[11px] text-muted-foreground italic mt-1.5 pl-2 border-l-2 border-primary/30">
                            💡{" "}
                            {language === "hindi" && q.explanationHindi
                              ? q.explanationHindi
                              : q.explanation}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* CTA */}
          <div className="flex flex-col gap-2 pb-4">
            <Button
              type="button"
              onClick={onRetake}
              className="w-full btn-primary h-11"
              data-ocid="retake-exam-btn"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Take Again
            </Button>
            <Link to="/tests">
              <Button
                variant="outline"
                className="w-full btn-outline h-11"
                data-ocid="back-to-tests-btn"
              >
                Back to Tests
              </Button>
            </Link>
            <Link to="/results">
              <Button
                variant="outline"
                className="w-full btn-outline h-11"
                data-ocid="view-leaderboard-btn"
              >
                <Award className="w-4 h-4 mr-2" />
                View Leaderboard
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── main component ─────────────────────────────────────── */
export default function Exam() {
  const { testId } = useParams({ from: "/tests/$testId/exam" });
  const { language } = useLanguage();

  const isAITest = testId.startsWith("ai-");
  const isDailyTest = testId.startsWith("daily-test-");

  // For AI/daily tests, load questions from localStorage; else use mock
  const questions: Question[] = (() => {
    if (isAITest) {
      try {
        const raw = localStorage.getItem(`ai_questions_${testId}`);
        if (raw) {
          const parsed = JSON.parse(raw) as Question[];
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch {
        /* fall through */
      }
    }
    if (isDailyTest) {
      try {
        const raw = localStorage.getItem(`lda_exam_questions_${testId}`);
        if (raw) {
          const parsed = JSON.parse(raw) as Question[];
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch {
        /* fall through */
      }
    }
    return MOCK_QUESTIONS.length >= 10
      ? MOCK_QUESTIONS
      : [...MOCK_QUESTIONS, ...MOCK_QUESTIONS].slice(0, 10);
  })();

  // For AI/daily tests use a synthesized test meta; else find in mock series
  const test = (() => {
    if (isAITest) {
      return {
        id: testId,
        title: "AI Generated Test",
        subtitle: "Powered by AI",
        category: "defence" as const,
        totalQuestions: questions.length,
        durationMinutes: Math.ceil(questions.length * 1.5),
        price: 0,
        isFree: true,
        thumbnail: "",
        examYear: "2026",
        totalAttempts: 1000,
        difficulty: "medium" as const,
      };
    }
    if (isDailyTest) {
      const dateKey = testId.replace("daily-test-", "");
      return {
        id: testId,
        title: `AI Daily Test — ${dateKey}`,
        subtitle:
          "Maths · Reasoning · GK · Science · English | By Mahendra Sir",
        category: "daily" as const,
        totalQuestions: questions.length,
        durationMinutes: 20,
        price: 0,
        isFree: true,
        thumbnail: "",
        examYear: "2026",
        totalAttempts: 5000,
        difficulty: "medium" as const,
      };
    }
    return MOCK_TEST_SERIES.find((t) => t.id === testId) ?? MOCK_TEST_SERIES[0];
  })();

  const storageKey = getStorageKey(test.id);

  /* restore from localStorage */
  const loadSaved = useCallback(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return null;
      return JSON.parse(raw) as {
        current: number;
        answers: Record<number, string>;
        statuses: Record<number, QuestionStatus>;
        timeLeft: number;
      };
    } catch {
      return null;
    }
  }, [storageKey]);

  const saved = loadSaved();

  const [current, setCurrent] = useState(saved?.current ?? 0);
  const [answers, setAnswers] = useState<Record<number, string>>(
    saved?.answers ?? {},
  );
  const [statuses, setStatuses] = useState<Record<number, QuestionStatus>>(
    () => {
      if (saved?.statuses) return saved.statuses;
      const init: Record<number, QuestionStatus> = {};
      questions.forEach((_, i) => {
        init[i] = "unvisited";
      });
      return init;
    },
  );
  const [timeLeft, setTimeLeft] = useState(
    saved?.timeLeft ?? test.durationMinutes * 60,
  );
  const [submitted, setSubmitted] = useState(false);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [result, setResult] = useState<{
    score: number;
    correct: number;
    wrong: number;
    total: number;
  } | null>(null);

  /* ─── bookmark state ─── */
  const [bookmarks, setBookmarks] = useState<Set<string>>(() =>
    loadBookmarks(test.id),
  );

  const toggleBookmark = useCallback(
    (questionId: string) => {
      setBookmarks((prev) => {
        const next = new Set(prev);
        if (next.has(questionId)) {
          next.delete(questionId);
        } else {
          next.add(questionId);
        }
        saveBookmarks(test.id, next);
        return next;
      });
    },
    [test.id],
  );

  const beepedRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  /* auto-save */
  useEffect(() => {
    if (submitted) return;
    localStorage.setItem(
      storageKey,
      JSON.stringify({ current, answers, statuses, timeLeft }),
    );
  }, [current, answers, statuses, timeLeft, submitted, storageKey]);

  /* timer */
  const handleSubmit = useCallback(() => {
    let correct = 0;
    let wrong = 0;
    questions.forEach((q, i) => {
      const ans = answers[i];
      if (!ans) return;
      if (ans === q.correctOptionId) correct++;
      else wrong++;
    });
    const raw = (correct - wrong * 0.25) / questions.length;
    const score = Math.max(0, Math.round(raw * 100));
    setResult({ score, correct, wrong, total: questions.length });
    setSubmitted(true);
    setShowSubmitDialog(false);
    localStorage.removeItem(storageKey);
    // Save daily test completion
    if (isDailyTest) {
      const dateKey = testId.replace("daily-test-", "");
      localStorage.setItem(
        `lda_daily_test_${dateKey}`,
        JSON.stringify({
          score: correct,
          total: questions.length,
          completedAt: new Date().toISOString(),
        }),
      );
    }
  }, [answers, questions, storageKey, isDailyTest, testId]);

  useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer);
          if (!beepedRef.current) {
            beepedRef.current = true;
            playBeep();
          }
          handleSubmit();
          return 0;
        }
        if (t === 301 && !beepedRef.current) {
          // 5 min warning beep
          playBeep();
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted, handleSubmit]);

  /* fullscreen */
  useEffect(() => {
    const onChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  /* navigation */
  const markVisited = useCallback((idx: number) => {
    setStatuses((prev) => ({
      ...prev,
      [idx]: prev[idx] === "unvisited" ? "unanswered" : prev[idx],
    }));
  }, []);

  const goTo = (idx: number) => {
    markVisited(idx);
    setCurrent(idx);
  };

  const handleAnswer = (optionId: string) => {
    setAnswers((prev) => ({ ...prev, [current]: optionId }));
    setStatuses((prev) => ({ ...prev, [current]: "answered" }));
  };

  const handleMark = () => {
    setStatuses((prev) => ({ ...prev, [current]: "marked" }));
    if (current < questions.length - 1) goTo(current + 1);
  };

  const handleClear = () => {
    setAnswers((prev) => {
      const n = { ...prev };
      delete n[current];
      return n;
    });
    setStatuses((prev) => ({ ...prev, [current]: "unanswered" }));
  };

  const handleSaveNext = () => {
    if (answers[current]) {
      setStatuses((p) => ({ ...p, [current]: "answered" }));
    }
    if (current < questions.length - 1) goTo(current + 1);
  };

  const handleRetake = () => {
    const init: Record<number, QuestionStatus> = {};
    questions.forEach((_, i) => {
      init[i] = "unvisited";
    });
    setCurrent(0);
    setAnswers({});
    setStatuses(init);
    setTimeLeft(test.durationMinutes * 60);
    setSubmitted(false);
    setResult(null);
    beepedRef.current = false;
  };

  const isUrgent = timeLeft <= 300;
  const q = questions[current];
  const isBookmarked = bookmarks.has(q.id);

  // Language-aware text helpers
  const qText = language === "hindi" && q.textHindi ? q.textHindi : q.text;
  const getOptText = (opt: { text: string; textHindi?: string }) =>
    language === "hindi" && opt.textHindi ? opt.textHindi : opt.text;

  const answeredCount = Object.values(statuses).filter(
    (s) => s === "answered",
  ).length;
  const markedCount = Object.values(statuses).filter(
    (s) => s === "marked",
  ).length;
  const unansweredCount = Object.values(statuses).filter(
    (s) => s === "unanswered",
  ).length;

  if (submitted && result) {
    return (
      <ResultScreen
        test={test}
        result={result}
        answers={answers}
        questions={questions}
        language={language}
        onRetake={handleRetake}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex flex-col bg-background"
      data-ocid="exam-container"
    >
      {/* ── Top bar ── */}
      <div className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 h-13 min-h-[3.25rem] flex items-center gap-2 sm:gap-4">
          {/* Logo + title */}
          <Link to="/tests" className="flex items-center gap-1.5 shrink-0">
            <img
              src="/assets/images/lda-logo.png"
              alt="LDA Defence Classes"
              className="h-8 w-auto object-contain"
            />
            <span className="hidden sm:inline font-display font-bold text-sm text-foreground">
              LDA Defence
            </span>
          </Link>
          <span className="hidden sm:inline text-border">|</span>
          <span className="flex-1 text-xs font-medium text-muted-foreground truncate min-w-0">
            {test.title}
          </span>

          {/* Timer */}
          <div
            className={`timer-badge shrink-0 font-mono ${
              isUrgent
                ? "bg-destructive/20 text-destructive border border-destructive/30 animate-pulse"
                : "bg-primary/10 text-primary border border-primary/20"
            }`}
            data-ocid="exam-timer"
          >
            <Clock className="w-3.5 h-3.5" />
            <span className="tabular-nums tracking-tight">
              {formatTime(timeLeft)}
            </span>
          </div>

          {/* Language toggle */}
          <LanguageToggle size="sm" />

          {/* Fullscreen */}
          <button
            type="button"
            onClick={toggleFullscreen}
            className="p-1.5 rounded hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
            aria-label="Toggle fullscreen"
            data-ocid="fullscreen-btn"
          >
            {isFullscreen ? (
              <Minimize className="w-4 h-4" />
            ) : (
              <Maximize className="w-4 h-4" />
            )}
          </button>

          {/* Submit */}
          <Button
            type="button"
            size="sm"
            className="btn-primary h-8 text-xs px-3 shrink-0"
            onClick={() => setShowSubmitDialog(true)}
            data-ocid="submit-exam-btn"
          >
            Submit
          </Button>
        </div>

        {/* Progress bar */}
        <div className="h-0.5 bg-muted">
          <div
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${((current + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* ── Body ── */}
      <div className="flex-1 flex flex-col lg:flex-row max-w-7xl mx-auto w-full">
        {/* Question panel */}
        <div className="flex-1 flex flex-col p-4 min-w-0 lg:max-h-[calc(100vh-3.5rem)] lg:overflow-y-auto">
          {/* Question header */}
          <div className="flex items-center justify-between mb-3 gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-primary-foreground bg-primary px-2 py-0.5 rounded">
                {q.subject}
              </span>
              <span className="text-xs text-muted-foreground font-medium">
                Q {current + 1} / {questions.length}
              </span>
            </div>
            <span className="text-[11px] text-muted-foreground shrink-0">
              <span className="text-green-600 font-semibold">+{q.marks}</span>
              <span className="mx-0.5">/</span>
              <span className="text-red-500 font-semibold">
                -{q.negativeMarks}
              </span>
            </span>
          </div>

          {/* Question text card — with bookmark icon */}
          <div
            className="bg-card border border-border rounded-xl p-4 sm:p-5 mb-4 shadow-sm relative transition-all duration-200"
            style={
              isBookmarked
                ? { borderLeftWidth: "2px", borderLeftColor: "#D4AF37" }
                : {}
            }
            data-ocid="question-card"
          >
            {/* Bookmark button */}
            <button
              type="button"
              onClick={() => toggleBookmark(q.id)}
              className="absolute top-3 right-3 p-1.5 rounded-md transition-smooth hover:bg-muted"
              aria-label={
                isBookmarked ? "Remove bookmark" : "Bookmark question"
              }
              data-ocid="bookmark-btn"
            >
              <Star
                className="w-4 h-4 transition-all duration-150"
                style={
                  isBookmarked
                    ? { fill: "#D4AF37", stroke: "#D4AF37" }
                    : { fill: "none", stroke: "currentColor" }
                }
              />
            </button>

            <p className="text-sm sm:text-base font-semibold text-foreground leading-relaxed pr-8">
              {qText}
            </p>
          </div>

          {/* Options */}
          <div className="space-y-2.5 flex-1" data-ocid="question-options">
            {q.options.map((opt) => {
              const selected = answers[current] === opt.id;
              return (
                <button
                  type="button"
                  key={opt.id}
                  onClick={() => handleAnswer(opt.id)}
                  className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border-2 transition-all duration-150 ${
                    selected
                      ? "bg-blue-50 dark:bg-blue-950/40 border-blue-500 shadow-sm"
                      : "bg-card border-border hover:border-blue-300 hover:bg-blue-50/30 dark:hover:bg-blue-950/20"
                  }`}
                  data-ocid={`option-${opt.id}`}
                >
                  <span
                    className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold shrink-0 transition-all ${
                      selected
                        ? "bg-blue-500 border-blue-500 text-white"
                        : "border-border text-muted-foreground bg-muted"
                    }`}
                  >
                    {opt.id.toUpperCase()}
                  </span>
                  <span
                    className={`text-sm leading-relaxed min-w-0 pt-0.5 ${
                      selected
                        ? "text-blue-700 dark:text-blue-300 font-medium"
                        : "text-foreground"
                    }`}
                  >
                    {getOptText(opt)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Navigation buttons */}
          <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-border">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => current > 0 && goTo(current - 1)}
              disabled={current === 0}
              className="h-9 text-xs gap-1 px-3"
              data-ocid="prev-btn"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Previous
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleClear}
              className="h-9 text-xs px-3"
              data-ocid="clear-btn"
            >
              Clear
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleMark}
              className="h-9 text-xs gap-1 px-3 border-yellow-400 text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-950/30"
              data-ocid="mark-btn"
            >
              <Flag className="w-3.5 h-3.5" />
              Mark & Next
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={handleSaveNext}
              className="h-9 text-xs gap-1 px-4 btn-primary ml-auto"
              data-ocid="save-next-btn"
            >
              Save & Next <ChevronRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>

        {/* ── Question Palette ── */}
        <aside
          className="lg:w-72 xl:w-80 bg-card border-t lg:border-t-0 lg:border-l border-border flex flex-col"
          data-ocid="question-palette"
        >
          <div className="p-4 flex-1 lg:max-h-[calc(100vh-3.5rem)] lg:overflow-y-auto">
            <h3 className="font-display font-bold text-sm text-foreground mb-3">
              Question Palette
            </h3>

            {/* Legend */}
            <div className="grid grid-cols-2 gap-1.5 mb-4">
              {LEGEND.map(({ status, label, bg }) => (
                <div key={status} className="flex items-center gap-2">
                  <span
                    className={`w-5 h-5 rounded-md flex items-center justify-center text-[9px] font-bold text-white ${bg}`}
                  >
                    1
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Stats bar */}
            <div className="flex items-center gap-2 mb-3 text-[11px]">
              <span className="text-green-600 font-semibold">
                {answeredCount} ✓
              </span>
              <span className="text-red-500 font-semibold">
                {unansweredCount} ✗
              </span>
              <span className="text-yellow-500 font-semibold">
                {markedCount} ⚑
              </span>
              {bookmarks.size > 0 && (
                <span className="font-semibold" style={{ color: "#D4AF37" }}>
                  {bookmarks.size} ★
                </span>
              )}
            </div>

            {/* Palette grid */}
            <div
              className="grid gap-1.5"
              style={{
                gridTemplateColumns: "repeat(auto-fill, minmax(2.2rem, 1fr))",
              }}
            >
              {questions.map((q2, idx) => (
                <button
                  type="button"
                  key={q2.id}
                  onClick={() => goTo(idx)}
                  className={`palette-item ${PALETTE_CLASSES[statuses[idx] ?? "unvisited"]} ${
                    idx === current
                      ? "ring-2 ring-primary ring-offset-1 scale-110 z-10"
                      : ""
                  }`}
                  style={
                    bookmarks.has(q2.id)
                      ? { outline: "1.5px solid #D4AF37", outlineOffset: "1px" }
                      : {}
                  }
                  data-ocid={`palette-q-${idx + 1}`}
                  title={`Question ${idx + 1}${bookmarks.has(q2.id) ? " (Bookmarked)" : ""}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            {/* Submit from palette */}
            <Button
              type="button"
              className="w-full btn-primary mt-5 h-10 text-sm"
              onClick={() => setShowSubmitDialog(true)}
              data-ocid="submit-from-palette"
            >
              <CheckSquare className="w-4 h-4 mr-2" />
              Submit Test
            </Button>
          </div>
        </aside>
      </div>

      {/* ── Submit Dialog ── */}
      <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-primary" />
              Submit Exam?
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3 text-sm">
            <p className="text-muted-foreground text-sm">
              Review your progress before submitting:
            </p>
            <div className="grid grid-cols-3 gap-2">
              <div className="text-center p-3 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-200 dark:border-green-800">
                <p className="font-bold text-xl text-green-700 dark:text-green-400">
                  {answeredCount}
                </p>
                <p className="text-[10px] text-green-600 font-medium">
                  Answered
                </p>
              </div>
              <div className="text-center p-3 bg-red-50 dark:bg-red-950/30 rounded-lg border border-red-200 dark:border-red-800">
                <p className="font-bold text-xl text-red-600 dark:text-red-400">
                  {unansweredCount}
                </p>
                <p className="text-[10px] text-red-600 font-medium">
                  Unattempted
                </p>
              </div>
              <div className="text-center p-3 bg-yellow-50 dark:bg-yellow-950/30 rounded-lg border border-yellow-200 dark:border-yellow-800">
                <p className="font-bold text-xl text-yellow-600 dark:text-yellow-400">
                  {markedCount}
                </p>
                <p className="text-[10px] text-yellow-600 font-medium">
                  Marked
                </p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground bg-muted rounded-lg p-2.5">
              ⚠️ Negative marking applies: -0.25 per wrong answer. Unattempted =
              no penalty.
            </p>
          </div>
          <DialogFooter className="flex gap-2 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowSubmitDialog(false)}
              className="flex-1"
              data-ocid="cancel-submit-btn"
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="btn-primary flex-1"
              onClick={handleSubmit}
              data-ocid="confirm-submit-btn"
            >
              Submit Now
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
