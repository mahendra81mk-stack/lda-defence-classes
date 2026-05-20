import { WHATSAPP_LINK, WHATSAPP_NUMBER } from "@/data/mock";
import { Link } from "@tanstack/react-router";
import { Instagram, MessageCircle, Send, Youtube } from "lucide-react";
import type { ReactNode } from "react";
import BottomNav from "./BottomNav";
import Header from "./Header";

interface LayoutProps {
  children: ReactNode;
  /** Remove bottom padding for pages that manage their own spacing (e.g. exam page) */
  noPadding?: boolean;
  /** Hide the main header (used in full-screen exam mode) */
  hideHeader?: boolean;
}

const currentYear = new Date().getFullYear();
const hostname = typeof window !== "undefined" ? window.location.hostname : "";
const utmUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "All Courses", to: "/courses" },
  { label: "Free Courses", to: "/free-courses" },
  { label: "Mock Test", to: "/mock-test" },
  { label: "Test Series", to: "/tests" },
  { label: "Video Classes", to: "/videos" },
  { label: "Notes & Ebooks", to: "/notes" },
  { label: "Sample Papers", to: "/sample-papers" },
  { label: "📚 Ebooks", to: "/ebooks" },
  { label: "Current Affairs", to: "/affairs" },
];

const RESOURCES = [
  { label: "AI Doubt Solver", to: "/doubt-solver" },
  { label: "Flashcards", to: "/flashcards" },
  { label: "Study Planner", to: "/planner" },
  { label: "Results & Ranks", to: "/results" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Dashboard", to: "/dashboard" },
];

export default function Layout({
  children,
  noPadding = false,
  hideHeader = false,
}: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {!hideHeader && <Header />}

      <main className={`flex-1 ${noPadding ? "" : "pb-20 md:pb-0"}`}>
        {children}
      </main>

      {/* WhatsApp floating button */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50 w-13 h-13 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        style={{ background: "#25D366", width: "3.25rem", height: "3.25rem" }}
        aria-label="Chat on WhatsApp"
        data-ocid="whatsapp-float-btn"
      >
        <MessageCircle className="w-6 h-6 text-white fill-white" />
      </a>

      {!hideHeader && (
        <footer
          className="border-t border-border mt-auto pb-16 md:pb-0"
          style={{ background: "#1a1a1a" }}
          data-ocid="footer"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
              {/* Brand column */}
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/assets/images/lda-logo.png"
                    alt="LDA Defence Classes Logo"
                    className="h-8 w-auto shrink-0"
                  />
                  <div className="leading-tight">
                    <div className="font-display font-bold text-white text-sm">
                      LDA Defence
                    </div>
                    <div className="text-accent text-[10px] font-semibold tracking-widest uppercase">
                      Classes
                    </div>
                  </div>
                </div>
                <p className="text-xs text-white/50 leading-relaxed">
                  India ka sabse trusted Defence &amp; Government exam
                  preparation platform. Army GD, Air Force, Navy, NDA, SSC GD
                  aur 14+ exams.
                </p>
                <div className="flex items-center gap-1.5 text-xs text-white/50">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Live classes running now
                </div>
                {/* Social links */}
                <div className="flex items-center gap-3 pt-1">
                  <a
                    href="https://www.youtube.com/@ldabirsa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-red-600 transition-colors"
                    aria-label="YouTube"
                    data-ocid="footer-youtube-link"
                  >
                    <Youtube className="w-4 h-4 text-white/70" />
                  </a>
                  <a
                    href="https://t.me/+yBx8pzBGkDpmMzc1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-500 transition-colors"
                    aria-label="Telegram"
                    data-ocid="footer-telegram-link"
                  >
                    <Send className="w-4 h-4 text-white/70" />
                  </a>
                  <a
                    href="https://www.instagram.com/defence_academy_birsa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-600 transition-colors"
                    aria-label="Instagram"
                    data-ocid="footer-instagram-link"
                  >
                    <Instagram className="w-4 h-4 text-white/70" />
                  </a>
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-600 transition-colors"
                    aria-label="WhatsApp"
                    data-ocid="footer-whatsapp-icon"
                  >
                    <MessageCircle className="w-4 h-4 text-white/70" />
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-semibold text-sm text-white mb-4">
                  Quick Links
                </h4>
                <ul className="space-y-2">
                  {QUICK_LINKS.map(({ label, to }) => (
                    <li key={label}>
                      <Link
                        to={to}
                        className="text-xs text-white/50 hover:text-accent transition-colors"
                        data-ocid={`footer-link-${label
                          .toLowerCase()
                          .replace(/\s+/g, "-")
                          .replace(/[^a-z0-9-]/g, "")}`}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Resources */}
              <div>
                <h4 className="font-semibold text-sm text-white mb-4">
                  Resources
                </h4>
                <ul className="space-y-2">
                  {RESOURCES.map(({ label, to }) => (
                    <li key={label}>
                      <Link
                        to={to}
                        className="text-xs text-white/50 hover:text-accent transition-colors"
                        data-ocid={`footer-resource-${label
                          .toLowerCase()
                          .replace(/\s+/g, "-")
                          .replace(/[^a-z0-9-]/g, "")}`}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Support */}
              <div>
                <h4 className="font-semibold text-sm text-white mb-4">
                  Support
                </h4>
                <div className="space-y-4">
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-xs text-white transition-opacity hover:opacity-90 shadow-sm"
                    style={{ background: "#25D366" }}
                    data-ocid="footer-whatsapp-btn"
                    aria-label="Chat on WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    Chat on WhatsApp
                  </a>
                  <div className="space-y-1">
                    <p className="text-xs text-white/50">
                      +91 {WHATSAPP_NUMBER}
                    </p>
                    <p className="text-xs text-white/40 leading-relaxed">
                      Doubt support, payment help &amp; queries — fast reply on
                      WhatsApp.
                    </p>
                  </div>
                  <div className="space-y-1.5 text-xs text-white/40">
                    <p>📍 Madhya Pradesh, India</p>
                    <p>📧 ldadefenceclasses@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-white/30">
                © {currentYear} LDA Defence Classes. All rights reserved.
              </p>
              <p className="text-xs text-white/30">
                Built with love using{" "}
                <a
                  href={utmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white/60 transition-colors"
                >
                  caffeine.ai
                </a>
              </p>
            </div>
          </div>
        </footer>
      )}

      <BottomNav />
    </div>
  );
}
