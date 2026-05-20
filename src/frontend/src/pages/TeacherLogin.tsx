import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Loader2,
  LogIn,
  Shield,
  ShieldCheck,
  Star,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function TeacherLogin() {
  const { isTeacher, isLoading, principal, login } = useAuth();
  const navigate = useNavigate();
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  // Redirect after successful teacher login
  useEffect(() => {
    if (!isLoading && isTeacher) {
      setShowSuccess(true);
      const t = setTimeout(() => navigate({ to: "/teacher-dashboard" }), 1200);
      return () => clearTimeout(t);
    }
  }, [isTeacher, isLoading, navigate]);

  async function handleLogin() {
    setError(null);
    setIsLoggingIn(true);
    try {
      await login();
    } catch {
      setError("Login failed. Dobara try karein.");
    } finally {
      setIsLoggingIn(false);
    }
  }

  const principalShort = principal
    ? `${principal.toString().slice(0, 10)}...`
    : null;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 text-accent animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
      {/* Back button */}
      <div className="w-full max-w-sm mb-3">
        <a
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          data-ocid="teacher_login.back_home_button"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Wapas Home
        </a>
      </div>

      {/* Success toast */}
      {showSuccess && (
        <div
          className="w-full max-w-sm mb-3 flex items-center gap-2 bg-emerald-900/30 border border-emerald-700/40 rounded-xl px-4 py-3"
          data-ocid="teacher_login.success_state"
        >
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
          <div>
            <p className="text-xs font-semibold text-emerald-400">
              Login successful! Dashboard khul raha hai...
            </p>
            {principalShort && (
              <p className="text-[10px] text-muted-foreground mt-0.5">
                Principal: <span className="font-mono">{principalShort}</span>
              </p>
            )}
          </div>
        </div>
      )}

      {/* Card */}
      <div className="w-full max-w-sm bg-card border border-border rounded-2xl shadow-lg overflow-hidden">
        {/* Header stripe */}
        <div className="bg-primary px-6 py-5 text-center">
          <div className="flex items-center justify-center gap-2.5 mb-3">
            <img
              src="/assets/images/lda-logo.png"
              alt="LDA Defence Classes"
              className="h-10 w-auto shrink-0"
            />
            <div className="text-left leading-tight">
              <p className="font-display font-bold text-white text-sm tracking-wide">
                LDA Defence
              </p>
              <p className="text-accent text-[10px] font-semibold tracking-widest uppercase">
                Classes
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 mb-1">
            <Shield className="w-4 h-4 text-accent" />
            <h1 className="text-white font-bold text-lg">Teacher Portal</h1>
          </div>
          <p className="text-white/60 text-xs">
            Sirf Mahendra Sir ke liye — secure upload access
          </p>
        </div>

        {/* Body */}
        <div className="px-6 py-6 space-y-5">
          {/* Mahendra Sir profile */}
          <div className="flex items-center gap-3 bg-muted/60 rounded-xl p-4 border border-border">
            <div className="w-12 h-12 rounded-full bg-accent/20 border-2 border-accent/40 flex items-center justify-center shrink-0">
              <Star className="w-6 h-6 text-accent" />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-sm text-foreground">Mahendra Sir</p>
              <p className="text-[11px] text-accent font-semibold">
                Ex-Retired Army Officer
              </p>
              <p className="text-[10px] text-muted-foreground">
                No. 1 Defence Teacher
              </p>
            </div>
          </div>

          {/* Info */}
          <div className="bg-amber-900/20 border border-amber-700/40 rounded-lg px-4 py-3 flex gap-2 items-start">
            <Shield className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-300 leading-relaxed">
              Internet Identity se login karein. Sirf registered teacher
              principal ko upload access milta hai.
            </p>
          </div>

          {/* Not authorized message */}
          {principal && !isTeacher && !showSuccess && (
            <div
              className="bg-red-900/20 border border-red-700/40 rounded-lg px-4 py-3"
              data-ocid="teacher_login.not_authorized_state"
            >
              <p className="text-xs text-red-400 font-semibold">
                ⚠️ Access Denied
              </p>
              <p className="text-[11px] text-muted-foreground mt-1">
                Aap registered teacher nahi hain. Sirf Mahendra Sir upload kar
                sakte hain.
              </p>
              {principalShort && (
                <p className="text-[10px] text-muted-foreground/70 mt-1 font-mono">
                  Principal: {principalShort}
                </p>
              )}
            </div>
          )}

          {error && (
            <p
              className="text-xs text-red-400 bg-red-900/20 rounded-lg px-3 py-2 border border-red-800/40"
              data-ocid="teacher_login.error_state"
            >
              ⚠️ {error}
            </p>
          )}

          <Button
            onClick={handleLogin}
            disabled={isLoggingIn}
            className="w-full h-11 font-bold text-sm bg-accent hover:bg-accent/90 text-accent-foreground"
            data-ocid="teacher_login.login_button"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Connecting...
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4 mr-2" />
                Login with Internet Identity
              </>
            )}
          </Button>

          <p className="text-[10px] text-muted-foreground text-center">
            Internet Identity — powered by Internet Computer (ICP)
          </p>
        </div>
      </div>

      <p className="mt-6 text-xs text-muted-foreground">
        Student hain?{" "}
        <a href="/" className="text-accent hover:underline">
          Home par jao →
        </a>
      </p>
    </div>
  );
}
