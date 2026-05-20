import CourseCard from "@/components/CourseCard";
import Layout from "@/components/Layout";
import TestSeriesCard from "@/components/TestSeriesCard";
import { Button } from "@/components/ui/button";
import { MOCK_COURSES, MOCK_TEST_SERIES, WHATSAPP_LINK } from "@/data/mock";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Download,
  MessageCircle,
  PlayCircle,
  Shield,
  Smartphone,
  Target,
  Video,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Banner data ──────────────────────────────────────────────────────────────
const BANNERS = [
  {
    id: "b1",
    title: "Army Agniveer 2026 — Complete Preparation",
    bg: "/assets/generated/banner-lda-promo.png",
  },
  {
    id: "b2",
    title: "Agniveer CEE + Physical",
    bg: "/assets/generated/banner-agniveer.dim_800x300.jpg",
  },
  {
    id: "b3",
    title: "NDA/CDS 2026",
    bg: "/assets/generated/banner-nda-cds.dim_800x300.jpg",
  },
  {
    id: "b4",
    title: "SSC GD 2026",
    bg: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
  },
  {
    id: "b5",
    title: "LDA Defence Classes",
    bg: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
  },
  {
    id: "b6",
    title: "SSC GD Live Test Series",
    bg: "/assets/generated/banner-ssc-gd-live.png",
  },
  {
    id: "b7",
    title: "MP Police Special Batch",
    bg: "/assets/generated/banner-mp-police-result.png",
  },
];

// ─── Free courses preview (home teaser) ──────────────────────────────────────
const FREE_COURSE_PREVIEW = [
  {
    id: "fc-smp",
    icon: "🎯",
    title: "SMP Selection Monitoring Program",
    subtitle: "Online Course",
    accent: "#16a34a",
  },
  {
    id: "fc-static-gk",
    icon: "🗺️",
    title: "Static GK Free Course",
    subtitle: "Free Online Course",
    accent: "#2563eb",
  },
  {
    id: "fc-maths",
    icon: "🔢",
    title: "Maths Free Practice Batch",
    subtitle: "Free Practice Batch",
    accent: "#d97706",
  },
  {
    id: "fc-career",
    icon: "🧭",
    title: "Career Guidance Seminar",
    subtitle: "Free Seminar",
    accent: "#9333ea",
  },
  {
    id: "fc-interview",
    icon: "🏆",
    title: "Selected Student Interview",
    subtitle: "Success Stories",
    accent: "#e11d48",
  },
  {
    id: "fc-english",
    icon: "📖",
    title: "Ramayan Concept से सीखिए English Grammar",
    subtitle: "Free Grammar Course",
    accent: "#ea580c",
  },
];

// ─── Quick actions ────────────────────────────────────────────────────────────
const QUICK_ACTIONS = [
  {
    icon: Target,
    label: "Start Test",
    link: "/tests",
    iconCls: "text-amber-500",
    bgCls: "bg-amber-500/10",
    borderCls: "border-amber-500/30",
  },
  {
    icon: Video,
    label: "Live Class",
    link: "/videos",
    iconCls: "text-destructive",
    bgCls: "bg-destructive/10",
    borderCls: "border-destructive/20",
  },
  {
    icon: PlayCircle,
    label: "Buy Course",
    link: "/courses",
    iconCls: "text-primary",
    bgCls: "bg-primary/10",
    borderCls: "border-primary/20",
  },
  {
    icon: Download,
    label: "Notes",
    link: "/notes",
    iconCls: "text-blue-500",
    bgCls: "bg-blue-500/10",
    borderCls: "border-blue-500/20",
  },
];

// ─── Exam category pills ──────────────────────────────────────────────────────
const EXAM_PILLS = [
  { label: "Army GD", emoji: "🪖" },
  { label: "SSC GD", emoji: "📘" },
  { label: "Air Force", emoji: "✈️" },
  { label: "Navy", emoji: "⚓" },
  { label: "Police", emoji: "👮" },
  { label: "Forest Guard", emoji: "🌲" },
];

// ─── Why choose features ──────────────────────────────────────────────────────
const WHY_FEATURES = [
  {
    icon: Shield,
    iconCls: "text-primary",
    iconBg: "bg-primary/10",
    title: "Expert Teacher",
    desc: "Mahendra Sir — Ex-Retired Army Officer with 15+ years of defence coaching experience and 50,000+ student selections.",
  },
  {
    icon: ClipboardList,
    iconCls: "text-accent",
    iconBg: "bg-accent/10",
    title: "Comprehensive Tests",
    desc: "500+ mock tests, daily practice, PYQ sets, All India Rank — exact exam-pattern with instant results & analysis.",
  },
  {
    icon: Smartphone,
    iconCls: "text-blue-500",
    iconBg: "bg-blue-500/10",
    title: "Mobile Friendly",
    desc: "Learn anywhere, anytime — fully optimised for mobile with video classes, notes, and tests at your fingertips.",
  },
];

const popularCourses = MOCK_COURSES.slice(0, 6);
const featuredTests = MOCK_TEST_SERIES.slice(0, 3);

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % BANNERS.length);
    }, 4000);
  }, []);

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTimer]);

  const goToSlide = (idx: number) => {
    setActiveSlide(idx);
    startTimer();
  };
  const prevSlide = () =>
    goToSlide((activeSlide - 1 + BANNERS.length) % BANNERS.length);
  const nextSlide = () => goToSlide((activeSlide + 1) % BANNERS.length);

  return (
    <Layout>
      {/* ── 2. Hero Banner Carousel ─────────────────────────── */}
      <section
        className="relative w-full overflow-hidden bg-primary"
        style={{ aspectRatio: "2.5/1" }}
        data-ocid="hero-banner"
      >
        {/* Images */}
        {BANNERS.map((banner, idx) => (
          <div
            key={banner.id}
            className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: idx === activeSlide ? 1 : 0 }}
          >
            <img
              src={banner.bg}
              alt={banner.title}
              className="w-full h-full object-cover"
              loading={idx === 0 ? "eager" : "lazy"}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
          </div>
        ))}

        {/* Prev / Next arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous banner"
          data-ocid="banner-prev"
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white hover:bg-black/60 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next banner"
          data-ocid="banner-next"
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white hover:bg-black/60 transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Dot indicators */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5">
          {BANNERS.map((banner, idx) => (
            <button
              key={banner.id}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              data-ocid={`banner-dot-${idx}`}
              className="focus-visible:outline-none rounded-full"
            >
              <span
                className="block rounded-full transition-all duration-300"
                style={{
                  width: idx === activeSlide ? "20px" : "8px",
                  height: "8px",
                  background:
                    idx === activeSlide
                      ? "oklch(0.74 0.16 66)"
                      : "rgba(255,255,255,0.5)",
                }}
              />
            </button>
          ))}
        </div>
      </section>

      {/* ── 4. Quick Action Buttons ──────────────────────────── */}
      <section
        className="bg-card border-b border-border py-4 px-4 shadow-sm"
        data-ocid="quick-actions"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-3 sm:gap-6 justify-around overflow-x-auto scrollbar-none">
            {QUICK_ACTIONS.map(
              ({ icon: Icon, label, link, iconCls, bgCls, borderCls }) => (
                <Link
                  key={label}
                  to={link}
                  className="flex flex-col items-center gap-2 group shrink-0"
                  data-ocid={`quick-action-${label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <div
                    className={`${bgCls} border ${borderCls} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200 shadow-sm`}
                    style={{ width: "3.25rem", height: "3.25rem" }}
                  >
                    <Icon
                      className={`w-5 h-5 sm:w-6 sm:h-6 ${iconCls}`}
                      strokeWidth={2}
                    />
                  </div>
                  <span className="text-[11px] sm:text-xs font-semibold text-foreground text-center leading-tight">
                    {label}
                  </span>
                </Link>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ── 4b. Free Courses Early Teaser ───────────────────── */}
      <section
        className="border-b border-border py-4 px-4"
        style={{
          background:
            "linear-gradient(135deg, #071a07 0%, #0d2610 60%, #071a07 100%)",
        }}
        data-ocid="free-courses-teaser-section"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header row */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">🎁</span>
              <div>
                <h2 className="font-display font-bold text-base text-white leading-tight">
                  मुफ्त Courses
                </h2>
                <p
                  className="text-[11px]"
                  style={{ color: "oklch(0.74 0.16 66 / 0.8)" }}
                >
                  Mahendra Sir ke saath bilkul free padhein
                </p>
              </div>
            </div>
            <Link
              to="/free-courses"
              className="text-xs font-bold flex items-center gap-1 hover:underline whitespace-nowrap"
              style={{ color: "oklch(0.74 0.16 66)" }}
              data-ocid="free-courses-teaser-see-all"
            >
              सभी देखें <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Horizontally scrollable card row */}
          <div
            className="flex gap-3 overflow-x-auto scrollbar-none pb-1"
            data-ocid="free-courses-teaser-list"
          >
            {FREE_COURSE_PREVIEW.map((course, idx) => (
              <Link
                key={course.id}
                to="/free-courses"
                data-ocid={`free-course-teaser.item.${idx + 1}`}
                className="shrink-0 flex flex-col rounded-xl border overflow-hidden w-[140px] sm:w-[160px] hover:scale-[1.02] transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2"
                style={{
                  borderColor: `${course.accent}40`,
                  background: "rgba(255,255,255,0.04)",
                }}
              >
                {/* Icon area */}
                <div
                  className="flex items-center justify-center h-14 text-2xl"
                  style={{ background: `${course.accent}18` }}
                >
                  {course.icon}
                </div>
                {/* Content */}
                <div className="flex flex-col gap-1 p-2 flex-1">
                  {/* FREE badge */}
                  <span
                    className="self-start text-[9px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-wide"
                    style={{
                      background: "#16a34a22",
                      color: "#4ade80",
                      border: "1px solid #16a34a44",
                    }}
                  >
                    FREE
                  </span>
                  <p className="text-white text-[11px] font-semibold leading-snug line-clamp-2 min-h-[2.4em]">
                    {course.title}
                  </p>
                  {/* CTA */}
                  <div
                    className="mt-auto pt-1.5 text-center text-[10px] font-bold py-1.5 rounded-lg"
                    style={{
                      background: `${course.accent}22`,
                      color: course.accent,
                      border: `1px solid ${course.accent}44`,
                    }}
                  >
                    View Course →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. Exam Category Pills ──────────────────────────── */}
      <section
        className="bg-background border-b border-border py-3 px-4"
        data-ocid="exam-pills"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1">
            {EXAM_PILLS.map((pill) => (
              <Link
                key={pill.label}
                to="/courses"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border border-border bg-card text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200 shrink-0"
                data-ocid={`exam-pill-${pill.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <span>{pill.emoji}</span>
                {pill.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. Popular Courses ──────────────────────────────── */}
      <section
        className="bg-muted/30 py-6 px-4 border-b border-border"
        data-ocid="popular-courses-section"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display font-bold text-lg text-foreground">
                Popular Courses
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                हमारे Popular Courses — Trusted by 50,000+ students
              </p>
            </div>
            <Link
              to="/courses"
              className="text-xs text-primary flex items-center gap-1 hover:underline font-medium whitespace-nowrap"
              data-ocid="popular-courses-view-all"
            >
              View All <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {popularCourses.length === 0 ? (
            <div
              className="rounded-xl border border-dashed border-border bg-muted/30 py-10 text-center"
              data-ocid="popular-courses.empty_state"
            >
              <p className="text-sm text-muted-foreground">
                Courses जल्द आ रहे हैं।{" "}
                <Link to="/courses" className="text-primary underline">
                  सभी courses देखें →
                </Link>
              </p>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              data-ocid="popular-courses-grid"
            >
              {popularCourses.map((course, idx) => (
                <div
                  key={course.id}
                  data-ocid={`popular-course.item.${idx + 1}`}
                >
                  <CourseCard course={course} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── 6. Motivational Quote ───────────────────────────── */}
      <section
        className="py-7 px-4 border-b border-border"
        style={{
          background:
            "linear-gradient(135deg, #071a07 0%, #0f2b10 50%, #071a07 100%)",
        }}
        data-ocid="motivational-quote-section"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-2.5 mb-4">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-base"
              style={{
                background: "oklch(0.74 0.16 66 / 0.15)",
                border: "1px solid oklch(0.74 0.16 66 / 0.4)",
              }}
            >
              🎖
            </div>
            <p
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "oklch(0.74 0.16 66)" }}
            >
              Mahendra Sir Ka Sandesh — Motivational Guidance
            </p>
          </div>

          {/* Card */}
          <div
            className="rounded-2xl border overflow-hidden"
            style={{
              borderColor: "oklch(0.74 0.16 66 / 0.35)",
              background: "rgba(255,255,255,0.03)",
            }}
            data-ocid="motivational-quote-card"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
              {/* Hindi */}
              <div className="p-5 sm:p-6">
                <div
                  className="text-[10px] font-bold uppercase tracking-widest mb-3"
                  style={{ color: "oklch(0.74 0.16 66)" }}
                >
                  हिन्दी
                </div>
                <p className="text-white/90 text-sm font-semibold leading-relaxed mb-4">
                  लक्ष्य को प्राप्त करने के लिए विशेष केवल ये तीन बातों को ध्यान रखिये।
                </p>
                <ol className="space-y-2.5 mb-4">
                  {[
                    { key: "mehnat", text: "निरंतर मेहनत।" },
                    {
                      key: "man",
                      text: "मन लगाकर मेहनत करना (शरीर का 100% देना)।",
                    },
                    { key: "dhairya", text: "धैर्य।" },
                  ].map((point, idx) => (
                    <li key={point.key} className="flex items-start gap-3">
                      <span
                        className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black"
                        style={{
                          background: "oklch(0.74 0.16 66)",
                          color: "#000",
                        }}
                      >
                        {idx + 1}
                      </span>
                      <span className="text-white/80 text-sm leading-snug pt-0.5">
                        {point.text}
                      </span>
                    </li>
                  ))}
                </ol>
                <p
                  className="text-sm font-bold"
                  style={{ color: "oklch(0.74 0.16 66)" }}
                >
                  101% आपको समय के साथ सफलता मिलेगी ही मिलेगी।
                </p>
              </div>

              {/* English */}
              <div className="p-5 sm:p-6">
                <div
                  className="text-[10px] font-bold uppercase tracking-widest mb-3"
                  style={{ color: "oklch(0.74 0.16 66)" }}
                >
                  English
                </div>
                <p className="text-white/90 text-sm font-semibold leading-relaxed mb-4">
                  To achieve your goal, keep these three things in mind:
                </p>
                <ol className="space-y-2.5 mb-4">
                  {[
                    { key: "hard", text: "Continuous hard work." },
                    {
                      key: "dedic",
                      text: "Working with dedication (giving 100% of yourself).",
                    },
                    { key: "patience", text: "Patience." },
                  ].map((point, idx) => (
                    <li key={point.key} className="flex items-start gap-3">
                      <span
                        className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black"
                        style={{
                          background: "oklch(0.74 0.16 66)",
                          color: "#000",
                        }}
                      >
                        {idx + 1}
                      </span>
                      <span className="text-white/80 text-sm leading-snug pt-0.5">
                        {point.text}
                      </span>
                    </li>
                  ))}
                </ol>
                <p
                  className="text-sm font-bold"
                  style={{ color: "oklch(0.74 0.16 66)" }}
                >
                  101% — you will find success over time.
                </p>
              </div>
            </div>

            {/* Attribution */}
            <div
              className="px-5 sm:px-6 py-3 border-t text-right"
              style={{
                borderColor: "oklch(0.74 0.16 66 / 0.2)",
                background: "oklch(0.74 0.16 66 / 0.06)",
              }}
            >
              <p
                className="text-xs italic"
                style={{ color: "oklch(0.74 0.16 66)" }}
              >
                — Mahendra Sir, LDA Defence Classes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. Featured Test Series ─────────────────────────── */}
      <section
        className="bg-background py-6 px-4 border-b border-border"
        data-ocid="featured-tests-section"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display font-bold text-lg text-foreground">
                Free Tests — Daily Practice Karo
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Exam-pattern mocks with instant results
              </p>
            </div>
            <Link
              to="/tests"
              className="text-xs text-primary flex items-center gap-1 hover:underline font-medium whitespace-nowrap"
              data-ocid="view-all-tests"
            >
              View All Tests <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-4"
            data-ocid="featured-tests-grid"
          >
            {featuredTests.map((test, idx) => (
              <TestSeriesCard key={test.id} test={test} index={idx + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. Why Choose LDA ───────────────────────────────── */}
      <section
        className="bg-muted/30 py-6 px-4 border-b border-border"
        data-ocid="why-lda-section"
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-bold text-lg text-foreground mb-4">
            Why Choose LDA Defence Classes?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {WHY_FEATURES.map(
              ({ icon: Icon, iconCls, iconBg, title, desc }) => (
                <div
                  key={title}
                  className="flex gap-4 p-4 rounded-xl border border-border bg-card hover:shadow-sm transition-all duration-200"
                >
                  <div
                    className={`shrink-0 w-11 h-11 rounded-xl ${iconBg} flex items-center justify-center`}
                  >
                    <Icon className={`w-5 h-5 ${iconCls}`} strokeWidth={2} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-sm text-foreground">
                      {title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ── 9. Director / Mahendra Sir CTA ─────────────────── */}
      <section
        className="py-8 px-4"
        style={{
          background:
            "linear-gradient(135deg, #1B5E20 0%, #2E7D32 60%, #1B5E20 100%)",
        }}
        data-ocid="director-cta-section"
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          {/* Avatar */}
          <div
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center font-black text-white text-2xl shrink-0 shadow-xl border-4"
            style={{
              background: "linear-gradient(135deg, #1B5E20, #2E7D32)",
              borderColor: "oklch(0.74 0.16 66)",
            }}
            aria-label="Mahendra Sir"
          >
            MS
          </div>

          {/* Text */}
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-1">
              LDA Defence Classes
            </p>
            <h3 className="font-display font-black text-xl text-white leading-tight">
              Mahendra Sir
            </h3>
            <p
              className="text-sm font-semibold mt-0.5"
              style={{ color: "oklch(0.74 0.16 66)" }}
            >
              Ex-Retired Army Officer · No. 1 Defence Teacher
            </p>
            <p className="text-white/75 text-xs sm:text-sm mt-2 max-w-lg leading-relaxed">
              LDA Defence Classes mein aapka swagat hai! Hamare saath Army GD,
              SSC GD, NDA, aur sabhi defence exams ki taiyari karo. 15+ saal ka
              experience, 50,000+ selections.
            </p>
            <div className="flex gap-2.5 mt-4 justify-center sm:justify-start flex-wrap">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-white px-5 py-2.5 rounded-xl transition-opacity hover:opacity-90 shadow-sm"
                style={{ background: "#25D366" }}
                data-ocid="director-whatsapp-btn"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                Join WhatsApp Group
              </a>
              <Link to="/about" data-ocid="director-about-link">
                <Button
                  variant="outline"
                  className="h-10 px-5 text-sm font-bold border-white/40 text-white bg-white/10 hover:bg-white/20"
                >
                  <BookOpen className="w-4 h-4 mr-1.5" />
                  About Academy
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 10. Free Courses Teaser ─────────────────────────── */}
      <section
        className="border-t border-border py-5 px-4"
        style={{
          background:
            "linear-gradient(135deg, #071a07 0%, #0d2610 60%, #071a07 100%)",
        }}
        data-ocid="free-courses-section"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header row */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">🎁</span>
              <div>
                <h2 className="font-display font-bold text-base text-white leading-tight">
                  मुफ्त Courses
                </h2>
                <p
                  className="text-[11px]"
                  style={{ color: "oklch(0.74 0.16 66 / 0.8)" }}
                >
                  Bilkul FREE — koi payment nahi
                </p>
              </div>
            </div>
            <Link
              to="/free-courses"
              className="text-xs font-bold flex items-center gap-1 hover:underline whitespace-nowrap"
              style={{ color: "oklch(0.74 0.16 66)" }}
              data-ocid="free-courses-see-all"
            >
              Sab Dekho <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Horizontally scrollable card row */}
          <div
            className="flex gap-3 overflow-x-auto scrollbar-none pb-1"
            data-ocid="free-courses-list"
          >
            {FREE_COURSE_PREVIEW.map((course, idx) => (
              <Link
                key={course.id}
                to="/free-courses"
                data-ocid={`free-course.item.${idx + 1}`}
                className="shrink-0 flex flex-col rounded-xl border overflow-hidden w-[148px] sm:w-[168px] hover:scale-[1.02] transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2"
                style={{
                  borderColor: `${course.accent}40`,
                  background: "rgba(255,255,255,0.04)",
                }}
              >
                {/* Icon area */}
                <div
                  className="flex items-center justify-center h-16 text-3xl"
                  style={{ background: `${course.accent}18` }}
                >
                  {course.icon}
                </div>
                {/* Content */}
                <div className="flex flex-col gap-1 p-2.5 flex-1">
                  {/* FREE badge */}
                  <span
                    className="self-start text-[9px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-wide"
                    style={{
                      background: "#16a34a22",
                      color: "#4ade80",
                      border: "1px solid #16a34a44",
                    }}
                  >
                    FREE
                  </span>
                  <p className="text-white text-[11px] font-semibold leading-snug line-clamp-2 min-h-[2.4em]">
                    {course.title}
                  </p>
                  <p
                    className="text-[10px] leading-tight"
                    style={{ color: "rgba(255,255,255,0.45)" }}
                  >
                    {course.subtitle}
                  </p>
                  {/* CTA */}
                  <div
                    className="mt-auto pt-2 text-center text-[10px] font-bold py-1.5 rounded-lg"
                    style={{
                      background: `${course.accent}22`,
                      color: course.accent,
                      border: `1px solid ${course.accent}44`,
                    }}
                  >
                    View Course →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
