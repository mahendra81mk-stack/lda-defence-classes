import LanguageToggle from "@/components/LanguageToggle";
import Layout from "@/components/Layout";
import { TestSeriesCard } from "@/components/TestSeriesCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MOCK_QUESTIONS, MOCK_TEST_SERIES, WHATSAPP_NUMBER } from "@/data/mock";
import {
  getDailyQuestions,
  getTodayDateKey,
  seededShuffle,
} from "@/pages/DailyTest";
import type { MockTestEntry, ParsedQuestion } from "@/pages/TeacherDashboard";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  Brain,
  CheckCircle,
  Clock,
  Flame,
  IndianRupee,
  RefreshCw,
  Search,
  Sparkles,
  Star,
  Target,
  Trophy,
  Users,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── localStorage helper ──────────────────────────────────────────────────────
function lsGet<T>(key: string): T[] {
  try {
    const r = localStorage.getItem(key);
    return r ? (JSON.parse(r) as T[]) : [];
  } catch {
    return [];
  }
}

// ─── Category filter types ────────────────────────────────────────────────────
type CategoryFilter =
  | "All"
  | "Defence"
  | "SSC"
  | "Railway"
  | "MP Govt"
  | "MPTET"
  | "Police"
  | "Banking"
  | "AI Tests"
  | "Teacher Uploaded";

const CATEGORY_FILTERS: { id: CategoryFilter; icon: string }[] = [
  { id: "All", icon: "🎯" },
  { id: "Defence", icon: "🪖" },
  { id: "SSC", icon: "📘" },
  { id: "Railway", icon: "🚂" },
  { id: "MP Govt", icon: "🏛️" },
  { id: "MPTET", icon: "📝" },
  { id: "Police", icon: "👮" },
  { id: "Banking", icon: "🏦" },
  { id: "AI Tests", icon: "🤖" },
  { id: "Teacher Uploaded", icon: "📋" },
];

type SubFilter = "All" | "Free" | "Premium" | "Daily" | "Mock" | "PYQ";
const SUB_FILTERS: SubFilter[] = [
  "All",
  "Free",
  "Premium",
  "Daily",
  "Mock",
  "PYQ",
];

// ─── AI generator options ──────────────────────────────────────────────────────
const EXAM_OPTIONS = [
  "Army GD",
  "SSC GD",
  "SSC CGL",
  "Railway Group D",
  "RRB NTPC",
  "MP Police",
  "MPPSC",
  "NDA",
  "Air Force",
  "Navy",
];
const SUBJECT_OPTIONS = [
  "Maths",
  "GK",
  "Reasoning",
  "Science",
  "English",
  "Hindi",
  "Current Affairs",
];
const DIFFICULTY_OPTIONS = ["Easy", "Medium", "Hard"];
const QUESTION_COUNT_OPTIONS = [10, 20, 25, 50];

// ─── Filter helpers ───────────────────────────────────────────────────────────
function filterByCategory(
  tests: typeof MOCK_TEST_SERIES,
  cat: CategoryFilter,
): typeof MOCK_TEST_SERIES {
  if (cat === "All" || cat === "AI Tests" || cat === "Teacher Uploaded")
    return tests;
  const map: Record<CategoryFilter, string[]> = {
    All: [],
    "AI Tests": [],
    "Teacher Uploaded": [],
    Defence: [
      "Army GD",
      "Agniveer",
      "Airforce",
      "Navy",
      "NDA",
      "CDS",
      "BSF",
      "CRPF",
      "Forest Guard",
      "SSC GD",
    ],
    SSC: [
      "SSC",
      "SSC GD",
      "SSC CGL",
      "SSC CHSL",
      "SSC MTS",
      "SSC CPO",
      "Delhi Police",
    ],
    Railway: ["Railway", "RRB", "RPF"],
    "MP Govt": ["MP", "MPPSC", "Vyapam", "ESB"],
    MPTET: ["MPTET", "CTET", "TET"],
    Police: ["Police", "SI", "MPSI", "UPSI", "Constable"],
    Banking: ["Banking", "IBPS", "SBI", "RBI", "LIC"],
  };
  const keywords = map[cat].map((k) => k.toLowerCase());
  return tests.filter((t) => {
    const hay = [t.title, t.examCategory ?? "", ...(t.examTags ?? [])]
      .join(" ")
      .toLowerCase();
    return keywords.some((kw) => hay.includes(kw));
  });
}

function filterBySub(
  tests: typeof MOCK_TEST_SERIES,
  sub: SubFilter,
): typeof MOCK_TEST_SERIES {
  if (sub === "All") return tests;
  if (sub === "Free") return tests.filter((t) => t.isFree);
  if (sub === "Premium") return tests.filter((t) => !t.isFree);
  if (sub === "Daily")
    return tests.filter((t) => t.type === "daily" || t.category === "daily");
  if (sub === "Mock") return tests.filter((t) => t.type === "mock");
  if (sub === "PYQ") return tests.filter((t) => t.type === "pyq");
  return tests;
}

// ─── Section heading ──────────────────────────────────────────────────────────
function SectionHeading({ title, count }: { title: string; count?: number }) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
      <div className="w-1 h-6 rounded-full bg-accent" />
      <h2 className="font-display font-bold text-lg text-foreground">
        {title}
      </h2>
      {count !== undefined && (
        <span className="text-[10px] font-bold border border-border text-muted-foreground px-2 py-0.5 rounded-full">
          {count}
        </span>
      )}
    </div>
  );
}

// ─── Free AI cards row ────────────────────────────────────────────────────────
function FreeAISection() {
  const navigate = useNavigate();

  function startDailyTest() {
    const dateKey = getTodayDateKey();
    const testId = `daily-test-${dateKey}`;
    const dailyQuestions = getDailyQuestions(MOCK_QUESTIONS);
    localStorage.setItem(
      `lda_exam_questions_${testId}`,
      JSON.stringify(dailyQuestions),
    );
    void navigate({ to: "/tests/$testId/exam", params: { testId } });
  }

  const FREE_CARDS = [
    {
      icon: <Flame className="w-5 h-5 text-accent" />,
      badge: "🔥 आज का Test",
      badgeCls: "bg-destructive/80 text-white",
      title: "AI Daily Test",
      subtitle: "20 Questions • Reset midnight",
      meta: "Maths · GK · Reasoning · English",
      cta: "Start Free Now",
      action: startDailyTest,
      ocid: "mock_test.daily_card",
      btnOcid: "mock_test.daily_start_button",
    },
    {
      icon: <Target className="w-5 h-5 text-accent" />,
      badge: "🎯 Custom",
      badgeCls: "bg-accent/80 text-accent-foreground",
      title: "Exam + Subject Test",
      subtitle: "25 Fresh Questions • Daily Refresh",
      meta: "SSC / Army / Police / Railway",
      cta: "अपना Test बनाओ →",
      action: () => void navigate({ to: "/exam-subject-test" }),
      ocid: "mock_test.exam_subject_card",
      btnOcid: "mock_test.exam_subject_button",
    },
    {
      icon: <Sparkles className="w-5 h-5 text-violet-400" />,
      badge: "🤖 AI Powered",
      badgeCls: "bg-violet-700 text-white",
      title: "AI Test Generator",
      subtitle: "Custom topic & count",
      meta: "Advanced AI • Fresh every attempt",
      cta: "Generate Test →",
      action: () => void navigate({ to: "/ai-tests" }),
      ocid: "mock_test.ai_generator_card",
      btnOcid: "mock_test.ai_generator_button",
    },
  ];

  return (
    <section data-ocid="mock_test.free_section">
      <SectionHeading title="🆓 निःशुल्क Mock Tests" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {FREE_CARDS.map((card) => (
          <div
            key={card.title}
            className="relative rounded-2xl border-2 border-accent/60 bg-card overflow-hidden shadow-lg hover:border-accent hover:scale-[1.015] transition-all duration-200"
            data-ocid={card.ocid}
          >
            <div className="h-1 w-full bg-accent" />
            <div className="p-4 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center shrink-0">
                  {card.icon}
                </div>
                <div className="min-w-0">
                  <span
                    className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${card.badgeCls}`}
                  >
                    {card.badge}
                  </span>
                  <h3 className="font-display font-bold text-sm text-foreground mt-1 leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    {card.subtitle}
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-muted-foreground">{card.meta}</p>
              <Button
                size="sm"
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xs h-9 gap-1"
                onClick={card.action}
                data-ocid={card.btnOcid}
              >
                <Zap className="w-3.5 h-3.5" />
                {card.cta}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── AI generator form ─────────────────────────────────────────────────────────
function AIGeneratorSection() {
  const navigate = useNavigate();
  const [exam, setExam] = useState(EXAM_OPTIONS[0]);
  const [subject, setSubject] = useState(SUBJECT_OPTIONS[0]);
  const [difficulty, setDifficulty] = useState(DIFFICULTY_OPTIONS[1]);
  const [count, setCount] = useState(25);

  function generate() {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    const ts = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}`;
    const testId = `ai_gen_${exam.replace(/\s+/g, "_")}_${subject}_${difficulty.toLowerCase()}_${ts}`;
    const seed = `${exam}_${subject}_${difficulty}_${getTodayDateKey()}`;
    const diffMap: Record<string, "easy" | "medium" | "hard"> = {
      Easy: "easy",
      Medium: "medium",
      Hard: "hard",
    };
    const targetDiff = diffMap[difficulty] ?? "medium";
    const pool = MOCK_QUESTIONS.filter(
      (q) => !q.difficulty || q.difficulty === targetDiff,
    );
    const source = pool.length >= count ? pool : MOCK_QUESTIONS;
    const shuffled = seededShuffle(source, seed).slice(0, count);
    const questions = shuffled.map((q, i) => ({
      ...q,
      id: `${testId}-q${i + 1}`,
      questionNo: i + 1,
      testId,
    }));
    localStorage.setItem(
      `lda_exam_questions_${testId}`,
      JSON.stringify(questions),
    );
    void navigate({ to: "/tests/$testId/exam", params: { testId } });
  }

  const selectCls =
    "flex-1 h-9 text-xs rounded-lg border border-border bg-card text-foreground px-2 focus:outline-none focus:border-accent/60 min-w-0";

  return (
    <section
      className="rounded-2xl border border-accent/40 bg-card p-5 space-y-4 shadow-md"
      data-ocid="mock_test.ai_generator_section"
    >
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center shrink-0">
          <Brain className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h2 className="font-display font-bold text-base text-foreground">
            🤖 AI Mock Test बनाओ
          </h2>
          <p className="text-[11px] text-muted-foreground">
            Powered by AI • Fresh questions every attempt
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label
            htmlFor="gen-exam"
            className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider"
          >
            Exam Type
          </label>
          <select
            id="gen-exam"
            value={exam}
            onChange={(e) => setExam(e.target.value)}
            className={selectCls}
            data-ocid="mock_test.generator_exam_select"
          >
            {EXAM_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <label
            htmlFor="gen-subject"
            className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider"
          >
            Subject
          </label>
          <select
            id="gen-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className={selectCls}
            data-ocid="mock_test.generator_subject_select"
          >
            {SUBJECT_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <label
            htmlFor="gen-difficulty"
            className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider"
          >
            Difficulty
          </label>
          <select
            id="gen-difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className={selectCls}
            data-ocid="mock_test.generator_difficulty_select"
          >
            {DIFFICULTY_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <label
            htmlFor="gen-count"
            className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider"
          >
            Questions
          </label>
          <select
            id="gen-count"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className={selectCls}
            data-ocid="mock_test.generator_count_select"
          >
            {QUESTION_COUNT_OPTIONS.map((n) => (
              <option key={n} value={n}>
                {n} Questions
              </option>
            ))}
          </select>
        </div>
      </div>

      <Button
        className="w-full h-11 bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-sm gap-2 shadow-sm"
        onClick={generate}
        data-ocid="mock_test.generator_start_button"
      >
        <Sparkles className="w-4 h-4" />
        Generate &amp; Start Test →
      </Button>
    </section>
  );
}

// ─── Premium package cards ────────────────────────────────────────────────────
function PremiumSection() {
  const premiumSeries = MOCK_TEST_SERIES.filter(
    (t) => !t.isFree && t.price > 0,
  ).slice(0, 4);
  if (premiumSeries.length === 0) return null;
  return (
    <section data-ocid="mock_test.premium_section">
      <SectionHeading
        title="⭐ Premium Test Packages"
        count={premiumSeries.length}
      />
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Complete mock packages with All India Rank · PYQ Analysis · Result PDF
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {premiumSeries.map((series, idx) => {
          const waMsg = encodeURIComponent(
            `Hi, I want to buy "${series.title}" test series. Please share payment details.`,
          );
          const waLink = `https://wa.me/91${WHATSAPP_NUMBER}?text=${waMsg}`;
          const originalPrice = Math.round(series.price * 3.5);
          const discountPct = Math.round(
            ((originalPrice - series.price) / originalPrice) * 100,
          );
          return (
            <div
              key={series.id}
              className="relative bg-card rounded-xl border border-border overflow-hidden hover:border-accent/50 hover:shadow-lg hover:scale-[1.015] transition-all duration-200 flex flex-col"
              data-ocid={`mock_test.premium_card.${idx + 1}`}
            >
              <div className="absolute top-0 right-0 z-10">
                <div className="bg-destructive text-destructive-foreground text-[9px] font-bold px-2 py-1 rounded-bl-lg">
                  {discountPct}% OFF
                </div>
              </div>
              <div className="p-3.5 flex flex-col gap-2.5 flex-1">
                <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30">
                  PREMIUM
                </span>
                <h3 className="font-display font-bold text-sm text-foreground leading-snug line-clamp-2 min-h-[2.5rem]">
                  {series.title}
                </h3>
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3 h-3" />
                    {series.totalQuestions} Qs
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {series.durationMinutes}m
                  </span>
                </div>
                <div className="flex-1" />
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-base text-accent flex items-center gap-0.5">
                    <IndianRupee className="w-3.5 h-3.5" />
                    {series.price}
                  </span>
                  <span className="text-xs text-muted-foreground line-through flex items-center gap-0.5">
                    <IndianRupee className="w-3 h-3" />
                    {originalPrice}
                  </span>
                </div>
                <a href={waLink} target="_blank" rel="noopener noreferrer">
                  <Button
                    size="sm"
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xs h-9"
                    data-ocid={`mock_test.premium_unlock_button.${idx + 1}`}
                  >
                    🔓 Unlock Now
                  </Button>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ─── All India Rank banner ─────────────────────────────────────────────────────
function AIRBanner() {
  return (
    <div
      className="rounded-2xl border border-accent/40 bg-gradient-to-r from-accent/10 to-primary/10 px-5 py-4 flex items-center gap-4"
      data-ocid="mock_test.air_banner"
    >
      <div className="w-12 h-12 rounded-full bg-accent/20 border-2 border-accent/40 flex items-center justify-center shrink-0">
        <Trophy className="w-6 h-6 text-accent" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-display font-bold text-foreground text-base">
          🏆 All India Rank में आएं
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          हर mock test के बाद आपकी All India Rank calculate होती है — 2,50,000+
          students के बीच
        </p>
      </div>
      <Link to="/tests" className="shrink-0">
        <Button
          size="sm"
          className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xs h-9 whitespace-nowrap"
          data-ocid="mock_test.air_cta_button"
        >
          See Rank →
        </Button>
      </Link>
    </div>
  );
}

// ─── Teacher Uploaded test card ────────────────────────────────────────────────
function TeacherTestCard({
  test,
  index,
  onStart,
}: {
  test: MockTestEntry;
  index: number;
  onStart: (test: MockTestEntry) => void;
}) {
  const waMsg = encodeURIComponent(
    `Hi, I want to unlock "${test.title}" mock test. Please share payment details.`,
  );
  const waLink = `https://wa.me/91${WHATSAPP_NUMBER}?text=${waMsg}`;

  return (
    <div
      className="relative bg-card rounded-xl border border-amber-500/30 overflow-hidden hover:border-amber-500/60 hover:shadow-lg hover:scale-[1.015] transition-all duration-200 flex flex-col"
      data-ocid={`mock_test.teacher_uploaded_card.${index}`}
    >
      {/* Teacher Upload badge */}
      <div className="absolute top-2.5 right-2.5 z-10">
        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-600 text-white tracking-wide">
          TEACHER
        </span>
      </div>

      <div className="p-3.5 flex flex-col gap-2.5 flex-1">
        {/* Exam badge */}
        <div className="flex items-center gap-1.5 flex-wrap pr-16">
          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-900/60 text-amber-300 border border-amber-700/40">
            {test.examCategory}
          </span>
          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30">
            📋 UPLOAD
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-sm text-foreground leading-snug line-clamp-2 min-h-[2.5rem]">
          {test.title}
        </h3>

        {/* Meta */}
        <div className="flex items-center gap-2.5 text-[10px] text-muted-foreground flex-wrap">
          <span className="flex items-center gap-1">
            <BookOpen className="w-3 h-3" />
            {test.totalQuestions > 0 ? `${test.totalQuestions} Qs` : "PDF"}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {test.durationMinutes}m
          </span>
          <span
            className={`text-[9px] font-medium ${
              test.difficultyLevel === "Easy"
                ? "text-green-400"
                : test.difficultyLevel === "Hard"
                  ? "text-red-400"
                  : "text-amber-400"
            }`}
          >
            {test.difficultyLevel}
          </span>
        </div>

        {/* Mode badge */}
        <div>
          <span
            className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${test.isPdfMode ? "bg-blue-900/50 text-blue-300" : "bg-purple-900/50 text-purple-300"}`}
          >
            {test.isPdfMode
              ? "📄 PDF Viewer"
              : `🤖 ${test.questions.length} MCQs`}
          </span>
        </div>

        <div className="flex-1" />

        {/* CTA */}
        {test.isPaid ? (
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <span className="font-display font-bold text-base text-accent flex items-center gap-0.5">
                <IndianRupee className="w-3.5 h-3.5" />
                {test.price}
              </span>
            </div>
            <a href={waLink} target="_blank" rel="noopener noreferrer">
              <Button
                size="sm"
                className="w-full bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs h-9"
                data-ocid={`mock_test.teacher_unlock_button.${index}`}
              >
                🔓 Unlock — ₹{test.price}
              </Button>
            </a>
          </div>
        ) : (
          <div className="space-y-2">
            <span className="text-xs font-bold bg-green-500 text-white px-2.5 py-0.5 rounded-full">
              FREE
            </span>
            <Button
              size="sm"
              className="w-full bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs h-9"
              onClick={() => onStart(test)}
              data-ocid={`mock_test.teacher_start_button.${index}`}
            >
              ▶ Start Test
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MCQ Test Modal ───────────────────────────────────────────────────────────
interface MCQTestModalProps {
  test: MockTestEntry;
  onClose: () => void;
}

function MCQTestModal({ test, onClose }: MCQTestModalProps) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<(number | null)[]>(
    Array(test.questions.length).fill(null),
  );
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(test.durationMinutes * 60);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current ?? undefined);
          setSubmitted(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  function handleSelect(optIdx: number) {
    if (submitted) return;
    const next = [...selected];
    next[current] = optIdx;
    setSelected(next);
  }

  function handleSubmit() {
    if (timerRef.current) clearInterval(timerRef.current);
    setSubmitted(true);
    localStorage.setItem(`lda_test_completed_${test.id}`, "1");
  }

  function pad(n: number) {
    return String(n).padStart(2, "0");
  }
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  const score = submitted
    ? test.questions.reduce((acc, q, i) => {
        if (q.correctOptionIndex >= 0 && selected[i] === q.correctOptionIndex)
          return acc + 1;
        return acc;
      }, 0)
    : 0;

  const q: ParsedQuestion = test.questions[current];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-gray-950 text-white overflow-hidden"
      data-ocid="mock_test.mcq_modal"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-900 border-b border-gray-800 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs font-bold text-amber-400 truncate max-w-[160px]">
            {test.title}
          </span>
          <span className="text-[10px] text-gray-500">
            {current + 1}/{test.questions.length}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {!submitted && (
            <span
              className={`flex items-center gap-1 text-xs font-bold font-mono ${timeLeft < 60 ? "text-red-400" : "text-green-400"}`}
              data-ocid="mock_test.mcq_timer"
            >
              <Clock className="w-3.5 h-3.5" />
              {pad(mins)}:{pad(secs)}
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-full bg-gray-800 hover:bg-gray-700 text-gray-400"
            aria-label="Close test"
            data-ocid="mock_test.mcq_close_button"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {submitted ? (
        /* Score screen */
        <div
          className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-5"
          data-ocid="mock_test.mcq_result"
        >
          <div className="w-20 h-20 rounded-full bg-accent/20 border-4 border-accent/40 flex items-center justify-center">
            <Trophy className="w-10 h-10 text-accent" />
          </div>
          <div>
            <p className="text-3xl font-display font-bold text-foreground">
              {score}/{test.questions.length}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {score >= test.questions.length * 0.8
                ? "🎉 Excellent! Bahut achha kiya!"
                : score >= test.questions.length * 0.5
                  ? "👍 Good! Aur practice karo"
                  : "💪 Keep practicing! Tum kar sakte ho!"}
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap justify-center text-sm">
            <span className="px-3 py-1 rounded-full bg-green-900/40 text-green-400 font-semibold">
              ✅ Correct: {score}
            </span>
            <span className="px-3 py-1 rounded-full bg-red-900/40 text-red-400 font-semibold">
              ❌ Wrong: {test.questions.length - score}
            </span>
          </div>
          <Button
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold gap-2 mt-2"
            onClick={onClose}
            data-ocid="mock_test.mcq_done_button"
          >
            <CheckCircle className="w-4 h-4" />
            Done
          </Button>
        </div>
      ) : (
        /* Question view */
        <div className="flex-1 flex flex-col overflow-y-auto">
          {/* Progress bar */}
          <div className="h-1 bg-gray-800">
            <div
              className="h-1 bg-accent transition-all duration-300"
              style={{
                width: `${((current + 1) / test.questions.length) * 100}%`,
              }}
            />
          </div>

          <div className="flex-1 px-4 py-5 max-w-2xl mx-auto w-full">
            {/* Question */}
            <p className="font-semibold text-sm text-foreground leading-relaxed mb-5">
              <span className="text-accent font-bold mr-2">
                Q{current + 1}.
              </span>
              {q.questionText}
            </p>

            {/* Options */}
            <div className="space-y-2.5">
              {q.options.map((opt, oi) => (
                <button
                  key={`${q.questionText.slice(0, 20)}-opt-${oi}`}
                  type="button"
                  onClick={() => handleSelect(oi)}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                    selected[current] === oi
                      ? "bg-accent/20 border-accent text-foreground"
                      : "bg-card border-border text-foreground hover:border-accent/50 hover:bg-accent/5"
                  }`}
                  data-ocid={`mock_test.mcq_option.${oi + 1}`}
                >
                  <span className="font-bold text-accent mr-2">
                    {["A", "B", "C", "D"][oi]}.
                  </span>
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom nav */}
          <div className="shrink-0 px-4 py-4 border-t border-gray-800 flex items-center justify-between gap-3 bg-gray-900/90">
            <Button
              variant="outline"
              size="sm"
              disabled={current === 0}
              onClick={() => setCurrent((c) => c - 1)}
              className="border-border text-foreground"
              data-ocid="mock_test.mcq_prev_button"
            >
              ← Prev
            </Button>
            <span className="text-xs text-muted-foreground">
              {selected.filter((s) => s !== null).length}/
              {test.questions.length} answered
            </span>
            {current < test.questions.length - 1 ? (
              <Button
                size="sm"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold"
                onClick={() => setCurrent((c) => c + 1)}
                data-ocid="mock_test.mcq_next_button"
              >
                Next →
              </Button>
            ) : (
              <Button
                size="sm"
                className="bg-green-600 hover:bg-green-500 text-white font-bold"
                onClick={handleSubmit}
                data-ocid="mock_test.mcq_submit_button"
              >
                Submit
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── PDF Test Modal ────────────────────────────────────────────────────────────
interface PdfTestModalProps {
  test: MockTestEntry;
  onClose: () => void;
}

function PdfTestModal({ test, onClose }: PdfTestModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(test.durationMinutes * 60);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current ?? undefined);
          setSubmitted(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  function pad(n: number) {
    return String(n).padStart(2, "0");
  }
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  function handleSubmit() {
    if (timerRef.current) clearInterval(timerRef.current);
    setSubmitted(true);
    localStorage.setItem(`lda_test_completed_${test.id}`, "1");
  }

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-gray-950 text-white overflow-hidden"
      data-ocid="mock_test.pdf_modal"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-900 border-b border-gray-800 shrink-0">
        <span className="text-xs font-bold text-amber-400 truncate max-w-[200px]">
          {test.title}
        </span>
        <div className="flex items-center gap-3">
          {!submitted && (
            <span
              className={`flex items-center gap-1 text-xs font-bold font-mono ${timeLeft < 60 ? "text-red-400" : "text-green-400"}`}
              data-ocid="mock_test.pdf_timer"
            >
              <Clock className="w-3.5 h-3.5" />
              {pad(mins)}:{pad(secs)}
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-full bg-gray-800 hover:bg-gray-700 text-gray-400"
            aria-label="Close test"
            data-ocid="mock_test.pdf_close_button"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {submitted ? (
        <div
          className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-5"
          data-ocid="mock_test.pdf_result"
        >
          <CheckCircle className="w-16 h-16 text-green-400" />
          <div>
            <p className="text-xl font-display font-bold text-foreground">
              Test Submitted! ✅
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              आपने {test.title} complete kiya!
            </p>
          </div>
          <Button
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold gap-2"
            onClick={onClose}
            data-ocid="mock_test.pdf_done_button"
          >
            Done
          </Button>
        </div>
      ) : (
        <>
          {/* PDF viewer */}
          <div className="flex-1 overflow-hidden">
            <iframe
              src={test.fileUrl}
              title={test.title}
              className="w-full h-full border-0"
              data-ocid="mock_test.pdf_viewer"
            />
          </div>
          {/* Submit bar */}
          <div className="shrink-0 px-4 py-3 border-t border-gray-800 flex items-center justify-between bg-gray-900">
            <p className="text-xs text-muted-foreground">
              PDF review karke Submit karo
            </p>
            <Button
              size="sm"
              className="bg-green-600 hover:bg-green-500 text-white font-bold"
              onClick={handleSubmit}
              data-ocid="mock_test.pdf_submit_button"
            >
              Submit Test
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

// ─── Teacher Uploaded section ─────────────────────────────────────────────────
function TeacherUploadedSection({
  onStartTest,
}: {
  onStartTest: (test: MockTestEntry) => void;
}) {
  const tests = lsGet<MockTestEntry>("lda_mock_tests");
  if (tests.length === 0) return null;
  return (
    <section data-ocid="mock_test.teacher_section">
      <SectionHeading title="📋 Teacher Uploaded Tests" count={tests.length} />
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Mahendra Sir द्वारा upload किए गए PDF mock tests — Army GD, SSC, Police,
        Railway
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {tests.map((test, idx) => (
          <TeacherTestCard
            key={test.id}
            test={test}
            index={idx + 1}
            onStart={onStartTest}
          />
        ))}
      </div>
    </section>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function MockTest() {
  const navigate = useNavigate();
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [subFilter, setSubFilter] = useState<SubFilter>("All");
  const [search, setSearch] = useState("");
  const [activeTest, setActiveTest] = useState<MockTestEntry | null>(null);

  const baseFiltered = filterByCategory(MOCK_TEST_SERIES, category);
  const subFiltered = filterBySub(baseFiltered, subFilter);
  const finalFiltered = search
    ? subFiltered.filter((t) =>
        t.title.toLowerCase().includes(search.toLowerCase()),
      )
    : subFiltered;

  const showAISection = category === "AI Tests";
  const showTeacherSection =
    category === "All" || category === "Teacher Uploaded";

  function handleStartTeacherTest(test: MockTestEntry) {
    setActiveTest(test);
  }

  return (
    <Layout>
      {/* Active test modal */}
      {activeTest &&
        (activeTest.isPdfMode ? (
          <PdfTestModal test={activeTest} onClose={() => setActiveTest(null)} />
        ) : (
          <MCQTestModal test={activeTest} onClose={() => setActiveTest(null)} />
        ))}

      {/* ── Hero ── */}
      <div
        className="bg-primary text-primary-foreground"
        data-ocid="mock_test.hero_section"
      >
        <div className="max-w-5xl mx-auto px-4 py-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <RefreshCw className="w-4 h-4 text-accent" />
                <span className="text-[11px] font-semibold text-accent uppercase tracking-wider">
                  by Mahendra Sir | No. 1 Defence Teacher
                </span>
              </div>
              <h1 className="font-display font-bold text-2xl sm:text-3xl text-primary-foreground leading-tight">
                Mock Test Series
              </h1>
              <p className="text-sm text-primary-foreground/70 mt-1.5">
                AI-powered tests for Army, SSC, Railway &amp; MP Govt Exams
              </p>
            </div>
            <div className="flex flex-col items-end gap-2 shrink-0">
              <LanguageToggle />
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-4 gap-3 mt-5">
            {[
              { icon: Users, value: "2,50,000+", label: "Students" },
              { icon: BookOpen, value: "500+", label: "Mock Tests" },
              { icon: Trophy, value: "All India", label: "Rank" },
              { icon: Star, value: "AI", label: "Powered" },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center">
                <Icon className="w-4 h-4 mx-auto mb-1 text-accent" />
                <p className="font-display font-bold text-sm sm:text-base text-primary-foreground leading-tight">
                  {value}
                </p>
                <p className="text-[10px] text-primary-foreground/60">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-5 space-y-6">
        {/* ── Category filter pills ── */}
        <div>
          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2.5">
            Category
          </p>
          <div
            className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 no-scrollbar"
            data-ocid="mock_test.category_pills"
          >
            {CATEGORY_FILTERS.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCategory(cat.id);
                  setSubFilter("All");
                }}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap border shrink-0 transition-all duration-200 ${
                  category === cat.id
                    ? cat.id === "Teacher Uploaded"
                      ? "bg-amber-600 text-white border-amber-500 shadow-sm"
                      : "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-transparent text-muted-foreground border-white/15 hover:border-white/30 hover:text-foreground"
                }`}
                data-ocid={`mock_test.category_pill.${cat.id.toLowerCase().replace(/\s+/g, "_")}`}
              >
                <span className="text-sm leading-none">{cat.icon}</span>
                {cat.id}
              </button>
            ))}
          </div>
        </div>

        {/* ── Sub-filter tabs ── */}
        <div
          className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 no-scrollbar"
          data-ocid="mock_test.sub_filter_tabs"
        >
          {SUB_FILTERS.map((sf) => (
            <button
              key={sf}
              type="button"
              onClick={() => setSubFilter(sf)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border shrink-0 transition-all duration-200 ${
                subFilter === sf
                  ? "bg-accent text-accent-foreground border-accent shadow-sm"
                  : "bg-card text-foreground border-border hover:border-accent/40 hover:bg-muted/50"
              }`}
              data-ocid={`mock_test.sub_filter.${sf.toLowerCase()}`}
            >
              {sf}
            </button>
          ))}
        </div>

        {/* ── Teacher Uploaded tests (near top) ── */}
        {showTeacherSection && (
          <TeacherUploadedSection onStartTest={handleStartTeacherTest} />
        )}

        {/* ── Free AI Tests section ── */}
        <FreeAISection />

        {/* ── AIR Banner ── */}
        <AIRBanner />

        {/* ── AI Generator section (when AI Tests category selected) ── */}
        {showAISection && (
          <div className="space-y-4" data-ocid="mock_test.ai_section">
            <AIGeneratorSection />
            <div className="text-center pt-2">
              <Link to="/ai-tests">
                <Button
                  variant="outline"
                  className="border-violet-500/40 text-violet-400 hover:bg-violet-500/10 gap-2"
                  data-ocid="mock_test.advanced_ai_button"
                >
                  <Sparkles className="w-4 h-4" />
                  Advanced AI Test Generator →
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* ── Test Series Grid ── */}
        {category !== "Teacher Uploaded" && (
          <section data-ocid="mock_test.series_section">
            {/* Search + count row */}
            <div className="flex items-center gap-3 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Test खोजें... (e.g. SSC GD Mock Test)"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 h-10 text-sm bg-card"
                  data-ocid="mock_test.search_input"
                />
              </div>
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="text-xs text-primary hover:underline whitespace-nowrap"
                  data-ocid="mock_test.clear_search"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center justify-between mb-3">
              <SectionHeading
                title="📋 Mock Test Series"
                count={finalFiltered.length}
              />
            </div>

            {finalFiltered.length === 0 ? (
              <div
                className="text-center py-12 bg-card border border-border rounded-2xl"
                data-ocid="mock_test.empty_state"
              >
                <div className="text-4xl mb-3">🔍</div>
                <p className="font-bold text-foreground mb-1">
                  कोई test नहीं मिला
                </p>
                <p className="text-xs text-muted-foreground mb-4">
                  अलग category या search term try करें
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                    setSubFilter("All");
                  }}
                  data-ocid="mock_test.clear_filters_button"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div
                className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3"
                data-ocid="mock_test.series_list"
              >
                {finalFiltered.map((test, idx) => (
                  <TestSeriesCard key={test.id} test={test} index={idx + 1} />
                ))}
              </div>
            )}
          </section>
        )}

        {/* ── Teacher Uploaded full list when filter active ── */}
        {category === "Teacher Uploaded" && (
          <section data-ocid="mock_test.teacher_only_section">
            <TeacherUploadedSection onStartTest={handleStartTeacherTest} />
            {lsGet<MockTestEntry>("lda_mock_tests").length === 0 && (
              <div
                className="text-center py-12 bg-card border border-border rounded-2xl"
                data-ocid="mock_test.teacher_empty_state"
              >
                <div className="text-4xl mb-3">📋</div>
                <p className="font-bold text-foreground mb-1">
                  कोई teacher uploaded test नहीं है
                </p>
                <p className="text-xs text-muted-foreground mb-4">
                  Mahendra Sir Teacher Dashboard से PDF tests upload करेंगे
                </p>
              </div>
            )}
          </section>
        )}

        {/* ── AI Generator (when not in AI tab) ── */}
        {!showAISection && <AIGeneratorSection />}

        {/* ── Premium Packages ── */}
        <PremiumSection />

        {/* ── Bottom CTA ── */}
        <div
          className="rounded-2xl bg-primary/10 border border-primary/30 px-5 py-5 text-center space-y-3"
          data-ocid="mock_test.bottom_cta"
        >
          <p className="font-display font-bold text-lg text-foreground">
            🚀 तैयार हो जाओ — Exam में Top करो!
          </p>
          <p className="text-xs text-muted-foreground">
            Mahendra Sir के guidance में हजारों students ने Army, SSC, Railway में
            selection पाई है
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold gap-2"
              onClick={() => void navigate({ to: "/exam-subject-test" })}
              data-ocid="mock_test.bottom_free_test_button"
            >
              <Zap className="w-4 h-4" />
              Free Test दो अभी
            </Button>
            <Link to="/courses">
              <Button
                variant="outline"
                className="border-border hover:border-primary/50 gap-2"
                data-ocid="mock_test.bottom_courses_button"
              >
                <BookOpen className="w-4 h-4" />
                Courses देखें
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
