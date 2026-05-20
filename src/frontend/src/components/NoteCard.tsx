import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Note } from "@/types";
import { BookOpen, Crown, Download, FileText } from "lucide-react";

interface NoteCardProps {
  note: Note;
}

const SUBJECT_COLORS: Record<string, string> = {
  Mathematics: "bg-blue-100 text-blue-700",
  Reasoning: "bg-purple-100 text-purple-700",
  "GK/GS": "bg-orange-100 text-orange-700",
  English: "bg-green-100 text-green-700",
  General: "bg-teal-100 text-teal-700",
  Science: "bg-emerald-100 text-emerald-700",
};

export function NoteCard({ note }: NoteCardProps) {
  return (
    <div
      className="card-base p-4 flex items-start gap-3 group hover:border-primary/30"
      data-ocid={`note-card-${note.id}`}
    >
      {/* PDF Icon */}
      <div className="shrink-0 w-10 h-12 rounded-md bg-destructive/10 border border-destructive/20 flex flex-col items-center justify-center gap-0.5">
        <FileText className="w-5 h-5 text-destructive" />
        <span className="text-[8px] font-bold text-destructive">PDF</span>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-start gap-1.5">
          <h3 className="font-semibold text-sm text-card-foreground line-clamp-2 leading-tight flex-1 min-w-0">
            {note.title}
          </h3>
          {note.isPremium && (
            <Crown className="w-4 h-4 text-accent shrink-0 mt-0.5" />
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 items-center">
          <span
            className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
              SUBJECT_COLORS[note.subject] ?? "bg-muted text-muted-foreground"
            }`}
          >
            {note.subject}
          </span>
          <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
            <BookOpen className="w-3 h-3" />
            {note.chapter}
          </span>
        </div>

        <p className="text-[11px] text-muted-foreground line-clamp-2">
          {note.description}
        </p>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <span>{note.fileSize}</span>
            <span>·</span>
            <span className="flex items-center gap-0.5">
              <Download className="w-2.5 h-2.5" />
              {note.downloadCount >= 1000
                ? `${(note.downloadCount / 1000).toFixed(0)}k`
                : note.downloadCount}{" "}
              downloads
            </span>
          </div>
          <a href={note.fileUrl} download aria-label={`Download ${note.title}`}>
            <Button
              size="sm"
              variant={note.isPremium ? "outline" : "default"}
              className={`text-[10px] h-6 px-2.5 gap-1 ${
                note.isPremium
                  ? "border-accent text-accent hover:bg-accent/10"
                  : "btn-primary"
              }`}
              data-ocid={`download-note-${note.id}`}
            >
              <Download className="w-3 h-3" />
              {note.isPremium ? "Unlock" : "Download"}
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}

export default NoteCard;
