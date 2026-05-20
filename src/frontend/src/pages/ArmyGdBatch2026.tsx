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
  Flame,
  MessageCircle,
  Play,
  Share2,
  Timer,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const WHATSAPP = "917049023083";
const TELEGRAM = "https://t.me/+yBx8pzBGkDpmMzc1";
const UPI_ID = "mahendra81.mk-1@okaxis";
const WA_LINK = `https://wa.me/${WHATSAPP}`;

// ── Timer hook ──────────────────────────────────────────────────────────────
function useCountdownTimer(initialSeconds: number, running: boolean) {
  const [seconds, setSeconds] = useState(initialSeconds);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((s) => (s <= 0 ? 0 : s - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return { display: `${m}:${s}`, remaining: seconds };
}

// ── Streak from localStorage ────────────────────────────────────────────────
function getStreak(): number {
  try {
    const data = localStorage.getItem("lda_army_streak");
    if (!data) return 1;
    const { streak, lastDate } = JSON.parse(data) as {
      streak: number;
      lastDate: string;
    };
    const today = new Date().toDateString();
    if (lastDate === today) return streak;
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (lastDate === yesterday) return streak + 1;
    return 1;
  } catch {
    return 1;
  }
}
function saveStreak(streak: number) {
  localStorage.setItem(
    "lda_army_streak",
    JSON.stringify({ streak, lastDate: new Date().toDateString() }),
  );
}

// ── MCQ Types ────────────────────────────────────────────────────────────────
interface MCQ {
  q: string;
  opts: string[];
  ans: number;
  subject: string;
}

const MOCK_MCQS: MCQ[] = [
  {
    q: "Q1. 10% of 500 = ?",
    opts: ["50", "55", "45", "60"],
    ans: 0,
    subject: "Maths",
  },
  {
    q: "Q2. Indian Army ke Chief of Staff kya kehte hain?",
    opts: ["COAS", "CNS", "CAS", "CDS"],
    ans: 0,
    subject: "GK",
  },
  {
    q: "Q3. Series: 2, 4, 8, 16, __?",
    opts: ["24", "32", "28", "18"],
    ans: 1,
    subject: "Reasoning",
  },
  {
    q: "Q4. Koi vastu ₹400 mein kharidi aur ₹500 mein bachi. Profit %?",
    opts: ["20%", "25%", "30%", "15%"],
    ans: 1,
    subject: "Maths",
  },
  {
    q: "Q5. Bharat ki rajdhani kaunsi hai?",
    opts: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
    ans: 1,
    subject: "GK",
  },
];

const DAILY_MCQS: MCQ[] = [
  {
    q: "D1. Army GD mein minimum age kitni hoti hai?",
    opts: ["17 years", "17.5 years", "18 years", "16 years"],
    ans: 1,
    subject: "GK",
  },
  {
    q: "D2. 1600m race Army GD mein kitne time mein complete karni hoti hai?",
    opts: ["5:00 min", "5:30 min", "6:00 min", "4:30 min"],
    ans: 1,
    subject: "GK",
  },
  {
    q: "D3. If A can do work in 10 days, 1 day mein kitna?",
    opts: ["1/5", "1/10", "1/8", "1/12"],
    ans: 1,
    subject: "Maths",
  },
  {
    q: "D4. CAT : FELINE :: DOG : ?",
    opts: ["Bovine", "Canine", "Equine", "Feline"],
    ans: 1,
    subject: "Reasoning",
  },
  {
    q: "D5. Indian National Flag mein kitne colours hain?",
    opts: ["2", "4", "3", "5"],
    ans: 2,
    subject: "GK",
  },
  {
    q: "D6. 15% of 200 = ?",
    opts: ["25", "30", "35", "20"],
    ans: 1,
    subject: "Maths",
  },
  {
    q: "D7. CLOCK : TIME :: THERMOMETER : ?",
    opts: ["Heat", "Cold", "Temperature", "Weather"],
    ans: 2,
    subject: "Reasoning",
  },
  {
    q: "D8. Bharat mein Lok Sabha seats kitni hain?",
    opts: ["542", "543", "545", "550"],
    ans: 1,
    subject: "GK",
  },
  {
    q: "D9. Profit = SP - CP. Agar CP=200, SP=250, Profit%?",
    opts: ["20%", "25%", "30%", "15%"],
    ans: 1,
    subject: "Maths",
  },
  {
    q: "D10. Coding: CAT = 312, DOG = ?",
    opts: ["415", "416", "417", "418"],
    ans: 0,
    subject: "Reasoning",
  },
];

const LEADERBOARD = [
  { rank: 1, name: "Ravi Patel", score: 98, state: "MP" },
  { rank: 2, name: "Ankit Sharma", score: 94, state: "UP" },
  { rank: 3, name: "Deepak Singh", score: 91, state: "Rajasthan" },
  { rank: 4, name: "Suresh Kumar", score: 88, state: "Bihar" },
  { rank: 5, name: "Anil Yadav", score: 85, state: "Haryana" },
];

const VIDEO_MODULES = [
  {
    id: 1,
    title: "Introduction & Exam",
    duration: "12 min",
    topics: [
      "Eligibility: Age 17.5–21 years",
      "Qualification: 10th pass",
      "Selection Process overview",
      "CEE exam pattern",
    ],
    color: "#1B5E20",
  },
  {
    id: 2,
    title: "Physical Test",
    duration: "18 min",
    topics: [
      "Running: 1600m in 5:30 min",
      "Push-ups technique",
      "Zig-Zag Balance",
      "Daily morning routine",
      "Diet & protein tips",
    ],
    color: "#1565C0",
  },
  {
    id: 3,
    title: "Maths",
    duration: "20 min",
    topics: [
      "Percentage — shortcuts",
      "Profit & Loss formulas",
      "Time & Work tricks",
      "Practice 20 Qs daily",
    ],
    color: "#6A1E6A",
  },
  {
    id: 4,
    title: "Reasoning",
    duration: "18 min",
    topics: [
      "Number Series patterns",
      "Coding-Decoding methods",
      "Analogy — pattern dekho",
      "Time management tips",
    ],
    color: "#7B3F00",
  },
  {
    id: 5,
    title: "GK + GS",
    duration: "16 min",
    topics: [
      "Indian History basics",
      "Geography — capitals, rivers",
      "Current Affairs importance",
      "Defence-related GK facts",
    ],
    color: "#004D40",
  },
  {
    id: 6,
    title: "Mock Test",
    duration: "30 min",
    topics: [
      "25 mixed MCQs",
      "Timer enabled",
      "Answer discussion",
      "Strategy: easy first",
    ],
    color: "#B71C1C",
  },
];

const AI_NOTES = [
  {
    id: "maths",
    title: "Maths Tricks PDF",
    icon: "📐",
    desc: "Percentage, Profit & Loss, Time & Work shortcuts — exam-level tricks",
    content: `📐 MATHS TRICKS — Army GD 2026
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PERCENTAGE:
• x% of y = (x × y) / 100
• Example: 10% of 500 = 50

PROFIT & LOSS:
• Profit% = (Profit / CP) × 100
• Shortcut: SP > CP → Profit

TIME & WORK:
• If A does work in n days → 1 day = 1/n
• A+B together = (A×B)/(A+B) days

REMEMBER: Daily 20 practice questions!`,
  },
  {
    id: "gk",
    title: "GK Notes",
    icon: "📚",
    desc: "History, Geography, Current Affairs, Defence GK — Army GD level",
    content: `📚 GK NOTES — Army GD 2026
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
IMPORTANT FACTS:
• Capital of India: New Delhi
• Currency: Indian Rupee (₹)
• Army Chief: COAS (Chief of Army Staff)
• Lok Sabha seats: 543

HISTORY:
• Independence: 15 August 1947
• Constitution: 26 January 1950
• First PM: Pandit Nehru

DEFENCE:
• Army GD: 10th pass, 17.5–21 age
• 1600m run: 5:30 minutes
• CEE exam: Maths + GK + Reasoning`,
  },
  {
    id: "practice",
    title: "Practice Set",
    icon: "📝",
    desc: "50 MCQs — mixed subjects, Army GD pattern, Hinglish",
    content: `📝 PRACTICE SET — Army GD 2026
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MATHS (Q1–15):
Q1. 15% of 400 = ? → Ans: 60
Q2. CP=300, SP=360, Profit%? → Ans: 20%
Q3. A work in 6 days, B in 12. Together? → Ans: 4 days

REASONING (Q16–30):
Q16. 5, 10, 20, 40, ? → Ans: 80
Q17. CAT=312, DOG=? → Ans: 415
Q18. ARMY:NAVY::AIR FORCE:? → Ans: Coast Guard

GK (Q31–50):
Q31. India PM 2024? → Modi Ji
Q32. Indian Army Day? → 15 January
Q33. National Animal? → Tiger

Practice daily for selection! 🎯`,
  },
];

// ── Inline MCQ Component ─────────────────────────────────────────────────────
function InlineMCQ({
  mcqs,
  onComplete,
}: {
  mcqs: MCQ[];
  onComplete: (score: number) => void;
}) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = submitted
    ? mcqs.filter((q, i) => answers[i] === q.ans).length
    : 0;

  const handleSubmit = () => {
    setSubmitted(true);
    onComplete(score);
  };

  return (
    <div className="space-y-4">
      {mcqs.map((mcq, qi) => (
        <div
          key={mcq.q}
          className="rounded-xl border border-border bg-card p-4 shadow-sm"
          data-ocid={`mock-mcq.item.${qi + 1}`}
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-primary/10 text-primary">
              {mcq.subject}
            </span>
          </div>
          <p className="text-sm font-semibold text-foreground mb-3">{mcq.q}</p>
          <div className="space-y-2">
            {mcq.opts.map((opt, oi) => {
              const isSelected = answers[qi] === oi;
              const isCorrect = submitted && oi === mcq.ans;
              const isWrong = submitted && isSelected && oi !== mcq.ans;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={submitted}
                  onClick={() => setAnswers((prev) => ({ ...prev, [qi]: oi }))}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl border text-sm font-medium text-left transition-all duration-200 ${
                    isCorrect
                      ? "border-green-500 bg-green-50 text-green-800"
                      : isWrong
                        ? "border-red-500 bg-red-50 text-red-800"
                        : isSelected
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-muted/30 text-foreground hover:border-primary/40"
                  }`}
                  data-ocid={`mock-mcq-opt.item.${qi + 1}`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border shrink-0 ${
                      isCorrect
                        ? "bg-green-500 text-white border-green-500"
                        : isWrong
                          ? "bg-red-500 text-white border-red-500"
                          : isSelected
                            ? "bg-primary text-primary-foreground border-primary"
                            : "border-border text-muted-foreground"
                    }`}
                  >
                    {String.fromCharCode(65 + oi)}
                  </span>
                  <span className="flex-1 min-w-0">{opt}</span>
                  {isCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      {!submitted && Object.keys(answers).length === mcqs.length && (
        <Button
          className="w-full font-bold"
          onClick={handleSubmit}
          data-ocid="mock-test.submit_button"
        >
          Submit Test
        </Button>
      )}
      {submitted && (
        <div
          className="rounded-xl border-2 border-accent p-5 text-center"
          style={{
            background: "linear-gradient(135deg, #1B5E20 0%, #0a1f0a 100%)",
          }}
          data-ocid="mock-test.success_state"
        >
          <div className="text-3xl mb-2">🏆</div>
          <p className="font-display font-black text-xl text-white mb-1">
            Score: {score}/{mcqs.length}
          </p>
          <p
            style={{ color: "oklch(0.74 0.16 66)" }}
            className="text-sm font-bold"
          >
            {score >= 4
              ? "Excellent! Selection pakka!"
              : score >= 3
                ? "Acha hua! Aur practice karo!"
                : "Mehnat karo — selection milega!"}
          </p>
          <p className="text-white/60 text-xs mt-2">
            Percentage: {Math.round((score / mcqs.length) * 100)}%
          </p>
        </div>
      )}
    </div>
  );
}

// ── Notes Modal ──────────────────────────────────────────────────────────────
function NotesModal({
  note,
  onClose,
}: {
  note: (typeof AI_NOTES)[0];
  onClose: () => void;
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <dialog
      open
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/70 backdrop-blur-sm m-0 max-w-none w-full h-full border-0 bg-transparent"
      aria-label="Notes modal"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
    >
      <div
        className="bg-card border border-border rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
        data-ocid="notes-modal.dialog"
      >
        <div className="flex items-center justify-between p-4 border-b border-border bg-primary/5">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{note.icon}</span>
            <h2 className="font-display font-bold text-foreground text-base">
              {note.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 hover:bg-muted transition-colors"
            aria-label="Close notes modal"
            data-ocid="notes-modal.close_button"
          >
            ✕
          </button>
        </div>
        <div className="p-4 max-h-80 overflow-y-auto">
          <pre className="text-xs text-foreground font-mono whitespace-pre-wrap leading-relaxed">
            {note.content}
          </pre>
        </div>
        <div className="p-4 border-t border-border">
          <p className="text-xs text-center text-muted-foreground mb-2">
            By Mahendra Sir | LDA Defence Classes
          </p>
          <Button
            className="w-full font-bold"
            onClick={onClose}
            data-ocid="notes-modal.confirm_button"
          >
            <Download className="w-4 h-4 mr-2" /> Close
          </Button>
        </div>
      </div>
    </dialog>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────
export default function ArmyGdBatch2026() {
  const [expandedModule, setExpandedModule] = useState<number | null>(null);
  const [completedModules, setCompletedModules] = useState<number[]>(() => {
    try {
      return JSON.parse(
        localStorage.getItem("lda_army_completed") ?? "[]",
      ) as number[];
    } catch {
      return [];
    }
  });
  const [moduleProgress, setModuleProgress] = useState<
    Record<number, number[]>
  >(() => {
    try {
      return JSON.parse(
        localStorage.getItem("lda_army_module_progress") ?? "{}",
      ) as Record<number, number[]>;
    } catch {
      return {};
    }
  });

  const [testStarted, setTestStarted] = useState(false);
  const [testDone, setTestDone] = useState(false);
  const [testScore, setTestScore] = useState(0);

  const [dailyStarted, setDailyStarted] = useState(false);
  const [dailyDone, setDailyDone] = useState(false);

  const [openNote, setOpenNote] = useState<(typeof AI_NOTES)[0] | null>(null);
  const [noteLoading, setNoteLoading] = useState<string | null>(null);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [streak] = useState(() => {
    const s = getStreak();
    saveStreak(s);
    return s;
  });

  const { display: timerDisplay, remaining } = useCountdownTimer(
    30 * 60,
    testStarted && !testDone,
  );
  const { display: dailyTimerDisplay } = useCountdownTimer(
    5 * 60,
    dailyStarted && !dailyDone,
  );

  const completedPct = Math.round(
    (completedModules.length / VIDEO_MODULES.length) * 100,
  );

  const toggleTopic = (moduleId: number, topicIdx: number) => {
    setModuleProgress((prev) => {
      const current = prev[moduleId] ?? [];
      const updated = current.includes(topicIdx)
        ? current.filter((i) => i !== topicIdx)
        : [...current, topicIdx];
      const next = { ...prev, [moduleId]: updated };
      localStorage.setItem("lda_army_module_progress", JSON.stringify(next));

      const mod = VIDEO_MODULES.find((m) => m.id === moduleId);
      if (mod && updated.length === mod.topics.length) {
        setCompletedModules((c) => {
          const arr = c.includes(moduleId) ? c : [...c, moduleId];
          localStorage.setItem("lda_army_completed", JSON.stringify(arr));
          return arr;
        });
      }
      return next;
    });
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: "Army GD Complete Batch 2026",
        text: "LDA Defence Classes — 1 Hour Crash Course + Full तैयारी!",
        url: window.location.href,
      });
    } catch {
      void navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <Layout>
      {/* ── SECTION 1: HERO BANNER ──────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden text-center px-4 pt-12 pb-16"
        style={{
          background:
            "linear-gradient(160deg, #0a1f0a 0%, #1B5E20 50%, #000 100%)",
        }}
        data-ocid="army-gd-hero.section"
      >
        {/* Diagonal stripe overlay */}
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            background:
              "repeating-linear-gradient(-45deg, transparent, transparent 20px, oklch(0.74 0.16 66) 20px, oklch(0.74 0.16 66) 21px)",
          }}
        />
        {/* Radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 40%, oklch(0.37 0.12 139 / 0.3) 0%, transparent 70%)",
          }}
        />

        {/* Back button */}
        <Link
          to="/courses"
          className="absolute top-4 left-4 flex items-center gap-1.5 text-white/70 hover:text-white text-sm font-semibold transition-colors z-10"
          data-ocid="army-gd-back.link"
        >
          <ArrowLeft className="w-4 h-4" />
          Courses
        </Link>

        <div className="relative z-10 max-w-3xl mx-auto">
          {/* Badges */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-[11px] font-black px-3 py-1 rounded-full bg-green-600 text-white">
              🪖 NEW BATCH
            </span>
            <span className="text-[11px] font-black px-3 py-1 rounded-full bg-red-500 text-white">
              🔥 HOT COURSE
            </span>
          </div>

          {/* Title */}
          <h1
            className="font-display font-black text-3xl sm:text-5xl md:text-6xl leading-tight mb-3"
            style={{ color: "oklch(0.74 0.16 66)" }}
          >
            Army GD Complete
            <br />
            <span className="text-white">Batch 2026</span>
          </h1>

          {/* Tagline */}
          <p className="text-white/80 text-lg sm:text-2xl font-semibold mb-2">
            1 Hour Crash Course + Full तैयारी
          </p>

          {/* Teacher attribution */}
          <p
            className="text-sm font-bold mb-8"
            style={{ color: "oklch(0.74 0.16 66)" }}
          >
            By Mahendra Sir | Ex-Retired Army Officer | No. 1 Defence Teacher
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              size="lg"
              className="font-bold px-8 shadow-xl hover:scale-105 transition-smooth"
              style={{
                background: "#1B5E20",
                color: "oklch(0.74 0.16 66)",
                border: "2px solid oklch(0.74 0.16 66)",
              }}
              onClick={() => {
                document
                  .getElementById("video-modules")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              data-ocid="army-gd-start-course.button"
            >
              <Play className="w-5 h-5 mr-2" />▶ Start Course
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="font-bold px-8 hover:scale-105 transition-smooth"
              style={{
                borderColor: "oklch(0.74 0.16 66)",
                color: "oklch(0.74 0.16 66)",
              }}
              onClick={() => {
                document
                  .getElementById("notes-section")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              data-ocid="army-gd-download-notes.button"
            >
              <Download className="w-5 h-5 mr-2" />📥 Download Notes by AI
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="font-bold px-8 hover:scale-105 transition-smooth"
              style={{ borderColor: "#ef4444", color: "#ef4444" }}
              onClick={() => {
                document
                  .getElementById("mock-test")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              data-ocid="army-gd-start-mock.button"
            >
              🧪 Start Mock Test
            </Button>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: COURSE OVERVIEW ─────────────────────────────────────── */}
      <section
        className="bg-background py-12 px-4 border-b border-border"
        data-ocid="course-overview.section"
      >
        <div className="max-w-4xl mx-auto">
          <h2
            className="font-display font-black text-2xl sm:text-3xl text-center mb-8"
            style={{ color: "oklch(0.74 0.16 66)" }}
          >
            📚 Course Overview
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {[
              { icon: "⏱", label: "Duration", value: "1 Hour" },
              { icon: "🎥", label: "Mode", value: "Video + Practice" },
              { icon: "🗣", label: "Language", value: "Hinglish" },
              { icon: "📊", label: "Level", value: "Beginner to Advanced" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-border bg-card p-4 text-center shadow-sm hover:shadow-md transition-smooth hover:-translate-y-0.5"
                data-ocid={`overview-card-${item.label.toLowerCase()}`}
              >
                <div className="text-3xl mb-2">{item.icon}</div>
                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">
                  {item.label}
                </p>
                <p className="font-display font-bold text-sm text-foreground mt-1">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Combo offer card */}
          <div
            className="relative overflow-hidden rounded-2xl border border-accent/40 p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.15 0.06 139) 0%, oklch(0.10 0.04 66) 100%)",
            }}
            data-ocid="combo-offer.card"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Flame className="w-4 h-4 text-red-400" />
                <span className="text-[11px] font-black uppercase text-red-400">
                  Combo Offer
                </span>
              </div>
              <h3 className="font-display font-bold text-white text-base">
                🔥 SSC GD + Army GD — Complete Package
              </h3>
              <p className="text-white/60 text-sm mt-1">
                Both exams ki full preparation — one price mein
              </p>
            </div>
            <div className="shrink-0 flex items-center gap-3">
              <div className="text-right">
                <p
                  className="font-display font-black text-2xl"
                  style={{ color: "oklch(0.74 0.16 66)" }}
                >
                  ₹299
                </p>
                <p className="text-xs text-white/40 line-through">₹599</p>
              </div>
              <Link to="/courses" data-ocid="combo-offer-view-details.link">
                <Button
                  size="sm"
                  className="font-bold"
                  style={{ background: "oklch(0.74 0.16 66)", color: "#000" }}
                >
                  View Details
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: VIDEO MODULES ────────────────────────────────────────── */}
      <section
        id="video-modules"
        className="bg-muted/30 py-12 px-4 border-b border-border"
        data-ocid="video-modules.section"
      >
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-center text-foreground mb-2">
            🎥 Video Modules
          </h2>
          <p className="text-center text-muted-foreground text-sm mb-8">
            Click to expand topics | Check करो complete होने पर
          </p>

          <div className="space-y-3" data-ocid="video-modules.list">
            {VIDEO_MODULES.map((mod, idx) => {
              const isExpanded = expandedModule === mod.id;
              const isCompleted = completedModules.includes(mod.id);
              const checkedTopics = moduleProgress[mod.id] ?? [];
              return (
                <div
                  key={mod.id}
                  className={`rounded-xl border overflow-hidden transition-all duration-200 ${
                    isCompleted
                      ? "border-green-500/50 bg-green-50/5"
                      : "border-border bg-card"
                  }`}
                  data-ocid={`module.item.${idx + 1}`}
                >
                  <button
                    type="button"
                    className="w-full flex items-center gap-3 p-4 text-left hover:bg-muted/20 transition-colors"
                    onClick={() =>
                      setExpandedModule(isExpanded ? null : mod.id)
                    }
                    data-ocid={`module-toggle.item.${idx + 1}`}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-sm shrink-0"
                      style={{ background: mod.color }}
                    >
                      {mod.id}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display font-bold text-sm text-foreground">
                        Module {mod.id}: {mod.title}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">
                          {mod.duration}
                        </span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">
                          {mod.topics.length} topics
                        </span>
                      </div>
                    </div>
                    {isCompleted && (
                      <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    )}
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 border-t border-border bg-background/50">
                      <div className="pt-3 space-y-2 mb-3">
                        {mod.topics.map((topic, ti) => (
                          <label
                            key={topic}
                            className="flex items-center gap-3 cursor-pointer group"
                            data-ocid={`module-topic.item.${ti + 1}`}
                          >
                            <input
                              type="checkbox"
                              checked={checkedTopics.includes(ti)}
                              onChange={() => toggleTopic(mod.id, ti)}
                              className="w-4 h-4 accent-green-600 cursor-pointer"
                            />
                            <span
                              className={`text-sm transition-colors ${
                                checkedTopics.includes(ti)
                                  ? "text-muted-foreground line-through"
                                  : "text-foreground"
                              }`}
                            >
                              {topic}
                            </span>
                          </label>
                        ))}
                      </div>
                      <Button
                        size="sm"
                        className="font-bold"
                        style={{ background: mod.color, color: "white" }}
                        onClick={() => {
                          const msg = encodeURIComponent(
                            `Module ${mod.id}: ${mod.title} ke baare mein padhna hai`,
                          );
                          window.open(
                            `https://wa.me/${WHATSAPP}?text=${msg}`,
                            "_blank",
                          );
                        }}
                        data-ocid={`module-watch.item.${idx + 1}`}
                      >
                        <Play className="w-3.5 h-3.5 mr-1.5" />▶ Watch —{" "}
                        {mod.duration}
                      </Button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: LIVE MOCK TEST ───────────────────────────────────────── */}
      <section
        id="mock-test"
        className="py-12 px-4 border-b border-border"
        style={{ background: "#000" }}
        data-ocid="mock-test.section"
      >
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-center text-white mb-2">
            <Timer className="w-7 h-7 inline mr-2 text-red-400" />
            Live Mock Test
          </h2>
          <p
            className="text-center text-sm font-semibold mb-6"
            style={{ color: "oklch(0.74 0.16 66)" }}
          >
            Timer | Instant Result | All India Rank System
          </p>

          {/* Features row */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { icon: "⏱", label: "30 Min Timer" },
              { icon: "⚡", label: "Instant Result" },
              { icon: "🏆", label: "India Rank" },
            ].map((f) => (
              <div
                key={f.label}
                className="rounded-xl border border-white/10 bg-white/5 p-3 text-center"
              >
                <div className="text-2xl">{f.icon}</div>
                <p className="text-xs text-white/70 font-semibold mt-1">
                  {f.label}
                </p>
              </div>
            ))}
          </div>

          {!testStarted ? (
            <div className="text-center">
              {/* Timer display (not running) */}
              <div
                className="inline-block border-2 border-red-500 rounded-2xl px-10 py-6 mb-6"
                style={{ boxShadow: "0 0 30px rgba(239,68,68,0.3)" }}
              >
                <p className="text-xs font-bold text-red-400 uppercase tracking-widest mb-2">
                  Time Limit
                </p>
                <span
                  className="font-mono font-black text-5xl sm:text-6xl tabular-nums"
                  style={{ color: "#ef4444" }}
                >
                  30:00
                </span>
                <p className="text-xs text-white/50 mt-2">5 Mixed Questions</p>
              </div>
              <Button
                size="lg"
                className="font-bold px-10 hover:scale-105 transition-smooth"
                style={{
                  background: "#1B5E20",
                  color: "oklch(0.74 0.16 66)",
                  border: "2px solid oklch(0.74 0.16 66)",
                }}
                onClick={() => setTestStarted(true)}
                data-ocid="mock-test.primary_button"
              >
                🧪 Start Test Now
              </Button>
            </div>
          ) : (
            <div>
              {/* Live timer */}
              {!testDone && (
                <div className="text-center mb-6">
                  <div
                    className="inline-block border-2 border-red-500 rounded-2xl px-8 py-4"
                    style={{
                      boxShadow:
                        remaining < 120
                          ? "0 0 30px rgba(239,68,68,0.5)"
                          : "0 0 15px rgba(239,68,68,0.2)",
                    }}
                  >
                    <p className="text-xs font-bold text-red-400 uppercase tracking-widest mb-1">
                      Time Remaining
                    </p>
                    <span
                      className="font-mono font-black text-4xl tabular-nums"
                      style={{ color: remaining < 120 ? "#ff0000" : "#ef4444" }}
                    >
                      {timerDisplay}
                    </span>
                  </div>
                </div>
              )}
              <InlineMCQ
                mcqs={MOCK_MCQS}
                onComplete={(score) => {
                  setTestScore(score);
                  setTestDone(true);
                }}
              />
              {testDone && (
                <div className="mt-4 text-center">
                  <Link to="/tests" data-ocid="mock-test-view-full.link">
                    <Button
                      variant="outline"
                      className="font-bold border-accent/60 text-accent hover:bg-accent/10"
                    >
                      View Full Test Series →
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── DAILY 10 QUESTIONS ──────────────────────────────────────────────── */}
      <section
        className="bg-muted/20 py-10 px-4 border-b border-border"
        data-ocid="daily-10q.section"
      >
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <Zap className="w-6 h-6 text-yellow-500" />
            <h2 className="font-display font-bold text-xl text-foreground">
              ⚡ Daily 10 Questions — Auto Test
            </h2>
          </div>
          <p className="text-muted-foreground text-sm mb-6">
            Aaj ki practice | 5 minute timer | Roz naye questions
          </p>

          {!dailyStarted ? (
            <div
              className="rounded-2xl border border-yellow-500/30 p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.15 0.05 66) 0%, #000 100%)",
              }}
            >
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-white text-base mb-1">
                  Today's 10 Questions Ready! 🎯
                </p>
                <p className="text-white/60 text-sm">
                  Maths + GK + Reasoning — 5 min mein karo complete
                </p>
              </div>
              <Button
                className="font-bold shrink-0"
                style={{ background: "oklch(0.74 0.16 66)", color: "#000" }}
                onClick={() => setDailyStarted(true)}
                data-ocid="daily-10q.primary_button"
              >
                <Play className="w-4 h-4 mr-1.5" />
                Start Daily Test
              </Button>
            </div>
          ) : (
            <div>
              {!dailyDone && (
                <div className="inline-block border-2 border-yellow-500 rounded-xl px-6 py-3 mb-4">
                  <span className="font-mono font-black text-2xl text-yellow-500 tabular-nums">
                    {dailyTimerDisplay}
                  </span>
                  <span className="text-xs text-muted-foreground ml-2">
                    remaining
                  </span>
                </div>
              )}
              <InlineMCQ
                mcqs={DAILY_MCQS}
                onComplete={(_score) => {
                  setDailyDone(true);
                }}
              />
              {dailyDone && (
                <p className="text-center text-sm text-muted-foreground mt-3">
                  Daily test complete! Kal phir aana. 🔥 Streak: {streak} din
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── SECTION 5: AI NOTES & PDF ───────────────────────────────────────── */}
      <section
        id="notes-section"
        className="bg-background py-12 px-4 border-b border-border"
        data-ocid="notes-section.section"
      >
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-center text-foreground mb-2">
            📥 Notes & PDFs by AI
          </h2>
          <p className="text-center text-muted-foreground text-sm mb-8">
            Mahendra Sir ke notes — AI powered, exam-ready
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {AI_NOTES.map((note) => (
              <div
                key={note.id}
                className="rounded-xl border border-border bg-card p-4 flex flex-col gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                data-ocid={`notes-card-${note.id}`}
              >
                <div className="text-3xl">{note.icon}</div>
                <div>
                  <h3 className="font-display font-bold text-sm text-foreground">
                    {note.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {note.desc}
                  </p>
                </div>
                <Button
                  size="sm"
                  className="mt-auto font-bold bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={noteLoading === note.id}
                  onClick={() => {
                    setNoteLoading(note.id);
                    setTimeout(() => {
                      setNoteLoading(null);
                      setOpenNote(note);
                    }, 1200);
                  }}
                  data-ocid={`notes-download.item.${AI_NOTES.indexOf(note) + 1}`}
                >
                  {noteLoading === note.id ? (
                    <>
                      <div className="w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin mr-2" />
                      AI तैयार हो रही है...
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5 mr-1.5" />📥 Download
                    </>
                  )}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: PROGRESS TRACKER ────────────────────────────────────── */}
      <section
        className="bg-muted/30 py-12 px-4 border-b border-border"
        data-ocid="progress-tracker.section"
      >
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-center text-foreground mb-8">
            🏆 Progress Tracker
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {/* % Completed */}
            <div className="rounded-xl border border-border bg-card p-4 text-center">
              <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide mb-3">
                % Completed
              </p>
              <div className="relative mb-3">
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{ width: `${completedPct}%`, background: "#1B5E20" }}
                  />
                </div>
              </div>
              <p className="font-display font-black text-2xl text-foreground">
                {completedPct}%
              </p>
              <p className="text-xs text-muted-foreground">
                {completedModules.length}/{VIDEO_MODULES.length} modules
              </p>
            </div>

            {/* Score Tracking */}
            <div className="rounded-xl border border-border bg-card p-4 text-center">
              <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide mb-3">
                Last Mock Score
              </p>
              <p className="font-display font-black text-2xl text-foreground">
                {testDone ? `${testScore}/${MOCK_MCQS.length}` : "—"}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {testDone
                  ? `${Math.round((testScore / MOCK_MCQS.length) * 100)}%`
                  : "Test nahi diya"}
              </p>
              {!testDone && (
                <button
                  type="button"
                  className="text-xs text-primary font-bold mt-2 hover:underline"
                  onClick={() =>
                    document
                      .getElementById("mock-test")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  data-ocid="progress-start-test.button"
                >
                  Test dena shuru karo →
                </button>
              )}
            </div>

            {/* Daily Streak */}
            <div className="rounded-xl border border-border bg-card p-4 text-center">
              <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide mb-3">
                Daily Streak 🔥
              </p>
              <p className="font-display font-black text-2xl text-foreground">
                {streak}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {streak > 1 ? `${streak} din ka streak!` : "Aaj se shuru karo!"}
              </p>
              <p className="text-2xl mt-1">
                {streak >= 7 ? "🔥🔥🔥" : streak >= 3 ? "🔥🔥" : "🔥"}
              </p>
            </div>
          </div>

          {/* Leaderboard */}
          <div className="text-center">
            <Button
              variant="outline"
              className="font-bold border-accent/60 text-accent hover:bg-accent/10"
              onClick={() => setShowLeaderboard(!showLeaderboard)}
              data-ocid="progress-leaderboard.button"
            >
              <Trophy className="w-4 h-4 mr-2" />
              {showLeaderboard ? "Hide Leaderboard" : "🏆 Show Leaderboard"}
            </Button>
          </div>

          {showLeaderboard && (
            <div className="mt-4 space-y-2" data-ocid="leaderboard.list">
              <h3 className="font-display font-bold text-sm text-center text-foreground mb-3">
                Top Students
              </h3>
              {LEADERBOARD.map((entry) => (
                <div
                  key={entry.rank}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border text-sm ${
                    entry.rank === 1
                      ? "border-yellow-400/50 bg-yellow-50/10"
                      : "border-border bg-card"
                  }`}
                  data-ocid={`leaderboard.item.${entry.rank}`}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                      entry.rank === 1
                        ? "bg-yellow-400 text-black"
                        : entry.rank === 2
                          ? "bg-muted-foreground/70 text-white"
                          : entry.rank === 3
                            ? "bg-orange-600 text-white"
                            : "bg-muted text-muted-foreground"
                    }`}
                  >
                    #{entry.rank}
                  </span>
                  <span className="flex-1 font-semibold text-foreground">
                    {entry.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {entry.state}
                  </span>
                  <span
                    className="font-bold"
                    style={{ color: "oklch(0.37 0.12 139)" }}
                  >
                    {entry.score}%
                  </span>
                </div>
              ))}
              <p className="text-center text-xs text-muted-foreground mt-2">
                Mock test do aur leaderboard mein apna naam dekhao!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── SECTION 7: CALL TO ACTION ───────────────────────────────────────── */}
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
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white mb-2">
            Join LDA Defence Classes
          </h2>
          <p
            className="font-display font-bold text-xl sm:text-2xl mb-2"
            style={{ color: "oklch(0.74 0.16 66)" }}
          >
            Start Your Selection Journey Today
          </p>
          <p className="text-white/60 text-sm mb-8">
            By Mahendra Sir | Ex-Retired Army Officer | No. 1 Defence Teacher
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
            <Button
              size="lg"
              className="font-black px-10 hover:scale-105 transition-smooth shadow-xl"
              style={{ background: "oklch(0.74 0.16 66)", color: "#000" }}
              onClick={() => {
                const msg = encodeURIComponent(
                  `Army GD Complete Batch 2026 mein enroll karna hai. UPI: ${UPI_ID}`,
                );
                window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank");
              }}
              data-ocid="cta-enroll.primary_button"
            >
              <Zap className="w-5 h-5 mr-2" />
              Enroll Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="font-bold px-10 hover:scale-105 transition-smooth border-2"
              style={{
                borderColor: "oklch(0.74 0.16 66)",
                color: "oklch(0.74 0.16 66)",
              }}
              onClick={handleShare}
              data-ocid="cta-share.button"
            >
              <Share2 className="w-5 h-5 mr-2" />
              Share App
            </Button>
          </div>

          {/* Social CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 font-bold text-sm rounded-xl px-6 py-3 hover:scale-105 transition-smooth"
              style={{ background: "#25D366", color: "#fff" }}
              data-ocid="cta-whatsapp.button"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Join करो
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
          </div>

          <p className="text-white/40 text-xs mt-8">
            Consistency + मेहनत = Selection 🎯
          </p>
        </div>
      </section>

      {/* ── STICKY MOBILE BAR ──────────────────────────────────────────────── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 sm:hidden border-t border-border flex"
        style={{ background: "#1B5E20" }}
        data-ocid="sticky-mobile-bar"
      >
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-3 text-white font-bold text-sm border-r border-white/20"
          data-ocid="sticky-whatsapp.button"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
        <a
          href={TELEGRAM}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-3 text-white font-bold text-sm"
          data-ocid="sticky-telegram.button"
        >
          <Users className="w-4 h-4" />
          Telegram
        </a>
      </div>

      {/* ── FLOATING WHATSAPP ────────────────────────────────────────────────── */}
      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2 rounded-full shadow-2xl hover:scale-110 transition-smooth"
        style={{ background: "#25D366" }}
        data-ocid="floating-whatsapp"
      >
        <div className="flex items-center gap-2 px-4 py-3">
          <MessageCircle className="w-5 h-5 text-white shrink-0" />
          <span className="hidden sm:inline text-sm font-bold text-white">
            Chat Now
          </span>
        </div>
      </a>

      {/* Notes Modal */}
      {openNote && (
        <NotesModal note={openNote} onClose={() => setOpenNote(null)} />
      )}
    </Layout>
  );
}
