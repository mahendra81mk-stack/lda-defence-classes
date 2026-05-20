import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  MOCK_DASHBOARD_STATS,
  MOCK_TEST_SERIES,
  allCourses,
} from "@/data/mock";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  BookOpen,
  ChevronRight,
  ExternalLink,
  FileText,
  Flame,
  Globe,
  Medal,
  Target,
  TrendingUp,
  Trophy,
  Zap,
} from "lucide-react";

const stats = MOCK_DASHBOARD_STATS;

// ─── Sub-components ──────────────────────────────────────────────────────────

function ScoreBadge({ score, total }: { score: number; total: number }) {
  const pct = Math.round((score / total) * 100);
  const color =
    pct >= 75
      ? "bg-emerald-600/20 text-emerald-400 border border-emerald-600/30"
      : pct >= 50
        ? "bg-yellow-600/20 text-yellow-400 border border-yellow-600/30"
        : "bg-destructive/20 text-destructive border border-destructive/30";
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-bold ${color}`}>
      {pct}%
    </span>
  );
}

function RankBadge({ rank }: { rank: number }) {
  return (
    <span className="flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold bg-accent/20 text-accent border border-accent/30">
      <Trophy className="w-3 h-3" />#{rank}
    </span>
  );
}

// Weak topic bar color: red <50%, orange 50–70%, green >70%
function weakBarColor(score: number) {
  if (score < 50) return "bg-destructive";
  if (score < 70) return "bg-orange-500";
  return "bg-emerald-500";
}
function weakLabelColor(score: number) {
  if (score < 50) return "text-destructive";
  if (score < 70) return "text-orange-400";
  return "text-emerald-400";
}

// ─── Performance bar chart (last 7 tests) ────────────────────────────────────

const LAST_7_TESTS = [
  { label: "T1", score: 58, subject: "GK" },
  { label: "T2", score: 65, subject: "Maths" },
  { label: "T3", score: 72, subject: "Reasoning" },
  { label: "T4", score: 68, subject: "Science" },
  { label: "T5", score: 80, subject: "English" },
  { label: "T6", score: 88, subject: "Maths" },
  { label: "T7", score: 75, subject: "GK" },
];

const SUBJECT_COLORS: Record<string, string> = {
  GK: "bg-blue-500",
  Maths: "bg-destructive",
  Reasoning: "bg-orange-500",
  Science: "bg-purple-500",
  English: "bg-emerald-500",
};

// ─── Main Component ────────────────────────────────────────────────────────

export default function Dashboard() {
  const enrolledCourses = Object.values(allCourses).flat().slice(0, 3);
  const weakTests = MOCK_TEST_SERIES.filter(
    (t) =>
      t.isFree &&
      (t.examTags?.some((tag) => ["Army GD", "SSC GD"].includes(tag)) ?? false),
  ).slice(0, 3);

  const statCards = [
    {
      label: "Tests Taken",
      value: stats.totalTestsTaken,
      icon: <FileText className="w-5 h-5" />,
      color: "text-blue-400",
      bg: "bg-blue-600/10",
      border: "border-blue-600/20",
      sub: "Total attempts",
    },
    {
      label: "Average Score",
      value: `${stats.averageScore}%`,
      icon: <TrendingUp className="w-5 h-5" />,
      color: "text-emerald-400",
      bg: "bg-emerald-600/10",
      border: "border-emerald-600/20",
      sub: "Across all tests",
    },
    {
      label: "All India Rank",
      value: `#${stats.allIndiaRank.toLocaleString("en-IN")}`,
      icon: <Globe className="w-5 h-5" />,
      color: "text-accent",
      bg: "bg-accent/10",
      border: "border-accent/30",
      sub: "Top 0.8% — 1.5L students",
      isAIR: true,
    },
    {
      label: "Study Streak",
      value: `${stats.studyStreak} days`,
      icon: <Flame className="w-5 h-5" />,
      color: "text-orange-400",
      bg: "bg-orange-600/10",
      border: "border-orange-600/20",
      sub: "Keep it going!",
    },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center font-bold text-accent-foreground text-lg shrink-0">
              M
            </div>
            <div>
              <h1 className="text-heading-2">My Dashboard</h1>
              <p className="text-primary-foreground/80 text-sm">
                Aapki performance ek jagah — Mahendra Sir ki class
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        {/* ── 1. Stats Grid ────────────────────────────────────────────── */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-3"
          data-ocid="dashboard.stats_section"
        >
          {statCards.map((s) => (
            <div
              key={s.label}
              className={`card-base p-4 flex flex-col gap-2 border ${s.border} ${s.isAIR ? "relative overflow-hidden" : ""}`}
              data-ocid={`dashboard.stat_card.${s.label.toLowerCase().replace(/\s+/g, "_")}`}
            >
              {s.isAIR && (
                <div className="absolute inset-0 bg-accent/5 pointer-events-none rounded-xl" />
              )}
              <div
                className={`w-9 h-9 rounded-lg ${s.bg} flex items-center justify-center ${s.color}`}
              >
                {s.icon}
              </div>
              <p
                className={`text-xl font-bold ${s.isAIR ? "text-accent font-display" : "text-foreground"} ${s.isAIR ? "animate-pulse-slow" : ""}`}
              >
                {s.value}
              </p>
              <p className="text-xs font-semibold text-foreground">{s.label}</p>
              <p className="text-xs text-muted-foreground leading-tight">
                {s.sub}
              </p>
            </div>
          ))}
        </div>

        {/* ── 2. Performance Analysis (last 7 tests) ───────────────────── */}
        <div
          className="card-base p-4"
          data-ocid="dashboard.performance_analysis"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-heading-3">Performance Analysis</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Last 7 tests — subject-wise
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(SUBJECT_COLORS).map(([sub, cls]) => (
                <span
                  key={sub}
                  className="flex items-center gap-1 text-xs text-muted-foreground"
                >
                  <span className={`w-2.5 h-2.5 rounded-sm ${cls}`} />
                  {sub}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-end gap-2 h-36">
            {LAST_7_TESTS.map((d) => {
              const barCls = SUBJECT_COLORS[d.subject] ?? "bg-primary";
              const heightPct = Math.max(8, d.score);
              return (
                <div
                  key={d.label}
                  className="flex-1 flex flex-col items-center gap-1"
                >
                  <span className="text-xs font-bold text-foreground">
                    {d.score}
                  </span>
                  <div
                    className={`w-full rounded-t transition-smooth ${barCls} opacity-90`}
                    style={{ height: `${heightPct}%` }}
                    title={`${d.label}: ${d.score}% (${d.subject})`}
                  />
                  <span className="text-xs text-muted-foreground">
                    {d.label}
                  </span>
                </div>
              );
            })}
          </div>
          {/* Avg line indicator */}
          <div className="mt-3 flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Avg Score:</span>
            <span className="text-xs font-bold text-accent">
              {stats.averageScore}%
            </span>
            <div className="flex-1 h-px bg-accent/30" />
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-emerald-400 font-semibold">
              +7% this week
            </span>
          </div>
        </div>

        {/* ── 3. Weak Topics ───────────────────────────────────────────── */}
        <div
          className="card-base p-4 border border-destructive/20"
          data-ocid="dashboard.weak_topics_section"
        >
          <div className="flex items-center gap-2 mb-1">
            <AlertTriangle className="w-4 h-4 text-destructive" />
            <h2 className="text-heading-3">
              Kamzor Topics — Inhe Strengthen Karo
            </h2>
          </div>
          <p className="text-xs text-muted-foreground mb-4">
            Yeh subjects par aapka score low hai — practice karo aur rank
            badhao!
          </p>
          <div className="space-y-4">
            {stats.weakTopics.map((wt) => (
              <div
                key={wt.subject}
                data-ocid={`dashboard.weak_topic.${wt.subject.toLowerCase().replace(/\s+/g, "_")}`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-semibold text-foreground">
                    {wt.subject}
                  </span>
                  <span
                    className={`text-sm font-bold ${weakLabelColor(wt.score)}`}
                  >
                    {wt.score}%
                  </span>
                </div>
                <div className="h-2.5 bg-muted rounded-full overflow-hidden mb-1.5">
                  <div
                    className={`h-full rounded-full transition-smooth ${weakBarColor(wt.score)}`}
                    style={{ width: `${wt.score}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  💡 {wt.recommendation}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {wt.totalAttempted} questions attempted
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── 4. Test History Table ────────────────────────────────────── */}
        <div
          className="card-base overflow-hidden"
          data-ocid="dashboard.test_history"
        >
          <div className="p-4 border-b border-border">
            <h2 className="text-heading-3">Test History</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Last 5 attempts
            </p>
          </div>
          {/* Desktop table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50 text-xs text-muted-foreground uppercase tracking-wide">
                  <th className="text-left px-4 py-2.5">#</th>
                  <th className="text-left px-4 py-2.5">Test Name</th>
                  <th className="text-left px-4 py-2.5">Exam</th>
                  <th className="text-right px-4 py-2.5">Score</th>
                  <th className="text-right px-4 py-2.5">Rank</th>
                  <th className="text-right px-4 py-2.5">Date</th>
                  <th className="px-4 py-2.5" />
                </tr>
              </thead>
              <tbody>
                {stats.recentResults.map((r, idx) => (
                  <tr
                    key={r.testName}
                    className={`border-t border-border transition-colors hover:bg-muted/30 ${idx % 2 === 0 ? "bg-card" : "bg-muted/20"}`}
                    data-ocid={`dashboard.test_history.item.${idx + 1}`}
                  >
                    <td className="px-4 py-3 text-muted-foreground font-mono text-xs">
                      {idx + 1}
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-medium text-foreground text-xs">
                        {r.testName}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-1.5 py-0.5 rounded bg-primary/10 text-primary font-semibold">
                        {r.examCategory}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <ScoreBadge score={r.score} total={r.totalMarks} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <RankBadge rank={r.rank} />
                    </td>
                    <td className="px-4 py-3 text-right text-xs text-muted-foreground">
                      {r.date}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link to="/results">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs gap-1"
                          data-ocid={`dashboard.view_result_button.${idx + 1}`}
                        >
                          View <ExternalLink className="w-3 h-3" />
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Mobile list */}
          <div className="sm:hidden divide-y divide-border">
            {stats.recentResults.map((r, mIdx) => (
              <div
                key={`mobile-${r.testName}`}
                className={`px-4 py-3 ${mIdx % 2 === 0 ? "bg-card" : "bg-muted/20"}`}
                data-ocid={`dashboard.test_history_mobile.item.${mIdx + 1}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-foreground truncate">
                      {r.testName}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {r.date} · {r.examCategory}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <ScoreBadge score={r.score} total={r.totalMarks} />
                    <RankBadge rank={r.rank} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── 5. Recommended for You ───────────────────────────────────── */}
        <div
          className="card-base p-4"
          data-ocid="dashboard.recommendations_section"
        >
          <div className="flex items-center gap-2 mb-1">
            <Zap className="w-4 h-4 text-accent" />
            <h2 className="text-heading-3">Recommended for You</h2>
          </div>
          <p className="text-xs text-muted-foreground mb-4">
            Aapke weak topics ke based par — inhe practice karo!
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {weakTests.map((t, i) => (
              <div
                key={t.id}
                className="bg-muted/40 border border-border rounded-xl p-3 flex flex-col gap-2 hover:border-primary/40 transition-smooth"
                data-ocid={`dashboard.recommended_test.${i + 1}`}
              >
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-accent shrink-0" />
                  <p className="text-xs font-semibold text-foreground line-clamp-2 min-w-0">
                    {t.title}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{t.totalQuestions} Qs</span>
                  <span>·</span>
                  <span>{t.durationMinutes} min</span>
                  <span className="ml-auto text-emerald-400 font-semibold">
                    FREE
                  </span>
                </div>
                <Link to="/tests">
                  <Button
                    size="sm"
                    className="w-full h-7 text-xs btn-primary"
                    data-ocid={`dashboard.practice_now_button.${i + 1}`}
                  >
                    Practice Now
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* ── 6. Subject Performance (bar) ────────────────────────────── */}
        <div
          className="card-base p-4"
          data-ocid="dashboard.subject_performance"
        >
          <h2 className="text-heading-3 mb-4">Subject-wise Score</h2>
          <div className="space-y-3">
            {stats.subjectPerformance.map((s) => (
              <div
                key={s.subject}
                className="flex items-center gap-3"
                data-ocid={`dashboard.subject_bar.${s.subject.toLowerCase()}`}
              >
                <span className="w-20 text-sm font-medium text-foreground shrink-0">
                  {s.subject}
                </span>
                <div className="flex-1 bg-muted rounded-full h-2.5 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-smooth"
                    style={{ width: `${s.score}%`, backgroundColor: s.color }}
                  />
                </div>
                <span
                  className={`w-10 text-right text-sm font-bold ${weakLabelColor(s.score)}`}
                >
                  {s.score}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── 7. All India Rank Highlight ──────────────────────────────── */}
        <div
          className="rounded-xl p-5 bg-gradient-to-br from-accent/20 via-accent/10 to-transparent border border-accent/40 flex flex-col sm:flex-row items-center gap-4"
          data-ocid="dashboard.air_banner"
        >
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center shrink-0">
              <Medal className="w-8 h-8 text-accent" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">
                All India Rank
              </p>
              <p className="text-3xl font-display font-bold text-accent">
                #{stats.allIndiaRank.toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                🏆 Top 0.8% among 1,50,000+ students
              </p>
            </div>
          </div>
          <div className="flex-1 sm:text-right space-y-2">
            <p className="text-sm text-foreground font-semibold">
              Aur mehnat karo — rank aur better hogi!
            </p>
            <p className="text-xs text-muted-foreground">
              Kamzor topics par focus karo. Daily 1 test do.
            </p>
            <Link to="/tests">
              <Button
                className="btn-primary gap-2"
                data-ocid="dashboard.start_test_button"
              >
                <Trophy className="w-4 h-4" />
                Rank Improve Karo
              </Button>
            </Link>
          </div>
        </div>

        {/* ── 8. Enrolled Courses ──────────────────────────────────────── */}
        <div className="card-base p-4" data-ocid="dashboard.enrolled_courses">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-heading-3">
              Enrolled Courses
              <span className="ml-2 badge-premium">
                {stats.coursesEnrolled}
              </span>
            </h2>
            <Link to="/courses">
              <Button
                variant="ghost"
                size="sm"
                className="text-xs h-7 gap-1"
                data-ocid="dashboard.view_all_courses_link"
              >
                View All <ChevronRight className="w-3 h-3" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {enrolledCourses.map((c, i) => (
              <div
                key={c.id}
                className="bg-muted/40 rounded-lg p-3 border border-border flex items-start gap-2 hover:border-primary/40 transition-smooth"
                data-ocid={`dashboard.enrolled_course.${i + 1}`}
              >
                <BookOpen className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-foreground line-clamp-2">
                    {c.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {c.instructor}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── 9. Study Streak ──────────────────────────────────────────── */}
        <div className="card-base p-4" data-ocid="dashboard.streak_section">
          <h2 className="text-heading-3 mb-1">Study Streak 🔥</h2>
          <p className="text-muted-foreground text-xs mb-4">
            Last 7 days ka attendance
          </p>
          <div className="flex gap-2 sm:gap-3">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => {
              const studied = i < 6;
              return (
                <div
                  key={day}
                  className="flex flex-col items-center gap-1 flex-1"
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-smooth ${studied ? "bg-primary border-primary text-primary-foreground" : "bg-muted border-border text-muted-foreground"}`}
                  >
                    {studied ? "✓" : "○"}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {day.slice(0, 2)}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-accent font-semibold">
            🔥 {stats.studyStreak} din ki streak — badhate raho!
          </p>
        </div>
      </div>
    </Layout>
  );
}
