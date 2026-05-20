import { Button } from "@/components/ui/button";
import type { Course } from "@/types";
import { Link } from "@tanstack/react-router";
import { Star, Users } from "lucide-react";

interface CourseCardProps {
  course: Course;
  compact?: boolean;
  onViewDetails?: (courseId: string) => void;
}

// Map category → gradient for thumbnail fallback
const THUMB_GRADIENTS: Record<string, string> = {
  defence:
    "linear-gradient(135deg, oklch(0.18 0.07 139) 0%, oklch(0.24 0.1 139) 100%)",
  ssc: "linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%)",
  railway: "linear-gradient(135deg, #7c2d12 0%, #ea580c 100%)",
  police: "linear-gradient(135deg, #3b0764 0%, #7c3aed 100%)",
  subject: "linear-gradient(135deg, #134e4a 0%, #0d9488 100%)",
};

export function CourseCard({ course, compact = false }: CourseCardProps) {
  const discountPercent =
    course.discountPercent ??
    (course.originalPrice && course.price && !course.isFree
      ? Math.round(
          ((course.originalPrice - course.price) / course.originalPrice) * 100,
        )
      : null);

  const thumbGradient =
    THUMB_GRADIENTS[course.category] ?? THUMB_GRADIENTS.defence;

  return (
    <div
      className="bg-card rounded-2xl border border-border overflow-hidden flex flex-col group shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
      data-ocid={`course-card-${course.id}`}
    >
      {/* ── Thumbnail ── */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "16/8" }}>
        {course.thumbnail ? (
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
            loading="lazy"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: thumbGradient }}
          >
            <span className="text-3xl opacity-50">🎖</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

        {/* Badge: FREE (top-right) or discount % (top-right) */}
        {course.isFree ? (
          <span className="absolute top-2 right-2 bg-green-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm">
            FREE
          </span>
        ) : discountPercent ? (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm">
            {discountPercent}% OFF
          </span>
        ) : null}

        {/* Sub-category pill bottom-left */}
        <span className="absolute bottom-2 left-2 text-[10px] font-semibold bg-black/60 text-white px-2 py-0.5 rounded-full backdrop-blur-sm">
          {course.subCategory}
        </span>
      </div>

      {/* ── Body ── */}
      <div className="flex flex-col flex-1 p-3 gap-2">
        {/* Title */}
        <h3 className="font-display font-bold text-sm text-card-foreground line-clamp-2 leading-snug">
          {course.title}
        </h3>

        {/* Subtitle */}
        {!compact && course.subtitle && (
          <p className="text-[11px] text-muted-foreground line-clamp-1 -mt-1">
            {course.subtitle}
          </p>
        )}

        {/* Stats row */}
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
          <span className="flex items-center gap-0.5">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            {course.rating ?? "4.8"}
          </span>
          <span className="flex items-center gap-0.5">
            <Users className="w-3 h-3" />
            {course.enrolledCount >= 1000
              ? `${(course.enrolledCount / 1000).toFixed(1)}k`
              : course.enrolledCount}
          </span>
        </div>

        {/* Teacher row */}
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-[9px] font-black text-white shadow-sm"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.28 0.1 139), oklch(0.38 0.14 139))",
            }}
            aria-label="Mahendra Sir"
          >
            MR
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-amber-600 leading-none">
              Mahendra Sir
            </p>
            <p className="text-[9px] text-muted-foreground leading-none mt-0.5">
              Ex-Retired Army Officer | No. 1 Defence Teacher
            </p>
          </div>
        </div>

        {/* Price row */}
        <div className="flex items-center justify-between gap-2 mt-auto pt-1 border-t border-border">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            {course.isFree ? (
              <span className="font-black text-green-600 text-sm">FREE</span>
            ) : (
              <>
                <span
                  className="font-display font-black text-base leading-none"
                  style={{ color: "oklch(0.74 0.16 66)" }}
                >
                  ₹{course.price}
                </span>
                {course.originalPrice && (
                  <span className="text-[11px] text-muted-foreground line-through">
                    ₹{course.originalPrice}
                  </span>
                )}
                {discountPercent && (
                  <span className="text-[10px] font-bold text-red-500 bg-red-50 px-1.5 py-0.5 rounded-full leading-none">
                    {discountPercent}% OFF
                  </span>
                )}
              </>
            )}
          </div>
        </div>

        {/* View Details CTA */}
        <Link
          to="/courses/$courseId"
          params={{ courseId: course.id }}
          data-ocid={`view-details-btn-${course.id}`}
        >
          <Button
            size="sm"
            className="w-full h-9 text-xs font-bold rounded-xl transition-all duration-200 hover:scale-[1.02]"
            style={{
              background: "oklch(0.74 0.16 66)",
              color: "#000",
              border: "none",
            }}
          >
            View Details
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default CourseCard;
