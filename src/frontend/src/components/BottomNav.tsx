import { Link, useRouterState } from "@tanstack/react-router";
import {
  BookOpen,
  ClipboardCheck,
  Home,
  LayoutDashboard,
  User,
} from "lucide-react";

const NAV_ITEMS = [
  { to: "/", label: "Home", icon: Home },
  { to: "/courses", label: "Courses", icon: BookOpen },
  { to: "/mock-test", label: "Mock Test", icon: ClipboardCheck },
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export default function BottomNav() {
  const router = useRouterState();
  const currentPath = router.location.pathname;

  const isActive = (to: string) =>
    to === "/" ? currentPath === "/" : currentPath.startsWith(to);

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-border bg-card safe-area-inset-bottom"
      aria-label="Bottom navigation"
      data-ocid="bottom-nav"
    >
      <div className="flex items-stretch h-16">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
          const active = isActive(to);
          return (
            <Link
              key={to}
              to={to}
              className="flex-1 flex flex-col items-center justify-center gap-0.5 transition-smooth"
              data-ocid={`bottom-nav-${label.toLowerCase()}`}
            >
              <div
                className={`p-1.5 rounded-lg transition-smooth ${
                  active ? "bg-primary/10" : ""
                }`}
              >
                <Icon
                  className={`w-5 h-5 transition-smooth ${
                    active ? "text-primary" : "text-muted-foreground"
                  }`}
                />
              </div>
              <span
                className={`text-[10px] font-medium transition-smooth ${
                  active
                    ? "text-primary font-semibold"
                    : "text-muted-foreground"
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
