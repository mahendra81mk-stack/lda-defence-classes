import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, Eye, FileText, Filter, Search } from "lucide-react";
import { useState } from "react";

type Paper = {
  id: number;
  exam: string;
  year: string;
  title: string;
  shift?: string;
  topics: { name: string; count: number }[];
  size: string;
  downloads: string;
  language: string;
  color: string;
  bgColor: string;
};

const EXAM_TABS = [
  "All",
  "Army GD",
  "SSC GD",
  "Air Force",
  "Navy",
  "NDA",
  "BSF",
  "CRPF",
  "CISF",
  "ITBP",
  "Police",
  "Forest Guard",
  "RPF",
  "Coast Guard",
];

const YEARS = ["2024", "2023", "2022", "2021", "2020"];

const EXAM_COLORS: Record<string, { color: string; bg: string }> = {
  "Army GD": {
    color: "bg-green-700",
    bg: "bg-green-50 text-green-700 border-green-200",
  },
  "SSC GD": {
    color: "bg-blue-700",
    bg: "bg-blue-50 text-blue-700 border-blue-200",
  },
  "Air Force": {
    color: "bg-sky-700",
    bg: "bg-sky-50 text-sky-700 border-sky-200",
  },
  Navy: {
    color: "bg-indigo-700",
    bg: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  NDA: {
    color: "bg-purple-700",
    bg: "bg-purple-50 text-purple-700 border-purple-200",
  },
  BSF: {
    color: "bg-orange-700",
    bg: "bg-orange-50 text-orange-700 border-orange-200",
  },
  CRPF: {
    color: "bg-amber-700",
    bg: "bg-amber-50 text-amber-700 border-amber-200",
  },
  Police: { color: "bg-red-700", bg: "bg-red-50 text-red-700 border-red-200" },
  "Forest Guard": {
    color: "bg-teal-700",
    bg: "bg-teal-50 text-teal-700 border-teal-200",
  },
  RPF: { color: "bg-cyan-700", bg: "bg-cyan-50 text-cyan-700 border-cyan-200" },
  "Coast Guard": {
    color: "bg-violet-700",
    bg: "bg-violet-50 text-violet-700 border-violet-200",
  },
};

function examColors(exam: string) {
  return (
    EXAM_COLORS[exam] ?? {
      color: "bg-primary",
      bg: "bg-muted text-foreground border-border",
    }
  );
}

const PAPERS: Paper[] = [
  {
    id: 1,
    exam: "Army GD",
    year: "2024",
    title: "Army GD 2024 Question Paper",
    topics: [
      { name: "Maths", count: 25 },
      { name: "Reasoning", count: 25 },
      { name: "GK", count: 15 },
      { name: "Science", count: 10 },
      { name: "English", count: 5 },
    ],
    size: "2.3 MB",
    downloads: "14.1K",
    language: "Hinglish",
    color: "bg-green-700",
    bgColor: "bg-green-700",
  },
  {
    id: 2,
    exam: "Army GD",
    year: "2023",
    title: "Army GD 2023 — Shift 1",
    shift: "Shift 1",
    topics: [
      { name: "Maths", count: 25 },
      { name: "Reasoning", count: 25 },
      { name: "GK", count: 15 },
      { name: "Science", count: 10 },
      { name: "English", count: 5 },
    ],
    size: "2.1 MB",
    downloads: "11.3K",
    language: "Hinglish",
    color: "bg-green-700",
    bgColor: "bg-green-700",
  },
  {
    id: 3,
    exam: "Army GD",
    year: "2022",
    title: "Army GD 2022 Solved Paper",
    topics: [
      { name: "Maths", count: 25 },
      { name: "Reasoning", count: 25 },
      { name: "GK", count: 15 },
      { name: "Science", count: 10 },
      { name: "English", count: 5 },
    ],
    size: "1.9 MB",
    downloads: "9.8K",
    language: "Hinglish",
    color: "bg-green-700",
    bgColor: "bg-green-700",
  },
  {
    id: 4,
    exam: "Army GD",
    year: "2021",
    title: "Army GD 2021 Full Question Paper",
    topics: [
      { name: "Maths", count: 25 },
      { name: "Reasoning", count: 25 },
      { name: "GK", count: 15 },
      { name: "Science", count: 10 },
      { name: "English", count: 5 },
    ],
    size: "1.8 MB",
    downloads: "8.2K",
    language: "Hinglish",
    color: "bg-green-700",
    bgColor: "bg-green-700",
  },
  {
    id: 5,
    exam: "SSC GD",
    year: "2024",
    title: "SSC GD 2024 Constable Paper",
    topics: [
      { name: "Maths", count: 20 },
      { name: "Reasoning", count: 20 },
      { name: "GK", count: 20 },
      { name: "English", count: 10 },
      { name: "Hindi", count: 10 },
    ],
    size: "1.8 MB",
    downloads: "19.2K",
    language: "Hinglish",
    color: "bg-blue-700",
    bgColor: "bg-blue-700",
  },
  {
    id: 6,
    exam: "SSC GD",
    year: "2023",
    title: "SSC GD 2023 — Shift 1",
    shift: "Shift 1",
    topics: [
      { name: "Maths", count: 20 },
      { name: "Reasoning", count: 20 },
      { name: "GK", count: 20 },
      { name: "English", count: 10 },
      { name: "Hindi", count: 10 },
    ],
    size: "2.0 MB",
    downloads: "16.7K",
    language: "Hinglish",
    color: "bg-blue-700",
    bgColor: "bg-blue-700",
  },
  {
    id: 7,
    exam: "SSC GD",
    year: "2022",
    title: "SSC GD 2022 All Shifts",
    topics: [
      { name: "Maths", count: 20 },
      { name: "Reasoning", count: 20 },
      { name: "GK", count: 20 },
      { name: "English", count: 10 },
      { name: "Hindi", count: 10 },
    ],
    size: "3.1 MB",
    downloads: "13.5K",
    language: "Hinglish",
    color: "bg-blue-700",
    bgColor: "bg-blue-700",
  },
  {
    id: 8,
    exam: "Air Force",
    year: "2024",
    title: "Air Force Agniveer 2024 Paper",
    topics: [
      { name: "Maths", count: 30 },
      { name: "Physics", count: 20 },
      { name: "English", count: 20 },
      { name: "Reasoning", count: 10 },
    ],
    size: "1.5 MB",
    downloads: "7.9K",
    language: "English",
    color: "bg-sky-700",
    bgColor: "bg-sky-700",
  },
  {
    id: 9,
    exam: "Air Force",
    year: "2023",
    title: "Air Force Y Group 2023 Paper",
    topics: [
      { name: "GK", count: 20 },
      { name: "Science", count: 20 },
      { name: "English", count: 20 },
      { name: "Maths", count: 20 },
      { name: "Reasoning", count: 10 },
    ],
    size: "1.4 MB",
    downloads: "6.3K",
    language: "English",
    color: "bg-sky-700",
    bgColor: "bg-sky-700",
  },
  {
    id: 10,
    exam: "Navy",
    year: "2024",
    title: "Navy MR Agniveer 2024 Paper",
    topics: [
      { name: "Maths", count: 25 },
      { name: "Science", count: 25 },
      { name: "Reasoning", count: 25 },
      { name: "English", count: 25 },
    ],
    size: "1.6 MB",
    downloads: "5.8K",
    language: "Hinglish",
    color: "bg-indigo-700",
    bgColor: "bg-indigo-700",
  },
  {
    id: 11,
    exam: "Navy",
    year: "2023",
    title: "Navy SSR Agniveer 2023 Paper",
    topics: [
      { name: "Maths", count: 25 },
      { name: "Science", count: 25 },
      { name: "Reasoning", count: 25 },
      { name: "English", count: 25 },
    ],
    size: "1.7 MB",
    downloads: "5.1K",
    language: "Hinglish",
    color: "bg-indigo-700",
    bgColor: "bg-indigo-700",
  },
  {
    id: 12,
    exam: "NDA",
    year: "2024",
    shift: "March",
    title: "NDA 2024 (I) March — Maths + GAT",
    topics: [
      { name: "Maths", count: 120 },
      { name: "GAT", count: 150 },
    ],
    size: "3.8 MB",
    downloads: "10.9K",
    language: "English",
    color: "bg-purple-700",
    bgColor: "bg-purple-700",
  },
  {
    id: 13,
    exam: "NDA",
    year: "2024",
    shift: "Sept",
    title: "NDA 2024 (II) September — Maths + GAT",
    topics: [
      { name: "Maths", count: 120 },
      { name: "GAT", count: 150 },
    ],
    size: "3.6 MB",
    downloads: "9.7K",
    language: "English",
    color: "bg-purple-700",
    bgColor: "bg-purple-700",
  },
  {
    id: 14,
    exam: "NDA",
    year: "2023",
    shift: "March",
    title: "NDA 2023 (I) March — Solved Paper",
    topics: [
      { name: "Maths", count: 120 },
      { name: "GAT", count: 150 },
    ],
    size: "3.4 MB",
    downloads: "9.2K",
    language: "English",
    color: "bg-purple-700",
    bgColor: "bg-purple-700",
  },
  {
    id: 15,
    exam: "NDA",
    year: "2023",
    shift: "Sept",
    title: "NDA 2023 (II) September — Solved Paper",
    topics: [
      { name: "Maths", count: 120 },
      { name: "GAT", count: 150 },
    ],
    size: "3.5 MB",
    downloads: "8.4K",
    language: "English",
    color: "bg-purple-700",
    bgColor: "bg-purple-700",
  },
  {
    id: 16,
    exam: "BSF",
    year: "2023",
    title: "BSF Constable GD 2023 Paper",
    topics: [
      { name: "Maths", count: 25 },
      { name: "Reasoning", count: 25 },
      { name: "GK", count: 25 },
      { name: "Science", count: 15 },
      { name: "Hindi", count: 10 },
    ],
    size: "1.6 MB",
    downloads: "4.3K",
    language: "Hindi",
    color: "bg-orange-700",
    bgColor: "bg-orange-700",
  },
  {
    id: 17,
    exam: "CRPF",
    year: "2023",
    title: "CRPF Constable 2023 Question Paper",
    topics: [
      { name: "Maths", count: 25 },
      { name: "Reasoning", count: 25 },
      { name: "GK", count: 25 },
      { name: "Science", count: 15 },
      { name: "Hindi", count: 10 },
    ],
    size: "1.5 MB",
    downloads: "3.9K",
    language: "Hindi",
    color: "bg-amber-700",
    bgColor: "bg-amber-700",
  },
  {
    id: 18,
    exam: "Police",
    year: "2023",
    title: "MP Police Constable 2023 Paper",
    topics: [
      { name: "Maths", count: 30 },
      { name: "GK", count: 40 },
      { name: "Reasoning", count: 30 },
      { name: "Hindi", count: 20 },
      { name: "Science", count: 10 },
    ],
    size: "2.7 MB",
    downloads: "8.9K",
    language: "Hindi",
    color: "bg-red-700",
    bgColor: "bg-red-700",
  },
  {
    id: 19,
    exam: "Forest Guard",
    year: "2023",
    title: "MP Forest Guard 2023 Paper",
    topics: [
      { name: "GK", count: 40 },
      { name: "Science", count: 30 },
      { name: "Maths", count: 20 },
      { name: "Reasoning", count: 10 },
    ],
    size: "1.4 MB",
    downloads: "3.2K",
    language: "Hindi",
    color: "bg-teal-700",
    bgColor: "bg-teal-700",
  },
  {
    id: 20,
    exam: "RPF",
    year: "2023",
    title: "RPF Constable 2023 Paper",
    topics: [
      { name: "Maths", count: 25 },
      { name: "Reasoning", count: 25 },
      { name: "GK", count: 50 },
      { name: "Science", count: 20 },
    ],
    size: "1.7 MB",
    downloads: "6.1K",
    language: "Hinglish",
    color: "bg-cyan-700",
    bgColor: "bg-cyan-700",
  },
];

export default function PYQPage() {
  const [activeExam, setActiveExam] = useState("All");
  const [activeYear, setActiveYear] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = PAPERS.filter((p) => {
    const examMatch = activeExam === "All" || p.exam === activeExam;
    const yearMatch = activeYear === "All" || p.year === activeYear;
    const query = search.toLowerCase();
    const searchMatch =
      !query ||
      p.title.toLowerCase().includes(query) ||
      p.exam.toLowerCase().includes(query) ||
      p.year.includes(query);
    return examMatch && yearMatch && searchMatch;
  });

  return (
    <Layout>
      {/* Hero */}
      <div className="py-8 px-4 bg-primary" data-ocid="pyq-hero">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-1">
            <FileText className="w-5 h-5 text-accent" />
            <h1 className="font-display font-bold text-primary-foreground text-xl md:text-2xl">
              Previous Year Papers
            </h1>
          </div>
          <p className="text-primary-foreground/60 text-sm mb-4">
            पिछले साल के प्रश्न पत्र — सभी Defence exams के PYQ papers free download
            करें
          </p>
          {/* Search */}
          <div className="relative max-w-lg">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-foreground/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search papers, exam, year..."
              className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 text-sm outline-none focus:ring-1 focus:ring-accent"
              data-ocid="pyq-search-input"
            />
          </div>
        </div>
      </div>

      <div className="bg-muted/30 border-b border-border sticky top-0 z-10">
        {/* Exam filter tabs — horizontal scroll */}
        <div
          className="max-w-7xl mx-auto px-4 overflow-x-auto"
          data-ocid="pyq-exam-filters"
        >
          <div className="flex items-center gap-1 py-2 min-w-max">
            {EXAM_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveExam(tab)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeExam === tab
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
                data-ocid={`pyq-exam-tab-${tab
                  .toLowerCase()
                  .replace(/\s+/g, "-")
                  .replace(/[^a-z0-9-]/g, "")}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Year pills + count row */}
        <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
            <span className="text-xs text-muted-foreground font-medium mr-1">
              Year:
            </span>
            {["All", ...YEARS].map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setActiveYear(yr)}
                className={`px-3 py-1 rounded-md text-xs font-medium border transition-colors ${
                  activeYear === yr
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground bg-card"
                }`}
                data-ocid={`pyq-year-${yr.toLowerCase()}`}
              >
                {yr}
              </button>
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">
              {filtered.length}
            </span>{" "}
            papers found
          </span>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20" data-ocid="pyq-empty-state">
            <FileText className="w-14 h-14 text-muted-foreground mx-auto mb-3 opacity-30" />
            <p className="text-muted-foreground text-sm">
              कोई paper नहीं मिला। Filter change करें।
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((paper, i) => {
              const ec = examColors(paper.exam);
              return (
                <Card
                  key={paper.id}
                  className="bg-card overflow-hidden hover:shadow-lg transition-all border border-border group"
                  data-ocid={`pyq.item.${i + 1}`}
                >
                  {/* Top colored bar */}
                  <div className={`h-1.5 ${ec.color}`} />
                  <div className="p-4">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap mb-2">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded border ${ec.bg}`}
                          >
                            {paper.exam}
                          </span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-accent/15 text-accent border border-accent/20">
                            {paper.year}
                            {paper.shift ? ` ${paper.shift}` : ""}
                          </span>
                        </div>
                        <h3 className="font-semibold text-sm text-card-foreground line-clamp-2 leading-snug">
                          {paper.title}
                        </h3>
                      </div>
                      <div
                        className={`w-11 h-11 rounded-xl ${ec.color} flex items-center justify-center shrink-0`}
                      >
                        <FileText className="w-5 h-5 text-white" />
                      </div>
                    </div>

                    {/* Topics chips */}
                    <div className="flex flex-wrap gap-1 mb-3">
                      {paper.topics.map((t) => (
                        <span
                          key={t.name}
                          className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground border border-border"
                        >
                          {t.name} ({t.count}q)
                        </span>
                      ))}
                    </div>

                    {/* Meta row */}
                    <div className="flex items-center gap-2 text-[11px] text-muted-foreground mb-4 flex-wrap">
                      <span className="font-medium text-foreground">
                        {paper.size} PDF
                      </span>
                      <span>•</span>
                      <span>{paper.downloads} downloads</span>
                      <span>•</span>
                      <span className="bg-muted px-1.5 py-0.5 rounded text-[10px]">
                        {paper.language}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-none h-8 text-xs gap-1.5 px-3"
                        data-ocid={`pyq-preview-btn.${i + 1}`}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Preview
                      </Button>
                      <Button
                        size="sm"
                        className="flex-1 h-8 text-xs gap-1.5 bg-accent hover:bg-accent/90 text-accent-foreground"
                        data-ocid={`pyq-download-btn.${i + 1}`}
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download PDF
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
