import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { WHATSAPP_NUMBER } from "@/data/mock";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Home,
  MessageCircle,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const WA_LINK = `https://wa.me/91${WHATSAPP_NUMBER}`;

// ── Timer hook ────────────────────────────────────────────────────────────────
function useCountdownTimer(initialSeconds: number) {
  const [seconds, setSeconds] = useState(initialSeconds);
  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((s) => (s <= 0 ? initialSeconds : s - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [initialSeconds]);
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

// ── Counter hook ──────────────────────────────────────────────────────────────
function useCountUp(target: number, duration = 1800) {
  const [value, setValue] = useState(0);
  const started = useRef(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const id = setInterval(() => {
            current += increment;
            if (current >= target) {
              setValue(target);
              clearInterval(id);
            } else {
              setValue(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);
  return { value, ref };
}

// ── MCQ card ──────────────────────────────────────────────────────────────────
function McqCard({
  question,
  options,
  correctIndex,
  delay,
}: {
  question: string;
  options: string[];
  correctIndex: number;
  delay: number;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [showMark, setShowMark] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setSelected(correctIndex), delay);
    const t2 = setTimeout(() => setShowMark(true), delay + 400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [correctIndex, delay]);
  return (
    <div className="rounded-2xl border-2 border-border bg-card p-4 sm:p-5 shadow-md">
      <p className="text-sm font-semibold text-foreground mb-4">{question}</p>
      <div className="space-y-2.5">
        {options.map((opt, i) => {
          const isSelected = selected === i;
          return (
            <div
              key={opt}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all duration-300 ${
                isSelected
                  ? "border-2 border-accent bg-accent/10 text-accent"
                  : "border-border bg-muted/30 text-foreground"
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border shrink-0 ${
                  isSelected
                    ? "bg-accent text-accent-foreground border-accent"
                    : "border-border text-muted-foreground"
                }`}
              >
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1 min-w-0">{opt}</span>
              {isSelected && showMark && (
                <span className="flex items-center gap-1 text-xs font-bold text-green-400 animate-fade-in shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                  +4
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Leaderboard row ───────────────────────────────────────────────────────────
function LeaderRow({
  rank,
  name,
  pct,
  isYou,
  delay,
}: {
  rank: number;
  name: string;
  pct: number;
  isYou: boolean;
  delay: number;
}) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border text-sm animate-fade-in ${
        isYou
          ? "border-accent bg-accent/10 text-accent font-bold"
          : "border-border bg-card text-foreground"
      }`}
      style={{ animationDelay: `${delay}ms`, animationFillMode: "both" }}
    >
      <span
        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
          rank === 1
            ? "bg-amber-400 text-black"
            : rank === 2
              ? "bg-slate-400 text-white"
              : isYou
                ? "bg-accent text-accent-foreground"
                : "bg-muted text-muted-foreground"
        }`}
      >
        #{rank}
      </span>
      <span className="flex-1 min-w-0">{name}</span>
      <span
        className={`font-bold ${isYou ? "text-accent" : pct >= 90 ? "text-green-400" : "text-foreground"}`}
      >
        {pct}%
      </span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
export default function SscGdLiveSeries() {
  const timer = useCountdownTimer(59 * 60 + 47);
  const { value: scoreVal, ref: scoreRef } = useCountUp(87);

  return (
    <Layout>
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden text-center px-4 py-16"
        style={{
          background:
            "linear-gradient(160deg, #0a1f0a 0%, #1B5E20 40%, #000 100%)",
        }}
        data-ocid="ssc-gd-hero"
      >
        {/* Radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 50%, oklch(0.45 0.2 145 / 0.18) 0%, transparent 70%)",
          }}
        />

        {/* Animated shield badge */}
        <div className="relative mb-6 animate-bounce-slow">
          <div
            className="w-20 h-20 rounded-full border-4 border-accent flex items-center justify-center text-4xl shadow-2xl"
            style={{
              background: "radial-gradient(circle, #1B5E20 60%, #0a1f0a 100%)",
              boxShadow:
                "0 0 0 8px oklch(0.75 0.25 80 / 0.15), 0 0 40px oklch(0.75 0.25 80 / 0.3)",
            }}
          >
            🪖
          </div>
          <span
            className="absolute -top-1 -right-1 text-[10px] font-bold px-2 py-0.5 rounded-full border"
            style={{
              background: "oklch(0.75 0.25 80)",
              color: "#000",
              borderColor: "oklch(0.75 0.25 80)",
            }}
          >
            LIVE
          </span>
        </div>

        {/* Title */}
        <h1
          className="font-display font-black text-3xl sm:text-5xl md:text-6xl leading-tight mb-4 animate-fade-in"
          style={{ color: "oklch(0.75 0.25 80)", animationDuration: "0.7s" }}
        >
          SSC GD 2026
          <br />
          <span className="text-white">Preparation</span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-white/80 text-base sm:text-xl max-w-xl leading-relaxed mb-2 animate-slide-in"
          style={{ animationDelay: "0.3s", animationFillMode: "both" }}
        >
          Live Test Series
        </p>
        <p
          className="text-sm sm:text-base font-semibold mb-8 animate-slide-in"
          style={{
            color: "oklch(0.75 0.25 80)",
            animationDelay: "0.5s",
            animationFillMode: "both",
          }}
        >
          Daily Practice &nbsp;|&nbsp; Real Exam Pattern &nbsp;|&nbsp; Instant
          Result &amp; Rank
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row gap-3 w-full max-w-sm sm:max-w-none sm:justify-center animate-fade-in"
          style={{ animationDelay: "0.7s", animationFillMode: "both" }}
        >
          <Link to="/tests" data-ocid="ssc-gd-join-now">
            <Button
              size="lg"
              className="w-full sm:w-auto px-10 text-base font-bold shadow-xl hover:scale-105 transition-smooth"
              style={{
                background: "#1B5E20",
                color: "oklch(0.75 0.25 80)",
                border: "2px solid oklch(0.75 0.25 80)",
              }}
            >
              Join Now — Free Mein
            </Button>
          </Link>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="ssc-gd-watch-demo"
          >
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto px-10 text-base font-bold border-2 hover:scale-105 transition-smooth"
              style={{
                borderColor: "oklch(0.75 0.25 80)",
                color: "oklch(0.75 0.25 80)",
                background: "transparent",
              }}
            >
              Watch Demo
            </Button>
          </a>
        </div>

        {/* Scroll arrow */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-7 h-7 text-white/50" />
        </div>
      </section>

      {/* ── Student Prep Cards ──────────────────────────────── */}
      <section className="bg-background py-12 px-4 border-b border-border">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-center text-foreground mb-2">
            <span style={{ color: "oklch(0.75 0.25 80)" }}>तैयारी शुरू करो</span>
            {" | Start Your Preparation"}
          </h2>
          <p className="text-center text-muted-foreground text-sm mb-8">
            Mahendra Sir ke saath — India's trusted Defence coach
          </p>
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-4"
            data-ocid="prep-cards"
          >
            {[
              {
                icon: "📚",
                hi: "रोज़ Practice करो",
                en: "Daily Practice",
                tag: "Har Din 20 Questions. Build your daily habit.",
                delay: "0.1s",
                border: "border-l-primary",
              },
              {
                icon: "🎯",
                hi: "Smart तरीके से पढ़ो",
                en: "Study Smart",
                tag: "Real exam pattern. Topic-wise practice.",
                delay: "0.3s",
                border: "border-l-accent",
              },
              {
                icon: "⏰",
                hi: "समय प्रबंधन करो",
                en: "Time Management",
                tag: "Timer-based tests. Score higher.",
                delay: "0.5s",
                border: "border-l-blue-500",
              },
            ].map((card) => (
              <div
                key={card.en}
                className={`card-base border-l-4 ${card.border} animate-fade-in`}
                style={{
                  animationDelay: card.delay,
                  animationFillMode: "both",
                }}
              >
                <span className="text-3xl">{card.icon}</span>
                <h3 className="font-display font-bold text-base text-foreground mt-3">
                  {card.hi}
                </h3>
                <p
                  className="text-sm font-semibold mt-0.5"
                  style={{ color: "oklch(0.75 0.25 80)" }}
                >
                  {card.en}
                </p>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                  {card.tag}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timer / Exam Pressure ──────────────────────────── */}
      <section
        className="py-14 px-4 text-center relative overflow-hidden"
        style={{ background: "#000" }}
        data-ocid="exam-pressure"
      >
        {/* Radial pulse bg */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(220,38,38,0.12) 0%, transparent 70%)",
            animation: "pulse 2s ease-in-out infinite",
          }}
        />
        <h2 className="font-display font-black text-2xl sm:text-3xl text-white mb-2 relative z-10">
          परीक्षा का दबाव महसूस करो
        </h2>
        <p
          className="text-base sm:text-lg font-semibold mb-8 relative z-10"
          style={{ color: "oklch(0.75 0.25 80)" }}
        >
          Feel the Exam Pressure | Real Timer | Real Exam Pattern | Hinglish
          Questions
        </p>
        <div
          className="inline-block border-2 border-red-500 rounded-2xl px-10 py-8 relative z-10"
          style={{
            boxShadow:
              "0 0 30px rgba(239,68,68,0.4), 0 0 0 4px rgba(239,68,68,0.08)",
          }}
        >
          <p className="text-xs font-bold text-red-400 uppercase tracking-widest mb-2">
            Time Remaining
          </p>
          <span
            className="font-mono font-black text-5xl sm:text-7xl md:text-8xl tabular-nums"
            style={{ color: "#ef4444" }}
          >
            {timer}
          </span>
          <p className="text-xs text-white/50 mt-2">SSC GD Full Mock Test</p>
        </div>
      </section>

      {/* ── Live MCQ Preview ──────────────────────────────── */}
      <section
        className="bg-muted/30 py-12 px-4 border-y border-border"
        data-ocid="mcq-preview"
      >
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-center text-foreground mb-2">
            Live MCQ Interface
          </h2>
          <p
            className="text-center text-sm font-semibold mb-6"
            style={{ color: "oklch(0.75 0.25 80)" }}
          >
            असली परीक्षा की तरह | Just like the real exam
          </p>

          <div className="space-y-4">
            <McqCard
              question="Q1. Which is the capital of Rajasthan? / राजस्थान की राजधानी कौन सी है?"
              options={[
                "Jaipur / जयपुर",
                "Jodhpur / जोधपुर",
                "Udaipur / उदयपुर",
                "Kota / कोटा",
              ]}
              correctIndex={0}
              delay={2000}
            />
            <McqCard
              question="Q2. Fill in the blank: The __ is the largest ocean. / रिक्त स्थान भरें: __ सबसे बड़ा महासागर है।"
              options={[
                "Atlantic / अटलांटिक",
                "Pacific / प्रशांत",
                "Indian / हिन्द",
                "Arctic / आर्कटिक",
              ]}
              correctIndex={1}
              delay={4500}
            />
          </div>

          {/* Score counter */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <span className="text-sm font-semibold text-muted-foreground">
              Score:
            </span>
            <span
              className="font-display font-black text-2xl"
              style={{ color: "oklch(0.75 0.25 80)" }}
            >
              8 / 100
            </span>
            <span className="text-xs text-green-400 font-bold animate-fade-in">
              +4 marks added!
            </span>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-3">
            हर सवाल के साथ आगे बढ़ो | Advance with every question
          </p>
        </div>
      </section>

      {/* ── Instant Results ───────────────────────────────── */}
      <section
        className="bg-background py-12 px-4 border-b border-border"
        data-ocid="instant-results"
      >
        <div className="max-w-2xl mx-auto">
          <h2
            className="font-display font-black text-2xl sm:text-3xl text-center mb-8"
            style={{ color: "oklch(0.75 0.25 80)" }}
          >
            तुरंत नतीजे | Instant Results &amp; Rank
          </h2>

          {/* Result card */}
          <div
            className="rounded-2xl border-2 p-6 sm:p-8 text-center mb-6 shadow-xl"
            style={{
              borderColor: "oklch(0.75 0.25 80)",
              background: "linear-gradient(135deg, #1B5E20 0%, #0a1f0a 100%)",
            }}
            ref={scoreRef}
          >
            <div className="text-5xl mb-3 animate-bounce-slow">🏆</div>
            <div
              className="font-display font-black text-6xl sm:text-7xl leading-none"
              style={{ color: "oklch(0.75 0.25 80)" }}
            >
              {scoreVal}%
            </div>
            <p className="text-white/70 text-sm mt-2">
              Correct: {scoreVal} / 100
            </p>
            <p className="text-white/50 text-xs mt-1">Time: 45:22</p>
            <div className="mt-4 inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm text-white">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              Test Completed Successfully
            </div>
          </div>

          {/* Leaderboard */}
          <div className="space-y-2.5">
            <LeaderRow
              rank={1}
              name="Rahul Singh"
              pct={96}
              isYou={false}
              delay={100}
            />
            <LeaderRow
              rank={2}
              name="Priya Sharma"
              pct={91}
              isYou={false}
              delay={250}
            />
            <LeaderRow
              rank={47}
              name="You / Aap 🎯"
              pct={87}
              isYou
              delay={400}
            />
          </div>
          <p className="text-center text-xs text-muted-foreground mt-4">
            Instant rank after every test | SSC GD 2026
          </p>
        </div>
      </section>

      {/* ── Success / Final CTA ───────────────────────────── */}
      <section
        className="py-14 px-4 text-center border-b border-border"
        style={{ background: "linear-gradient(160deg, #0a1f0a 0%, #000 100%)" }}
        data-ocid="success-cta"
      >
        <div className="max-w-3xl mx-auto">
          {/* Animated check */}
          <div className="text-6xl mb-4 animate-bounce-slow">✅</div>

          <h2 className="font-display font-black text-2xl sm:text-4xl text-white mb-2">
            हज़ारों Students ने सफल हुए
          </h2>
          <p
            className="font-display font-black text-2xl sm:text-4xl mb-6"
            style={{ color: "oklch(0.75 0.25 80)" }}
          >
            Thousands Succeeded
          </p>

          {/* Stats chips */}
          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8"
            data-ocid="success-stats"
          >
            {[
              { val: "2.5L+", label: "Students" },
              { val: "94%", label: "Pass Rate" },
              { val: "500+", label: "Tests" },
              { val: "18", label: "Exams" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl border px-4 py-3 text-center"
                style={{
                  borderColor: "oklch(0.75 0.25 80 / 0.4)",
                  background: "oklch(0.75 0.25 80 / 0.08)",
                }}
              >
                <p
                  className="font-display font-black text-xl"
                  style={{ color: "oklch(0.75 0.25 80)" }}
                >
                  {s.val}
                </p>
                <p className="text-xs text-white/60 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Link
              to="/tests"
              className="w-full sm:w-auto"
              data-ocid="ssc-gd-final-join"
            >
              <Button
                size="lg"
                className="w-full sm:w-auto px-10 text-base font-bold hover:scale-105 transition-smooth shadow-2xl"
                style={{
                  background: "#1B5E20",
                  color: "oklch(0.75 0.25 80)",
                  border: "2px solid oklch(0.75 0.25 80)",
                }}
              >
                Join Now – Free Mein Shuru Karo
              </Button>
            </Link>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
              data-ocid="ssc-gd-whatsapp-demo"
            >
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto px-8 text-base font-bold border-2 hover:scale-105 transition-smooth"
                style={{
                  borderColor: "#25D366",
                  color: "#25D366",
                  background: "transparent",
                }}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Watch Demo on WhatsApp
              </Button>
            </a>
          </div>

          <p className="text-white/50 text-sm mt-6">
            आज ही शुरू करो | Start Today – LDA Defence Classes
          </p>
        </div>
      </section>

      {/* ── Brand End Screen ─────────────────────────────── */}
      <section
        className="py-12 px-4 text-center"
        style={{ background: "#1B5E20" }}
        data-ocid="brand-end"
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-5xl mb-4">🛡️</div>
          <h2 className="font-display font-black text-xl sm:text-3xl text-white mb-2 animate-fade-in">
            LDA Defence Classes
          </h2>
          <p
            className="font-display font-bold text-lg sm:text-2xl mb-1"
            style={{ color: "oklch(0.75 0.25 80)" }}
          >
            Start Your Preparation Today
          </p>
          <p className="text-white/60 text-sm mb-8">
            By Mahendra Sir | Trusted by 2.5L+ Students
          </p>

          {/* Quick links */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
            <Link
              to="/"
              className="flex items-center gap-1.5 text-sm text-white/80 hover:text-white transition-colors font-medium"
              data-ocid="brand-link-home"
            >
              <Home className="w-4 h-4" /> Home
            </Link>
            <Link
              to="/courses"
              className="flex items-center gap-1.5 text-sm text-white/80 hover:text-white transition-colors font-medium"
              data-ocid="brand-link-courses"
            >
              <BookOpen className="w-4 h-4" /> Courses
            </Link>
            <Link
              to="/tests"
              className="flex items-center gap-1.5 text-sm text-white/80 hover:text-white transition-colors font-medium"
              data-ocid="brand-link-tests"
            >
              <ClipboardList className="w-4 h-4" /> Tests
            </Link>
          </div>

          {/* WhatsApp row */}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold rounded-full px-5 py-2.5 transition-smooth hover:scale-105"
            style={{ background: "#25D366", color: "#fff" }}
            data-ocid="brand-whatsapp"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            Doubt? Chat on WhatsApp: {WHATSAPP_NUMBER}
          </a>
        </div>
      </section>

      {/* ── Floating WhatsApp ─────────────────────────────── */}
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
        {/* Pulse ring */}
        <span
          className="absolute inset-0 rounded-full animate-pulse-ring"
          style={{ background: "rgba(37,211,102,0.3)" }}
        />
      </a>
    </Layout>
  );
}
