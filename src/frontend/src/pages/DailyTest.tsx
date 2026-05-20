import LanguageToggle from "@/components/LanguageToggle";
import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MOCK_QUESTIONS } from "@/data/mock";
import type { Question } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  CalendarCheck,
  CheckCircle,
  Clock,
  Flame,
  RefreshCw,
  Trophy,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";

/* ── helpers ── */
export function getTodayDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function seededShuffle<T>(arr: T[], seed: string): T[] {
  const seedNum = seed.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = (seedNum * (i + 1)) % (i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function getDailyQuestions(
  allQuestions: Question[],
  count = 20,
): Question[] {
  const seed = getTodayDateKey();
  const shuffled = seededShuffle(allQuestions, seed);
  return shuffled
    .slice(0, count)
    .map((q, i) => ({ ...q, id: `daily-${seed}-${i}` }));
}

function getDailyStorageKey(date: string) {
  return `lda_daily_test_${date}`;
}

function getDailyResult(date: string): {
  score: number;
  total: number;
  completedAt: string;
} | null {
  try {
    const raw = localStorage.getItem(getDailyStorageKey(date));
    if (!raw) return null;
    return JSON.parse(raw) as {
      score: number;
      total: number;
      completedAt: string;
    };
  } catch {
    return null;
  }
}

/* ── midnight countdown ── */
function useMidnightCountdown() {
  const [timeLeft, setTimeLeft] = useState(0);
  useEffect(() => {
    function calc() {
      const now = new Date();
      const midnight = new Date(now);
      midnight.setHours(24, 0, 0, 0);
      return Math.floor((midnight.getTime() - now.getTime()) / 1000);
    }
    setTimeLeft(calc());
    const id = setInterval(() => setTimeLeft(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  const h = String(Math.floor(timeLeft / 3600)).padStart(2, "0");
  const m = String(Math.floor((timeLeft % 3600) / 60)).padStart(2, "0");
  const s = String(timeLeft % 60).padStart(2, "0");
  return `${h}h ${m}m ${s}s`;
}

/* ── subject mix display ── */
const SUBJECT_TAGS = [
  { label: "Maths", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  {
    label: "Reasoning",
    color: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  },
  { label: "GK", color: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
  {
    label: "Science",
    color: "bg-green-500/20 text-green-400 border-green-500/30",
  },
  {
    label: "English",
    color: "bg-pink-500/20 text-pink-400 border-pink-500/30",
  },
];

/* ── score badge ── */
function ScoreBadge({ score, total }: { score: number; total: number }) {
  const pct = Math.round((score / total) * 100);
  const color =
    pct >= 75
      ? "text-green-400 border-green-500/40 bg-green-500/10"
      : pct >= 50
        ? "text-amber-400 border-amber-500/40 bg-amber-500/10"
        : "text-red-400 border-red-500/40 bg-red-500/10";
  return (
    <div
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-bold ${color}`}
    >
      <Trophy className="w-3.5 h-3.5" />
      {score}/{total} • {pct}%
    </div>
  );
}

/* ── main page ── */
export default function DailyTest() {
  const navigate = useNavigate();
  const dateKey = getTodayDateKey();
  const countdown = useMidnightCountdown();
  const [completed, setCompleted] = useState(() => getDailyResult(dateKey));

  // Format date for display: "23 April 2026"
  const displayDate = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Format date in Hindi-friendly way
  const weekday = new Date().toLocaleDateString("en-IN", { weekday: "long" });

  function startDailyTest() {
    const testId = `daily-test-${dateKey}`;
    const dailyQuestions = getDailyQuestions(MOCK_QUESTIONS);
    // Store questions for exam page (same pattern as AI tests)
    localStorage.setItem(
      `lda_exam_questions_${testId}`,
      JSON.stringify(dailyQuestions),
    );
    void navigate({ to: "/tests/$testId/exam", params: { testId } });
  }

  // Check if result was stored after returning from exam
  useEffect(() => {
    const result = getDailyResult(dateKey);
    if (result) setCompleted(result);
  }, [dateKey]);

  return (
    <Layout>
      {/* Hero header */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-3xl mx-auto px-4 py-7">
          <div className="flex items-center gap-2 mb-2">
            <Flame className="w-5 h-5 text-accent animate-pulse" />
            <span className="text-xs font-semibold text-accent uppercase tracking-wider">
              Daily Test — {weekday}
            </span>
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-primary-foreground">
            आज का Daily Test
          </h1>
          <p className="text-sm text-primary-foreground/70 mt-1">
            {displayDate} • 20 Questions • 20 Minutes • AI-Generated
          </p>
        </div>
      </div>

      {/* Midnight reset banner */}
      <div
        className="bg-muted/60 border-b border-border px-4 py-2.5"
        data-ocid="daily.reset_banner"
      >
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <RefreshCw className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-foreground">
              Next reset in:
            </span>
            <span className="font-mono font-bold text-sm text-accent tabular-nums">
              {countdown}
            </span>
          </div>
          <span className="text-xs text-muted-foreground">
            New questions daily at midnight
          </span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6 space-y-5">
        {/* Completed state */}
        {completed ? (
          <div
            className="rounded-2xl border-2 border-green-500/40 bg-card overflow-hidden shadow-lg"
            data-ocid="daily.completed_card"
          >
            <div className="h-1.5 w-full bg-green-500" />
            <div className="p-5 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-foreground">
                      AI Daily Test — आज के 20 सवाल
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Completed at{" "}
                      {new Date(completed.completedAt).toLocaleTimeString(
                        "en-IN",
                        { hour: "2-digit", minute: "2-digit" },
                      )}
                    </p>
                  </div>
                </div>
                <Badge className="bg-green-500/15 text-green-500 border-green-500/30 font-bold text-xs shrink-0">
                  ✅ Done
                </Badge>
              </div>

              <ScoreBadge score={completed.score} total={completed.total} />

              <div className="rounded-xl bg-muted/60 border border-border p-3 text-center">
                <p className="font-bold text-foreground text-sm mb-0.5">
                  🌅 कल फिर आना!
                </p>
                <p className="text-xs text-muted-foreground">
                  Next test available in{" "}
                  <span className="font-mono font-semibold text-accent">
                    {countdown}
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 text-xs h-9"
                  onClick={startDailyTest}
                  data-ocid="daily.retake_button"
                >
                  <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
                  Practice Again
                </Button>
                <Button
                  size="sm"
                  className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xs h-9"
                  onClick={() => void navigate({ to: "/tests" })}
                  data-ocid="daily.more_tests_button"
                >
                  More Tests
                </Button>
              </div>
            </div>
          </div>
        ) : (
          /* Not yet taken */
          <div
            className="relative rounded-2xl border-2 border-accent bg-card overflow-hidden shadow-lg"
            data-ocid="daily.test_card"
          >
            {/* Gold strip */}
            <div className="h-1.5 w-full bg-accent" />

            {/* Hot badge */}
            <div className="absolute top-4 right-4 z-10">
              <span className="flex items-center gap-1 text-[10px] font-bold bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full">
                <Flame className="w-2.5 h-2.5" />🔥 आज का Test
              </span>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex items-start gap-3 pr-20">
                <div className="w-12 h-12 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center shrink-0">
                  <Zap className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-foreground text-lg leading-snug">
                    AI Daily Test — आज के 20 सवाल
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Maths · Reasoning · GK · Science · English/Hindi
                  </p>
                </div>
              </div>

              {/* Stats row */}
              <div className="flex items-center gap-4 flex-wrap">
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <BookOpen className="w-3.5 h-3.5 text-primary" />
                  20 Questions
                </span>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="w-3.5 h-3.5 text-primary" />
                  20 Minutes
                </span>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <CalendarCheck className="w-3.5 h-3.5 text-primary" />
                  {displayDate}
                </span>
              </div>

              {/* Subject tags */}
              <div className="flex flex-wrap gap-1.5">
                {SUBJECT_TAGS.map((s) => (
                  <span
                    key={s.label}
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${s.color}`}
                  >
                    {s.label}
                  </span>
                ))}
              </div>

              {/* Info box */}
              <div className="rounded-xl bg-primary/5 border border-primary/20 p-3 text-xs text-muted-foreground leading-relaxed">
                <span className="font-semibold text-primary">
                  🧠 AI-Powered:
                </span>{" "}
                आज के सभी students को same questions मिलेंगे। हर रात midnight पर नए
                questions auto-reset होते हैं।
              </div>

              {/* Language toggle */}
              <div className="flex items-center justify-between bg-muted/40 rounded-xl px-3 py-2.5 border border-border">
                <span className="text-xs font-medium text-muted-foreground">
                  भाषा चुनें / Language
                </span>
                <LanguageToggle />
              </div>

              <Button
                className="w-full h-11 bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-sm gap-2"
                onClick={startDailyTest}
                data-ocid="daily.start_button"
              >
                <Zap className="w-4 h-4" />
                Start Test Now — Free
              </Button>
            </div>
          </div>
        )}

        {/* Streak/Info section */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-card border border-border rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-accent font-display">
              🔥 1
            </div>
            <p className="text-xs text-muted-foreground mt-1">Day Streak</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-primary font-display">
              20
            </div>
            <p className="text-xs text-muted-foreground mt-1">Questions/Day</p>
          </div>
        </div>

        {/* How it works */}
        <div className="bg-card border border-border rounded-xl p-4 space-y-3">
          <p className="font-bold text-sm text-foreground">
            📖 Daily Test कैसे काम करता है?
          </p>
          <ul className="space-y-2">
            {[
              "हर दिन AI नए 20 questions generate करता है",
              "Maths, Reasoning, GK, Science, English — सभी subjects mix होते हैं",
              "सभी students को एक ही date पर same questions मिलते हैं",
              "Test free है — कोई payment नहीं, कोई limit नहीं",
              "Midnight पर automatically नए questions आते हैं",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs text-muted-foreground"
              >
                <span className="text-primary mt-0.5 shrink-0">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* CTA to more tests */}
        <div className="text-center pb-4">
          <p className="text-xs text-muted-foreground mb-3">और tests देखना है?</p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => void navigate({ to: "/tests" })}
            className="text-xs border-border"
            data-ocid="daily.all_tests_link"
          >
            All Test Series देखें →
          </Button>
        </div>
      </div>
    </Layout>
  );
}
