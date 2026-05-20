import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  MOCK_COURSES,
  UPI_ID,
  WHATSAPP_LINK,
  WHATSAPP_NUMBER,
} from "@/data/mock";
import type { Course } from "@/types";
import {
  Bell,
  BookOpen,
  CheckCircle,
  ChevronRight,
  ClipboardCopy,
  Crown,
  Gift,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Target,
  Trophy,
  Upload,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

/* ─────────────────────────────────────── data ─────────────────────────────── */

const ENROLLED_COURSES: Course[] = MOCK_COURSES.slice(0, 3);
const PREMIUM_COURSES: Course[] = MOCK_COURSES.filter(
  (c) => c.isPremium && !c.isFree,
).slice(0, 6);

const STATS = [
  { label: "Tests Taken", value: "12", icon: Target, color: "text-primary" },
  { label: "Avg Score", value: "68%", icon: Star, color: "text-accent" },
  { label: "Best Rank", value: "#3", icon: Trophy, color: "text-yellow-500" },
  {
    label: "Courses Enrolled",
    value: "3",
    icon: BookOpen,
    color: "text-primary",
  },
];

const NOTIFICATIONS = [
  {
    text: "Army Agniveer 2026 recruitment rally starts May 15",
    time: "2h ago",
    dot: "bg-primary",
  },
  {
    text: "Your SSC GD mock test result is ready — Score: 72/100",
    time: "1d ago",
    dot: "bg-accent",
  },
  {
    text: "New notes uploaded: Maths Formula Sheet (PDF)",
    time: "2d ago",
    dot: "bg-blue-500",
  },
  {
    text: "NDA Paper I Solution PDF now available for download",
    time: "3d ago",
    dot: "bg-yellow-500",
  },
];

const PRICE_LABEL: Record<number, string> = {
  99: "Starter",
  199: "Popular",
  499: "Premium",
  799: "Advanced",
  999: "Master",
};

/* ─────────────────────────── UPI Payment Modal ─────────────────────────────── */

interface UPIModalProps {
  course: Course;
  onClose: () => void;
}

function UPIModal({ course, onClose }: UPIModalProps) {
  const [copied, setCopied] = useState(false);
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(UPI_ID);
    setCopied(true);
    toast.success("UPI ID copied!");
    setTimeout(() => setCopied(false), 2500);
  };

  const handleFile = (file: File) => {
    setScreenshot(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith("image/")) handleFile(file);
  };

  const handleSubmit = () => {
    if (!screenshot) {
      toast.error("Please upload your payment screenshot");
      return;
    }
    setSubmitted(true);
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-md w-full p-0 overflow-hidden rounded-xl border-border">
        {/* Modal header */}
        <div className="bg-primary px-5 py-4 flex items-center justify-between">
          <DialogHeader className="space-y-0">
            <DialogTitle className="text-primary-foreground font-display font-bold text-lg">
              Pay via UPI
            </DialogTitle>
            <p className="text-primary-foreground/70 text-xs mt-0.5 font-body">
              {course.title}
            </p>
          </DialogHeader>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full hover:bg-primary-foreground/10 transition-smooth text-primary-foreground/80"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-4 space-y-4 max-h-[80vh] overflow-y-auto">
          {!submitted ? (
            <>
              {/* Amount badge */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Amount to Pay
                </span>
                <span className="text-2xl font-display font-bold text-destructive">
                  ₹{course.price}
                </span>
              </div>

              {/* QR Code */}
              <div className="border-2 border-dashed border-primary/40 rounded-xl bg-primary/5 flex flex-col items-center justify-center py-4 px-4 text-center">
                <img
                  src="/assets/images/upi-qr.jpg"
                  alt="Scan & Pay - UPI QR Code"
                  className="w-40 h-40 object-contain rounded-lg mb-2"
                />
                <p className="text-xs font-bold text-foreground mt-1">
                  Scan &amp; Pay — Google Pay / PhonePe / Paytm / BHIM
                </p>
                <p className="font-mono text-xs text-primary mt-0.5 break-all">
                  {UPI_ID}
                </p>
              </div>

              {/* UPI ID copy */}
              <div className="bg-muted/50 border border-border rounded-lg p-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] text-muted-foreground font-semibold uppercase tracking-wide">
                    UPI ID
                  </p>
                  <p className="font-mono text-sm font-bold text-foreground">
                    {UPI_ID}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-smooth border ${
                    copied
                      ? "border-green-500 text-green-600 bg-green-50"
                      : "border-primary text-primary hover:bg-primary/10"
                  }`}
                  data-ocid="copy-upi-btn"
                  aria-label="Copy UPI ID"
                >
                  {copied ? (
                    <CheckCircle className="w-3.5 h-3.5" />
                  ) : (
                    <ClipboardCopy className="w-3.5 h-3.5" />
                  )}
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>

              {/* Steps */}
              <ol className="space-y-2 list-none">
                {(
                  [
                    ["1", "Open Google Pay / PhonePe / Paytm"],
                    ["2", `Send ₹${course.price} to the UPI ID above`],
                    ["3", "Take a screenshot of payment success"],
                    ["4", "Upload screenshot below & submit"],
                  ] as [string, string][]
                ).map(([num, step]) => (
                  <li
                    key={num}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {num}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>

              {/* Screenshot upload */}
              <div>
                <p className="text-xs font-semibold text-foreground mb-1.5">
                  Upload Payment Screenshot *
                </p>
                {previewUrl ? (
                  <div className="relative rounded-lg overflow-hidden border border-border">
                    <img
                      src={previewUrl}
                      alt="Payment screenshot"
                      className="w-full max-h-40 object-contain bg-muted/30"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setScreenshot(null);
                        setPreviewUrl(null);
                      }}
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center"
                      aria-label="Remove screenshot"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <label
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragging(true);
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={handleDrop}
                    className={`w-full border-2 border-dashed rounded-lg p-5 text-center cursor-pointer transition-smooth block ${
                      dragging
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50 hover:bg-muted/40"
                    }`}
                    aria-label="Upload payment screenshot"
                    data-ocid="screenshot-upload-area"
                  >
                    <Upload className="w-6 h-6 mx-auto text-muted-foreground mb-1.5" />
                    <p className="text-sm text-muted-foreground">
                      Drag & drop or{" "}
                      <span className="text-primary font-semibold">browse</span>
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      PNG, JPG up to 5MB
                    </p>
                    <input
                      ref={fileRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleFile(f);
                      }}
                      data-ocid="payment-screenshot-input"
                    />
                  </label>
                )}
              </div>

              <Button
                type="button"
                className="w-full btn-primary h-11 text-sm font-bold"
                onClick={handleSubmit}
                data-ocid="submit-payment-btn"
              >
                <ShieldCheck className="w-4 h-4 mr-2" />
                Submit for Verification
              </Button>

              <p className="text-[11px] text-muted-foreground text-center">
                Payment submitted? Contact admin or upload screenshot above.
              </p>
            </>
          ) : (
            /* ── Success state ── */
            <div className="flex flex-col items-center text-center space-y-4 py-4">
              <div className="w-16 h-16 rounded-full bg-green-100 border-2 border-green-400 flex items-center justify-center">
                <CheckCircle className="w-9 h-9 text-green-500" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-foreground">
                  Screenshot Submitted!
                </h3>
                <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto leading-relaxed">
                  Payment screenshot submitted! Course will be unlocked within{" "}
                  <span className="font-semibold text-foreground">
                    24 hours
                  </span>
                  . For instant unlock contact admin.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 w-full">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-md text-white font-semibold text-sm hover:opacity-90 transition-smooth"
                  style={{ background: "#25D366" }}
                  data-ocid="whatsapp-admin-btn"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Admin
                </a>
                <a
                  href={`tel:+91${WHATSAPP_NUMBER}`}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-md border border-primary text-primary font-semibold text-sm hover:bg-primary/10 transition-smooth"
                  data-ocid="call-admin-btn"
                >
                  <Phone className="w-4 h-4" />
                  Call Admin
                </a>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                className="text-xs"
                onClick={() => {
                  setSubmitted(false);
                  setScreenshot(null);
                  setPreviewUrl(null);
                }}
              >
                Submit Another Payment
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ──────────────────────────────── Main Page ────────────────────────────────── */

export default function Profile() {
  const [activeTab, setActiveTab] = useState<
    "overview" | "courses" | "premium"
  >("overview");
  const [payModalCourse, setPayModalCourse] = useState<Course | null>(null);
  const [trialUnlocked, setTrialUnlocked] = useState(false);

  const handleFreeTrial = () => {
    setTrialUnlocked(true);
    toast.success(
      "🎉 Free trial unlocked! Army GD Complete Batch is now active for 7 days.",
    );
  };

  const TABS: { id: typeof activeTab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "courses", label: "My Courses" },
    { id: "premium", label: "Premium" },
  ];

  return (
    <Layout>
      {/* ── Profile Header ── */}
      <div className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 py-5">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div
              className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shrink-0 ring-4 ring-primary/20 shadow-md"
              aria-label="User avatar"
            >
              <span className="text-primary-foreground font-display font-bold text-xl">
                LDA
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <h1 className="font-display font-bold text-xl text-foreground leading-tight">
                Demo Student
              </h1>
              <p className="text-sm text-muted-foreground">@demo123</p>
              <div className="flex flex-wrap items-center gap-2 mt-1.5">
                <Badge className="bg-primary/10 text-primary border border-primary/20 text-[10px] px-2">
                  Free Plan
                </Badge>
                <Badge className="bg-accent/20 text-accent-foreground border border-accent/30 text-[10px] px-2">
                  Defence Aspirant
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats Row ── */}
      <div
        className="bg-primary/5 border-b border-border"
        data-ocid="profile-stats"
      >
        <div className="max-w-3xl mx-auto px-4 py-3">
          <div className="grid grid-cols-4 gap-2">
            {STATS.map(({ label, value, icon: Icon, color }) => (
              <div
                key={label}
                className="flex flex-col items-center text-center py-1"
              >
                <Icon className={`w-4 h-4 mb-1 ${color}`} />
                <p
                  className={`font-display font-bold text-lg leading-tight ${color}`}
                >
                  {value}
                </p>
                <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Tab Bar ── */}
      <div className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4">
          <div className="flex gap-0" role="tablist">
            {TABS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={activeTab === id}
                onClick={() => setActiveTab(id)}
                className={`flex-1 py-3 text-sm font-semibold border-b-2 transition-smooth text-center ${
                  activeTab === id
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
                data-ocid={`profile-tab-${id}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Tab Content ── */}
      <div className="max-w-3xl mx-auto px-4 py-4 pb-24">
        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-4">
            {/* Free Trial Banner */}
            <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Gift className="w-4 h-4 text-primary" />
                  <span className="font-display font-bold text-sm text-foreground">
                    Free Trial Available
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Try 1 course free for 7 days — no payment needed
                </p>
              </div>
              {!trialUnlocked ? (
                <Button
                  type="button"
                  size="sm"
                  className="btn-primary h-9 text-xs font-bold whitespace-nowrap shrink-0"
                  onClick={handleFreeTrial}
                  data-ocid="free-trial-btn"
                >
                  Unlock Free Trial
                </Button>
              ) : (
                <div className="flex items-center gap-1.5 text-green-600 text-xs font-semibold">
                  <CheckCircle className="w-4 h-4" />
                  Trial Active!
                </div>
              )}
            </div>

            {/* Notifications */}
            <div className="card-base p-4 space-y-1">
              <h2 className="font-semibold text-foreground flex items-center gap-2 mb-3">
                <Bell className="w-4 h-4 text-primary" />
                Notifications
                <span className="ml-auto text-[10px] bg-destructive text-destructive-foreground rounded-full px-2 py-0.5 font-bold">
                  {NOTIFICATIONS.length}
                </span>
              </h2>
              {NOTIFICATIONS.map((n) => (
                <div
                  key={n.text}
                  className="flex items-start gap-3 py-2.5 border-b border-border last:border-0"
                >
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 mt-1.5 ${n.dot}`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground leading-snug">
                      {n.text}
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      {n.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick links */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "My Test Results", icon: Target, href: "/results" },
                { label: "Download Notes", icon: BookOpen, href: "/notes" },
              ].map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  className="card-base p-3.5 flex items-center gap-3 hover:border-primary/40"
                >
                  <Icon className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-sm font-semibold text-foreground">
                    {label}
                  </span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground ml-auto" />
                </a>
              ))}
            </div>

            {/* WhatsApp Support */}
            <div
              className="rounded-xl border border-border bg-card p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4"
              data-ocid="whatsapp-support-card"
            >
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                style={{ background: "#25D366" }}
              >
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-sm text-foreground leading-tight">
                  Doubt Support on WhatsApp
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Ask faculty doubts, payment help &amp; course queries
                </p>
                <p className="text-xs font-semibold text-foreground mt-1">
                  +91 {WHATSAPP_NUMBER}
                </p>
              </div>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-white transition-smooth hover:opacity-90 shrink-0"
                style={{ background: "#25D366" }}
                data-ocid="overview-whatsapp-btn"
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
                Chat Now
              </a>
            </div>
          </div>
        )}

        {/* MY COURSES */}
        {activeTab === "courses" && (
          <div className="space-y-3" data-ocid="profile-courses">
            <h2 className="font-semibold text-foreground flex items-center gap-2 mb-1">
              <BookOpen className="w-4 h-4 text-primary" />
              Enrolled Courses
              <span className="ml-auto text-xs text-muted-foreground">
                3 courses
              </span>
            </h2>

            {ENROLLED_COURSES.map((course, idx) => {
              const progress = [35, 60, 18][idx];
              return (
                <div key={course.id} className="card-base p-3.5 flex gap-3">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-20 h-14 rounded-md object-cover shrink-0 bg-muted"
                    loading="lazy"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-sm text-foreground line-clamp-2 leading-snug">
                        {course.title}
                      </p>
                      <Badge className="text-[9px] bg-primary/10 text-primary border-primary/20 shrink-0">
                        {course.subCategory}
                      </Badge>
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      {course.instructor}
                    </p>
                    <div className="mt-2">
                      <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
                        <span>Progress</span>
                        <span>{progress}% complete</span>
                      </div>
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      className="btn-primary h-7 text-[11px] mt-2"
                      data-ocid={`continue-course-${course.id}`}
                    >
                      Continue
                      <ChevronRight className="w-3 h-3 ml-0.5" />
                    </Button>
                  </div>
                </div>
              );
            })}

            {/* Unlock more */}
            <div className="card-base border-dashed p-4 text-center space-y-2">
              <Crown className="w-6 h-6 mx-auto text-accent" />
              <p className="text-sm font-semibold text-foreground">
                Want more courses?
              </p>
              <p className="text-xs text-muted-foreground">
                Unlock premium courses via UPI payment
              </p>
              <Button
                type="button"
                size="sm"
                className="btn-primary h-8 text-xs"
                onClick={() => setActiveTab("premium")}
                data-ocid="go-premium-cta"
              >
                View Premium Courses
              </Button>
            </div>
          </div>
        )}

        {/* PREMIUM */}
        {activeTab === "premium" && (
          <div className="space-y-4" data-ocid="profile-premium">
            {/* Heading */}
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-accent" />
              <h2 className="font-display font-bold text-lg text-foreground">
                Unlock Premium Courses
              </h2>
            </div>
            <p className="text-sm text-muted-foreground -mt-2">
              Pay via UPI and get instant access to India's top defence exam
              preparation content.
            </p>

            {/* Premium course cards */}
            <div className="space-y-3">
              {PREMIUM_COURSES.map((course) => {
                const tier = PRICE_LABEL[course.price] ?? "Premium";
                return (
                  <div
                    key={course.id}
                    className="card-base p-3.5 flex gap-3 items-start"
                    data-ocid={`premium-course-${course.id}`}
                  >
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-20 h-14 rounded-md object-cover shrink-0 bg-muted"
                      loading="lazy"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1 mb-1">
                        <p className="font-semibold text-sm text-foreground line-clamp-2 leading-snug">
                          {course.title}
                        </p>
                        <span className="badge-premium shrink-0">{tier}</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        {course.instructor}
                      </p>
                      <div className="flex items-center justify-between mt-2 gap-2">
                        <div>
                          <span className="font-display font-bold text-destructive text-base">
                            ₹{course.price}
                          </span>
                          {course.originalPrice && (
                            <span className="text-[11px] text-muted-foreground line-through ml-1">
                              ₹{course.originalPrice}
                            </span>
                          )}
                        </div>
                        <Button
                          type="button"
                          size="sm"
                          className="btn-primary h-8 text-xs font-bold px-3 shrink-0"
                          onClick={() => setPayModalCourse(course)}
                          data-ocid={`pay-upi-btn-${course.id}`}
                        >
                          Pay via UPI
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Free Trial */}
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 text-center space-y-2">
              <Gift className="w-8 h-8 mx-auto text-primary" />
              <p className="font-display font-bold text-base text-foreground">
                Not sure? Try Free First
              </p>
              <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                Get 7-day free access to Army GD Complete Batch — no payment
                required
              </p>
              {!trialUnlocked ? (
                <Button
                  type="button"
                  className="btn-primary h-10 text-sm font-bold"
                  onClick={handleFreeTrial}
                  data-ocid="free-trial-premium-btn"
                >
                  Try 1 Course Free for 7 Days
                </Button>
              ) : (
                <div className="inline-flex items-center gap-2 text-green-600 font-semibold text-sm bg-green-50 px-4 py-2 rounded-lg border border-green-200">
                  <CheckCircle className="w-4 h-4" />
                  Free trial is active!
                </div>
              )}
            </div>

            {/* Payment note */}
            <div className="bg-muted/40 rounded-lg p-3 text-center">
              <p className="text-[11px] text-muted-foreground">
                After payment, upload screenshot for verification. Course
                unlocked within{" "}
                <span className="font-semibold text-foreground">24 hours</span>.
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                For instant unlock contact admin on WhatsApp or call.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* UPI Modal */}
      {payModalCourse && (
        <UPIModal
          course={payModalCourse}
          onClose={() => setPayModalCourse(null)}
        />
      )}
    </Layout>
  );
}
