import { Button } from "@/components/ui/button";
import type { StudySession, StudySubject } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Calendar,
  Plus,
  RefreshCcw,
  Trash2,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";

const STORAGE_KEY = "lda_study_timetable";

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAY_HINDI = [
  "सोमवार",
  "मंगलवार",
  "बुधवार",
  "गुरुवार",
  "शुक्रवार",
  "शनिवार",
  "रविवार",
];

const SUBJECTS: StudySubject[] = [
  "Army GD",
  "SSC GD",
  "Maths",
  "GK",
  "English",
  "Science",
  "Rest/Break",
];

const SUBJECT_COLORS: Record<
  StudySubject,
  { bg: string; text: string; border: string }
> = {
  "Army GD": {
    bg: "bg-emerald-100",
    text: "text-emerald-800",
    border: "border-emerald-300",
  },
  "SSC GD": {
    bg: "bg-blue-100",
    text: "text-blue-800",
    border: "border-blue-300",
  },
  Maths: {
    bg: "bg-orange-100",
    text: "text-orange-800",
    border: "border-orange-300",
  },
  GK: {
    bg: "bg-yellow-100",
    text: "text-yellow-800",
    border: "border-yellow-300",
  },
  English: {
    bg: "bg-purple-100",
    text: "text-purple-800",
    border: "border-purple-300",
  },
  Science: { bg: "bg-red-100", text: "text-red-800", border: "border-red-300" },
  "Rest/Break": {
    bg: "bg-muted",
    text: "text-muted-foreground",
    border: "border-border",
  },
};

const SUBJECT_ICONS: Record<StudySubject, string> = {
  "Army GD": "🪖",
  "SSC GD": "🛡️",
  Maths: "📐",
  GK: "🌍",
  English: "📝",
  Science: "🔬",
  "Rest/Break": "☕",
};

const HOURS = Array.from({ length: 17 }, (_, i) => i + 6); // 6 to 22

function autoSessions(): StudySession[] {
  const plan: { day: number; sub: StudySubject; start: number; end: number }[] =
    [
      { day: 0, sub: "Army GD", start: 6, end: 8 },
      { day: 0, sub: "Maths", start: 9, end: 11 },
      { day: 0, sub: "Rest/Break", start: 13, end: 14 },
      { day: 1, sub: "SSC GD", start: 7, end: 9 },
      { day: 1, sub: "GK", start: 10, end: 12 },
      { day: 2, sub: "English", start: 6, end: 8 },
      { day: 2, sub: "Science", start: 9, end: 11 },
      { day: 3, sub: "Maths", start: 8, end: 10 },
      { day: 3, sub: "Army GD", start: 11, end: 13 },
      { day: 3, sub: "Rest/Break", start: 14, end: 15 },
      { day: 4, sub: "GK", start: 7, end: 9 },
      { day: 4, sub: "SSC GD", start: 10, end: 12 },
      { day: 5, sub: "Science", start: 6, end: 8 },
      { day: 5, sub: "English", start: 9, end: 11 },
      { day: 6, sub: "Rest/Break", start: 9, end: 11 },
      { day: 6, sub: "Army GD", start: 15, end: 17 },
    ];
  return plan.map((p, i) => ({
    id: `auto-${i}`,
    subject: p.sub,
    day: p.day,
    startHour: p.start,
    endHour: p.end,
    completed: false,
  }));
}

function loadSessions(): StudySession[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StudySession[]) : [];
  } catch {
    return [];
  }
}

function saveSessions(data: StudySession[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function formatHour(h: number): string {
  if (h === 12) return "12 PM";
  if (h < 12) return `${h} AM`;
  return `${h - 12} PM`;
}

interface AddModalProps {
  day: number;
  startHour: number;
  onClose: () => void;
  onAdd: (session: StudySession) => void;
}

function AddModal({ day, startHour, onClose, onAdd }: AddModalProps) {
  const [subject, setSubject] = useState<StudySubject>("Army GD");
  const [start, setStart] = useState(startHour);
  const [end, setEnd] = useState(Math.min(startHour + 2, 22));

  function handleAdd() {
    if (end <= start) return;
    onAdd({
      id: `manual-${Date.now()}`,
      subject,
      day,
      startHour: start,
      endHour: end,
      completed: false,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-foreground/30 backdrop-blur-sm px-4">
      <div className="bg-card rounded-2xl border border-border shadow-xl w-full max-w-sm p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-foreground">
            Session जोड़ें — {DAY_HINDI[day]}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label
              className="text-xs text-muted-foreground font-medium block mb-1"
              htmlFor="modal-subject"
            >
              Subject
            </label>
            <select
              id="modal-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value as StudySubject)}
              className="w-full bg-muted border border-input rounded-lg px-3 py-2 text-sm text-foreground"
            >
              {SUBJECTS.map((s) => (
                <option key={s} value={s}>
                  {SUBJECT_ICONS[s]} {s}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                className="text-xs text-muted-foreground font-medium block mb-1"
                htmlFor="modal-start"
              >
                Start Time
              </label>
              <select
                id="modal-start"
                value={start}
                onChange={(e) => setStart(Number(e.target.value))}
                className="w-full bg-muted border border-input rounded-lg px-3 py-2 text-sm text-foreground"
              >
                {HOURS.map((h) => (
                  <option key={h} value={h}>
                    {formatHour(h)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                className="text-xs text-muted-foreground font-medium block mb-1"
                htmlFor="modal-end"
              >
                End Time
              </label>
              <select
                id="modal-end"
                value={end}
                onChange={(e) => setEnd(Number(e.target.value))}
                className="w-full bg-muted border border-input rounded-lg px-3 py-2 text-sm text-foreground"
              >
                {HOURS.filter((h) => h > start).map((h) => (
                  <option key={h} value={h}>
                    {formatHour(h)}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Duration: {end - start} hour{end - start !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="flex gap-3 pt-1">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
          <Button
            className="flex-1"
            onClick={handleAdd}
            disabled={end <= start}
            data-ocid="planner-modal-add"
          >
            <Plus className="w-4 h-4 mr-1" /> जोड़ें
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function PlannerPage() {
  const [sessions, setSessions] = useState<StudySession[]>(loadSessions);
  const [modal, setModal] = useState<{ day: number; startHour: number } | null>(
    null,
  );

  useEffect(() => {
    document.title = "Study Planner — LDA Defence Classes";
  }, []);

  function handleSave(updated: StudySession[]) {
    setSessions(updated);
    saveSessions(updated);
  }

  function autoGenerate() {
    const generated = autoSessions();
    handleSave(generated);
  }

  function clearAll() {
    handleSave([]);
  }

  function deleteSession(id: string) {
    handleSave(sessions.filter((s) => s.id !== id));
  }

  function addSession(session: StudySession) {
    handleSave([...sessions, session]);
  }

  function toggleCompleted(id: string) {
    handleSave(
      sessions.map((s) =>
        s.id === id ? { ...s, completed: !s.completed } : s,
      ),
    );
  }

  const totalHours = sessions.reduce(
    (sum, s) => sum + (s.endHour - s.startHour),
    0,
  );
  const completedCount = sessions.filter((s) => s.completed).length;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Link
                to="/"
                className="p-1.5 rounded-lg hover:bg-muted transition-colors"
                aria-label="Back"
              >
                <ArrowLeft className="w-5 h-5 text-foreground" />
              </Link>
              <div>
                <h1 className="font-display text-lg font-bold text-foreground leading-tight">
                  स्टडी प्लानर
                </h1>
                <p className="text-xs text-muted-foreground">
                  Study Planner — Weekly Timetable
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={clearAll}
                data-ocid="planner-clear-all"
                className="gap-1.5 text-xs"
              >
                <RefreshCcw className="w-3.5 h-3.5" /> Clear All
              </Button>
              <Button
                size="sm"
                onClick={autoGenerate}
                data-ocid="planner-auto-generate"
                className="gap-1.5 text-xs"
              >
                <Zap className="w-3.5 h-3.5" /> Auto Generate
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-2 sm:px-4 py-4 flex flex-col gap-4">
        {/* Subject Legend */}
        <div className="flex flex-wrap gap-2 px-2">
          {SUBJECTS.map((s) => {
            const col = SUBJECT_COLORS[s];
            return (
              <span
                key={s}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${col.bg} ${col.text} ${col.border}`}
              >
                {SUBJECT_ICONS[s]} {s}
              </span>
            );
          })}
        </div>

        {/* Weekly Grid */}
        <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
          <div className="min-w-[700px]">
            {/* Day Headers */}
            <div className="grid grid-cols-8 border-b border-border">
              <div className="py-3 px-2 text-xs text-muted-foreground font-medium text-center border-r border-border">
                <Calendar className="w-4 h-4 mx-auto" />
              </div>
              {DAY_LABELS.map((d, i) => (
                <div
                  key={d}
                  className="py-3 px-2 text-center border-r border-border last:border-r-0"
                >
                  <p className="text-sm font-bold text-foreground">{d}</p>
                  <p className="text-xs text-muted-foreground">
                    {DAY_HINDI[i]}
                  </p>
                </div>
              ))}
            </div>

            {/* Time Rows */}
            {HOURS.map((hour) => (
              <div
                key={hour}
                className="grid grid-cols-8 border-b border-border/50 last:border-b-0 min-h-[52px]"
              >
                {/* Time label */}
                <div className="px-2 py-1 text-xs text-muted-foreground font-mono text-right flex items-start justify-end pt-2 border-r border-border/50 bg-muted/20">
                  {formatHour(hour)}
                </div>

                {/* Day cells */}
                {DAY_LABELS.map((dayLabel, dayIdx) => {
                  const daySessions = sessions.filter(
                    (s) => s.day === dayIdx && s.startHour === hour,
                  );
                  return (
                    <div
                      key={`${hour}-${dayLabel}`}
                      className="relative border-r border-border/30 last:border-r-0 p-0.5 min-h-[52px] hover:bg-muted/20 transition-colors group"
                    >
                      {daySessions.map((session) => {
                        const col = SUBJECT_COLORS[session.subject];
                        const dur = session.endHour - session.startHour;
                        return (
                          <button
                            key={session.id}
                            type="button"
                            data-ocid={`planner-session-${session.id}`}
                            className={`w-full text-left rounded-lg border text-xs p-1.5 cursor-pointer select-none ${col.bg} ${col.text} ${col.border} ${session.completed ? "opacity-50 line-through" : ""}`}
                            style={{ minHeight: dur * 52 - 4 }}
                            onClick={() => toggleCompleted(session.id)}
                            aria-pressed={session.completed}
                          >
                            <div className="flex items-start justify-between gap-0.5">
                              <span className="font-medium leading-tight truncate">
                                {SUBJECT_ICONS[session.subject]}{" "}
                                {session.subject}
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  deleteSession(session.id);
                                }}
                                className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 hover:text-red-600 flex-shrink-0"
                                aria-label="Delete session"
                                data-ocid={`planner-delete-${session.id}`}
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                            <p className="opacity-70 mt-0.5">{dur}h</p>
                          </button>
                        );
                      })}
                      {daySessions.length === 0 && (
                        <button
                          type="button"
                          className="opacity-0 group-hover:opacity-100 absolute inset-0 flex items-center justify-center transition-opacity"
                          onClick={() =>
                            setModal({ day: dayIdx, startHour: hour })
                          }
                          aria-label={`Add session on ${DAY_LABELS[dayIdx]} at ${formatHour(hour)}`}
                          data-ocid="planner-add-slot"
                        >
                          <Plus className="w-4 h-4 text-muted-foreground" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {sessions.length === 0 && (
          <div
            className="flex flex-col items-center justify-center py-10 text-center gap-3"
            data-ocid="planner-empty-state"
          >
            <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
              <Calendar className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="font-display font-semibold text-foreground">
              कोई Session नहीं है
            </p>
            <p className="text-sm text-muted-foreground max-w-xs">
              "Auto Generate" बटन दबाएं और एक पूरा Weekly Plan तैयार करें।
            </p>
            <Button
              onClick={autoGenerate}
              className="gap-2 mt-1"
              data-ocid="planner-empty-cta"
            >
              <Zap className="w-4 h-4" /> Auto Generate Plan
            </Button>
          </div>
        )}

        {/* Progress Summary */}
        {sessions.length > 0 && (
          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 pb-4"
            data-ocid="planner-summary"
          >
            {[
              { label: "Total Sessions", value: sessions.length, icon: "📅" },
              { label: "Study Hours", value: `${totalHours}h`, icon: "⏱️" },
              { label: "Completed", value: completedCount, icon: "✅" },
              {
                label: "Remaining",
                value: sessions.length - completedCount,
                icon: "🎯",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-card rounded-xl border border-border p-4 text-center"
              >
                <p className="text-2xl mb-1">{stat.icon}</p>
                <p className="font-display text-xl font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Add Session Modal */}
      {modal && (
        <AddModal
          day={modal.day}
          startHour={modal.startHour}
          onClose={() => setModal(null)}
          onAdd={addSession}
        />
      )}
    </div>
  );
}
