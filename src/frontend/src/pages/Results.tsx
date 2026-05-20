import Layout from "@/components/Layout";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MOCK_LEADERBOARD } from "@/data/mock";
import type { LeaderboardEntry, TestResult } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  BarChart3,
  CheckCircle,
  Clock,
  Medal,
  Star,
  Trophy,
  XCircle,
  Zap,
} from "lucide-react";
import { useState } from "react";

// Demo user ID
const CURRENT_USER_ID = "demo-user-1";

// Demo user injected into leaderboard at rank 14
const DEMO_LEADERBOARD_ENTRY: LeaderboardEntry = {
  rank: 14,
  allIndiaRank: 14,
  userId: CURRENT_USER_ID,
  userName: "You (Demo User)",
  score: 76,
  testTitle: "Agniveer CEE Mock",
  correctAnswers: 73,
  timeTaken: 62,
};

// Top 50 leaderboard with demo user injected
const FULL_LEADERBOARD: LeaderboardEntry[] = [
  ...MOCK_LEADERBOARD,
  {
    rank: 11,
    allIndiaRank: 11,
    userId: "u11",
    userName: "Pooja Rawat",
    score: 83,
    testTitle: "NDA Mock Test 2026",
    correctAnswers: 207,
    timeTaken: 149,
  },
  {
    rank: 12,
    allIndiaRank: 12,
    userId: "u12",
    userName: "Suresh Meena",
    score: 81,
    testTitle: "SSC GD Mock 2026",
    correctAnswers: 63,
    timeTaken: 58,
  },
  {
    rank: 13,
    allIndiaRank: 13,
    userId: "u13",
    userName: "Aarti Joshi",
    score: 79,
    testTitle: "Railway NTPC Mock",
    correctAnswers: 78,
    timeTaken: 88,
  },
  DEMO_LEADERBOARD_ENTRY,
  {
    rank: 15,
    allIndiaRank: 15,
    userId: "u15",
    userName: "Bharat Yadav",
    score: 74,
    testTitle: "UP Police Mock",
    correctAnswers: 111,
    timeTaken: 118,
  },
  {
    rank: 16,
    allIndiaRank: 16,
    userId: "u16",
    userName: "Rekha Kumari",
    score: 72,
    testTitle: "Agniveer CEE Mock",
    correctAnswers: 69,
    timeTaken: 63,
  },
  {
    rank: 17,
    allIndiaRank: 17,
    userId: "u17",
    userName: "Dinesh Chauhan",
    score: 70,
    testTitle: "NDA Mock Test 2026",
    correctAnswers: 175,
    timeTaken: 150,
  },
  {
    rank: 18,
    allIndiaRank: 18,
    userId: "u18",
    userName: "Anjali Mishra",
    score: 68,
    testTitle: "SSC GD Mock 2026",
    correctAnswers: 54,
    timeTaken: 59,
  },
];

// Mock test history for demo user
const MY_RESULTS: TestResult[] = [
  {
    id: "r1",
    testId: "t3",
    testTitle: "Agniveer CEE Practice Test",
    userId: CURRENT_USER_ID,
    userName: "Demo User",
    score: 76,
    totalMarks: 100,
    correctAnswers: 73,
    wrongAnswers: 18,
    unattempted: 9,
    timeTaken: 62,
    rank: 14,
    completedAt: "2026-04-10T14:30:00Z",
    answers: {},
  },
  {
    id: "r2",
    testId: "t2",
    testTitle: "SSC GD Constable Mock Test Series",
    userId: CURRENT_USER_ID,
    userName: "Demo User",
    score: 68,
    totalMarks: 80,
    correctAnswers: 54,
    wrongAnswers: 16,
    unattempted: 10,
    timeTaken: 55,
    rank: 28,
    completedAt: "2026-04-07T10:15:00Z",
    answers: {},
  },
  {
    id: "r3",
    testId: "t6",
    testTitle: "Maths Speed Test (Free)",
    userId: CURRENT_USER_ID,
    userName: "Demo User",
    score: 84,
    totalMarks: 25,
    correctAnswers: 21,
    wrongAnswers: 3,
    unattempted: 1,
    timeTaken: 18,
    rank: 7,
    completedAt: "2026-04-04T09:45:00Z",
    answers: {},
  },
  {
    id: "r4",
    testId: "t4",
    testTitle: "Railway NTPC CBT-1 Mock",
    userId: CURRENT_USER_ID,
    userName: "Demo User",
    score: 71,
    totalMarks: 100,
    correctAnswers: 71,
    wrongAnswers: 19,
    unattempted: 10,
    timeTaken: 87,
    rank: 42,
    completedAt: "2026-03-29T16:00:00Z",
    answers: {},
  },
];

// Medal styling
const MEDAL_COLORS = [
  {
    bg: "bg-[#D4AF37]/15 border-[#D4AF37]/40",
    text: "text-[#D4AF37]",
    podiumBg: "bg-[#D4AF37]",
    label: "Gold",
  },
  {
    bg: "bg-[#9CA3AF]/15 border-[#9CA3AF]/40",
    text: "text-[#9CA3AF]",
    podiumBg: "bg-[#9CA3AF]",
    label: "Silver",
  },
  {
    bg: "bg-[#CD7F32]/15 border-[#CD7F32]/40",
    text: "text-[#CD7F32]",
    podiumBg: "bg-[#CD7F32]",
    label: "Bronze",
  },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatTime(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function getScoreColor(pct: number) {
  if (pct >= 85) return "text-green-600";
  if (pct >= 65) return "text-[#D4AF37]";
  return "text-destructive";
}

// ─── Podium Component ───────────────────────────────────────────────────────
function Podium({ top3 }: { top3: LeaderboardEntry[] }) {
  // Order: 2nd, 1st, 3rd
  const order = [top3[1], top3[0], top3[2]];
  const podiumHeights = ["h-24", "h-32", "h-20"];
  const rankIdx = [1, 0, 2]; // which medal color to use

  return (
    <div
      className="card-base p-6 bg-gradient-to-br from-primary/5 to-accent/5"
      data-ocid="leaderboard-podium"
    >
      <div className="flex items-center justify-center gap-2 mb-6">
        <Trophy className="w-5 h-5 text-[#D4AF37]" />
        <h2 className="font-display font-bold text-foreground text-lg">
          Top Performers
        </h2>
      </div>

      <div className="flex items-end justify-center gap-3 sm:gap-6">
        {order.map((entry, i) => {
          if (!entry) return null;
          const medal = MEDAL_COLORS[rankIdx[i]];
          const rank = rankIdx[i] + 1;
          return (
            <div
              key={entry.userId}
              className="flex flex-col items-center gap-2 flex-1 max-w-[110px]"
            >
              <div
                className={`relative border-2 rounded-full p-0.5 ${medal.bg} ${i === 1 ? "scale-110" : ""}`}
              >
                <Avatar className="w-12 h-12">
                  <AvatarFallback
                    className="text-sm font-bold"
                    style={{
                      background: "transparent",
                      color: "var(--foreground)",
                    }}
                  >
                    {getInitials(entry.userName)}
                  </AvatarFallback>
                </Avatar>
                <span
                  className={`absolute -top-1 -right-1 w-5 h-5 rounded-full ${medal.podiumBg} flex items-center justify-center text-[10px] font-black text-white`}
                >
                  {rank}
                </span>
              </div>
              <p className="text-xs font-semibold text-foreground text-center line-clamp-2 leading-tight">
                {entry.userName}
              </p>
              <p className={`text-xs font-bold ${medal.text}`}>
                {entry.score}%
              </p>
              <div
                className={`w-full rounded-t-lg flex flex-col items-center justify-end pb-3 ${podiumHeights[i]}`}
                style={{
                  background: `color-mix(in oklch, var(--primary) ${i === 1 ? 25 : 15}%, transparent)`,
                  borderBottom: `3px solid ${i === 0 ? "#9CA3AF" : i === 1 ? "#D4AF37" : "#CD7F32"}`,
                }}
              >
                <span
                  className={`font-display font-black text-xl ${medal.text}`}
                >
                  #{rank}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {medal.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Leaderboard Row ────────────────────────────────────────────────────────
function LeaderboardRow({ entry }: { entry: LeaderboardEntry }) {
  const isCurrentUser = entry.userId === CURRENT_USER_ID;
  const isTop3 = entry.rank <= 3;

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-smooth ${
        isCurrentUser
          ? "bg-primary/10 border-primary/40 ring-1 ring-primary/30"
          : "bg-card border-border hover:border-primary/30"
      }`}
      data-ocid={`leaderboard-row-${entry.rank}`}
    >
      {/* Rank */}
      <div className="w-8 shrink-0 flex items-center justify-center">
        {isTop3 ? (
          <span
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white"
            style={{
              background:
                entry.rank === 1
                  ? "#D4AF37"
                  : entry.rank === 2
                    ? "#9CA3AF"
                    : "#CD7F32",
            }}
          >
            {entry.rank}
          </span>
        ) : (
          <span
            className={`font-mono font-bold text-sm ${
              isCurrentUser ? "text-primary" : "text-muted-foreground"
            }`}
          >
            #{entry.rank}
          </span>
        )}
      </div>

      {/* Avatar */}
      <Avatar className="w-9 h-9 shrink-0">
        <AvatarFallback
          className={`text-xs font-bold ${
            isCurrentUser
              ? "bg-primary/20 text-primary"
              : "bg-muted text-muted-foreground"
          }`}
        >
          {getInitials(entry.userName)}
        </AvatarFallback>
      </Avatar>

      {/* Name + test */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <p
            className={`font-semibold text-sm truncate ${
              isCurrentUser ? "text-primary" : "text-foreground"
            }`}
          >
            {entry.userName}
          </p>
          {isCurrentUser && (
            <Badge className="text-[10px] px-1.5 py-0 bg-primary/20 text-primary border-primary/30 hover:bg-primary/20">
              You
            </Badge>
          )}
          {isTop3 && (
            <Medal
              className="w-3.5 h-3.5 shrink-0"
              style={{
                color:
                  entry.rank === 1
                    ? "#D4AF37"
                    : entry.rank === 2
                      ? "#9CA3AF"
                      : "#CD7F32",
              }}
            />
          )}
        </div>
        <p className="text-[11px] text-muted-foreground truncate mt-0.5">
          {entry.testTitle}
        </p>
      </div>

      {/* Score */}
      <div className="text-right shrink-0">
        <p className={`font-bold text-sm ${getScoreColor(entry.score)}`}>
          {entry.score}%
        </p>
        <p className="text-[10px] text-muted-foreground">
          {entry.correctAnswers} correct
        </p>
      </div>
    </div>
  );
}

// ─── My Results Tab ──────────────────────────────────────────────────────────
function MyResults() {
  if (MY_RESULTS.length === 0) {
    return (
      <div
        className="card-base p-12 flex flex-col items-center gap-4 text-center"
        data-ocid="my-results-empty"
      >
        <BarChart3 className="w-12 h-12 text-muted-foreground/40" />
        <div>
          <p className="font-display font-bold text-foreground text-lg">
            No tests taken yet
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Attempt a mock test to see your results here.
          </p>
        </div>
        <Link to="/tests" className="btn-primary text-sm">
          Start a Mock Test
        </Link>
      </div>
    );
  }

  // Summary stats
  const avgScore = Math.round(
    MY_RESULTS.reduce((acc, r) => acc + r.score, 0) / MY_RESULTS.length,
  );
  const bestRank = Math.min(...MY_RESULTS.map((r) => r.rank));
  const totalTests = MY_RESULTS.length;

  return (
    <div className="space-y-4" data-ocid="my-results-list">
      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-3">
        {[
          {
            icon: BarChart3,
            label: "Tests Given",
            value: totalTests,
            color: "text-primary",
          },
          {
            icon: Star,
            label: "Avg Score",
            value: `${avgScore}%`,
            color: "text-[#D4AF37]",
          },
          {
            icon: Trophy,
            label: "Best Rank",
            value: `#${bestRank}`,
            color: "text-green-600",
          },
        ].map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="card-base p-3 text-center">
            <Icon className={`w-4 h-4 mx-auto mb-1 ${color}`} />
            <p className={`font-bold text-lg leading-none ${color}`}>{value}</p>
            <p className="text-[11px] text-muted-foreground mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Test history cards */}
      {MY_RESULTS.map((result) => {
        const pct = Math.round((result.score / result.totalMarks) * 100);
        return (
          <div
            key={result.id}
            className="card-base p-4 space-y-3"
            data-ocid={`result-card-${result.id}`}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-foreground text-sm leading-tight line-clamp-2">
                  {result.testTitle}
                </p>
                <p className="text-[11px] text-muted-foreground mt-1">
                  {formatDate(result.completedAt)}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p
                  className={`font-black text-xl leading-none ${getScoreColor(pct)}`}
                >
                  {pct}%
                </p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Rank #{result.rank}
                </p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${pct}%`,
                  background:
                    pct >= 85 ? "#22c55e" : pct >= 65 ? "#D4AF37" : "#E53935",
                }}
              />
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-4 gap-2">
              {[
                {
                  icon: CheckCircle,
                  label: "Correct",
                  value: result.correctAnswers,
                  cls: "text-green-600",
                },
                {
                  icon: XCircle,
                  label: "Wrong",
                  value: result.wrongAnswers,
                  cls: "text-destructive",
                },
                {
                  icon: Zap,
                  label: "Skipped",
                  value: result.unattempted,
                  cls: "text-muted-foreground",
                },
                {
                  icon: Clock,
                  label: "Time",
                  value: formatTime(result.timeTaken),
                  cls: "text-primary",
                },
              ].map(({ icon: Icon, label, value, cls }) => (
                <div key={label} className="text-center">
                  <Icon className={`w-3.5 h-3.5 mx-auto mb-0.5 ${cls}`} />
                  <p className={`font-bold text-xs ${cls}`}>{value}</p>
                  <p className="text-[10px] text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────
export default function Results() {
  const [activeTab, setActiveTab] = useState<"my-results" | "leaderboard">(
    "my-results",
  );

  const top3 = FULL_LEADERBOARD.slice(0, 3);

  return (
    <Layout>
      {/* Page header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 py-5">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Trophy className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl text-foreground">
                Results & Rankings
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                Track your progress and compete with top students
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-5 space-y-5">
        {/* Motivational banner */}
        <div
          className="rounded-xl border border-primary/30 px-5 py-4 flex items-center gap-4 overflow-hidden relative"
          style={{
            background:
              "linear-gradient(135deg, color-mix(in oklch, var(--primary) 12%, transparent), color-mix(in oklch, var(--accent) 8%, transparent))",
          }}
          data-ocid="motivational-banner"
        >
          <Zap className="w-8 h-8 text-[#D4AF37] shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="font-display font-bold text-foreground text-sm sm:text-base leading-snug">
              Prepare hard, score higher
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              LDA Defence Classes — Your success is our mission 🎯
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-1 shrink-0">
            {[1, 2, 3].map((i) => (
              <Star key={i} className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
            ))}
          </div>
        </div>

        {/* Tabs */}
        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as "my-results" | "leaderboard")}
          data-ocid="results-tabs"
        >
          <TabsList className="w-full grid grid-cols-2 bg-muted/60">
            <TabsTrigger
              value="my-results"
              className="font-semibold data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm"
              data-ocid="tab-my-results"
            >
              My Results
            </TabsTrigger>
            <TabsTrigger
              value="leaderboard"
              className="font-semibold data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm"
              data-ocid="tab-leaderboard"
            >
              Leaderboard
            </TabsTrigger>
          </TabsList>

          {/* My Results Tab */}
          <TabsContent value="my-results" className="mt-4">
            <MyResults />
          </TabsContent>

          {/* Leaderboard Tab */}
          <TabsContent value="leaderboard" className="mt-4 space-y-4">
            {/* Podium */}
            <Podium top3={top3} />

            {/* Full list */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display font-bold text-foreground text-sm">
                  Full Rankings — Top {FULL_LEADERBOARD.length}
                </h3>
                <Badge
                  variant="outline"
                  className="text-[11px] border-primary/30 text-primary"
                >
                  You are #{DEMO_LEADERBOARD_ENTRY.rank}
                </Badge>
              </div>
              <div className="space-y-2" data-ocid="leaderboard-list">
                {FULL_LEADERBOARD.map((entry) => (
                  <LeaderboardRow key={entry.userId} entry={entry} />
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
