import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  MessageCircle,
  RotateCcw,
  Timer,
  Trophy,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const WHATSAPP = "917049023083";
const TELEGRAM = "https://t.me/+yBx8pzBGkDpmMzc1";

// ── Quiz data ─────────────────────────────────────────────────────────────────
interface Question {
  q: string;
  opts: [string, string, string, string];
  ans: number; // 0-indexed
  explanation: string;
}

const QUESTIONS: Question[] = [
  {
    q: "Sabse chhota prime number kaun sa hai?",
    opts: ["0", "1", "2", "3"],
    ans: 2,
    explanation: "2 sabse chhota prime number hai — sirf 2 factors: 1 aur 2.",
  },
  {
    q: "12 aur 18 ka HCF kya hai?",
    opts: ["4", "6", "8", "12"],
    ans: 1,
    explanation: "12 = 2²×3, 18 = 2×3². Common factors mein 2×3 = 6.",
  },
  {
    q: "12 aur 18 ka LCM kya hai?",
    opts: ["24", "36", "48", "72"],
    ans: 1,
    explanation: "LCM = (12×18) ÷ HCF = 216 ÷ 6 = 36.",
  },
  {
    q: "8 + 4 × 2 = ?",
    opts: ["24", "16", "20", "12"],
    ans: 1,
    explanation: "BODMAS: pehle 4×2=8, phir 8+8=16.",
  },
  {
    q: "Natural numbers mein 0 shamil hai?",
    opts: ["Haan", "Nahi", "Kabhi kabhi", "Pata nahi"],
    ans: 1,
    explanation: "Natural Numbers 1,2,3... se shuru hote hain — 0 shamil nahi.",
  },
  {
    q: "1 kaisa number hai?",
    opts: ["Prime", "Composite", "Dono nahi", "Even"],
    ans: 2,
    explanation: "1 na prime hai, na composite — yeh ek special number hai.",
  },
  {
    q: "Kaunsa number prime nahi hai?",
    opts: ["7", "11", "9", "13"],
    ans: 2,
    explanation: "9 = 3×3 — 2 se zyada factors hain, isliye composite hai.",
  },
  {
    q: "(10 + 5) ÷ 3 = ?",
    opts: ["3", "4", "5", "6"],
    ans: 2,
    explanation: "Pehle bracket: 10+5=15, phir 15÷3=5.",
  },
  {
    q: "HCF × LCM = ?",
    opts: ["a + b", "a - b", "a × b", "a ÷ b"],
    ans: 2,
    explanation: "HCF × LCM = Product of two numbers (a × b).",
  },
  {
    q: "√2 kaisi sankhya hai?",
    opts: ["Rational", "Irrational", "Integer", "Natural"],
    ans: 1,
    explanation:
      "√2 ko fraction mein nahi likha ja sakta — isliye Irrational hai.",
  },
  {
    q: "2 se 10 tak prime numbers kitne hain?",
    opts: ["3", "4", "5", "6"],
    ans: 1,
    explanation: "2, 3, 5, 7 — in 4 prime numbers hain 2 to 10 ke beech.",
  },
  {
    q: "BODMAS mein 'B' ka matlab?",
    opts: ["Big", "Brackets", "Basic", "Both"],
    ans: 1,
    explanation: "B = Brackets — pehle brackets solve karo.",
  },
  {
    q: "Whole numbers aur Natural numbers mein antar?",
    opts: [
      "Whole mein 0 hota hai",
      "Natural mein 0 hota hai",
      "Koi antar nahi",
      "Natural bade hote hain",
    ],
    ans: 0,
    explanation:
      "Whole Numbers = 0, 1, 2, 3... | Natural = 1, 2, 3... — 0 ka antar hai.",
  },
  {
    q: "50 - 3 × (4 + 2) = ?",
    opts: ["282", "32", "44", "14"],
    ans: 1,
    explanation: "Bracket: 4+2=6. Multiply: 3×6=18. Subtract: 50-18=32.",
  },
  {
    q: "Kaunsi sankhya rational bhi hai aur integer bhi?",
    opts: ["√2", "π", "5", "0.5"],
    ans: 2,
    explanation:
      "5 = 5/1 → rational bhi hai. Integer bhi hai (koi fraction nahi).",
  },
];

// ── Theory topics ─────────────────────────────────────────────────────────────
const TOPICS = [
  {
    id: 1,
    title: "संख्याओं के प्रकार (Types of Numbers)",
    icon: "🔢",
    color: "#1B5E20",
    content: [
      {
        heading: "Natural Numbers (Kudrati Sankhya)",
        text: "1, 2, 3, 4, 5... — 0 shamil nahi hota",
      },
      {
        heading: "Whole Numbers (Purna Sankhya)",
        text: "0, 1, 2, 3, 4... — 0 bhi shamil hai",
      },
      {
        heading: "Integers (Purnank)",
        text: "...-2, -1, 0, 1, 2... — negative bhi shamil",
      },
      {
        heading: "Rational Numbers",
        text: "Jo fraction mein likha ja sake — 1/2, 3/4, 5 (= 5/1)",
      },
      {
        heading: "Irrational Numbers",
        text: "Jo fraction mein na likha ja sake — √2, √3, π",
      },
      {
        heading: "Real Numbers",
        text: "Rational + Irrational dono milake Real Numbers banate hain",
      },
    ],
    trick:
      "💡 Trick: Natural → Whole → Integer → Rational → Real — yaad rakho!",
  },
  {
    id: 2,
    title: "Prime & Composite Numbers",
    icon: "🔵",
    color: "#1565C0",
    content: [
      {
        heading: "Prime Number",
        text: "Sirf 2 factors hote hain: 1 aur khud — Example: 2, 3, 5, 7, 11, 13...",
      },
      {
        heading: "Composite Number",
        text: "2 se zyada factors — Example: 4 (1,2,4), 6 (1,2,3,6), 9 (1,3,9)",
      },
      {
        heading: "Special Case: 1",
        text: "1 na prime hai na composite — yeh ek special number hai!",
      },
      {
        heading: "Special Case: 2",
        text: "2 sabse chhota aur SIRF even prime number hai",
      },
      {
        heading: "Exam Trick",
        text: "2–50 tak prime: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47 (15 numbers)",
      },
    ],
    example: "❓ Which is prime? A)9  B)11  C)15  D)21 → ✅ Answer: B (11)",
    trick:
      "💡 Trick: Kisi bhi number ko √N tak divide karke check karo — agar koi factor na mile, prime hai!",
  },
  {
    id: 3,
    title: "HCF & LCM",
    icon: "➗",
    color: "#6A1E6A",
    content: [
      {
        heading: "HCF (Highest Common Factor)",
        text: "Do ya zyada numbers ka sabse bada common factor — HCF of 12,18 = 6",
      },
      {
        heading: "LCM (Least Common Multiple)",
        text: "Do ya zyada numbers ka sabse chhota common multiple — LCM of 12,18 = 36",
      },
      {
        heading: "Important Formula",
        text: "HCF × LCM = a × b (product of two numbers)",
      },
      {
        heading: "Verification",
        text: "6 × 36 = 216 = 12 × 18 ✓",
      },
    ],
    trick:
      "💡 Shortcut: HCF nikalo prime factorization se — common factors le lo. LCM = (a × b) ÷ HCF",
  },
  {
    id: 4,
    title: "BODMAS Rule (Simplification)",
    icon: "📐",
    color: "#7B3F00",
    content: [
      { heading: "B = Brackets", text: "Pehle solve karo — (), {}, []" },
      { heading: "O = Of/Orders", text: "Powers, roots — √, ²" },
      { heading: "D = Division", text: "÷ — left se right" },
      { heading: "M = Multiplication", text: "× — left se right" },
      { heading: "A = Addition", text: "+" },
      { heading: "S = Subtraction", text: "−" },
    ],
    examples: [
      { q: "8 + 4 × 2 = ?", ans: "8 + 8 = 16 ✓ (NOT 24!)" },
      { q: "(10 + 5) ÷ 3 = ?", ans: "15 ÷ 3 = 5 ✓" },
      { q: "50 − 3 × (4+2) = ?", ans: "50 − 18 = 32 ✓" },
    ],
    trick: "💡 Trick: Brackets pehle, baaki baad mein — B O D M A S",
  },
];

// ── Countdown timer hook ──────────────────────────────────────────────────────
function useTimer(
  totalSeconds: number,
  running: boolean,
  onExpire: () => void,
) {
  const [remaining, setRemaining] = useState(totalSeconds);
  const expiredRef = useRef(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setRemaining((s) => {
        if (s <= 1) {
          clearInterval(id);
          if (!expiredRef.current) {
            expiredRef.current = true;
            onExpire();
          }
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, onExpire]);

  const m = String(Math.floor(remaining / 60)).padStart(2, "0");
  const s = String(remaining % 60).padStart(2, "0");
  return { display: `${m}:${s}`, remaining };
}

type QuizState = "idle" | "playing" | "result";

// ── Quiz Component ─────────────────────────────────────────────────────────────
function QuizSection() {
  const [state, setState] = useState<QuizState>("idle");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [score, setScore] = useState(0);

  const quizRef = useRef<HTMLDivElement>(null);

  const onExpire = () => {
    const s = QUESTIONS.filter((q, i) => answers[i] === q.ans).length;
    setScore(s);
    setState("result");
  };

  const { display: timerDisplay, remaining } = useTimer(
    10 * 60,
    state === "playing",
    onExpire,
  );

  function startQuiz() {
    setCurrent(0);
    setAnswers({});
    setScore(0);
    setState("playing");
  }

  function selectAnswer(qi: number, oi: number) {
    setAnswers((prev) => ({ ...prev, [qi]: oi }));
  }

  function submitQuiz() {
    const s = QUESTIONS.filter((q, i) => answers[i] === q.ans).length;
    setScore(s);
    setState("result");
  }

  const answered = Object.keys(answers).length;
  const pct = Math.round((current / QUESTIONS.length) * 100);

  function getPerformance() {
    if (score >= 13)
      return { label: "🏆 Excellent! Topper Ban Gaye!", color: "#D4AF37" };
    if (score >= 10)
      return { label: "👍 Very Good! Aur Practice Karo", color: "#22c55e" };
    if (score >= 7)
      return { label: "📚 Average. Dobara Padho", color: "#eab308" };
    return { label: "⚠️ Weak. Theory Firse Padho", color: "#ef4444" };
  }

  if (state === "idle") {
    return (
      <div
        className="rounded-2xl border border-border bg-card p-6 text-center"
        data-ocid="quiz-idle.card"
      >
        <div className="text-5xl mb-3">🧠</div>
        <h3 className="font-display font-black text-xl text-foreground mb-1">
          Number System Quiz
        </h3>
        <p className="text-muted-foreground text-sm mb-5">
          15 Questions · 10 Minutes · Instant Result
        </p>
        <div className="flex justify-center gap-4 mb-6">
          {[
            { icon: "❓", label: "15 Qs" },
            { icon: "⏱", label: "10 Min" },
            { icon: "⚡", label: "Instant" },
          ].map((f) => (
            <div
              key={f.label}
              className="flex flex-col items-center gap-1 bg-muted/30 rounded-xl px-4 py-2.5"
            >
              <span className="text-xl">{f.icon}</span>
              <span className="text-xs font-semibold text-muted-foreground">
                {f.label}
              </span>
            </div>
          ))}
        </div>
        <Button
          size="lg"
          className="font-bold px-10"
          style={{
            background: "#1B5E20",
            color: "#D4AF37",
            border: "2px solid #D4AF37",
          }}
          onClick={startQuiz}
          data-ocid="quiz.primary_button"
        >
          🚀 Quiz Shuru Karo
        </Button>
      </div>
    );
  }

  if (state === "playing") {
    const q = QUESTIONS[current];
    const isAnswered = current in answers;

    return (
      <div className="space-y-4" data-ocid="quiz-playing.card" ref={quizRef}>
        {/* Timer + counter */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-muted-foreground">
            Question {current + 1} of {QUESTIONS.length}
          </span>
          <div
            className="flex items-center gap-1.5 font-mono font-black text-sm px-3 py-1 rounded-full border"
            style={{
              borderColor: remaining < 60 ? "#ef4444" : "#D4AF37",
              color: remaining < 60 ? "#ef4444" : "#D4AF37",
              background:
                remaining < 60 ? "rgba(239,68,68,0.1)" : "rgba(212,175,55,0.1)",
            }}
          >
            <Timer className="w-3 h-3" />
            {timerDisplay}
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${pct}%`, background: "#1B5E20" }}
          />
        </div>
        <div className="text-[11px] text-muted-foreground text-right">
          {answered} answered
        </div>

        {/* Question */}
        <div
          className="rounded-xl border border-border bg-card p-5"
          data-ocid={`quiz.item.${current + 1}`}
        >
          <p className="font-display font-bold text-foreground text-base leading-relaxed mb-4">
            {current + 1}. {q.q}
          </p>
          <div className="space-y-2">
            {q.opts.map((opt, oi) => {
              const isSelected = answers[current] === oi;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => selectAnswer(current, oi)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium text-left transition-all duration-200 ${
                    isSelected
                      ? "border-primary bg-primary/15 text-foreground"
                      : "border-border bg-muted/20 text-foreground hover:border-primary/40 hover:bg-muted/40"
                  }`}
                  data-ocid={`quiz-opt.item.${oi + 1}`}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border shrink-0 ${
                      isSelected
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    {String.fromCharCode(65 + oi)}
                  </span>
                  <span className="flex-1 min-w-0">{opt}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrent((c) => Math.max(0, c - 1))}
            disabled={current === 0}
            data-ocid="quiz-prev.button"
          >
            ← Previous
          </Button>
          {current < QUESTIONS.length - 1 ? (
            <Button
              size="sm"
              onClick={() => setCurrent((c) => c + 1)}
              disabled={!isAnswered}
              className="font-bold"
              data-ocid="quiz-next.button"
            >
              Next →
            </Button>
          ) : (
            <Button
              size="sm"
              className="font-bold"
              style={{ background: "#1B5E20", color: "#D4AF37" }}
              onClick={submitQuiz}
              disabled={answered < QUESTIONS.length}
              data-ocid="quiz.submit_button"
            >
              Submit Quiz ✅
            </Button>
          )}
        </div>
        {answered < QUESTIONS.length && (
          <p className="text-center text-xs text-muted-foreground">
            {QUESTIONS.length - answered} question(s) remaining
          </p>
        )}
      </div>
    );
  }

  // Result
  const perf = getPerformance();
  const pctScore = Math.round((score / QUESTIONS.length) * 100);

  return (
    <div className="space-y-4" data-ocid="quiz-result.card">
      {/* Score card */}
      <div
        className="rounded-2xl p-6 text-center border"
        style={{
          background:
            "linear-gradient(135deg, #0a1f0a 0%, #1B5E20 60%, #000 100%)",
          borderColor: "#D4AF37",
        }}
        data-ocid="quiz.success_state"
      >
        <Trophy
          className="w-10 h-10 mx-auto mb-2"
          style={{ color: "#D4AF37" }}
        />
        <p className="font-display font-black text-4xl text-white mb-1">
          {score} / {QUESTIONS.length}
        </p>
        <p className="font-bold text-sm mb-2" style={{ color: perf.color }}>
          {perf.label}
        </p>
        <p className="text-white/50 text-xs">{pctScore}% Score</p>
      </div>

      {/* Answers review */}
      <div className="space-y-3">
        <h4 className="font-display font-bold text-sm text-foreground">
          📋 Answer Review:
        </h4>
        {QUESTIONS.map((q, qi) => {
          const userAns = answers[qi];
          const correct = userAns === q.ans;
          return (
            <div
              key={q.q}
              className={`rounded-xl border p-3 text-xs ${
                correct
                  ? "border-green-500/40 bg-green-50/5"
                  : "border-red-500/40 bg-red-50/5"
              }`}
              data-ocid={`quiz-review.item.${qi + 1}`}
            >
              <div className="flex items-start gap-2 mb-1">
                <span>{correct ? "✅" : "❌"}</span>
                <p className="font-semibold text-foreground leading-snug">
                  {q.q}
                </p>
              </div>
              <p className="text-muted-foreground ml-6">
                Sahi:{" "}
                <span className="font-bold text-green-400">
                  {q.opts[q.ans]}
                </span>
                {!correct && userAns !== undefined && (
                  <>
                    {" "}
                    · Aapka:{" "}
                    <span className="text-red-400">{q.opts[userAns]}</span>
                  </>
                )}
              </p>
              <p className="text-muted-foreground/70 ml-6 mt-0.5 italic">
                {q.explanation}
              </p>
            </div>
          );
        })}
      </div>

      {/* Action buttons */}
      <div className="flex gap-3">
        <Button
          variant="outline"
          className="flex-1 font-bold"
          onClick={startQuiz}
          data-ocid="quiz-retry.button"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Dobara Khelo
        </Button>
        <Button
          className="flex-1 font-bold"
          style={{ background: "#1B5E20", color: "#D4AF37" }}
          onClick={() =>
            document
              .getElementById("theory")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          data-ocid="quiz-study.button"
        >
          <BookOpen className="w-4 h-4 mr-2" />
          Chapter Padho
        </Button>
      </div>
    </div>
  );
}

// ── Topic Card ─────────────────────────────────────────────────────────────────
function TopicCard({
  topic,
  index,
}: { topic: (typeof TOPICS)[0]; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <div
      className="rounded-xl border border-border bg-card overflow-hidden"
      style={{ borderTopColor: topic.color, borderTopWidth: 3 }}
      data-ocid={`topic.item.${index + 1}`}
    >
      <button
        type="button"
        className="w-full flex items-center gap-3 p-4 text-left hover:bg-muted/20 transition-colors"
        onClick={() => setExpanded((e) => !e)}
        data-ocid={`topic-toggle.item.${index + 1}`}
      >
        <span
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
          style={{ background: `${topic.color}30` }}
        >
          {topic.icon}
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-display font-bold text-sm text-foreground">
            Topic {index + 1}: {topic.title}
          </p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <Clock className="w-3 h-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">
              {topic.content.length} points
            </span>
          </div>
        </div>
        {expanded ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
        )}
      </button>

      {expanded && (
        <div className="px-4 pb-4 border-t border-border bg-background/50">
          <div className="pt-3 space-y-3">
            {topic.content.map((item) => (
              <div key={item.heading} className="flex gap-2.5">
                <CheckCircle2
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: topic.color }}
                />
                <div>
                  <p className="text-xs font-bold text-foreground">
                    {item.heading}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}

            {"example" in topic && topic.example && (
              <div
                className="mt-3 rounded-lg px-3 py-2.5 text-xs font-semibold"
                style={{ background: `${topic.color}20`, color: topic.color }}
              >
                {topic.example}
              </div>
            )}

            {"examples" in topic && Array.isArray(topic.examples) && (
              <div className="mt-2 space-y-1.5">
                {(topic.examples as { q: string; ans: string }[]).map((ex) => (
                  <div
                    key={ex.q}
                    className="rounded-lg px-3 py-2 text-xs"
                    style={{ background: `${topic.color}18` }}
                  >
                    <span className="font-bold" style={{ color: topic.color }}>
                      {ex.q}
                    </span>{" "}
                    <span className="text-muted-foreground">→ {ex.ans}</span>
                  </div>
                ))}
              </div>
            )}

            <div
              className="mt-3 rounded-lg px-3 py-2 text-xs font-semibold text-foreground/80"
              style={{
                background: "oklch(0.74 0.16 66 / 0.12)",
                borderLeft: "3px solid oklch(0.74 0.16 66)",
              }}
            >
              {topic.trick}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function NumberSystem() {
  const quizSectionRef = useRef<HTMLElement>(null);

  return (
    <Layout>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden text-center px-4 pt-12 pb-14"
        style={{
          background:
            "linear-gradient(160deg, #0a1f0a 0%, #1B5E20 55%, #000 100%)",
        }}
        data-ocid="number-system-hero.section"
      >
        {/* Stripe overlay */}
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            background:
              "repeating-linear-gradient(-45deg, transparent, transparent 20px, oklch(0.74 0.16 66) 20px, oklch(0.74 0.16 66) 21px)",
          }}
        />

        {/* Back link */}
        <Link
          to="/courses"
          className="absolute top-4 left-4 flex items-center gap-1.5 text-white/70 hover:text-white text-sm font-semibold transition-colors z-10"
          data-ocid="number-system-back.link"
        >
          <ArrowLeft className="w-4 h-4" />
          Courses
        </Link>

        <div className="relative z-10 max-w-3xl mx-auto">
          {/* Badges */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-[11px] font-black px-3 py-1 rounded-full bg-green-700 text-white">
              📘 CHAPTER 1
            </span>
            <span className="text-[11px] font-black px-3 py-1 rounded-full bg-amber-600 text-white">
              🆓 FREE
            </span>
          </div>

          <h1
            className="font-display font-black text-3xl sm:text-5xl leading-tight mb-3"
            style={{ color: "oklch(0.74 0.16 66)" }}
          >
            Number System
            <br />
            <span className="text-white text-2xl sm:text-3xl">संख्या पद्धति</span>
          </h1>

          <p className="text-white/80 text-base sm:text-xl font-semibold mb-1">
            Army GD · SSC GD · MP Police तैयारी
          </p>
          <p className="text-white/60 text-sm mb-2">
            Maths ka sabse important chapter — step by step samjho!
          </p>
          <p
            className="text-sm font-bold mb-8"
            style={{ color: "oklch(0.74 0.16 66)" }}
          >
            By Mahendra Sir | Ex-Retired Army Officer | No. 1 Defence Teacher
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
            <Button
              size="lg"
              className="font-bold px-7 hover:scale-105 transition-smooth shadow-xl"
              style={{
                background: "#1B5E20",
                color: "oklch(0.74 0.16 66)",
                border: "2px solid oklch(0.74 0.16 66)",
              }}
              onClick={() =>
                document
                  .getElementById("theory")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              data-ocid="hero-study.button"
            >
              <BookOpen className="w-5 h-5 mr-2" />📖 Padhai Shuru Karo
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="font-bold px-7 hover:scale-105 transition-smooth"
              style={{ borderColor: "#ef4444", color: "#ef4444" }}
              onClick={() =>
                quizSectionRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              data-ocid="hero-quiz.button"
            >
              🧪 Quiz Shuru Karo
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="font-bold px-7 hover:scale-105 transition-smooth"
              style={{
                borderColor: "oklch(0.74 0.16 66)",
                color: "oklch(0.74 0.16 66)",
              }}
              onClick={() =>
                toast.info("Notes Coming Soon!", {
                  description:
                    "PDF notes jaldi upload honge. Mahendra Sir se WhatsApp par contact karo.",
                })
              }
              data-ocid="hero-notes.button"
            >
              <Download className="w-5 h-5 mr-2" />
              ⬇️ Notes Download
            </Button>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { icon: "⏱️", label: "45 Min" },
              { icon: "📚", label: "4 Topics" },
              { icon: "❓", label: "15 Questions" },
              { icon: "🎯", label: "Exam Ready" },
            ].map((s) => (
              <div
                key={s.label}
                className="flex items-center gap-1.5 bg-white/10 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white"
              >
                <span>{s.icon}</span>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── THEORY SECTION ─────────────────────────────────────────────────── */}
      <section
        id="theory"
        className="bg-background py-12 px-4 border-b border-border"
        data-ocid="theory.section"
      >
        <div className="max-w-3xl mx-auto">
          <h2
            className="font-display font-black text-2xl sm:text-3xl text-center mb-2"
            style={{ color: "oklch(0.74 0.16 66)" }}
          >
            📘 Theory — Ek-Ek Topic Samjho
          </h2>
          <p className="text-center text-muted-foreground text-sm mb-8">
            Click karke expand karo | Points yaad karo | Quiz dene se pehle
            padho
          </p>

          <div className="space-y-3" data-ocid="topics.list">
            {TOPICS.map((topic, i) => (
              <TopicCard key={topic.id} topic={topic} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── QUIZ SECTION ────────────────────────────────────────────────────── */}
      <section
        id="quiz"
        ref={quizSectionRef}
        className="py-12 px-4 border-b border-border"
        style={{ background: "#0a0f0a" }}
        data-ocid="quiz.section"
      >
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-center mb-2 text-white">
            🧠 Number System Quiz
          </h2>
          <p
            className="text-center text-sm font-semibold mb-8"
            style={{ color: "oklch(0.74 0.16 66)" }}
          >
            Theory padho, phir quiz do — Exam pattern mein
          </p>
          <QuizSection />
        </div>
      </section>

      {/* ── NOTES & TRICKS SECTION ─────────────────────────────────────────── */}
      <section
        className="bg-muted/20 py-12 px-4 border-b border-border"
        data-ocid="notes-tricks.section"
      >
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-center text-foreground mb-2">
            📌 Quick Notes & Exam Tricks
          </h2>
          <p className="text-center text-muted-foreground text-sm mb-8">
            Yaad rakhne wali baatein — Exam mein direct kaam aayengi
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {[
              {
                icon: "🔢",
                title: "Number Types",
                points: [
                  "0 → Whole mein hai, Natural mein nahi",
                  "π → Irrational number",
                  "5 → Natural, Whole, Integer, Rational sab mein",
                ],
                color: "#1B5E20",
              },
              {
                icon: "🔵",
                title: "Prime Numbers",
                points: [
                  "1 → na prime, na composite",
                  "2 → sirf even prime number",
                  "2-50 mein 15 prime numbers hain",
                ],
                color: "#1565C0",
              },
              {
                icon: "➗",
                title: "HCF & LCM",
                points: [
                  "HCF × LCM = a × b",
                  "HCF hamesha ≤ LCM hota hai",
                  "HCF nikaalte waqt: common factors lo",
                ],
                color: "#6A1E6A",
              },
              {
                icon: "📐",
                title: "BODMAS",
                points: [
                  "B → O → D → M → A → S — order yaad rakho",
                  "8+4×2 = 16 (not 24!)",
                  "Same level: left se right solve karo",
                ],
                color: "#7B3F00",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-border bg-card p-4"
                style={{ borderTopColor: card.color, borderTopWidth: 3 }}
                data-ocid={`tricks-card-${card.title.toLowerCase().replace(/\s/g, "-")}`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">{card.icon}</span>
                  <h3 className="font-display font-bold text-sm text-foreground">
                    {card.title}
                  </h3>
                </div>
                <ul className="space-y-1.5">
                  {card.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-2 text-xs text-muted-foreground"
                    >
                      <span
                        style={{ color: card.color }}
                        className="font-bold shrink-0"
                      >
                        ✓
                      </span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Download notes */}
          <div
            className="rounded-xl border border-dashed p-5 text-center"
            style={{
              borderColor: "oklch(0.74 0.16 66 / 0.4)",
              background: "oklch(0.74 0.16 66 / 0.05)",
            }}
          >
            <Download
              className="w-8 h-8 mx-auto mb-2"
              style={{ color: "oklch(0.74 0.16 66)" }}
            />
            <h3 className="font-bold text-foreground mb-1">
              📥 Number System PDF Notes
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Mahendra Sir ke handwritten notes — Full chapter coverage
            </p>
            <Button
              className="font-bold"
              style={{
                background: "#1B5E20",
                color: "#D4AF37",
                border: "2px solid #D4AF37",
              }}
              onClick={() =>
                toast.info("PDF Coming Soon!", {
                  description:
                    "Mahendra Sir jaldi upload karenge. WhatsApp: 7049023083",
                })
              }
              data-ocid="notes-download.button"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Notes — Coming Soon
            </Button>
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ─────────────────────────────────────────────────────── */}
      <section
        className="py-14 px-4 text-center"
        style={{
          background:
            "linear-gradient(135deg, #0a1f0a 0%, #1B5E20 60%, #000 100%)",
        }}
        data-ocid="cta.section"
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-5xl mb-4">🛡️</div>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-white mb-2">
            Aur Chapters Chahiye?
          </h2>
          <p
            className="font-bold text-base sm:text-xl mb-2"
            style={{ color: "oklch(0.74 0.16 66)" }}
          >
            Full Course Join Karo — Mahendra Sir ke saath!
          </p>
          <p className="text-white/60 text-sm mb-8">
            Army GD · SSC GD · MP Police — Complete Preparation
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-4">
            <a
              href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Number System chapter padha. Aur chapters chahiye. Full course join karna hai.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 font-bold text-sm rounded-xl px-6 py-3 hover:scale-105 transition-smooth"
              style={{ background: "#25D366", color: "#fff" }}
              data-ocid="cta-whatsapp.button"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Join Karo
            </a>
            <a
              href={TELEGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 font-bold text-sm rounded-xl px-6 py-3 hover:scale-105 transition-smooth"
              style={{ background: "#0088cc", color: "#fff" }}
              data-ocid="cta-telegram.button"
            >
              📢 Telegram Channel
            </a>
            <Link
              to="/courses"
              data-ocid="cta-courses.link"
              className="inline-flex items-center justify-center gap-2 font-bold text-sm rounded-xl px-6 py-3 hover:scale-105 transition-smooth border-2"
              style={{
                borderColor: "oklch(0.74 0.16 66)",
                color: "oklch(0.74 0.16 66)",
              }}
            >
              <BookOpen className="w-5 h-5" />
              Courses Dekhein →
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
