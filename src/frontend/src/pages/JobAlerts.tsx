import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Bell,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  ExternalLink,
  GraduationCap,
  IndianRupee,
  Users,
} from "lucide-react";
import { useState } from "react";

type UrgencyType = "closing" | "new" | "active";

type Job = {
  id: number;
  category: string;
  title: string;
  org: string;
  posts: string;
  lastDate: string;
  examDate?: string;
  salary: string;
  education: string;
  age: string;
  urgency: UrgencyType;
  applyLink?: string;
};

const CATEGORY_TABS = [
  "All",
  "Army/Navy/Air Force",
  "NDA/CDS",
  "Paramilitary",
  "Police & SI",
  "SSC Exams",
  "Railway & RPF",
  "Forest Guard",
];

const STATUS_LABELS: Record<UrgencyType, { label: string; cls: string }> = {
  closing: {
    label: "🔴 Closing Soon",
    cls: "bg-red-100 text-red-700 border border-red-200",
  },
  new: {
    label: "🟢 New",
    cls: "bg-green-100 text-green-700 border border-green-200",
  },
  active: {
    label: "📋 Active",
    cls: "bg-blue-100 text-blue-700 border border-blue-200",
  },
};

const TODAY = new Date();
const LAST_UPDATED = TODAY.toLocaleDateString("en-IN", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

const JOBS: Job[] = [
  {
    id: 1,
    category: "Army/Navy/Air Force",
    title: "Indian Army Agniveer 2025 Rally",
    org: "Indian Army",
    posts: "17,000+",
    lastDate: "30 April 2025",
    examDate: "June 2025",
    salary: "₹21,700 – ₹69,100/month",
    education: "10th Pass",
    age: "17.5 – 23 years",
    urgency: "closing",
  },
  {
    id: 2,
    category: "SSC Exams",
    title: "SSC GD Constable 2025 Recruitment",
    org: "Staff Selection Commission (SSC)",
    posts: "46,617",
    lastDate: "20 June 2025",
    examDate: "Sep–Oct 2025",
    salary: "₹21,700 – ₹69,100/month",
    education: "10th Pass",
    age: "18 – 23 years",
    urgency: "active",
  },
  {
    id: 3,
    category: "Army/Navy/Air Force",
    title: "Air Force Agniveer 2025 (X & Y Group)",
    org: "Indian Air Force",
    posts: "3,500+",
    lastDate: "15 May 2025",
    examDate: "July 2025",
    salary: "₹30,000 – ₹40,000/month",
    education: "12th Pass",
    age: "17.5 – 21 years",
    urgency: "new",
  },
  {
    id: 4,
    category: "Army/Navy/Air Force",
    title: "Navy Agniveer MR 2025 Recruitment",
    org: "Indian Navy",
    posts: "2,800",
    lastDate: "10 May 2025",
    examDate: "July 2025",
    salary: "₹30,000 – ₹40,000/month",
    education: "10th Pass",
    age: "17.5 – 21 years",
    urgency: "active",
  },
  {
    id: 5,
    category: "Paramilitary",
    title: "BSF Constable GD 2025",
    org: "Border Security Force (BSF)",
    posts: "12,000+",
    lastDate: "25 May 2025",
    examDate: "Aug 2025",
    salary: "₹21,700 – ₹69,100/month",
    education: "10th Pass",
    age: "18 – 23 years",
    urgency: "active",
  },
  {
    id: 6,
    category: "Paramilitary",
    title: "CRPF Constable GD 2025",
    org: "Central Reserve Police Force (CRPF)",
    posts: "9,212",
    lastDate: "1 June 2025",
    examDate: "Sep 2025",
    salary: "₹21,700 – ₹69,100/month",
    education: "10th Pass",
    age: "18 – 23 years",
    urgency: "active",
  },
  {
    id: 7,
    category: "Paramilitary",
    title: "CISF Constable Tradesmen 2025",
    org: "Central Industrial Security Force (CISF)",
    posts: "1,130",
    lastDate: "5 June 2025",
    salary: "₹21,700 – ₹69,100/month",
    education: "10th Pass",
    age: "18 – 23 years",
    urgency: "active",
  },
  {
    id: 8,
    category: "Paramilitary",
    title: "ITBP Constable GD 2025",
    org: "Indo-Tibetan Border Police (ITBP)",
    posts: "2,358",
    lastDate: "12 May 2025",
    salary: "₹21,700 – ₹69,100/month",
    education: "10th Pass",
    age: "18 – 23 years",
    urgency: "new",
  },
  {
    id: 9,
    category: "Police & SI",
    title: "MP Police Constable 2025",
    org: "Madhya Pradesh Police",
    posts: "7,090",
    lastDate: "10 June 2025",
    examDate: "Aug 2025",
    salary: "₹19,500 – ₹62,000/month",
    education: "12th Pass",
    age: "18 – 33 years",
    urgency: "active",
  },
  {
    id: 10,
    category: "Police & SI",
    title: "MP Sub Inspector (SI) 2025",
    org: "Madhya Pradesh Police",
    posts: "1,500",
    lastDate: "20 June 2025",
    salary: "₹35,400 – ₹1,12,400/month",
    education: "Graduate",
    age: "21 – 30 years",
    urgency: "new",
  },
  {
    id: 11,
    category: "Railway & RPF",
    title: "RPF Constable 2025",
    org: "Railway Protection Force (RPF)",
    posts: "4,208",
    lastDate: "7 May 2025",
    examDate: "July 2025",
    salary: "₹21,700 – ₹69,100/month",
    education: "10th Pass",
    age: "18 – 28 years",
    urgency: "closing",
  },
  {
    id: 12,
    category: "Forest Guard",
    title: "MP Forest Guard 2025",
    org: "MP Forest Department",
    posts: "1,500+",
    lastDate: "30 April 2025",
    salary: "₹19,500 – ₹62,000/month",
    education: "12th Pass",
    age: "18 – 25 years",
    urgency: "closing",
  },
  {
    id: 13,
    category: "NDA/CDS",
    title: "NDA 2025 (I) Written Exam",
    org: "UPSC — Union Public Service Commission",
    posts: "406",
    lastDate: "28 April 2025",
    examDate: "14 Sep 2025",
    salary: "₹56,100+/month",
    education: "12th Pass (PCM for Army/Navy/AF)",
    age: "16.5 – 19.5 years",
    urgency: "closing",
  },
  {
    id: 14,
    category: "NDA/CDS",
    title: "CDS 2025 (I) Recruitment",
    org: "UPSC — Union Public Service Commission",
    posts: "457",
    lastDate: "5 May 2025",
    examDate: "Nov 2025",
    salary: "₹56,100+/month",
    education: "Graduate",
    age: "20 – 25 years",
    urgency: "active",
  },
  {
    id: 15,
    category: "SSC Exams",
    title: "SSC CHSL 2025 (10+2 Level)",
    org: "Staff Selection Commission (SSC)",
    posts: "3,712",
    lastDate: "18 June 2025",
    examDate: "Oct 2025",
    salary: "₹18,000 – ₹56,900/month",
    education: "12th Pass",
    age: "18 – 27 years",
    urgency: "new",
  },
];

type UrgencyFilter = "All" | "closing" | "new";

export default function JobAlertsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [urgencyFilter, setUrgencyFilter] = useState<UrgencyFilter>("All");

  const filtered = JOBS.filter((j) => {
    const catMatch = activeCategory === "All" || j.category === activeCategory;
    const urgMatch = urgencyFilter === "All" || j.urgency === urgencyFilter;
    return catMatch && urgMatch;
  });

  return (
    <Layout>
      {/* Hero */}
      <div className="py-8 px-4 bg-primary" data-ocid="jobs-hero">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <Bell className="w-5 h-5 text-accent" />
            <h1 className="font-display font-bold text-primary-foreground text-xl md:text-2xl">
              Job Alerts &amp; Notifications
            </h1>
            <Badge className="bg-red-600 text-white border-0 text-[10px] px-1.5">
              LIVE
            </Badge>
          </div>
          <p className="text-primary-foreground/60 text-sm mb-1">
            Latest Sarkari Naukri — सभी Defence &amp; Government exams की latest
            updates
          </p>
          <p className="text-primary-foreground/40 text-xs">
            Last updated: {LAST_UPDATED}
          </p>
        </div>
      </div>

      {/* Sticky category tabs */}
      <div className="bg-muted/30 border-b border-border sticky top-0 z-10">
        <div
          className="max-w-7xl mx-auto px-4 overflow-x-auto"
          data-ocid="jobs-category-filters"
        >
          <div className="flex items-center gap-1 py-2 min-w-max">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveCategory(tab)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeCategory === tab
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
                data-ocid={`jobs-cat-tab-${tab.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Urgency filter + count */}
        <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground font-medium">
              Filter:
            </span>
            {(["All", "closing", "new"] as UrgencyFilter[]).map((f) => {
              const labels: Record<UrgencyFilter, string> = {
                All: "All",
                closing: "🔴 Closing Soon",
                new: "🟢 New",
              };
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setUrgencyFilter(f)}
                  className={`px-3 py-1 rounded-md text-xs font-medium border transition-colors ${
                    urgencyFilter === f
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                  data-ocid={`jobs-urgency-${f}`}
                >
                  {labels[f]}
                </button>
              );
            })}
          </div>
          <span className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">
              {filtered.length}
            </span>{" "}
            vacancies found
          </span>
        </div>

        {/* Job cards */}
        {filtered.length === 0 ? (
          <div className="text-center py-20" data-ocid="jobs-empty-state">
            <Briefcase className="w-14 h-14 text-muted-foreground mx-auto mb-3 opacity-30" />
            <p className="text-muted-foreground text-sm">
              कोई vacancy नहीं मिली।
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((job, i) => {
              const urgency = STATUS_LABELS[job.urgency];
              return (
                <Card
                  key={job.id}
                  className="bg-card border border-border hover:shadow-lg transition-all overflow-hidden"
                  data-ocid={`jobs.item.${i + 1}`}
                >
                  {/* Urgency top strip */}
                  <div
                    className={`px-4 py-1.5 flex items-center justify-between ${
                      job.urgency === "closing"
                        ? "bg-red-50 border-b border-red-100"
                        : job.urgency === "new"
                          ? "bg-green-50 border-b border-green-100"
                          : "bg-blue-50 border-b border-blue-100"
                    }`}
                  >
                    <span
                      className={`text-[11px] font-bold ${urgency.cls} px-2 py-0.5 rounded-full`}
                    >
                      {urgency.label}
                    </span>
                    <Building2 className="w-4 h-4 text-muted-foreground opacity-50" />
                  </div>

                  <div className="p-4">
                    {/* Title + org */}
                    <h3 className="font-semibold text-sm text-card-foreground line-clamp-2 leading-snug mb-1">
                      {job.title}
                    </h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-1.5 mb-3">
                      <Briefcase className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{job.org}</span>
                    </p>

                    {/* Key info row */}
                    <div className="grid grid-cols-2 gap-1.5 mb-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 shrink-0 text-primary" />
                        <span>
                          Posts:{" "}
                          <strong className="text-foreground">
                            {job.posts}
                          </strong>
                        </span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5 shrink-0 text-primary" />
                        <span className="truncate">{job.education}</span>
                      </span>
                      <span className="flex items-center gap-1.5 col-span-2">
                        <Calendar className="w-3.5 h-3.5 shrink-0 text-red-500" />
                        <span>
                          Last Date:{" "}
                          <strong className="text-red-600">
                            {job.lastDate}
                          </strong>
                        </span>
                      </span>
                      {job.examDate && (
                        <span className="flex items-center gap-1.5 col-span-2">
                          <BookOpen className="w-3.5 h-3.5 shrink-0 text-primary" />
                          <span>
                            Exam:{" "}
                            <strong className="text-foreground">
                              {job.examDate}
                            </strong>
                          </span>
                        </span>
                      )}
                    </div>

                    {/* Salary */}
                    <div className="flex items-center gap-1.5 bg-accent/10 rounded-lg px-3 py-2 mb-4">
                      <IndianRupee className="w-3.5 h-3.5 text-accent shrink-0" />
                      <div>
                        <p className="text-[10px] text-muted-foreground leading-none">
                          Salary
                        </p>
                        <p className="text-xs font-semibold text-accent">
                          {job.salary}
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 h-8 text-xs"
                        data-ocid={`jobs-view-details-btn.${i + 1}`}
                      >
                        View Details
                      </Button>
                      <Button
                        size="sm"
                        className="flex-1 h-8 text-xs bg-accent hover:bg-accent/90 text-accent-foreground gap-1"
                        data-ocid={`jobs-apply-btn.${i + 1}`}
                      >
                        Apply Now
                        <ExternalLink className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}
