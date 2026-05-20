import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/contexts/AuthContext";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  BookOpen,
  ChevronRight,
  CreditCard,
  Flame,
  HeadphonesIcon,
  LogOut,
  Menu,
  Search,
  Shield,
  Star,
  User,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const MOBILE_MENU_LINKS = [
  { to: "/", label: "Home", icon: BookOpen },
  { to: "/courses", label: "Courses", icon: BookOpen },
  { to: "/number-system", label: "📘 Study Chapters", icon: BookOpen },
  { to: "/mock-test", label: "📝 Mock Test", icon: Flame },
  { to: "/tests", label: "Tests", icon: Flame },
  { to: "/videos", label: "Live Classes", icon: BookOpen },
  { to: "/notes", label: "Notes", icon: BookOpen },
  { to: "/answer-class-notes", label: "📝 Answer Notes", icon: BookOpen },
  { to: "/dashboard", label: "Student Dashboard", icon: User },
];

const TEACHER_MENU_LINK = {
  to: "/teacher-dashboard",
  label: "🏠 Teacher Panel",
  icon: Star,
};

const MOBILE_ACCOUNT_LINKS = [
  { to: "/profile", label: "My Profile", icon: User },
  { to: "/profile", label: "Purchase History", icon: CreditCard },
  { to: "/contact", label: "Contact Support", icon: HeadphonesIcon },
];

function getUnreadCount(): number {
  try {
    const raw = localStorage.getItem("lda_notifications");
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    if (typeof parsed === "object" && !Array.isArray(parsed)) {
      return Object.values(parsed as Record<string, boolean>).filter(
        (v) => v === false,
      ).length;
    }
    return 0;
  } catch {
    return 0;
  }
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [unreadCount, setUnreadCount] = useState(getUnreadCount);
  const searchRef = useRef<HTMLInputElement>(null);
  const router = useRouterState();
  const currentPath = router.location.pathname;
  const navigate = useNavigate();
  const { isTeacher, principal, logout } = useAuth();

  useEffect(() => {
    setUnreadCount(getUnreadCount());
    const onStorage = (e: StorageEvent) => {
      if (e.key === "lda_notifications") setUnreadCount(getUnreadCount());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const isActive = (to: string) => {
    const path = to.split("?")[0];
    return path === "/" ? currentPath === "/" : currentPath.startsWith(path);
  };

  const badgeLabel =
    unreadCount === 0 ? null : unreadCount > 9 ? "9+" : String(unreadCount);

  async function handleLogout() {
    await logout();
    navigate({ to: "/" });
  }

  return (
    <header
      className="sticky top-0 z-50 border-b border-white/10 shadow-elevated bg-primary"
      data-ocid="header-nav"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 min-w-0">
          <img
            src="/assets/images/lda-logo.png"
            alt="LDA Defence Classes Logo"
            className="h-10 w-auto shrink-0"
          />
          <div className="hidden sm:block leading-tight">
            <div className="font-display font-bold text-white text-sm tracking-wide">
              LDA Defence
            </div>
            <div className="text-accent text-[10px] font-semibold tracking-widest uppercase">
              Classes
            </div>
          </div>
        </Link>

        {/* Teacher badge (when logged in as teacher) */}
        {isTeacher && principal && (
          <div className="hidden md:flex items-center gap-2 bg-accent/20 border border-accent/40 rounded-full px-3 py-1">
            <Star className="w-3 h-3 text-accent" />
            <span className="text-xs font-semibold text-accent">
              Teacher: Mahendra Sir
            </span>
          </div>
        )}

        {/* Right-side icons */}
        <div className="flex items-center gap-1 shrink-0 ml-auto">
          {/* Search */}
          {searchOpen ? (
            <div className="flex items-center gap-1 bg-white/10 rounded-lg px-2 py-1 border border-white/20">
              <Search className="w-4 h-4 text-white/60 shrink-0" />
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses, tests..."
                className="bg-transparent text-white placeholder:text-white/40 text-xs outline-none w-32 sm:w-48"
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setSearchOpen(false);
                    setSearchQuery("");
                  }
                }}
                data-ocid="header-search-input"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery("");
                }}
                className="text-white/60 hover:text-white"
                aria-label="Close search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-md transition-colors"
              aria-label="Search"
              data-ocid="header-search-toggle"
            >
              <Search className="w-4.5 h-4.5" />
            </button>
          )}

          {/* Bell */}
          <Link
            to="/notifications"
            className="relative p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-md transition-colors"
            aria-label={
              unreadCount > 0
                ? `${unreadCount} unread notifications`
                : "Notifications"
            }
            data-ocid="header-notifications"
          >
            <Bell className="w-4.5 h-4.5" />
            {badgeLabel && (
              <span className="absolute top-0.5 right-0.5 min-w-[1rem] h-4 rounded-full bg-red-500 text-white text-[8px] font-bold flex items-center justify-center px-0.5 leading-none shadow-sm">
                {badgeLabel}
              </span>
            )}
          </Link>

          {/* Teacher login/logout */}
          {isTeacher ? (
            <button
              type="button"
              onClick={handleLogout}
              className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-md transition-colors text-xs font-medium"
              aria-label="Logout"
              data-ocid="header-teacher-logout"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          ) : (
            <Link
              to="/teacher-login"
              className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 text-white/60 hover:text-white hover:bg-white/10 rounded-md transition-colors text-xs"
              aria-label="Teacher Login"
              data-ocid="header-teacher-login"
            >
              <Shield className="w-3.5 h-3.5" />
              Teacher Login
            </Link>
          )}

          {/* User icon */}
          <Link
            to="/profile"
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-md transition-colors"
            aria-label="My Profile"
            data-ocid="header-profile"
          >
            <User className="w-4.5 h-4.5" />
          </Link>

          {/* Hamburger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="p-2 text-white hover:bg-white/10 rounded-md transition-colors"
                aria-label="Open menu"
                data-ocid="header-menu-toggle"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-72 p-0 border-l border-border"
            >
              <div className="flex flex-col h-full">
                {/* Sheet header */}
                <div className="px-4 py-3.5 border-b border-white/10 flex items-center gap-2.5 bg-primary">
                  <img
                    src="/assets/images/lda-logo.png"
                    alt="LDA Defence Classes Logo"
                    className="h-8 w-auto shrink-0"
                  />
                  <span className="font-display font-bold text-white text-sm">
                    LDA Defence Classes
                  </span>
                </div>

                {/* Teacher status in mobile menu */}
                {isTeacher && (
                  <div className="px-4 py-2.5 bg-accent/10 border-b border-accent/20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Star className="w-3.5 h-3.5 text-accent" />
                      <span className="text-xs font-semibold text-accent">
                        Mahendra Sir (Teacher)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        handleLogout();
                      }}
                      className="text-[10px] text-muted-foreground hover:text-red-400 flex items-center gap-1"
                      data-ocid="mobile-teacher-logout"
                    >
                      <LogOut className="w-3 h-3" />
                      Logout
                    </button>
                  </div>
                )}

                {/* Nav links */}
                <nav
                  className="flex-1 py-3 overflow-y-auto bg-background"
                  aria-label="Mobile navigation"
                >
                  <div className="px-3 mb-2">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold px-2 mb-1">
                      Navigation
                    </p>
                    {MOBILE_MENU_LINKS.map((link) => {
                      const active = isActive(link.to);
                      const Icon = link.icon;
                      return (
                        <Link
                          key={link.label}
                          to={link.to}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors mb-0.5 ${
                            active
                              ? "bg-primary/10 text-primary font-semibold border-l-2 border-primary"
                              : "text-foreground hover:bg-muted"
                          }`}
                          data-ocid={`mobile-nav-${link.label
                            .toLowerCase()
                            .replace(/\s+/g, "-")
                            .replace(/[^a-z0-9-]/g, "")}`}
                        >
                          <Icon className="w-4 h-4 shrink-0 text-muted-foreground" />
                          <span className="flex-1">{link.label}</span>
                        </Link>
                      );
                    })}
                    {isTeacher && (
                      <Link
                        to={TEACHER_MENU_LINK.to}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors mb-0.5 ${
                          isActive(TEACHER_MENU_LINK.to)
                            ? "bg-accent/20 text-accent font-semibold border-l-2 border-accent"
                            : "text-accent hover:bg-accent/10"
                        }`}
                        data-ocid="mobile-nav-teacher-panel"
                      >
                        <TEACHER_MENU_LINK.icon className="w-4 h-4 shrink-0 text-accent" />
                        <span className="flex-1">
                          {TEACHER_MENU_LINK.label}
                        </span>
                      </Link>
                    )}
                  </div>

                  <div className="border-t border-border mx-3 my-3" />

                  <div className="px-3">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold px-2 mb-1">
                      Account
                    </p>
                    {MOBILE_ACCOUNT_LINKS.map((link) => {
                      const Icon = link.icon;
                      return (
                        <Link
                          key={link.label}
                          to={link.to}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-foreground hover:bg-muted transition-colors mb-0.5"
                          data-ocid={`mobile-nav-${link.label
                            .toLowerCase()
                            .replace(/\s+/g, "-")
                            .replace(/[^a-z0-9-]/g, "")}`}
                        >
                          <Icon className="w-4 h-4 shrink-0 text-muted-foreground" />
                          <span className="flex-1">{link.label}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
                        </Link>
                      );
                    })}

                    {!isTeacher && (
                      <Link
                        to="/teacher-login"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:bg-muted transition-colors mt-1"
                        data-ocid="mobile-nav-teacher-login"
                      >
                        <Shield className="w-4 h-4 shrink-0 text-muted-foreground" />
                        <span className="flex-1">Teacher Login</span>
                        <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
                      </Link>
                    )}
                  </div>
                </nav>

                {/* Sheet footer */}
                <div className="border-t border-border p-4 bg-muted/30">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-accent" />
                    <span className="text-xs text-muted-foreground">
                      SSC GD · Army GD · NDA · Air Force
                    </span>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
