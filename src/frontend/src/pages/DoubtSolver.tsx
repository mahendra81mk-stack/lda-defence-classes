import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { WHATSAPP_LINK } from "@/data/mock";
import type { DoubtQuestion } from "@/types";
import {
  BrainCircuit,
  ChevronDown,
  ChevronUp,
  Crown,
  Lightbulb,
  Lock,
  MessageCircle,
  Rocket,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import { useState } from "react";

const SUBJECTS = [
  "Army GD",
  "Maths",
  "Reasoning",
  "GK",
  "Science",
  "English",
  "Hindi",
  "Current Affairs",
] as const;

type Subject = (typeof SUBJECTS)[number];

const MOCK_DOUBTS: DoubtQuestion[] = [
  {
    id: "d1",
    subject: "Maths",
    question:
      "Ek train 60 km/h ki speed se chalti hai. 300 km ki doori kitne time mein tay karegi? (A train travels at 60 km/h. How long will it take to cover 300 km?)",
    answer:
      "Time = Distance ÷ Speed = 300 ÷ 60 = **5 ghante (5 hours)**. Formula: T = D/S. Yaad rakho — agar speed double ho to time half ho jaata hai.",
    isPremium: false,
  },
  {
    id: "d2",
    subject: "Army GD",
    question:
      "Agniveer Army mein minimum height kitni hoti hai? (What is the minimum height requirement for Agniveer Army?)",
    answer:
      "General/OBC candidates ke liye minimum height **170 cm** hoti hai. ST candidates ke liye 162 cm. Weight bhi height ke hisaab se proportional hona chahiye (approx 50 kg for 170 cm).",
    isPremium: false,
  },
  {
    id: "d3",
    subject: "GK",
    question:
      "Bharat ka sabse bada rajya kaun sa hai kshetrafal ke hisaab se? (Which is the largest state of India by area?)",
    answer:
      "**Rajasthan** bharat ka sabse bada rajya hai kshetrafal ke hisaab se — 342,239 km². Doosre number par Madhya Pradesh aur teesre par Maharashtra hai.",
    isPremium: false,
  },
  {
    id: "d4",
    subject: "Reasoning",
    question:
      "Series complete karo: 2, 6, 12, 20, 30, ? (Complete the series: 2, 6, 12, 20, 30, ?)",
    answer:
      "Answer: **42**. Pattern: 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30, **6×7=42**. Har term n×(n+1) hai jahan n = 1, 2, 3... Aise series mein differences dekho: +4, +6, +8, +10, +12.",
    isPremium: true,
  },
  {
    id: "d5",
    subject: "Science",
    question:
      "Newton ka pehla kanoon kya hai? Ek example bhi do. (What is Newton's First Law? Give an example.)",
    answer:
      "**Newton's First Law (Inertia ka Kanoon):** Koi bhi object apni current state mein — rest ya motion — tab tak rahega jab tak koi external force na lage. Example: Bus ke achanak rukne par passenger aage jhukta hai — yahi inertia hai.",
    isPremium: true,
  },
];

function getAIAnswer(question: string, subject: string): DoubtQuestion {
  const q = question.toLowerCase();
  const matching = MOCK_DOUBTS.find(
    (d) =>
      d.subject === subject &&
      d.question
        .toLowerCase()
        .split(" ")
        .some((word) => word.length > 4 && q.includes(word)),
  );
  return (
    matching ?? MOCK_DOUBTS.find((d) => d.subject === subject) ?? MOCK_DOUBTS[0]
  );
}

function SubjectBadge({ subject }: { subject: string }) {
  const colors: Record<string, string> = {
    "Army GD": "bg-primary/15 text-primary border-primary/30",
    Maths: "bg-blue-500/15 text-blue-400 border-blue-500/30",
    Reasoning: "bg-purple-500/15 text-purple-400 border-purple-500/30",
    GK: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    Science: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    English: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
    Hindi: "bg-orange-500/15 text-orange-400 border-orange-500/30",
    "Current Affairs": "bg-rose-500/15 text-rose-400 border-rose-500/30",
  };
  return (
    <span
      className={`inline-block px-2 py-0.5 rounded text-[11px] font-semibold border ${colors[subject] ?? "bg-muted text-muted-foreground border-border"}`}
    >
      {subject}
    </span>
  );
}

function DoubtAccordion({
  doubt,
  index,
}: {
  doubt: DoubtQuestion;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border border-border rounded-lg overflow-hidden bg-card transition-smooth hover:border-primary/30"
      data-ocid={`doubt.item.${index + 1}`}
    >
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-start gap-3 p-4 text-left hover:bg-muted/40 transition-smooth"
        aria-expanded={open}
        data-ocid={`doubt.expand_button.${index + 1}`}
      >
        <span className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center text-xs font-bold text-primary">
          {index + 1}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <SubjectBadge subject={doubt.subject} />
            {doubt.isPremium && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-accent/15 text-accent text-[10px] font-bold border border-accent/30">
                <Lock className="w-2.5 h-2.5" />
                PREMIUM
              </span>
            )}
          </div>
          <p className="text-sm text-foreground line-clamp-2 leading-snug">
            {doubt.question}
          </p>
        </div>
        {open ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0 mt-1" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0 mt-1" />
        )}
      </button>
      {open && (
        <div className="px-4 pb-4 pt-0">
          {doubt.isPremium ? (
            <div className="flex items-center gap-3 p-3 rounded-lg bg-accent/10 border border-accent/20">
              <Lock className="w-4 h-4 text-accent shrink-0" />
              <div>
                <p className="text-sm font-semibold text-accent">
                  Premium Answer
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Is answer ko dekhne ke liye Premium lein — ₹199/month
                </p>
              </div>
              <Button
                size="sm"
                className="ml-auto shrink-0 h-7 px-2.5 text-xs bg-accent text-accent-foreground hover:bg-accent/90"
                data-ocid="doubt.upgrade_button"
              >
                Unlock
              </Button>
            </div>
          ) : (
            <div className="p-3 rounded-lg bg-primary/5 border border-primary/15">
              <div className="flex items-center gap-1.5 mb-2">
                <Lightbulb className="w-3.5 h-3.5 text-accent" />
                <span className="text-xs font-semibold text-accent uppercase tracking-wide">
                  AI Answer
                </span>
              </div>
              <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                {doubt.answer}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function DoubtSolver() {
  const [question, setQuestion] = useState("");
  const [subject, setSubject] = useState<Subject>("Army GD");
  const [thinking, setThinking] = useState(false);
  const [result, setResult] = useState<DoubtQuestion | null>(null);

  function handleAskAI() {
    if (!question.trim()) return;
    setThinking(true);
    setResult(null);
    setTimeout(() => {
      setThinking(false);
      setResult(getAIAnswer(question.trim(), subject));
    }, 1500);
  }

  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 py-6 pb-24 space-y-6">
        {/* Header */}
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-2">
            <BrainCircuit className="w-3.5 h-3.5" />
            Smart Features
          </div>
          <h1 className="text-heading-1">🧠 AI Doubt Solver</h1>
          <p className="text-muted-foreground text-sm">
            Koi bhi doubt — Maths, GK, Reasoning, Science — turant AI se jawab
            pao
          </p>
        </div>

        {/* Premium Trial Banner */}
        <div
          className="relative overflow-hidden rounded-xl p-4 sm:p-5 flex items-center gap-4"
          style={{
            background:
              "linear-gradient(135deg, #b45309 0%, #d97706 60%, #f59e0b 100%)",
          }}
          data-ocid="doubt.premium_banner"
        >
          <div className="absolute inset-0 opacity-10">
            {[60, 90, 120, 150, 180, 210].map((size) => (
              <div
                key={size}
                className="absolute rounded-full border border-white/40"
                style={{
                  width: `${size}px`,
                  height: `${size}px`,
                  right: `-${size / 6}px`,
                  top: `${-(size / 10)}px`,
                }}
              />
            ))}
          </div>
          <Crown className="w-8 h-8 text-white shrink-0 drop-shadow" />
          <div className="flex-1 min-w-0">
            <p className="text-white font-display font-bold text-base sm:text-lg leading-tight">
              Premium Feature — 7 Din Ka Free Trial
            </p>
            <p className="text-white/90 text-xs sm:text-sm mt-0.5">
              Unlimited AI Doubts + Weak Topic Analysis + Priority Support —{" "}
              <strong>Abhi Try Karo!</strong>
            </p>
          </div>
          <Button
            size="sm"
            className="shrink-0 bg-white text-amber-700 hover:bg-white/90 font-bold text-xs h-8 px-3 shadow-md"
            data-ocid="doubt.free_trial_button"
          >
            <Rocket className="w-3 h-3 mr-1" />
            Free Trial
          </Button>
        </div>

        {/* Doubt Input */}
        <div
          className="card-base p-4 sm:p-5 space-y-4"
          data-ocid="doubt.input_section"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <h2 className="font-display font-bold text-foreground text-base">
              Apna Doubt Poochho
            </h2>
          </div>

          {/* Subject selector */}
          <div>
            <label
              htmlFor="subject-select"
              className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide"
            >
              Subject Chuniye
            </label>
            <select
              id="subject-select"
              value={subject}
              onChange={(e) => setSubject(e.target.value as Subject)}
              className="input-base text-sm h-9"
              data-ocid="doubt.subject_select"
            >
              {SUBJECTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Text area */}
          <div>
            <label
              htmlFor="doubt-input"
              className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide"
            >
              Apna Doubt Type Karo
            </label>
            <Textarea
              id="doubt-input"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Apna doubt type karo... jaise: 'Time aur Speed ke sawaal kaise solve karein?' ya 'Army GD physical test mein kya hota hai?'"
              className="min-h-[100px] text-sm resize-none"
              data-ocid="doubt.textarea"
            />
          </div>

          <Button
            onClick={handleAskAI}
            disabled={!question.trim() || thinking}
            className="w-full h-11 font-bold text-sm gap-2"
            style={{ background: "#d97706", color: "white" }}
            data-ocid="doubt.ask_ai_button"
          >
            {thinking ? (
              <>
                <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                AI Soch Raha Hai...
              </>
            ) : (
              <>
                <BrainCircuit className="w-4 h-4" />
                Ask AI — Jawab Pao
              </>
            )}
          </Button>

          {/* AI Answer result */}
          {result && !thinking && (
            <div
              className="rounded-lg border border-primary/25 bg-primary/5 p-4 animate-in fade-in slide-in-from-bottom-2 duration-300"
              data-ocid="doubt.ai_answer"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center">
                  <BrainCircuit className="w-4 h-4 text-primary" />
                </div>
                <span className="text-xs font-bold text-primary uppercase tracking-wide">
                  AI Answer
                </span>
                <SubjectBadge subject={result.subject} />
              </div>
              <p className="text-xs text-muted-foreground mb-2 italic line-clamp-2 border-l-2 border-border pl-2">
                Q: {result.question}
              </p>
              <p className="text-sm text-foreground leading-relaxed">
                {result.answer}
              </p>
            </div>
          )}
        </div>

        {/* Recent Doubts */}
        <div data-ocid="doubt.recent_section">
          <div className="flex items-center gap-2 mb-3">
            <MessageCircle className="w-4 h-4 text-accent" />
            <h2 className="font-display font-bold text-foreground text-base">
              Recent Doubts
            </h2>
            <Badge
              variant="secondary"
              className="text-[10px] px-1.5 py-0 h-4 ml-auto"
            >
              {MOCK_DOUBTS.length} Doubts
            </Badge>
          </div>
          <div className="space-y-2" data-ocid="doubt.list">
            {MOCK_DOUBTS.map((doubt, i) => (
              <DoubtAccordion key={doubt.id} doubt={doubt} index={i} />
            ))}
          </div>
        </div>

        {/* Weak Topic Detection Info */}
        <div
          className="card-base p-4 sm:p-5 border-primary/20 bg-gradient-to-br from-primary/5 to-card"
          data-ocid="doubt.weak_topic_card"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
              <Target className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-display font-bold text-foreground text-sm mb-1 flex items-center gap-2">
                Weak Topic Detection
                <span className="badge-premium text-[10px]">AI Powered</span>
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Humara AI aapke weak topics detect karta hai — Har test ke baad
                personalized analysis milegi. Jaano kahan kami hai aur targeted
                practice karo.
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                {["Maths", "Reasoning", "GK", "Science"].map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded bg-muted text-muted-foreground text-xs font-medium"
                  >
                    <Zap className="w-2.5 h-2.5" />
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Premium CTA */}
        <div className="card-premium-tier" data-ocid="doubt.premium_cta">
          <div className="absolute top-3 right-3">
            <Crown className="w-6 h-6 text-accent opacity-30" />
          </div>
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center shrink-0">
              <Crown className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-display font-bold text-foreground text-base">
                Premium Plan — ₹199/month
              </h3>
              <p className="text-sm text-muted-foreground">
                Sabse affordable defence exam coaching — AI ke saath!
              </p>
            </div>
          </div>
          <ul className="space-y-2 mb-5">
            {[
              "Unlimited AI Doubt Solving",
              "Weak Topic Detection & Analysis",
              "Priority WhatsApp Support",
              "All Premium Answers Unlocked",
              "Performance Dashboard Access",
            ].map((feat) => (
              <li
                key={feat}
                className="flex items-center gap-2 text-sm text-foreground"
              >
                <span className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <span className="text-primary text-[10px] font-bold">✓</span>
                </span>
                {feat}
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              className="flex-1 h-11 font-bold gap-2"
              style={{ background: "#d97706", color: "white" }}
              data-ocid="doubt.buy_premium_button"
              onClick={() => {
                window.location.href =
                  "upi://pay?pa=mahendra81.mk-1@okaxis&pn=LDA%20Defence%20Academy&am=199&cu=INR&tn=Premium%20Plan";
              }}
            >
              <Crown className="w-4 h-4" />
              Buy Premium — ₹199/month
            </Button>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="doubt.whatsapp_support"
            >
              <Button
                variant="outline"
                className="w-full sm:w-auto h-11 gap-2 font-semibold"
              >
                <MessageCircle className="w-4 h-4 text-emerald-500" />
                WhatsApp Support
              </Button>
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
}
