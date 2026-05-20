import LanguageToggle from "@/components/LanguageToggle";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { MOCK_QUESTIONS } from "@/data/mock";
import type { AIGeneratedTest, AITestRequest, Question } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Crown,
  IndianRupee,
  MessageCircle,
  Sparkles,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const ALL_EXAMS = [
  "Army GD",
  "Air Force",
  "Navy",
  "NDA",
  "SSC GD",
  "BSF",
  "CRPF",
  "CISF",
  "ITBP",
  "SSB",
  "Assam Rifles",
  "Coast Guard",
  "RPF",
  "MP Police",
  "SI",
  "Forest Guard",
  "NCB",
  "CBI",
];

const ALL_SUBJECTS = [
  "Maths",
  "Reasoning",
  "General Knowledge (GK)",
  "General Science",
  "English",
  "Hindi",
  "Current Affairs",
];

const SUBJECT_HINDI_LABELS: Record<string, string> = {
  Maths: "गणित",
  Reasoning: "तर्कशक्ति",
  "General Knowledge (GK)": "सामान्य ज्ञान",
  "General Science": "विज्ञान",
  English: "अंग्रेजी",
  Hindi: "हिंदी",
  "Current Affairs": "करंट अफेयर्स",
};

type Difficulty = "easy" | "medium" | "hard";
type QuestionCount = 20 | 50 | 100;

const QUESTION_COUNT_OPTIONS: {
  label: string;
  value: QuestionCount;
  tag: string;
}[] = [
  { label: "20 Q", value: 20, tag: "Daily" },
  { label: "50 Q", value: 50, tag: "Weekly" },
  { label: "100 Q", value: 100, tag: "Mock" },
];

const FREE_QUOTA = 1;
const QUOTA_KEY = "lda_ai_quota";
const HISTORY_KEY = "lda_ai_history";

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function getQuotaUsed(): number {
  try {
    const raw = localStorage.getItem(QUOTA_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw) as { date: string; count: number };
    if (parsed.date !== getTodayKey()) return 0;
    return parsed.count;
  } catch {
    return 0;
  }
}

function incrementQuota() {
  const used = getQuotaUsed();
  localStorage.setItem(
    QUOTA_KEY,
    JSON.stringify({ date: getTodayKey(), count: used + 1 }),
  );
}

function getHistory(): AIGeneratedTest[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as AIGeneratedTest[];
  } catch {
    return [];
  }
}

function saveToHistory(test: AIGeneratedTest) {
  const existing = getHistory();
  const updated = [test, ...existing].slice(0, 10);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
}

/** Simulate AI generation: filter + shuffle MOCK_QUESTIONS for the request */
function generateAIQuestions(req: AITestRequest): Question[] {
  const subjectLower = req.subject.toLowerCase();

  const subjectMap: Record<string, string[]> = {
    maths: ["Mathematics", "Maths", "mathematics"],
    reasoning: ["Reasoning"],
    "general knowledge (gk)": ["GK/GS", "GK", "General Knowledge"],
    "general science": ["Science", "GK/GS"],
    english: ["English"],
    hindi: ["Hindi"],
    "current affairs": ["Current Affairs", "GK/GS"],
  };

  const matchSubjects = subjectMap[subjectLower] ?? [];

  // Filter by subject and difficulty, fall back to all questions
  let pool = MOCK_QUESTIONS.filter((q) => {
    const subjectMatch =
      matchSubjects.length === 0 ||
      matchSubjects.some((s) =>
        q.subject.toLowerCase().includes(s.toLowerCase()),
      );
    const diffMatch =
      !req.difficulty || !q.difficulty || q.difficulty === req.difficulty;
    return subjectMatch && diffMatch;
  });

  if (pool.length < 5) {
    pool = [...MOCK_QUESTIONS];
  }

  // Shuffle
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  const count = Math.min(req.count, shuffled.length);
  const selected = shuffled.slice(0, count);

  // Pad with reused questions if needed
  let result = [...selected];
  while (result.length < req.count) {
    const extras = [...MOCK_QUESTIONS].sort(() => Math.random() - 0.5);
    result = [...result, ...extras].slice(0, req.count);
  }

  return result.map((q, i) => ({
    ...q,
    id: `ai-q-${Date.now()}-${i}`,
    testId: `ai-${Date.now()}`,
    questionNo: i + 1,
  }));
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function MahendraSirCard() {
  return (
    <div className="flex items-center gap-3 bg-card border border-border rounded-xl p-4">
      <div className="w-12 h-12 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center text-2xl shrink-0">
        🪖
      </div>
      <div className="min-w-0">
        <p className="font-bold text-sm text-foreground">Mahendra Sir</p>
        <p className="text-xs text-accent">
          Ex-Retired Army Officer · No. 1 Defence Teacher
        </p>
        <p className="text-[11px] text-muted-foreground mt-0.5">
          AI-curated questions based on real exam patterns
        </p>
      </div>
    </div>
  );
}

interface QuotaCardProps {
  used: number;
  isPremium: boolean;
}

function QuotaCard({ used, isPremium }: QuotaCardProps) {
  if (isPremium) {
    return (
      <div className="flex items-center gap-3 bg-accent/10 border border-accent/30 rounded-xl p-3">
        <Crown className="w-5 h-5 text-accent shrink-0" />
        <div>
          <p className="text-sm font-bold text-accent">Premium User</p>
          <p className="text-xs text-muted-foreground">
            Unlimited AI Tests — Har Din, Har Baar
          </p>
        </div>
      </div>
    );
  }

  const remaining = Math.max(0, FREE_QUOTA - used);
  return (
    <div
      className={`flex items-center gap-3 rounded-xl p-3 border ${
        remaining === 0
          ? "bg-destructive/10 border-destructive/30"
          : "bg-primary/10 border-primary/30"
      }`}
      data-ocid="ai_test.quota_card"
    >
      <div
        className={`w-5 h-5 shrink-0 ${remaining === 0 ? "text-destructive" : "text-primary"}`}
      >
        {remaining === 0 ? (
          <AlertCircle className="w-5 h-5" />
        ) : (
          <Zap className="w-5 h-5" />
        )}
      </div>
      <div>
        <p
          className={`text-sm font-bold ${remaining === 0 ? "text-destructive" : "text-foreground"}`}
        >
          Aaj ke Free AI Tests: {used}/{FREE_QUOTA} used
        </p>
        <p className="text-xs text-muted-foreground">
          {remaining === 0
            ? "Daily quota khatam. Premium lo — unlimited tests!"
            : `${remaining} free test bacha hai aaj ke liye`}
        </p>
      </div>
    </div>
  );
}

interface UpgradeCardProps {
  whatsapp: string;
}

function UpgradeCard({ whatsapp }: UpgradeCardProps) {
  return (
    <div
      className="bg-gradient-to-br from-accent/10 via-card to-primary/10 border border-accent/30 rounded-xl p-5 space-y-4"
      data-ocid="ai_test.upgrade_card"
    >
      <div className="flex items-center gap-3">
        <Crown className="w-6 h-6 text-accent" />
        <div>
          <p className="font-bold text-foreground">Upgrade to Premium</p>
          <p className="text-xs text-muted-foreground">
            Unlimited AI Tests + All Courses Unlocked
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-card border border-border rounded-lg p-3 text-center">
          <p className="font-display font-bold text-lg text-foreground flex items-center justify-center gap-0.5">
            <IndianRupee className="w-4 h-4" />
            99
          </p>
          <p className="text-[10px] text-muted-foreground">per month</p>
          <p className="text-[10px] text-green-400 font-semibold mt-1">
            Monthly Plan
          </p>
        </div>
        <div className="bg-accent/10 border border-accent/40 rounded-lg p-3 text-center relative overflow-hidden">
          <span className="absolute top-0 right-0 text-[9px] font-bold bg-accent text-accent-foreground px-1.5 py-0.5 rounded-bl-lg">
            BEST
          </span>
          <p className="font-display font-bold text-lg text-accent flex items-center justify-center gap-0.5">
            <IndianRupee className="w-4 h-4" />
            499
          </p>
          <p className="text-[10px] text-muted-foreground">per year</p>
          <p className="text-[10px] text-accent font-semibold mt-1">
            Save ₹689!
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <a
          href={`https://wa.me/91${whatsapp}?text=Premium%20Plan%20ke%20liye%20interested%20hoon`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full h-10 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-bold transition-smooth"
          data-ocid="ai_test.whatsapp_upgrade"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp se Upgrade Karo
        </a>
        <p className="text-[11px] text-center text-muted-foreground">
          UPI:{" "}
          <span className="font-mono text-foreground">
            11265694539@okbizaxis19
          </span>
        </p>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AITestGenerator() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [exam, setExam] = useState("Army GD");
  const [subject, setSubject] = useState("General Knowledge (GK)");
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [count, setCount] = useState<QuestionCount>(20);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState<AIGeneratedTest | null>(null);
  const [quotaUsed, setQuotaUsed] = useState(getQuotaUsed);
  const [dotCount, setDotCount] = useState(0);
  const dotRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const isPremium = false; // will be wired to backend later
  const quotaExhausted = !isPremium && quotaUsed >= FREE_QUOTA;

  useEffect(() => {
    if (isGenerating) {
      dotRef.current = setInterval(() => {
        setDotCount((d) => (d + 1) % 4);
      }, 400);
    } else {
      if (dotRef.current) clearInterval(dotRef.current);
    }
    return () => {
      if (dotRef.current) clearInterval(dotRef.current);
    };
  }, [isGenerating]);

  const handleGenerate = async () => {
    if (quotaExhausted) return;
    setIsGenerating(true);
    setGenerated(null);

    // Simulate AI generation delay
    await new Promise((r) => setTimeout(r, 2500));

    const req: AITestRequest = { exam, subject, difficulty, count };
    const questions = generateAIQuestions(req);
    const id = `ai-${Date.now()}`;

    const test: AIGeneratedTest = {
      id,
      questions,
      exam,
      subject,
      difficulty,
      generatedAt: Date.now(),
      used: false,
    };

    // Store questions for Exam.tsx
    localStorage.setItem(`ai_questions_${id}`, JSON.stringify(questions));
    saveToHistory(test);
    incrementQuota();
    setQuotaUsed(getQuotaUsed());
    setGenerated(test);
    setIsGenerating(false);
  };

  const handleStartTest = () => {
    if (!generated) return;
    navigate({ to: `/tests/${generated.id}/exam` });
  };

  return (
    <Layout>
      {/* Hero header */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-2xl mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h1 className="font-display font-bold text-2xl text-primary-foreground">
                AI Test Generator
              </h1>
              <p className="text-xs text-primary-foreground/70">
                Powered by AI — Har Baar Naye Questions
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">
        {/* Mahendra Sir card */}
        <MahendraSirCard />

        {/* Quota status */}
        <QuotaCard used={quotaUsed} isPremium={isPremium} />

        {/* Generator form */}
        <div
          className="bg-card border border-border rounded-xl p-5 space-y-5"
          data-ocid="ai_test.generator_form"
        >
          <p className="font-display font-bold text-base text-foreground">
            Apna Test Configure Karo
          </p>

          {/* Exam dropdown */}
          <div className="space-y-1.5">
            <label
              htmlFor="ai-exam"
              className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
            >
              Exam
            </label>
            <div className="relative">
              <select
                id="ai-exam"
                value={exam}
                onChange={(e) => setExam(e.target.value)}
                className="w-full h-10 pl-3 pr-8 rounded-lg border border-input bg-background text-sm text-foreground appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50"
                data-ocid="ai_test.exam_select"
                disabled={isGenerating}
              >
                {ALL_EXAMS.map((e) => (
                  <option key={e} value={e}>
                    {e}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>
          </div>

          {/* Subject dropdown */}
          <div className="space-y-1.5">
            <label
              htmlFor="ai-subject"
              className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
            >
              Subject
            </label>
            <div className="relative">
              <select
                id="ai-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full h-10 pl-3 pr-8 rounded-lg border border-input bg-background text-sm text-foreground appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50"
                data-ocid="ai_test.subject_select"
                disabled={isGenerating}
              >
                {ALL_SUBJECTS.map((s) => (
                  <option key={s} value={s}>
                    {language === "hindi" ? (SUBJECT_HINDI_LABELS[s] ?? s) : s}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>
          </div>

          {/* Difficulty selector */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Difficulty
            </p>
            <div className="flex gap-2" data-ocid="ai_test.difficulty_group">
              {(["easy", "medium", "hard"] as Difficulty[]).map((d) => (
                <button
                  type="button"
                  key={d}
                  onClick={() => setDifficulty(d)}
                  disabled={isGenerating}
                  className={`flex-1 h-9 rounded-lg text-xs font-bold capitalize border transition-smooth ${
                    difficulty === d
                      ? d === "easy"
                        ? "bg-green-600/20 border-green-500 text-green-400"
                        : d === "medium"
                          ? "bg-accent/20 border-accent text-accent"
                          : "bg-destructive/20 border-destructive text-red-400"
                      : "bg-muted border-border text-muted-foreground hover:border-primary/50"
                  }`}
                  data-ocid={`ai_test.difficulty.${d}`}
                >
                  {d === "easy"
                    ? "🟢 Easy"
                    : d === "medium"
                      ? "🟡 Medium"
                      : "🔴 Hard"}
                </button>
              ))}
            </div>
          </div>

          {/* Question count */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Questions
            </p>
            <div className="flex gap-2" data-ocid="ai_test.count_group">
              {QUESTION_COUNT_OPTIONS.map(({ label, value, tag }) => (
                <button
                  type="button"
                  key={value}
                  onClick={() => setCount(value)}
                  disabled={isGenerating}
                  className={`flex-1 h-12 rounded-lg text-xs font-bold border transition-smooth flex flex-col items-center justify-center gap-0.5 ${
                    count === value
                      ? "bg-primary/20 border-primary text-primary"
                      : "bg-muted border-border text-muted-foreground hover:border-primary/50"
                  }`}
                  data-ocid={`ai_test.count.${value}`}
                >
                  <span className="font-display font-bold text-sm">
                    {label}
                  </span>
                  <span className="text-[10px] opacity-70">{tag}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Language selector */}
          <div className="flex items-center justify-between bg-muted/40 rounded-xl px-3 py-2.5 border border-border">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              भाषा / Language
            </span>
            <LanguageToggle />
          </div>

          {/* Generate button */}
          <Button
            type="button"
            onClick={handleGenerate}
            disabled={isGenerating || quotaExhausted}
            className={`w-full h-12 font-bold text-sm gap-2 transition-smooth ${
              quotaExhausted
                ? "bg-muted text-muted-foreground cursor-not-allowed"
                : "bg-accent hover:bg-accent/90 text-accent-foreground shadow-md"
            }`}
            data-ocid="ai_test.generate_button"
          >
            {isGenerating ? (
              <>
                <span className="animate-spin text-base">⚙️</span>
                <span>AI generating your questions{".".repeat(dotCount)}</span>
              </>
            ) : quotaExhausted ? (
              <>
                <AlertCircle className="w-4 h-4" />
                Daily Quota Khatam — Upgrade karo
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Generate Test — AI se
              </>
            )}
          </Button>

          {/* Loading animation */}
          {isGenerating && (
            <div
              className="bg-primary/5 border border-primary/20 rounded-lg p-4 text-center space-y-2"
              data-ocid="ai_test.loading_state"
            >
              <div className="flex justify-center gap-1.5">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-2 h-2 rounded-full bg-primary animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                🤖 AI aapke liye{" "}
                <span className="font-semibold text-foreground">
                  {count} unique {subject} questions
                </span>{" "}
                bana raha hai...
              </p>
              <p className="text-[11px] text-muted-foreground/60">
                {exam} exam pattern ke according • {difficulty} difficulty
              </p>
            </div>
          )}
        </div>

        {/* Success card after generation */}
        {generated && !isGenerating && (
          <div
            className="bg-green-950/30 border border-green-700/40 rounded-xl p-5 space-y-4"
            data-ocid="ai_test.success_state"
          >
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-400 shrink-0" />
              <div>
                <p className="font-bold text-green-300">Test Ready! 🎉</p>
                <p className="text-xs text-muted-foreground">
                  {generated.questions.length} questions generated for{" "}
                  {generated.exam} — {generated.subject}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-card rounded-lg p-2">
                <p className="font-bold text-lg text-foreground">
                  {generated.questions.length}
                </p>
                <p className="text-[10px] text-muted-foreground">Questions</p>
              </div>
              <div className="bg-card rounded-lg p-2">
                <p className="font-bold text-lg text-accent capitalize">
                  {generated.difficulty}
                </p>
                <p className="text-[10px] text-muted-foreground">Level</p>
              </div>
              <div className="bg-card rounded-lg p-2">
                <p className="font-bold text-lg text-foreground">
                  {Math.ceil(generated.questions.length * 1.5)}
                </p>
                <p className="text-[10px] text-muted-foreground">Minutes</p>
              </div>
            </div>
            <Button
              type="button"
              onClick={handleStartTest}
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm gap-2"
              data-ocid="ai_test.start_test_button"
            >
              <Zap className="w-4 h-4" />
              Start Test — Abhi Shuru Karo!
            </Button>
          </div>
        )}

        {/* Upgrade card if quota exhausted */}
        {quotaExhausted && !isPremium && <UpgradeCard whatsapp="7049023083" />}
      </div>
    </Layout>
  );
}
