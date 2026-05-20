import LanguageToggle from "@/components/LanguageToggle";
import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MOCK_QUESTIONS } from "@/data/mock";
import { getTodayDateKey, seededShuffle } from "@/pages/DailyTest";
import type { Question } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { BookOpen, Clock, RefreshCw, Target, Trophy, Zap } from "lucide-react";
import { useMemo, useState } from "react";

/* ── Constants ── */
const EXAM_TYPES = ["SSC", "Army", "Police", "Railway", "MPPSC"] as const;
const SUBJECTS = ["Math", "GK", "Reasoning", "Science"] as const;
const LEVELS = ["Easy", "Medium", "Hard"] as const;
const HISTORY_KEY = "lda_exam_subject_tests";
const MAX_HISTORY = 20;
const QUESTION_COUNT = 25;

type ExamType = (typeof EXAM_TYPES)[number];
type SubjectType = (typeof SUBJECTS)[number];
type LevelType = (typeof LEVELS)[number];

interface ExamSubjectRecord {
  testId: string;
  examType: ExamType;
  subject: SubjectType;
  level: LevelType;
  timestamp: string;
  questionCount: number;
}

/* ── Subject keyword map (matches data/mock.ts subject fields) ── */
const SUBJECT_MATCH: Record<SubjectType, string[]> = {
  Math: ["Mathematics", "Maths", "mathematics"],
  GK: ["GK/GS", "GK", "General Knowledge", "Current Affairs"],
  Reasoning: ["Reasoning"],
  Science: ["Science", "GK/GS"],
};

/* ── Difficulty map ── */
const LEVEL_DIFF: Record<LevelType, "easy" | "medium" | "hard"> = {
  Easy: "easy",
  Medium: "medium",
  Hard: "hard",
};

/* ── Helpers ── */
function nowTimestamp(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_` +
    `${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`
  );
}

function buildTestId(exam: ExamType, subject: SubjectType, level: LevelType) {
  return `${exam}_${subject}_${level}_${nowTimestamp()}`;
}

function buildSeed(exam: ExamType, subject: SubjectType, level: LevelType) {
  return `${exam}_${subject}_${level}_${getTodayDateKey()}`;
}

function loadHistory(): ExamSubjectRecord[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as ExamSubjectRecord[];
  } catch {
    return [];
  }
}

function saveHistory(record: ExamSubjectRecord) {
  const existing = loadHistory();
  const updated = [record, ...existing].slice(0, MAX_HISTORY);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
}

function generateQuestions(
  subject: SubjectType,
  level: LevelType,
  testId: string,
  seed: string,
): Question[] {
  const matchSubjects = SUBJECT_MATCH[subject];
  const diff = LEVEL_DIFF[level];

  // Filter by subject
  const subjectPool = MOCK_QUESTIONS.filter((q) =>
    matchSubjects.some((s) =>
      q.subject.toLowerCase().includes(s.toLowerCase()),
    ),
  );

  // Difficulty mix: Hard = 70% hard + 20% medium + 10% easy
  let pool: Question[];
  if (level === "Hard") {
    const hard = subjectPool.filter((q) => q.difficulty === "hard");
    const medium = subjectPool.filter((q) => q.difficulty === "medium");
    const easy = subjectPool.filter((q) => q.difficulty === "easy");
    pool = [
      ...seededShuffle(hard, `${seed}h`).slice(0, 18),
      ...seededShuffle(medium, `${seed}m`).slice(0, 5),
      ...seededShuffle(easy, `${seed}e`).slice(0, 2),
    ];
  } else {
    pool = subjectPool.filter((q) => !q.difficulty || q.difficulty === diff);
  }

  // Fallback if not enough
  if (pool.length < QUESTION_COUNT) {
    pool =
      subjectPool.length >= QUESTION_COUNT ? subjectPool : [...MOCK_QUESTIONS];
  }

  const shuffled = seededShuffle(pool, seed);
  let selected = shuffled.slice(0, QUESTION_COUNT);

  // Pad if still short
  if (selected.length < QUESTION_COUNT) {
    const extra = seededShuffle(MOCK_QUESTIONS, `${seed}pad`);
    const needed = QUESTION_COUNT - selected.length;
    selected = [...selected, ...extra.slice(0, needed)];
  }

  return selected.map((q, i) => ({
    ...q,
    id: `${testId}-q${i + 1}`,
    questionNo: i + 1,
    testId,
  }));
}

/* ── Exam selector pill ── */
function SelectorPill({
  label,
  selected,
  onClick,
  color,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
  color?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all duration-200 whitespace-nowrap ${
        selected
          ? color
            ? color
            : "bg-accent text-accent-foreground border-accent shadow-md"
          : "bg-muted/40 text-muted-foreground border-border hover:border-accent/50 hover:text-foreground"
      }`}
    >
      {label}
    </button>
  );
}

/* ── Level color map ── */
const LEVEL_COLORS: Record<LevelType, string> = {
  Easy: "bg-green-600 text-white border-green-600",
  Medium: "bg-amber-500 text-white border-amber-500",
  Hard: "bg-destructive text-destructive-foreground border-destructive",
};

const LEVEL_BADGES: Record<LevelType, string> = {
  Easy: "bg-green-500/15 text-green-500 border-green-500/30",
  Medium: "bg-amber-500/15 text-amber-500 border-amber-500/30",
  Hard: "bg-destructive/15 text-destructive border-destructive/30",
};

/* ── Exam badge colors ── */
const EXAM_BADGE_COLORS: Record<ExamType, string> = {
  SSC: "bg-blue-700/20 text-blue-400 border-blue-600/30",
  Army: "bg-primary/20 text-primary border-primary/30",
  Police: "bg-violet-600/20 text-violet-400 border-violet-600/30",
  Railway: "bg-orange-600/20 text-orange-400 border-orange-600/30",
  MPPSC: "bg-teal-600/20 text-teal-400 border-teal-600/30",
};

/* ── Recent test card ── */
function RecentTestCard({
  record,
  index,
  onRetake,
}: {
  record: ExamSubjectRecord;
  index: number;
  onRetake: (r: ExamSubjectRecord) => void;
}) {
  const dateStr = record.timestamp.slice(0, 8);
  const displayDate = `${dateStr.slice(0, 4)}-${dateStr.slice(4, 6)}-${dateStr.slice(6, 8)}`;

  return (
    <div
      className="bg-card border border-border rounded-xl p-3 flex items-center gap-3 hover:border-accent/40 transition-smooth"
      data-ocid={`exam_subject.recent_test.${index}`}
    >
      <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 text-sm">
        🎯
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${EXAM_BADGE_COLORS[record.examType]}`}
          >
            {record.examType}
          </span>
          <span className="text-[10px] font-bold text-muted-foreground">
            {record.subject}
          </span>
          <span
            className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full border ${LEVEL_BADGES[record.level]}`}
          >
            {record.level}
          </span>
        </div>
        <p className="text-[11px] text-muted-foreground truncate">
          {record.questionCount} Qs • {displayDate}
        </p>
      </div>
      <Button
        size="sm"
        variant="outline"
        className="h-7 text-[10px] px-2.5 border-border shrink-0"
        onClick={() => onRetake(record)}
        data-ocid={`exam_subject.retake_button.${index}`}
      >
        <RefreshCw className="w-3 h-3 mr-1" />
        Retake
      </Button>
    </div>
  );
}

/* ── Main Page ── */
export default function ExamSubjectTest() {
  const navigate = useNavigate();
  const [examType, setExamType] = useState<ExamType | null>(null);
  const [subject, setSubject] = useState<SubjectType | null>(null);
  const [level, setLevel] = useState<LevelType | null>(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<ExamSubjectRecord[]>(() =>
    loadHistory(),
  );

  // Auto-generated test ID shown in UI (not stored until Start pressed)
  const previewTestId = useMemo(() => {
    if (examType && subject && level) {
      return `${examType}_${subject}_${level}_${getTodayDateKey()}`;
    }
    return "—";
  }, [examType, subject, level]);

  const canStart = examType !== null && subject !== null && level !== null;

  function startTest(exam: ExamType, sub: SubjectType, lvl: LevelType) {
    setLoading(true);
    const testId = buildTestId(exam, sub, lvl);
    const seed = buildSeed(exam, sub, lvl);
    const questions = generateQuestions(sub, lvl, testId, seed);

    localStorage.setItem(
      `lda_exam_questions_${testId}`,
      JSON.stringify(questions),
    );

    const record: ExamSubjectRecord = {
      testId,
      examType: exam,
      subject: sub,
      level: lvl,
      timestamp: nowTimestamp(),
      questionCount: questions.length,
    };
    saveHistory(record);
    setHistory(loadHistory());

    void navigate({ to: "/tests/$testId/exam", params: { testId } });
  }

  function handleStart() {
    if (!examType || !subject || !level) return;
    startTest(examType, subject, level);
  }

  function handleRetake(r: ExamSubjectRecord) {
    startTest(r.examType, r.subject, r.level);
  }

  const recentTests = history.slice(0, 5);

  return (
    <Layout>
      {/* Hero header */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-3xl mx-auto px-4 py-7">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-5 h-5 text-accent" />
            <span className="text-xs font-semibold text-accent uppercase tracking-wider">
              Dynamic Test Generator
            </span>
          </div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="font-display font-bold text-2xl sm:text-3xl text-primary-foreground">
                🎯 Exam + Subject Test
              </h1>
              <p className="text-sm text-primary-foreground/70 mt-1">
                अपना Exam और Subject चुनें — नये Questions हर रोज़
              </p>
            </div>
            <LanguageToggle />
          </div>
          {/* Stats row */}
          <div className="flex items-center gap-4 mt-4 flex-wrap">
            {[
              { icon: BookOpen, text: "25 Questions" },
              { icon: Clock, text: "30 Minutes" },
              { icon: RefreshCw, text: "Daily Refresh" },
              { icon: Trophy, text: "All Exams" },
            ].map(({ icon: Icon, text }) => (
              <span
                key={text}
                className="flex items-center gap-1.5 text-xs text-primary-foreground/70"
              >
                <Icon className="w-3.5 h-3.5 text-accent" />
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6 space-y-5">
        {/* Selector grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Exam Type */}
          <div
            className="bg-card border border-border rounded-2xl p-4 space-y-3"
            data-ocid="exam_subject.exam_type_card"
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">🏆</span>
              <div>
                <p className="text-xs font-bold text-foreground">Exam Type</p>
                <p className="text-[10px] text-muted-foreground">परीक्षा चुनें</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {EXAM_TYPES.map((e) => (
                <SelectorPill
                  key={e}
                  label={e}
                  selected={examType === e}
                  onClick={() => setExamType(e)}
                />
              ))}
            </div>
          </div>

          {/* Subject */}
          <div
            className="bg-card border border-border rounded-2xl p-4 space-y-3"
            data-ocid="exam_subject.subject_card"
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">📚</span>
              <div>
                <p className="text-xs font-bold text-foreground">Subject</p>
                <p className="text-[10px] text-muted-foreground">विषय चुनें</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SUBJECTS.map((s) => (
                <SelectorPill
                  key={s}
                  label={s}
                  selected={subject === s}
                  onClick={() => setSubject(s)}
                />
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div
            className="bg-card border border-border rounded-2xl p-4 space-y-3"
            data-ocid="exam_subject.level_card"
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">⚡</span>
              <div>
                <p className="text-xs font-bold text-foreground">
                  Difficulty Level
                </p>
                <p className="text-[10px] text-muted-foreground">
                  कठिनाई स्तर चुनें
                </p>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              {LEVELS.map((l) => (
                <SelectorPill
                  key={l}
                  label={l}
                  selected={level === l}
                  onClick={() => setLevel(l)}
                  color={level === l ? LEVEL_COLORS[l] : undefined}
                />
              ))}
            </div>
            {level === "Hard" && (
              <p className="text-[10px] text-muted-foreground bg-muted/40 rounded-lg px-2 py-1.5 leading-relaxed">
                💡 Hard = 70% कठिन + 20% मध्यम + 10% आसान questions
              </p>
            )}
          </div>

          {/* Test ID */}
          <div
            className="bg-card border border-border rounded-2xl p-4 space-y-3"
            data-ocid="exam_subject.test_id_card"
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">🔑</span>
              <div>
                <p className="text-xs font-bold text-foreground">Test ID</p>
                <p className="text-[10px] text-muted-foreground">
                  Auto-Generated
                </p>
              </div>
            </div>
            <div className="bg-muted/60 border border-border rounded-xl px-3 py-2.5">
              <p
                className="font-mono text-[11px] text-accent font-semibold break-all leading-relaxed"
                data-ocid="exam_subject.test_id_display"
              >
                {previewTestId}
              </p>
            </div>
            <p className="text-[10px] text-muted-foreground flex items-center gap-1">
              <RefreshCw className="w-3 h-3" />
              हर attempt पर नया ID बनता है
            </p>
          </div>
        </div>

        {/* Info strip */}
        <div className="rounded-xl border border-accent/25 bg-accent/5 px-4 py-3 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-accent shrink-0" />
            <p className="text-xs text-foreground">
              <span className="font-bold text-accent">
                Same variables, same day
              </span>{" "}
              = same 25 questions · अगले दिन नये questions auto-shuffle
            </p>
          </div>
          <Badge className="bg-accent/15 text-accent border-accent/30 font-bold text-[10px] shrink-0">
            🔄 Daily Refresh
          </Badge>
        </div>

        {/* Start button */}
        <div
          className="bg-card border-2 border-accent/30 rounded-2xl p-5 space-y-4"
          data-ocid="exam_subject.start_section"
        >
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              {examType && (
                <span
                  className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${EXAM_BADGE_COLORS[examType]}`}
                >
                  🏆 {examType}
                </span>
              )}
              {subject && (
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full border bg-accent/15 text-accent border-accent/30">
                  📚 {subject}
                </span>
              )}
              {level && (
                <span
                  className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${LEVEL_BADGES[level]}`}
                >
                  ⚡ {level}
                </span>
              )}
              {!examType && !subject && !level && (
                <p className="text-xs text-muted-foreground">
                  ऊपर से Exam, Subject, और Level चुनें
                </p>
              )}
            </div>
          </div>

          <Button
            className="w-full h-12 font-bold text-sm gap-2 bg-accent hover:bg-accent/90 text-accent-foreground disabled:opacity-40 disabled:cursor-not-allowed"
            disabled={!canStart || loading}
            onClick={handleStart}
            data-ocid="exam_subject.start_button"
          >
            <Zap className="w-4 h-4" />
            {loading
              ? "Questions Load हो रहे हैं..."
              : "🚀 Test शुरू करें — 25 Questions"}
          </Button>

          <div className="flex items-center justify-center gap-4 text-[11px] text-muted-foreground flex-wrap">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />⏱ 30 मिनट
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="w-3 h-3" />📝 25 Questions
            </span>
            <span className="flex items-center gap-1">
              <RefreshCw className="w-3 h-3" />🔄 रोज़ नये Questions
            </span>
          </div>
        </div>

        {/* Recent tests */}
        {recentTests.length > 0 && (
          <div className="space-y-3" data-ocid="exam_subject.recent_section">
            <div className="flex items-center gap-2">
              <div className="w-1 h-5 rounded-full bg-primary" />
              <p className="text-sm font-bold text-foreground">Recent Tests</p>
              <span className="text-[10px] font-semibold text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-full">
                Last {recentTests.length}
              </span>
            </div>
            <div className="space-y-2">
              {recentTests.map((r, i) => (
                <RecentTestCard
                  key={r.testId}
                  record={r}
                  index={i + 1}
                  onRetake={handleRetake}
                />
              ))}
            </div>
          </div>
        )}

        {/* How it works */}
        <div className="bg-card border border-border rounded-xl p-4 space-y-3">
          <p className="font-bold text-sm text-foreground">
            📖 Exam + Subject Test कैसे काम करता है?
          </p>
          <ul className="space-y-2">
            {[
              "Exam, Subject, और Level चुनो — तुरंत 25 unique questions मिलेंगे",
              "Same variables + Same day = Same questions (सभी students को)",
              "अगले दिन automatically नये questions shuffle होते हैं",
              "Hard level में mix होता है: 70% Hard + 20% Medium + 10% Easy",
              "हर attempt का अलग Test ID होता है — track करना आसान",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs text-muted-foreground"
              >
                <span className="text-accent mt-0.5 shrink-0">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Layout>
  );
}
