import AITestCard from "@/components/AITestCard";
import EmptyState from "@/components/EmptyState";
import LanguageToggle from "@/components/LanguageToggle";
import Layout from "@/components/Layout";
import { TestSeriesCard } from "@/components/TestSeriesCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MOCK_QUESTIONS, MOCK_TEST_SERIES } from "@/data/mock";
import { getDailyQuestions, getTodayDateKey } from "@/pages/DailyTest";
import type { AIGeneratedTest } from "@/types";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  CalendarCheck,
  CheckCircle,
  Clock,
  Flame,
  IndianRupee,
  Lock,
  RefreshCw,
  Search,
  Sparkles,
  Star,
  Target,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";

const HISTORY_KEY = "lda_ai_history";
const QUOTA_KEY = "lda_ai_quota";
const FREE_QUOTA = 1;

function getDailyTestResult(dateKey: string): {
  score: number;
  total: number;
  completedAt: string;
} | null {
  try {
    const raw = localStorage.getItem(`lda_daily_test_${dateKey}`);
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

/* ── EXAM + SUBJECT TEST CARD ── */
function ExamSubjectTestCard() {
  return (
    <div
      className="relative rounded-2xl border-2 border-accent bg-card overflow-hidden shadow-lg"
      data-ocid="tests.exam_subject_card"
    >
      <div className="h-1.5 w-full bg-accent" />
      <div className="absolute top-3.5 right-3.5 z-10">
        <span className="text-[10px] font-bold bg-accent text-accent-foreground px-2 py-0.5 rounded-full">
          NEW
        </span>
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-start gap-3 pr-14">
          <div className="w-10 h-10 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center shrink-0">
            <Target className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h3 className="font-display font-bold text-foreground text-sm">
              🎯 Exam + Subject Test
            </h3>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              SSC / Army / Police | रोज़ नये 25 Questions
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-muted-foreground flex-wrap">
          <span className="flex items-center gap-1">
            <BookOpen className="w-3 h-3" />
            25 Questions
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            30 min
          </span>
          <span className="flex items-center gap-1">
            <RefreshCw className="w-3 h-3" />
            Daily Refresh
          </span>
        </div>
        <Link to="/exam-subject-test" className="block">
          <Button
            size="sm"
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xs h-9 gap-1.5"
            data-ocid="tests.exam_subject_start_button"
          >
            <Target className="w-3.5 h-3.5" />
            Exam + Subject चुनें
          </Button>
        </Link>
      </div>
    </div>
  );
}

/* ── DAILY TEST CARD ── */
function DailyTestHighlightCard() {
  const navigate = useNavigate();
  const dateKey = getTodayDateKey();
  const countdown = useMidnightCountdown();
  const completed = getDailyTestResult(dateKey);
  const pct = completed
    ? Math.round((completed.score / completed.total) * 100)
    : null;

  function startDailyTest() {
    const testId = `daily-test-${dateKey}`;
    const dailyQuestions = getDailyQuestions(MOCK_QUESTIONS);
    localStorage.setItem(
      `lda_exam_questions_${testId}`,
      JSON.stringify(dailyQuestions),
    );
    void navigate({ to: "/tests/$testId/exam", params: { testId } });
  }

  return (
    <div
      className="relative rounded-2xl border-2 border-accent bg-card overflow-hidden shadow-lg"
      data-ocid="tests.daily_test_card"
    >
      <div className="h-1.5 w-full bg-accent" />
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center shrink-0">
              <Flame className="w-5 h-5 text-accent" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-[10px] font-bold bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Flame className="w-2.5 h-2.5" />🔥 आज का Test
                </span>
              </div>
              <h3 className="font-display font-bold text-foreground text-sm">
                AI Daily Test — 20 Questions
              </h3>
              <p className="text-[11px] text-muted-foreground">
                Maths · GK · Reasoning · Science · English
              </p>
            </div>
          </div>
          {completed ? (
            <span className="text-[10px] font-bold bg-green-500/15 text-green-500 border border-green-500/30 px-2 py-0.5 rounded-full shrink-0 flex items-center gap-1">
              <CheckCircle className="w-2.5 h-2.5" />
              Done
            </span>
          ) : (
            <span className="text-[10px] font-bold bg-accent/15 text-accent border border-accent/30 px-2 py-0.5 rounded-full shrink-0">
              FREE
            </span>
          )}
        </div>
        <div className="flex items-center gap-3 text-[11px] text-muted-foreground flex-wrap">
          <span className="flex items-center gap-1">
            <BookOpen className="w-3 h-3" />
            20 Questions
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            20 min
          </span>
          <span className="flex items-center gap-1">
            <RefreshCw className="w-3 h-3" />
            Reset in{" "}
            <span className="font-mono font-semibold text-accent ml-1">
              {countdown}
            </span>
          </span>
        </div>
        {completed ? (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-accent" />
              <span className="text-xs font-bold text-foreground">
                Score: {completed.score}/{completed.total} • {pct}%
              </span>
              <span className="text-xs text-muted-foreground">
                • 🌅 कल फिर आना!
              </span>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                className="flex-1 text-xs h-8"
                onClick={startDailyTest}
                data-ocid="tests.daily_practice_again_button"
              >
                Practice Again
              </Button>
              <Link to="/daily-test" className="flex-1">
                <Button
                  size="sm"
                  className="w-full bg-accent/20 hover:bg-accent/30 text-accent border border-accent/40 font-bold text-xs h-8"
                  data-ocid="tests.daily_view_button"
                >
                  View Details
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="flex gap-2">
            <Button
              size="sm"
              className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xs h-9 gap-1"
              onClick={startDailyTest}
              data-ocid="tests.daily_start_now_button"
            >
              <Zap className="w-3.5 h-3.5" />
              Start Now — Free
            </Button>
            <Link to="/daily-test">
              <Button
                size="sm"
                variant="outline"
                className="text-xs h-9 px-3 border-border"
                data-ocid="tests.daily_details_button"
              >
                Details
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

function getAIHistory(): AIGeneratedTest[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as AIGeneratedTest[];
  } catch {
    return [];
  }
}

function getAIQuotaUsed(): number {
  try {
    const raw = localStorage.getItem(QUOTA_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw) as { date: string; count: number };
    const today = new Date().toISOString().slice(0, 10);
    if (parsed.date !== today) return 0;
    return parsed.count;
  } catch {
    return 0;
  }
}

type TabId =
  | "all"
  | "daily"
  | "weekly"
  | "mock"
  | "pyq"
  | "defence"
  | "ssc"
  | "railway"
  | "police"
  | "mp_govt"
  | "banking"
  | "ai";
type MainTabId = "defence" | "mp_govt";

const DEFENCE_TABS: { id: TabId; label: string; icon: string }[] = [
  { id: "all", label: "All Tests", icon: "🎯" },
  { id: "daily", label: "Daily", icon: "📅" },
  { id: "weekly", label: "Weekly", icon: "📆" },
  { id: "mock", label: "Mock Test", icon: "🏆" },
  { id: "pyq", label: "PYQ", icon: "📜" },
  { id: "ai", label: "AI Tests", icon: "🤖" },
];

const MP_GOVT_TABS: { id: TabId; label: string; icon: string }[] = [
  { id: "all", label: "All Tests", icon: "🎯" },
  { id: "mp_govt", label: "MP Govt", icon: "🏛️" },
  { id: "police", label: "Police/SI", icon: "👮" },
  { id: "banking", label: "Banking", icon: "🏦" },
  { id: "railway", label: "Railway", icon: "🚂" },
  { id: "ssc", label: "SSC", icon: "📘" },
  { id: "ai", label: "AI Tests", icon: "🤖" },
];

// WI-style category filter pills
type CategoryFilter =
  | "All"
  | "Defence"
  | "MP Govt"
  | "SSC"
  | "Railway"
  | "Banking"
  | "MPTET"
  | "Police";

const CATEGORY_FILTERS: { id: CategoryFilter; icon: string }[] = [
  { id: "All", icon: "🎯" },
  { id: "Defence", icon: "🪖" },
  { id: "SSC", icon: "📘" },
  { id: "Railway", icon: "🚂" },
  { id: "MP Govt", icon: "🏛️" },
  { id: "MPTET", icon: "📝" },
  { id: "Police", icon: "👮" },
  { id: "Banking", icon: "🏦" },
];

type ExamTabId =
  | "All"
  | "Army GD"
  | "SSC GD"
  | "Airforce"
  | "Navy"
  | "Police"
  | "Forest Guard";

const EXAM_TABS: { id: ExamTabId; icon: string }[] = [
  { id: "All", icon: "🎯" },
  { id: "Army GD", icon: "🪖" },
  { id: "SSC GD", icon: "📘" },
  { id: "Airforce", icon: "✈️" },
  { id: "Navy", icon: "⚓" },
  { id: "Police", icon: "👮" },
  { id: "Forest Guard", icon: "🌲" },
];

const AIR_TOPPER_MAP: Record<ExamTabId, string> = {
  All: "2,50,000+",
  "Army GD": "1,85,432",
  "SSC GD": "2,12,847",
  Airforce: "98,231",
  Navy: "76,504",
  Police: "1,43,220",
  "Forest Guard": "52,117",
};

const EXAM_BADGE_COLORS: Record<string, string> = {
  "Army GD": "bg-primary text-primary-foreground",
  "SSC GD": "bg-blue-700 text-white",
  Airforce: "bg-sky-600 text-white",
  Navy: "bg-blue-900 text-white",
  Police: "bg-violet-700 text-white",
  "Forest Guard": "bg-green-700 text-white",
  NDA: "bg-amber-700 text-white",
  BSF: "bg-orange-700 text-white",
  CRPF: "bg-red-700 text-white",
};

/* ── FREE WEEKLY HIGHLIGHT CARD ── */
function FreeWeeklyCard({ onStart }: { onStart: () => void }) {
  return (
    <div
      className="relative rounded-2xl border-2 border-accent bg-card overflow-hidden shadow-lg"
      data-ocid="tests.free_weekly_card"
    >
      <div className="h-1 w-full bg-accent" />
      <div className="p-4 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-base">🎯</span>
              <span className="text-[10px] font-bold text-accent uppercase tracking-wider">
                Free Weekly Test
              </span>
            </div>
            <h3 className="font-display font-bold text-foreground text-sm leading-snug">
              Army GD · SSC GD · NDA
            </h3>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              हर हफ्ते नया Test — Sunday Release
            </p>
          </div>
          <span className="shrink-0 text-[10px] font-bold bg-green-500/15 text-green-600 border border-green-500/30 px-2 py-1 rounded-full">
            FREE
          </span>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <BookOpen className="w-3 h-3" />
            50 Questions
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            60 min
          </span>
          <span className="flex items-center gap-1">
            <CalendarCheck className="w-3 h-3" />
            Sunday 8AM
          </span>
        </div>
        <Button
          size="sm"
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xs h-9"
          onClick={onStart}
          data-ocid="tests.free_weekly_start_button"
        >
          ▶ Start Free Test
        </Button>
      </div>
    </div>
  );
}

/* ── PAID PACKAGE CARD (WI-style) ── */
const PAID_PACKAGES = [
  {
    id: "pkg1",
    title: "Army GD Complete Mock Series",
    subtitle: "20 Full Mock Tests · CEE Pattern",
    exam: "Army GD",
    tests: 20,
    duration: 60,
    price: 149,
    originalPrice: 399,
    discountPct: 63,
  },
  {
    id: "pkg2",
    title: "SSC GD Premium Test Pack",
    subtitle: "50 Mock Tests + 10 PYQs",
    exam: "SSC GD",
    tests: 60,
    duration: 90,
    price: 199,
    originalPrice: 499,
    discountPct: 60,
  },
  {
    id: "pkg3",
    title: "NDA Full Mock Series 2026",
    subtitle: "15 Full Mocks + Subject Tests",
    exam: "NDA",
    tests: 15,
    duration: 150,
    price: 299,
    originalPrice: 699,
    discountPct: 57,
  },
  {
    id: "pkg4",
    title: "Defence Combo Pack",
    subtitle: "Army GD + Airforce + Navy — All in one",
    exam: "Multi",
    tests: 45,
    duration: 60,
    price: 299,
    originalPrice: 799,
    discountPct: 63,
  },
];

function PaidPackageCard({
  pkg,
  index,
}: { pkg: (typeof PAID_PACKAGES)[0]; index: number }) {
  const badgeColor = EXAM_BADGE_COLORS[pkg.exam] ?? "bg-muted text-foreground";
  return (
    <div
      className="relative bg-card rounded-xl border border-border overflow-hidden hover:border-accent/40 hover:shadow-md hover:scale-[1.015] transition-all duration-200 flex flex-col"
      data-ocid={`tests.paid_package.${index}`}
    >
      {/* Discount ribbon */}
      <div className="absolute top-0 right-0 z-10">
        <div className="bg-destructive text-destructive-foreground text-[9px] font-bold px-2 py-1 rounded-bl-lg">
          {pkg.discountPct}% OFF
        </div>
      </div>
      <div className="p-3.5 flex flex-col gap-2.5 flex-1">
        {/* Badges */}
        <div className="flex items-center gap-1.5 pr-12">
          <span
            className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${badgeColor}`}
          >
            {pkg.exam}
          </span>
          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30">
            MOCK SERIES
          </span>
        </div>
        {/* Title */}
        <h3 className="font-display font-bold text-sm text-foreground leading-snug line-clamp-2 min-h-[2.5rem]">
          {pkg.title}
        </h3>
        <p className="text-[11px] text-muted-foreground line-clamp-1">
          {pkg.subtitle}
        </p>
        {/* Meta */}
        <div className="flex items-center gap-2.5 text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <BookOpen className="w-3 h-3" />
            {pkg.tests} Tests
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {pkg.duration}m
          </span>
          <span className="flex items-center gap-1">
            <Lock className="w-3 h-3" />
            Premium
          </span>
        </div>
        <div className="flex-1" />
        {/* Price */}
        <div className="flex items-center gap-2 mt-auto">
          <span className="font-display font-bold text-base text-accent flex items-center gap-0.5">
            <IndianRupee className="w-3.5 h-3.5" />
            {pkg.price}
          </span>
          <span className="text-xs text-muted-foreground line-through flex items-center gap-0.5">
            <IndianRupee className="w-3 h-3" />
            {pkg.originalPrice}
          </span>
        </div>
        {/* CTA */}
        <div className="flex gap-1.5">
          <Button
            size="sm"
            className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xs h-9"
            data-ocid={`tests.paid_buy_button.${index}`}
          >
            Buy Now
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="text-xs h-9 px-2.5 border-border hover:border-accent/50"
            data-ocid={`tests.paid_view_button.${index}`}
          >
            Details
          </Button>
        </div>
      </div>
    </div>
  );
}

/* ── LIVE TIMER BANNER ── */
function LiveTimerBanner() {
  const [timeLeft, setTimeLeft] = useState(23 * 3600 + 47 * 60 + 12);
  useEffect(() => {
    const id = setInterval(
      () => setTimeLeft((t) => (t > 0 ? t - 1 : 86399)),
      1000,
    );
    return () => clearInterval(id);
  }, []);
  const h = String(Math.floor(timeLeft / 3600)).padStart(2, "0");
  const m = String(Math.floor((timeLeft % 3600) / 60)).padStart(2, "0");
  const s = String(timeLeft % 60).padStart(2, "0");
  return (
    <div
      className="bg-destructive/10 border-b border-destructive/30 px-4 py-2"
      data-ocid="tests.live_timer_banner"
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 text-destructive text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
            LIVE
          </span>
          <span className="text-xs font-medium text-foreground">
            ⏱ Live Test Active:{" "}
            <span className="text-accent font-semibold">SSC GD Daily Test</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-destructive" />
          <span className="text-xs text-muted-foreground">Ends in</span>
          <span className="font-mono font-bold text-sm text-destructive tabular-nums">
            {h}:{m}:{s}
          </span>
        </div>
      </div>
    </div>
  );
}

function filterByCategory(
  tests: typeof MOCK_TEST_SERIES,
  cat: CategoryFilter,
): typeof MOCK_TEST_SERIES {
  if (cat === "All") return tests;
  const map: Record<CategoryFilter, string[]> = {
    All: [],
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

/* ── SECTION HEADING ── */
function SectionHeading({
  title,
  count,
  accent,
}: { title: string; count?: number; accent?: string }) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
      <div className={`w-1 h-6 rounded-full ${accent ?? "bg-primary"}`} />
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

/* ── MAIN PAGE ── */
export default function Tests() {
  const navigate = useNavigate();
  const [mainTab, setMainTab] = useState<MainTabId>("defence");
  const [activeTab, setActiveTab] = useState<TabId>("all");
  const [examTab, setExamTab] = useState<ExamTabId>("All");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("All");
  const [search, setSearch] = useState("");
  const [aiHistory, setAiHistory] = useState<AIGeneratedTest[]>(() =>
    getAIHistory(),
  );

  useEffect(() => {
    if (activeTab === "ai") setAiHistory(getAIHistory());
  }, [activeTab]);

  const quotaUsed = getAIQuotaUsed();

  const DEFENCE_CATEGORIES = new Set([
    "defence",
    "ssc",
    "railway",
    "paramilitary",
    "intelligence",
    "daily",
    "subject",
  ]);
  const MP_GOVT_CATEGORIES = new Set([
    "mp_govt",
    "police",
    "banking",
    "railway",
    "ssc",
  ]);

  const currentTabs = mainTab === "defence" ? DEFENCE_TABS : MP_GOVT_TABS;

  const filtered = MOCK_TEST_SERIES.filter((t) => {
    const matchesTab = (() => {
      if (activeTab === "all") {
        if (mainTab === "defence") return DEFENCE_CATEGORIES.has(t.category);
        return MP_GOVT_CATEGORIES.has(t.category);
      }
      if (activeTab === "ai") return false;
      if (activeTab === "daily")
        return t.category === "daily" || t.type === "daily";
      if (activeTab === "weekly") return t.type === "weekly";
      if (activeTab === "mock") return t.type === "mock";
      if (activeTab === "pyq") return t.type === "pyq";
      return t.category === activeTab;
    })();
    const matchesSearch =
      !search || t.title.toLowerCase().includes(search.toLowerCase());
    const matchesExamTab = (() => {
      if (examTab === "All") return true;
      const label = examTab.toLowerCase();
      if (t.examCategory) return t.examCategory.toLowerCase().includes(label);
      if (t.examTags)
        return t.examTags.some((tag) => tag.toLowerCase().includes(label));
      return t.title.toLowerCase().includes(label);
    })();
    return matchesTab && matchesSearch && matchesExamTab;
  });

  // Apply WI-style category filter on top of the tab/exam filter
  const categoryFiltered = filterByCategory(filtered, categoryFilter);

  const freeTests = MOCK_TEST_SERIES.filter((t) => t.isFree);
  const paidTests = MOCK_TEST_SERIES.filter((t) => !t.isFree && t.price > 0);
  const showFreePaidSplit =
    activeTab === "all" &&
    examTab === "All" &&
    !search &&
    categoryFilter === "All";

  return (
    <Layout>
      {/* Hero Header */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-5xl mx-auto px-4 py-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-accent" />
                <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                  Defence Exam Test Series
                </span>
              </div>
              <h1 className="font-display font-bold text-2xl sm:text-3xl text-primary-foreground">
                Test Series
              </h1>
              <p className="text-sm text-primary-foreground/70 mt-1">
                Real exam interface · Timer · Instant Results · All India Rank
              </p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <Badge className="bg-accent text-accent-foreground font-bold text-xs shrink-0">
                {freeTests.length} FREE
              </Badge>
              <LanguageToggle />
            </div>
          </div>
          {/* Stats */}
          <div className="grid grid-cols-4 gap-3 mt-5">
            {[
              { icon: BookOpen, value: "500+", label: "Tests" },
              { icon: Star, value: "18", label: "Exams" },
              { icon: Users, value: "2.5L+", label: "Students" },
              { icon: Trophy, value: "98%", label: "Success" },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center">
                <Icon className="w-4 h-4 mx-auto mb-1 text-accent" />
                <p className="font-display font-bold text-base text-primary-foreground">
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

      <LiveTimerBanner />

      <div className="max-w-5xl mx-auto px-4 py-5 space-y-5">
        {/* Main tabs */}
        <div
          className="flex gap-1 bg-muted/60 p-1 rounded-xl border border-border"
          data-ocid="tests.main_tabs"
        >
          {(
            [
              { id: "defence" as MainTabId, label: "🪖 Defence Exams" },
              { id: "mp_govt" as MainTabId, label: "🏛️ MP Govt Jobs" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setMainTab(tab.id);
                setActiveTab("all");
                setCategoryFilter("All");
              }}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition-smooth ${
                mainTab === tab.id
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              data-ocid={`tests.main_tab.${tab.id}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* AIR Banner */}
        <div
          className="rounded-xl border border-accent/30 bg-accent/5 px-4 py-3 flex items-center gap-3"
          data-ocid="tests.air_info_banner"
        >
          <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5 text-accent" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-foreground">
              🏆 Apna All India Rank (AIR) Jaano!
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Test do → Instantly rank pao among{" "}
              <span className="font-semibold text-accent">
                {AIR_TOPPER_MAP[examTab]}
              </span>{" "}
              students
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search test series..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-10 text-sm bg-card"
            data-ocid="tests.search_input"
          />
        </div>

        {/* ── WI-style Category Filter Pills ── */}
        <div>
          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2.5">
            Category
          </p>
          <div
            className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 no-scrollbar"
            data-ocid="tests.category_filter_pills"
          >
            {CATEGORY_FILTERS.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap border shrink-0 transition-smooth ${
                  categoryFilter === cat.id
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-transparent text-muted-foreground border-white/15 hover:border-white/30 hover:text-foreground"
                }`}
                data-ocid={`tests.category_pill.${cat.id.toLowerCase().replace(/\s+/g, "_")}`}
              >
                <span className="text-sm leading-none">{cat.icon}</span>
                {cat.id}
              </button>
            ))}
          </div>
        </div>

        {/* Sub-tabs (type filter) */}
        <div
          className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 no-scrollbar"
          data-ocid="tests.tabs"
        >
          {currentTabs.map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border shrink-0 transition-smooth ${
                activeTab === tab.id
                  ? "bg-accent text-accent-foreground border-accent shadow-sm"
                  : "bg-card text-foreground border-border hover:border-accent/40 hover:bg-muted/50"
              }`}
              data-ocid={`tests.tab.${tab.id}`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Exam filter pills (secondary) */}
        {activeTab !== "ai" && (
          <div
            className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 no-scrollbar"
            data-ocid="tests.exam_tabs"
          >
            {EXAM_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setExamTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap border shrink-0 transition-smooth ${
                  examTab === tab.id
                    ? "bg-accent/20 text-accent border-accent/50"
                    : "bg-card text-muted-foreground border-border hover:border-accent/30 hover:text-foreground"
                }`}
                data-ocid={`tests.exam_tab.${tab.id.toLowerCase().replace(/\s+/g, "_")}`}
              >
                <span className="text-sm leading-none">{tab.icon}</span>
                {tab.id}
              </button>
            ))}
          </div>
        )}

        {/* ── CONTENT AREA ── */}
        {activeTab !== "ai" && showFreePaidSplit ? (
          <div className="space-y-10">
            {/* FREE SECTION */}
            <section>
              <SectionHeading
                title="Free Test Series"
                count={freeTests.length}
                accent="bg-green-500"
              />
              <div className="mb-5 space-y-3">
                <DailyTestHighlightCard />
                <ExamSubjectTestCard />
                <FreeWeeklyCard
                  onStart={() =>
                    void navigate({
                      to: "/tests/$testId/exam",
                      params: { testId: "weekly-01" },
                    })
                  }
                />
              </div>
              {/* Free tests grid — WI style */}
              <div
                className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3"
                data-ocid="tests.free_list"
              >
                {freeTests.slice(0, 6).map((test, idx) => (
                  <TestSeriesCard key={test.id} test={test} index={idx + 1} />
                ))}
              </div>
              {freeTests.length > 6 && (
                <button
                  type="button"
                  onClick={() => setActiveTab("daily")}
                  className="mt-3 w-full py-2.5 rounded-xl border border-border text-xs font-semibold text-primary hover:bg-primary/5 flex items-center justify-center gap-1.5 transition-smooth"
                  data-ocid="tests.free_see_all"
                >
                  See all {freeTests.length} free tests →
                </button>
              )}
            </section>

            {/* PAID TEST PACKAGES */}
            <section>
              <SectionHeading
                title="Premium Test Packages"
                accent="bg-accent"
              />
              <p className="text-xs text-muted-foreground -mt-2 mb-4">
                Complete mock packages with All India Rank · PYQ Analysis ·
                Result PDF
              </p>
              <div
                className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3"
                data-ocid="tests.paid_packages_list"
              >
                {PAID_PACKAGES.map((pkg, idx) => (
                  <PaidPackageCard key={pkg.id} pkg={pkg} index={idx + 1} />
                ))}
              </div>
            </section>

            {/* PAID TEST SERIES (from MOCK_TEST_SERIES) */}
            {paidTests.length > 0 && (
              <section>
                <SectionHeading
                  title="Paid Test Series"
                  count={paidTests.length}
                  accent="bg-accent/60"
                />
                <div
                  className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3"
                  data-ocid="tests.paid_series_list"
                >
                  {paidTests.slice(0, 8).map((test, idx) => (
                    <TestSeriesCard key={test.id} test={test} index={idx + 1} />
                  ))}
                </div>
                {paidTests.length > 8 && (
                  <button
                    type="button"
                    onClick={() => setActiveTab("mock")}
                    className="mt-3 w-full py-2.5 rounded-xl border border-border text-xs font-semibold text-accent hover:bg-accent/5 flex items-center justify-center gap-1.5 transition-smooth"
                    data-ocid="tests.paid_see_all"
                  >
                    See all {paidTests.length} paid tests →
                  </button>
                )}
              </section>
            )}
          </div>
        ) : activeTab === "ai" ? (
          /* AI Tests Tab */
          <div className="space-y-4" data-ocid="tests.ai_section">
            <div
              className={`flex items-center gap-3 rounded-xl p-3 border ${
                quotaUsed >= FREE_QUOTA
                  ? "bg-destructive/10 border-destructive/30"
                  : "bg-violet-500/10 border-violet-500/30"
              }`}
              data-ocid="tests.ai_quota_banner"
            >
              <Sparkles
                className={`w-5 h-5 shrink-0 ${quotaUsed >= FREE_QUOTA ? "text-destructive" : "text-violet-400"}`}
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-foreground">
                  Aaj ke Free AI Tests: {quotaUsed}/{FREE_QUOTA} used
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {quotaUsed >= FREE_QUOTA
                    ? "Daily quota khatam — Premium lo unlimited tests ke liye!"
                    : "1 free AI test generate kar sakte ho aaj"}
                </p>
              </div>
            </div>
            <div className="bg-card border border-violet-500/30 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-violet-400" />
                </div>
                <div>
                  <p className="font-bold text-foreground">AI Test Generator</p>
                  <p className="text-xs text-muted-foreground">
                    Har baar fresh questions — powered by AI
                  </p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Apna exam, subject aur difficulty choose karo — AI turant
                20/50/100 unique questions generate karega.
              </p>
              <Link to="/ai-tests">
                <Button
                  className="w-full h-10 bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm gap-2"
                  data-ocid="tests.ai_try_now_button"
                >
                  <Sparkles className="w-4 h-4" />
                  Try AI Test Generator
                </Button>
              </Link>
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Previously Generated Tests
              </p>
              {aiHistory.length === 0 ? (
                <div
                  className="text-center py-10 bg-card border border-border rounded-xl"
                  data-ocid="tests.ai_empty_state"
                >
                  <div className="text-4xl mb-3">🤖</div>
                  <p className="font-bold text-foreground mb-1">
                    Koi AI test nahi mila
                  </p>
                  <p className="text-xs text-muted-foreground mb-4">
                    Pehla AI test generate karo — bilkul free!
                  </p>
                  <Link to="/ai-tests">
                    <Button
                      size="sm"
                      className="bg-violet-600 hover:bg-violet-700 text-white gap-2"
                      data-ocid="tests.ai_generate_first"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Generate First Test
                    </Button>
                  </Link>
                </div>
              ) : (
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                  data-ocid="tests.ai_history_list"
                >
                  {aiHistory.map((test, idx) => (
                    <AITestCard
                      key={test.id}
                      test={test}
                      index={idx + 1}
                      onRegenerate={() => {
                        void navigate({ to: "/ai-tests" });
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Filtered test grid — WI-style */
          <>
            {activeTab === "daily" && (
              <div className="mb-2">
                <DailyTestHighlightCard />
              </div>
            )}
            {/* Count + clear */}
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                Showing{" "}
                <span className="font-semibold text-foreground">
                  {categoryFiltered.length}
                </span>{" "}
                test series
                {categoryFilter !== "All" && (
                  <>
                    {" "}
                    for{" "}
                    <span className="font-semibold text-accent">
                      {categoryFilter}
                    </span>
                  </>
                )}
                {examTab !== "All" && (
                  <>
                    {" "}
                    ·{" "}
                    <span className="font-semibold text-accent">{examTab}</span>
                  </>
                )}
              </p>
              {(search || examTab !== "All" || categoryFilter !== "All") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setExamTab("All");
                    setCategoryFilter("All");
                  }}
                  className="text-xs text-primary hover:underline"
                  data-ocid="tests.clear_filters"
                >
                  Clear filters
                </button>
              )}
            </div>

            {categoryFiltered.length === 0 ? (
              <EmptyState
                icon={<Search className="w-7 h-7" />}
                title="No tests found"
                action={{
                  label: "Clear filters",
                  onClick: () => {
                    setSearch("");
                    setExamTab("All");
                    setCategoryFilter("All");
                  },
                }}
                data-ocid="tests.empty_state"
              />
            ) : (
              /* WI-style 2-col mobile / 3-col desktop / 4-col xl grid */
              <div
                className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3"
                data-ocid="tests.list"
              >
                {categoryFiltered.map((test, idx) => (
                  <TestSeriesCard key={test.id} test={test} index={idx + 1} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
}
