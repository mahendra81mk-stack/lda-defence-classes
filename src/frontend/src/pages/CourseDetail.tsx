import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BATCH_COURSES,
  MOCK_COURSES,
  WHATSAPP_LINK,
  WHATSAPP_NUMBER,
  allCourses,
} from "@/data/mock";
import type { Course, CourseBatch } from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Download,
  Layers,
  PlayCircle,
  Shield,
  Star,
  Upload,
  Users,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const ENROLLED_KEY = "lda_enrolled";

function getEnrolled(): string[] {
  try {
    return JSON.parse(localStorage.getItem(ENROLLED_KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}

function setEnrolledStorage(ids: string[]) {
  localStorage.setItem(ENROLLED_KEY, JSON.stringify(ids));
}

const SUBJECT_COLORS: Record<string, string> = {
  "GK/GS": "bg-green-500/10 text-green-700 border-green-300/30",
  Maths: "bg-blue-500/10 text-blue-700 border-blue-300/30",
  Reasoning: "bg-purple-500/10 text-purple-700 border-purple-300/30",
  English: "bg-orange-500/10 text-orange-700 border-orange-300/30",
  Science: "bg-teal-500/10 text-teal-700 border-teal-300/30",
  PYQ: "bg-rose-500/10 text-rose-700 border-rose-300/30",
  Test: "bg-yellow-500/10 text-yellow-700 border-yellow-300/30",
  Physical: "bg-primary/10 text-primary border-primary/20",
  SSB: "bg-indigo-500/10 text-indigo-700 border-indigo-300/30",
};

const DEFAULT_SYLLABUS = [
  {
    chapter: "General Knowledge & Current Affairs",
    subject: "GK/GS",
    lectures: 20,
  },
  { chapter: "Indian History & Geography", subject: "GK/GS", lectures: 18 },
  {
    chapter: "Mathematics: Number System & Algebra",
    subject: "Maths",
    lectures: 25,
  },
  {
    chapter: "Mathematics: Geometry & Mensuration",
    subject: "Maths",
    lectures: 20,
  },
  {
    chapter: "Verbal & Non-Verbal Reasoning",
    subject: "Reasoning",
    lectures: 22,
  },
  {
    chapter: "English Grammar & Comprehension",
    subject: "English",
    lectures: 18,
  },
  { chapter: "Science: Physics & Chemistry", subject: "Science", lectures: 16 },
  { chapter: "Previous Year Question Papers", subject: "PYQ", lectures: 20 },
  {
    chapter: "Full Length Mock Tests + Analysis",
    subject: "Test",
    lectures: 15,
  },
  {
    chapter: "Physical Preparation Strategy",
    subject: "Physical",
    lectures: 10,
  },
];

const DEFAULT_FEATURES = [
  "HD video lectures",
  "Live + recorded classes",
  "PDF notes & study material",
  "Practice questions & mini tests",
  "Doubt resolution support",
  "Mobile & desktop access",
  "Progress tracking dashboard",
  "Certificate on completion",
];

// ── Batch Availability Section ───────────────────────────────────────────────

function BatchAvailabilityTable({ batches }: { batches: CourseBatch[] }) {
  const [payingBatch, setPayingBatch] = useState<CourseBatch | null>(null);

  if (batches.length === 0) return null;

  const statusConfig = {
    open: {
      label: "OPEN",
      cls: "bg-green-500/15 text-green-700 border-green-400/30",
    },
    full: {
      label: "FULL",
      cls: "bg-red-500/15 text-red-700 border-red-400/30",
    },
    closed: {
      label: "CLOSED",
      cls: "bg-muted text-muted-foreground border-border",
    },
  };

  return (
    <div className="card-base p-4" data-ocid="batch-availability-section">
      <div className="flex items-center gap-2 mb-4">
        <Shield className="w-4 h-4 text-primary" />
        <h2 className="font-display font-bold text-foreground text-sm">
          Batch Availability
        </h2>
        <span className="text-xs text-muted-foreground font-normal ml-1">
          ({batches.length} batch{batches.length !== 1 ? "es" : ""} available)
        </span>
      </div>

      <div className="space-y-3">
        {batches.map((batch, idx) => {
          const seatsLeft =
            batch.seatsTotal != null && batch.seatsFilled != null
              ? batch.seatsTotal - batch.seatsFilled
              : null;
          const pctFilled =
            batch.seatsTotal != null && batch.seatsFilled != null
              ? (batch.seatsFilled / batch.seatsTotal) * 100
              : null;
          const pctLeft = pctFilled != null ? 100 - pctFilled : null;
          const barColor =
            pctLeft == null
              ? "bg-muted-foreground"
              : pctLeft > 50
                ? "bg-green-500"
                : pctLeft > 20
                  ? "bg-yellow-500"
                  : "bg-red-500";

          const almostFull = pctLeft != null && pctLeft <= 20 && pctLeft > 0;
          const status = batch.enrollmentStatus;
          const displayStatus =
            almostFull && status === "open"
              ? {
                  label: "ALMOST FULL",
                  cls: "bg-yellow-500/15 text-yellow-700 border-yellow-400/30",
                }
              : status
                ? statusConfig[status]
                : null;

          const isFull = status === "full";
          const isClosed = status === "closed";

          return (
            <div
              key={batch.id}
              data-ocid={`batch-row.item.${idx + 1}`}
              className={`rounded-xl border p-3 transition-all ${
                batch.isBestSeller
                  ? "border-accent/50 bg-accent/5"
                  : "border-border bg-card"
              }`}
            >
              {/* Top row: name + status badge + price */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-display font-bold text-sm text-foreground leading-tight">
                      {batch.batchName}
                    </span>
                    {batch.isBestSeller && (
                      <span className="flex items-center gap-0.5 text-[9px] font-bold bg-accent text-accent-foreground px-1.5 py-0.5 rounded-full">
                        <Star className="w-2.5 h-2.5 fill-current" />
                        Best Seller
                      </span>
                    )}
                    {displayStatus && (
                      <span
                        className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${displayStatus.cls}`}
                      >
                        {displayStatus.label}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
                    {batch.instructor} · {batch.duration}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  {batch.price === 0 ? (
                    <span className="font-display font-bold text-green-600 text-base">
                      FREE
                    </span>
                  ) : (
                    <div>
                      <span className="font-display font-bold text-foreground text-base">
                        ₹{batch.price}
                      </span>
                      {batch.originalPrice && (
                        <span className="text-[10px] text-muted-foreground line-through block">
                          ₹{batch.originalPrice}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Class timing + next date */}
              {(batch.classTimings ?? batch.nextBatchDate) && (
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {batch.classTimings && (
                    <span className="flex items-center gap-1 text-[10px] font-semibold bg-primary/8 text-primary px-2 py-0.5 rounded-full border border-primary/20">
                      <Clock className="w-3 h-3 shrink-0" />
                      {batch.classTimings}
                    </span>
                  )}
                  {batch.nextBatchDate && (
                    <span className="flex items-center gap-1 text-[10px] font-semibold bg-accent/10 text-accent-foreground px-2 py-0.5 rounded-full border border-accent/20">
                      <Calendar className="w-3 h-3 shrink-0" />
                      Next: {batch.nextBatchDate}
                    </span>
                  )}
                </div>
              )}

              {/* Seat progress bar */}
              {batch.seatsTotal != null && batch.seatsFilled != null && (
                <div className="mb-2">
                  <div className="flex items-center justify-between text-[10px] mb-1">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Users className="w-3 h-3" />
                      {isFull ? (
                        <span className="font-bold text-red-600">
                          Batch Full
                        </span>
                      ) : isClosed ? (
                        <span className="text-muted-foreground">
                          Enrollment Closed
                        </span>
                      ) : (
                        <span className="font-semibold text-foreground">
                          {seatsLeft} seat{seatsLeft !== 1 ? "s" : ""} left
                        </span>
                      )}
                    </span>
                    <span className="text-muted-foreground">
                      {batch.seatsFilled}/{batch.seatsTotal} filled
                    </span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                      style={{
                        width: `${Math.min(100, (batch.seatsFilled / batch.seatsTotal) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Enroll button */}
              <div className="flex gap-2 mt-2">
                {isFull || isClosed ? (
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 h-8 text-xs"
                    disabled
                    data-ocid={`batch-enroll-btn.${idx + 1}`}
                  >
                    {isFull ? "Batch Full" : "Enrollment Closed"}
                  </Button>
                ) : batch.price === 0 ? (
                  <Button
                    size="sm"
                    className="flex-1 h-8 text-xs font-bold bg-green-600 hover:bg-green-700 text-white"
                    data-ocid={`batch-enroll-btn.${idx + 1}`}
                  >
                    Enroll Free
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    className={`flex-1 h-8 text-xs font-bold ${batch.isBestSeller ? "bg-accent text-accent-foreground hover:bg-accent/90" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}
                    onClick={() => setPayingBatch(batch)}
                    data-ocid={`batch-enroll-btn.${idx + 1}`}
                  >
                    Enroll — ₹{batch.price}
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 px-3 text-xs shrink-0"
                  onClick={() => window.open(batch.demoUrl ?? "#", "_blank")}
                  data-ocid={`batch-demo-btn.${idx + 1}`}
                >
                  Demo
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mini payment modal for batch enroll */}
      {payingBatch && (
        <BatchEnrollModal
          batch={payingBatch}
          onClose={() => setPayingBatch(null)}
        />
      )}
    </div>
  );
}

// ── Mini Batch Enroll Modal ───────────────────────────────────────────────────
function BatchEnrollModal({
  batch,
  onClose,
}: { batch: CourseBatch; onClose: () => void }) {
  const UPI = "mahendra81.mk-1@okaxis";
  const [copied, setCopied] = useState(false);
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const copyUpi = () => {
    void navigator.clipboard.writeText(UPI);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(onClose, 3000);
  };

  return (
    <dialog
      open
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/70 backdrop-blur-sm m-0 max-w-none w-full h-full border-0 bg-transparent"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      aria-label="Enroll in batch"
      data-ocid="batch-enroll-modal"
    >
      <div className="bg-card border border-border rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <div className="min-w-0">
            <h2 className="font-display font-bold text-foreground text-sm">
              Enroll in Batch
            </h2>
            <p className="text-[11px] text-muted-foreground truncate">
              {batch.batchName}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-muted shrink-0"
            aria-label="Close"
            data-ocid="batch-modal-close"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
        <div className="p-4 space-y-3">
          {submitted ? (
            <div className="text-center py-4 space-y-2">
              <CheckCircle className="w-10 h-10 text-green-500 mx-auto" />
              <p className="font-bold text-foreground">Payment Submitted!</p>
              <p className="text-xs text-muted-foreground">
                Batch access within 24 hours. WhatsApp:{" "}
                <span className="text-primary font-semibold">7049023083</span>
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between bg-primary/8 border border-primary/20 rounded-xl px-4 py-2">
                <span className="text-xs text-muted-foreground">Amount</span>
                <span className="font-display font-bold text-xl text-primary">
                  ₹{batch.price}
                </span>
              </div>
              <div className="flex items-center gap-2 bg-muted border border-border rounded-xl px-3 py-2.5">
                <code className="flex-1 font-mono font-bold text-xs text-foreground truncate">
                  {UPI}
                </code>
                <button
                  type="button"
                  onClick={copyUpi}
                  className={`text-xs font-bold flex items-center gap-1 px-2 py-1 rounded-lg transition-colors ${copied ? "bg-green-100 text-green-700" : "bg-primary/10 text-primary hover:bg-primary/20"}`}
                  data-ocid="batch-copy-upi"
                >
                  {copied ? (
                    <>
                      <CheckCircle className="w-3 h-3" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className={`w-full border-2 border-dashed rounded-xl px-4 py-4 flex flex-col items-center gap-1.5 transition-colors ${screenshot ? "border-green-400 bg-green-50" : "border-border bg-background hover:border-primary/40"}`}
                data-ocid="batch-screenshot-upload"
              >
                {screenshot ? (
                  <>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-xs font-semibold text-green-700 truncate max-w-full">
                      {screenshot.name}
                    </span>
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      Upload payment screenshot
                    </span>
                  </>
                )}
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => setScreenshot(e.target.files?.[0] ?? null)}
              />
              <Button
                className="w-full h-10 font-bold text-sm"
                onClick={handleSubmit}
                disabled={!screenshot}
                data-ocid="batch-submit-payment"
              >
                Submit Payment
              </Button>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}

// ── UPI Payment Modal ────────────────────────────────────────────────────────

interface PaymentModalProps {
  course: Course;
  onClose: () => void;
  onSuccess: () => void;
}

function PaymentModal({ course, onClose, onSuccess }: PaymentModalProps) {
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const UPI_ID = "mahendra81.mk-1@okaxis";

  const handleCopy = () => {
    void navigator.clipboard.writeText(UPI_ID).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleFile = (file: File) => {
    if (file.type.startsWith("image/")) setScreenshot(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleSubmit = () => {
    if (!screenshot) return;
    // Optimistic unlock — store enrollment immediately
    const current = getEnrolled();
    if (!current.includes(course.id)) {
      setEnrolledStorage([...current, course.id]);
    }
    setSubmitted(true);
    setTimeout(() => {
      onSuccess();
      onClose();
    }, 4000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      data-ocid="payment-modal"
    >
      <div className="bg-card border border-border rounded-2xl shadow-xl w-full max-w-md relative overflow-y-auto max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div>
            <h2 className="font-display font-bold text-foreground text-base leading-tight">
              Complete Payment
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
              {course.title}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-smooth"
            aria-label="Close payment modal"
            data-ocid="close-payment-modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {submitted ? (
            <div className="text-center py-6 space-y-3">
              <div className="w-14 h-14 rounded-full bg-green-500/10 border-2 border-green-500/30 flex items-center justify-center mx-auto">
                <CheckCircle className="w-7 h-7 text-green-600" />
              </div>
              <div>
                <p className="font-display font-bold text-foreground text-lg">
                  Payment Submitted!
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Our team will verify your payment and unlock the course within{" "}
                  <strong className="text-foreground">2–4 hours.</strong>
                </p>
              </div>
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-3 text-xs text-foreground">
                <p className="font-semibold text-primary mb-1">📱 Need help?</p>
                <p>
                  Contact us on WhatsApp:{" "}
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-primary hover:underline"
                  >
                    {WHATSAPP_NUMBER}
                  </a>
                </p>
              </div>
              <p className="text-xs text-muted-foreground">
                Closing automatically…
              </p>
            </div>
          ) : (
            <>
              {/* Price chip */}
              <div className="bg-primary/5 border border-primary/20 rounded-xl px-4 py-3 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Amount to Pay
                </span>
                <span className="font-display font-bold text-foreground text-2xl">
                  ₹{course.price}
                </span>
              </div>

              {/* Instructions */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  How to Pay
                </p>
                <ol className="space-y-1.5 text-sm text-foreground">
                  {[
                    "Open Google Pay / PhonePe / Paytm / BHIM",
                    `Send ₹${course.price} to the UPI ID below`,
                    "Upload your payment screenshot",
                    "Click Submit — course unlocks in 2-4 hrs",
                  ].map((step, i) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {/* QR Code */}
              <div className="border-2 border-dashed border-primary/40 rounded-xl bg-primary/5 flex flex-col items-center justify-center py-4 px-4 text-center">
                <img
                  src="/assets/images/upi-qr.jpg"
                  alt="Scan & Pay - UPI QR Code"
                  className="w-44 h-44 object-contain rounded-lg mb-2"
                />
                <p className="text-xs font-bold text-foreground mt-1">
                  Scan &amp; Pay — Google Pay / PhonePe / Paytm / BHIM
                </p>
                <p className="font-mono text-xs text-primary mt-0.5 break-all">
                  {UPI_ID}
                </p>
              </div>

              {/* UPI ID */}
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  UPI ID
                </p>
                <div className="flex items-center gap-2 bg-muted border border-border rounded-xl px-3 py-2.5">
                  <code className="flex-1 font-mono font-bold text-sm text-foreground tracking-wide">
                    {UPI_ID}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 font-semibold transition-smooth shrink-0"
                    data-ocid="copy-upi-btn"
                  >
                    {copied ? (
                      <>
                        <CheckCircle className="w-3.5 h-3.5" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Screenshot upload */}
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Upload Payment Screenshot
                </p>
                <button
                  type="button"
                  className={`w-full border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-smooth ${
                    dragging
                      ? "border-primary bg-primary/5"
                      : screenshot
                        ? "border-green-400 bg-green-500/5"
                        : "border-border hover:border-primary/40 bg-muted/30"
                  }`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  data-ocid="screenshot-upload-area"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleFile(f);
                    }}
                    data-ocid="screenshot-file-input"
                  />
                  {screenshot ? (
                    <div className="space-y-1">
                      <CheckCircle className="w-7 h-7 text-green-500 mx-auto" />
                      <p className="text-sm font-semibold text-green-700">
                        {screenshot.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Click to change
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <Upload className="w-7 h-7 text-muted-foreground mx-auto" />
                      <p className="text-sm text-foreground font-medium">
                        Drag & drop or click to upload
                      </p>
                      <p className="text-xs text-muted-foreground">
                        PNG, JPG or JPEG screenshot
                      </p>
                    </div>
                  )}
                </button>
              </div>

              {/* Submit */}
              <Button
                className="w-full btn-primary font-bold h-11 text-sm"
                disabled={!screenshot}
                onClick={handleSubmit}
                data-ocid="submit-payment-btn"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Submit Payment
              </Button>
              <p className="text-[11px] text-muted-foreground text-center">
                Your course will be unlocked automatically after verification.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Main CourseDetail ────────────────────────────────────────────────────────

export default function CourseDetail() {
  const { courseId } = useParams({ from: "/courses/$courseId" });

  // Find course in both allCourses and MOCK_COURSES
  const allFlat = Object.values(allCourses).flat();
  const course: Course =
    allFlat.find((c) => c.id === courseId) ??
    MOCK_COURSES.find((c) => c.id === courseId) ??
    allFlat[0];

  const [isEnrolled, setIsEnrolled] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [enrollSuccess, setEnrollSuccess] = useState(false);
  const [syllabusExpanded, setSyllabusExpanded] = useState(false);

  useEffect(() => {
    setIsEnrolled(getEnrolled().includes(course.id));
  }, [course.id]);

  const handleEnroll = useCallback(() => {
    if (course.isFree) {
      const current = getEnrolled();
      if (!current.includes(course.id)) {
        setEnrolledStorage([...current, course.id]);
      }
      setIsEnrolled(true);
      setEnrollSuccess(true);
      setTimeout(() => setEnrollSuccess(false), 4000);
    } else {
      setShowModal(true);
    }
  }, [course.id, course.isFree]);

  const handlePaymentSuccess = useCallback(() => {
    setIsEnrolled(true);
    setEnrollSuccess(true);
    setTimeout(() => setEnrollSuccess(false), 5000);
  }, []);

  const batchStartDate = new Date();
  batchStartDate.setDate(batchStartDate.getDate() + 7);
  const formattedStart = batchStartDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const UPI_ID = "mahendra81.mk-1@okaxis";

  const syllabus = course.syllabus ?? DEFAULT_SYLLABUS;
  const features =
    course.features ??
    DEFAULT_FEATURES.map((f, i) =>
      i === 0 ? `${course.totalLectures} ${f}` : f,
    );
  const visibleSyllabus = syllabusExpanded ? syllabus : syllabus.slice(0, 6);

  // Find batches from BATCH_COURSES that match this course
  const relatedBatches = BATCH_COURSES.flatMap((bc) =>
    bc.batches.filter(
      (b) =>
        b.courseId === course.id ||
        b.courseName.toLowerCase().includes(course.subCategory.toLowerCase()) ||
        course.title
          .toLowerCase()
          .includes(bc.name.toLowerCase().split(" ")[0]),
    ),
  ).slice(0, 4);

  return (
    <Layout>
      {showModal && (
        <PaymentModal
          course={course}
          onClose={() => setShowModal(false)}
          onSuccess={handlePaymentSuccess}
        />
      )}

      <div className="max-w-5xl mx-auto px-4 py-4">
        {/* Back */}
        <Link
          to="/courses"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4 transition-smooth"
          data-ocid="back-to-courses"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Courses
        </Link>

        {/* Hero Banner */}
        <div className="rounded-xl overflow-hidden border border-border mb-5 relative">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-48 sm:h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

          {course.isPremium && !course.isFree && (
            <div className="absolute top-3 right-3 flex items-center gap-1 bg-accent/90 text-accent-foreground text-[11px] font-bold px-2.5 py-1 rounded-full shadow-lg">
              ⭐ PREMIUM
            </div>
          )}
          {course.isFree && (
            <div className="absolute top-3 right-3 bg-green-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-lg">
              FREE COURSE
            </div>
          )}
          {isEnrolled && (
            <div className="absolute top-3 left-3 flex items-center gap-1 bg-green-600/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-lg">
              <CheckCircle className="w-3.5 h-3.5" />
              ENROLLED
            </div>
          )}

          {course.badge && !isEnrolled && !course.isFree && (
            <div
              className={`absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-lg ${course.badge === "Best Seller" ? "bg-accent text-accent-foreground" : course.badge === "Hot" ? "bg-red-500 text-white" : "bg-blue-500 text-white"}`}
            >
              {course.badge}
            </div>
          )}

          <div className="absolute bottom-0 left-0 right-0 p-4">
            <Badge className="mb-2 bg-primary/80 text-primary-foreground border-0 text-[10px] uppercase tracking-wide">
              {course.subCategory}
            </Badge>
            <h1 className="font-display font-bold text-white text-xl sm:text-2xl leading-tight drop-shadow-lg">
              {course.title}
            </h1>
            <p className="text-white/80 text-sm mt-1">{course.subtitle}</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {/* ─── Main content ─── */}
          <div className="sm:col-span-2 space-y-4">
            {/* Stats row */}
            <div className="card-base p-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  {
                    icon: Clock,
                    label: "Duration",
                    value: course.duration ?? `${course.durationHours}h total`,
                  },
                  {
                    icon: PlayCircle,
                    label: "Lectures",
                    value: `${course.totalLectures} videos`,
                  },
                  {
                    icon: Users,
                    label: "Students",
                    value:
                      course.students ??
                      `${(course.enrolledCount / 1000).toFixed(1)}k enrolled`,
                  },
                  {
                    icon: Star,
                    label: "Rating",
                    value: `${course.rating} / 5.0`,
                  },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-2">
                    <div className="p-1.5 bg-primary/10 rounded-md shrink-0">
                      <Icon className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
                        {label}
                      </p>
                      <p className="text-xs font-semibold text-foreground mt-0.5">
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Batch info */}
            <div className="card-base p-4 bg-primary/5 border-primary/20">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-4 h-4 text-primary" />
                <h2 className="font-display font-bold text-foreground text-sm">
                  Batch Information
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="flex items-start gap-2">
                  <Calendar className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[10px] text-muted-foreground">
                      Start Date
                    </p>
                    <p className="text-xs font-semibold text-foreground">
                      {formattedStart}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Users className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[10px] text-muted-foreground">Teacher</p>
                    <p className="text-xs font-semibold text-foreground">
                      {course.instructor}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Layers className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[10px] text-muted-foreground">Mode</p>
                    <p className="text-xs font-semibold text-foreground">
                      Live + Recorded
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            {course.description && (
              <div className="card-base p-4">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="w-4 h-4 text-primary" />
                  <h2 className="font-display font-bold text-foreground text-sm">
                    About This Course
                  </h2>
                </div>
                <p className="text-sm text-foreground leading-relaxed">
                  {course.description}
                </p>
              </div>
            )}

            {/* What you get */}
            <div className="card-base p-4">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="w-4 h-4 text-primary" />
                <h2 className="font-display font-bold text-foreground text-sm">
                  What You'll Get
                </h2>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-sm text-foreground"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5" />
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            {/* Syllabus */}
            <div className="card-base p-4">
              <div className="flex items-center gap-2 mb-3">
                <Layers className="w-4 h-4 text-primary" />
                <h2 className="font-display font-bold text-foreground text-sm">
                  Course Syllabus
                  <span className="ml-2 text-xs font-normal text-muted-foreground">
                    ({syllabus.length} chapters ·{" "}
                    {syllabus.reduce((s, c) => s + c.lectures, 0)} lectures)
                  </span>
                </h2>
              </div>
              <div className="space-y-1.5">
                {visibleSyllabus.map((item, idx) => (
                  <div
                    key={item.chapter}
                    className="flex items-center justify-between py-2 border-b border-border last:border-0 gap-3"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-[10px] font-mono text-muted-foreground w-5 shrink-0 text-right">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm text-foreground truncate">
                        {item.chapter}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded border ${SUBJECT_COLORS[item.subject] ?? "bg-muted text-muted-foreground"}`}
                      >
                        {item.subject}
                      </span>
                      <span className="text-xs text-muted-foreground w-16 text-right">
                        {item.lectures} lectures
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              {syllabus.length > 6 && (
                <button
                  type="button"
                  onClick={() => setSyllabusExpanded((v) => !v)}
                  className="mt-2 flex items-center gap-1 text-xs text-primary hover:underline font-semibold"
                  data-ocid="syllabus-toggle"
                >
                  {syllabusExpanded ? (
                    <>
                      <ChevronUp className="w-3.5 h-3.5" /> Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-3.5 h-3.5" /> Show All{" "}
                      {syllabus.length} Chapters
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Batch Availability */}
            <BatchAvailabilityTable batches={relatedBatches} />

            {/* Notes preview */}
            <div className="card-base p-4 bg-muted/40">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Download className="w-4 h-4 text-primary" />
                  <h2 className="font-display font-bold text-foreground text-sm">
                    Study Material
                  </h2>
                </div>
                <Link
                  to="/notes"
                  className="text-xs text-primary hover:underline"
                >
                  View all notes →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  "Maths Formula Sheet",
                  "Reasoning Quick Tricks",
                  "GK/GS Annual Summary",
                  "English Grammar Guide",
                ].map((note) => (
                  <div
                    key={note}
                    className="flex items-center justify-between bg-card border border-border rounded-lg px-3 py-2"
                  >
                    <span className="text-xs text-foreground font-medium truncate">
                      {note}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-6 text-[10px] px-2 ml-2 shrink-0"
                    >
                      <Download className="w-3 h-3 mr-1" />
                      PDF
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ─── Sidebar ─── */}
          <div className="space-y-3">
            <div className="card-base p-4 space-y-4 sticky top-28">
              {/* Price */}
              <div className="text-center pb-3 border-b border-border">
                {course.isFree ? (
                  <div>
                    <span className="font-display font-bold text-green-600 text-4xl">
                      FREE
                    </span>
                    <p className="text-xs text-muted-foreground mt-1">
                      No payment required
                    </p>
                  </div>
                ) : (
                  <div>
                    <span className="font-display font-bold text-foreground text-4xl">
                      ₹{course.price}
                    </span>
                    {course.originalPrice && (
                      <span className="text-muted-foreground line-through text-lg ml-2">
                        ₹{course.originalPrice}
                      </span>
                    )}
                    {course.originalPrice && (
                      <p className="text-green-600 text-sm font-bold mt-0.5">
                        {Math.round(
                          ((course.originalPrice - course.price) /
                            course.originalPrice) *
                            100,
                        )}
                        % OFF
                      </p>
                    )}
                    <p className="text-[11px] text-muted-foreground mt-1">
                      One-time payment · Lifetime access
                    </p>
                  </div>
                )}
              </div>

              {/* CTA buttons */}
              {isEnrolled ? (
                <div className="space-y-2">
                  {enrollSuccess && (
                    <div className="flex items-center gap-2 bg-green-500/10 text-green-700 border border-green-300/30 rounded-lg p-2 text-xs font-medium">
                      <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                      {course.isFree
                        ? "Enrollment confirmed! Start learning."
                        : "Payment submitted! Unlocking your course."}
                    </div>
                  )}
                  <div className="flex items-center justify-center gap-2 text-green-600 font-semibold text-sm py-1">
                    <CheckCircle className="w-4 h-4" />
                    You are enrolled!
                  </div>
                  <Button
                    variant="outline"
                    className="w-full btn-outline text-sm"
                    data-ocid="go-to-course-btn"
                  >
                    <PlayCircle className="w-4 h-4 mr-2" />
                    Continue Learning
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Button
                    className="w-full btn-primary font-bold text-sm h-10"
                    onClick={handleEnroll}
                    data-ocid="enroll-now-btn"
                  >
                    {course.isFree ? (
                      <>
                        <PlayCircle className="w-4 h-4 mr-2" />
                        Start Free Course
                      </>
                    ) : (
                      <>Enroll Now — ₹{course.price}</>
                    )}
                  </Button>
                  {course.hasFreeDemo && (
                    <Button
                      variant="outline"
                      className="w-full btn-outline text-sm"
                      data-ocid="demo-btn"
                    >
                      <PlayCircle className="w-4 h-4 mr-2" />
                      Watch Free Demo
                    </Button>
                  )}
                </div>
              )}

              {/* Instructor */}
              <div className="border-t border-border pt-3 space-y-2">
                <p className="text-[11px] text-muted-foreground uppercase tracking-wide font-semibold">
                  Instructor
                </p>
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-sm shrink-0">
                    {course.instructor.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground leading-tight">
                      {course.instructor}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Defence Educator
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 pt-0.5">
                  {course.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-1.5 py-0.5 bg-muted rounded text-muted-foreground border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* UPI info for paid courses (not enrolled) */}
              {!course.isFree && !isEnrolled && (
                <div className="border-t border-border pt-3 space-y-2">
                  <p className="text-[11px] text-muted-foreground font-medium text-center">
                    Pay via UPI after clicking Enroll
                  </p>
                  <div className="flex items-center gap-2 bg-muted rounded-lg px-2.5 py-2">
                    <code className="flex-1 font-mono text-xs font-bold text-foreground truncate">
                      {UPI_ID}
                    </code>
                    <button
                      type="button"
                      onClick={() => {
                        void navigator.clipboard.writeText(UPI_ID);
                      }}
                      className="text-primary"
                      aria-label="Copy UPI ID"
                      data-ocid="sidebar-copy-upi"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
