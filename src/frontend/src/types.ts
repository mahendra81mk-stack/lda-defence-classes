export type CourseCategory =
  | "defence"
  | "ssc"
  | "railway"
  | "police"
  | "subject"
  | "paramilitary"
  | "intelligence"
  | "daily"
  | "mp_govt"
  | "banking";

export type CourseTab =
  | "army"
  | "navy"
  | "airforce"
  | "officer"
  | "paramilitary"
  | "subjects"
  | "physical"
  | "special";

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  category: CourseCategory;
  subCategory: string;
  instructor: string;
  durationHours: number;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  isFree: boolean;
  isPremium: boolean;
  thumbnail: string;
  totalLectures: number;
  enrolledCount: number;
  rating: number;
  hasFreeDemo: boolean;
  tags: string[];
  // New fields for 8-tab system
  tab?: CourseTab;
  badge?: string;
  teacher?: string;
  students?: string;
  duration?: string;
  description?: string;
  features?: string[];
  syllabus?: { chapter: string; subject: string; lectures: number }[];
}

export interface CourseBatchContent {
  pdfs: number;
  videos: number;
  liveClasses: number;
  tests: number;
}

export interface CourseBatch {
  id: string;
  courseId: string;
  courseName: string;
  batchName: string;
  description: string;
  price: number;
  originalPrice?: number;
  isFree: boolean;
  isBestSeller: boolean;
  isPopular: boolean;
  discountPercent?: number;
  instructor: string;
  duration: string;
  startDate: string;
  content: CourseBatchContent;
  demoUrl?: string;
  tag?: string;
  // Enhanced batch fields
  seatsTotal?: number;
  seatsFilled?: number;
  enrollmentStatus?: "open" | "full" | "closed";
  classTimings?: string;
  nextBatchDate?: string;
  // Section badge (colored pill shown on top-left of batch card)
  sectionBadge?: { text: string; color: "red" | "green" | "blue" | "yellow" };
}

export interface BatchCourse {
  id: string;
  name: string;
  emoji: string;
  description: string;
  category: CourseCategory;
  batches: CourseBatch[];
}

export type ExamCategory =
  | "Army GD"
  | "SSC GD"
  | "Airforce"
  | "Navy"
  | "Police"
  | "Forest Guard"
  | "NDA"
  | "All";

export interface TestSeries {
  id: string;
  title: string;
  subtitle: string;
  category: CourseCategory;
  examCategory?: ExamCategory;
  type?: "daily" | "weekly" | "mock" | "pyq";
  examGroup?: "army" | "paramilitary" | "police" | "intelligence";
  examTags?: string[];
  pyqYear?: string;
  totalQuestions: number;
  durationMinutes: number;
  price: number;
  originalPrice?: number;
  isFree: boolean;
  thumbnail: string;
  examYear: string;
  totalAttempts: number;
  difficulty: "easy" | "medium" | "hard";
}

export interface QuestionOption {
  id: string;
  text: string;
  textHindi?: string;
}

export interface Question {
  id: string;
  testId: string;
  questionNo: number;
  text: string;
  textHindi?: string;
  options: QuestionOption[];
  correctOptionId: string;
  explanation?: string;
  explanationHindi?: string;
  subject: string;
  marks: number;
  negativeMarks: number;
  difficulty?: "easy" | "medium" | "hard";
}

export interface DailyStudyPlan {
  morning: string;
  afternoon: string;
  evening: string;
}

export interface WeeklySchedule {
  Monday: string;
  Tuesday: string;
  Wednesday: string;
  Thursday: string;
  Friday: string;
  Saturday: string;
  Sunday: string;
}

export interface ExamBatchTier {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  isPopular: boolean;
  features: string[];
  buyUrl?: string;
}

export interface ExamBatch {
  id: string;
  title: string;
  subtitle: string;
  targetStudents: string;
  duration: string;
  examsCovered: string[];
  subjects: string[];
  dailyStudyPlan: DailyStudyPlan;
  weeklySchedule: WeeklySchedule;
  teacher: string;
  batches: ExamBatchTier[];
}

export interface ExamBatchGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  targetStudents: string;
  duration: string;
  examsCovered: string[];
  subjects: string[];
  dailyStudyPlan: DailyStudyPlan;
  weeklySchedule: WeeklySchedule;
  teacher: string;
  price: number;
  originalPrice: number;
  isPopular: boolean;
  features: string[];
}

export interface Note {
  id: string;
  title: string;
  subject: string;
  chapter: string;
  description: string;
  fileSize: string;
  fileUrl: string;
  category: CourseCategory;
  downloadCount: number;
  isPremium: boolean;
  uploadedAt: string;
}

export interface TestResult {
  id: string;
  testId: string;
  testTitle: string;
  userId: string;
  userName: string;
  score: number;
  totalMarks: number;
  correctAnswers: number;
  wrongAnswers: number;
  unattempted: number;
  timeTaken: number;
  rank: number;
  completedAt: string;
  answers: Record<string, string>;
}

export interface LeaderboardEntry {
  rank: number;
  allIndiaRank: number;
  userId: string;
  userName: string;
  avatar?: string;
  score: number;
  testTitle: string;
  correctAnswers: number;
  timeTaken: number;
}

export interface CurrentAffairs {
  id: string;
  title: string;
  summary: string;
  category:
    | "defence"
    | "economy"
    | "sports"
    | "science"
    | "politics"
    | "international";
  date: string;
  source: string;
  importance: "high" | "medium" | "low";
}

export interface PaymentSubmission {
  id: string;
  courseId: string;
  courseName: string;
  amount: number;
  upiId: string;
  transactionId: string;
  screenshotUrl?: string;
  status: "pending" | "verified" | "rejected";
  submittedAt: string;
}

export interface Batch {
  id: string;
  name: string;
  courseId: string;
  instructor: string;
  startDate: string;
  endDate: string;
  isLive: boolean;
  totalStudents: number;
  schedule: string;
}

export type QuestionStatus = "unvisited" | "unanswered" | "answered" | "marked";

export interface ExamState {
  currentQuestion: number;
  answers: Record<number, string>;
  questionStatus: Record<number, QuestionStatus>;
  timeLeft: number;
  isSubmitted: boolean;
}

export type NotificationType =
  | "class"
  | "exam"
  | "batch"
  | "announcement"
  | "motivation"
  | "result";

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  type: NotificationType;
  timestamp: string; // ISO date string
  read: boolean;
  actionLink?: string;
  score?: number; // for result type (0-100)
  subject?: string; // for result type
  urgency?: "urgent" | "upcoming" | "info"; // for exam type
}

export type FlashcardSubject =
  | "GK"
  | "Vocabulary"
  | "Science"
  | "Current Affairs";
export type FlashcardDifficulty = "easy" | "medium" | "hard";
export type FlashcardProgress = "learning" | "ok" | "mastered";

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  subject: FlashcardSubject;
  difficulty: FlashcardDifficulty;
  lastSeen?: string;
}

export type StudySubject =
  | "Army GD"
  | "SSC GD"
  | "Maths"
  | "GK"
  | "English"
  | "Science"
  | "Rest/Break";

export interface StudySession {
  id: string;
  subject: StudySubject;
  day: number; // 0=Mon, 6=Sun
  startHour: number; // 6-22
  endHour: number;
  completed: boolean;
}

// ─── New interfaces for Video Classes, Reviews, Dashboard ────────────────────

export interface VideoLesson {
  id: string;
  subject:
    | "maths"
    | "reasoning"
    | "gk"
    | "english"
    | "science"
    | "hindi"
    | "current-affairs";
  title: string;
  titleHindi?: string;
  description: string;
  duration: string;
  fileUrl?: string; // object-storage URL for uploaded video
  youtubeId?: string;
  thumbnail?: string;
  instructor: string;
  level: "beginner" | "intermediate" | "advanced";
  views: number;
  viewCount?: number; // alias for views (backend compat)
  isLocked: boolean;
  tags: string[];
  classType?: "live" | "recorded";
  downloadUrl?: string;
  isDownloadable?: boolean;
  scheduledAt?: string; // ISO date string, for upcoming live classes
  uploadedAt?: number; // epoch ms
}

export interface StudentReview {
  id: string;
  studentName: string;
  exam: string;
  rank?: string;
  rating: number;
  review: string;
  reviewHindi?: string;
  city: string;
  avatar?: string;
  year: number;
  isVerified: boolean;
}

export interface WeakTopic {
  subject: string;
  score: number;
  totalAttempted: number;
  recommendation: string;
}

export interface DashboardStats {
  totalTestsTaken: number;
  averageScore: number;
  bestRank: number;
  allIndiaRank: number;
  studyStreak: number;
  totalStudyHours: number;
  coursesEnrolled: number;
  weeklyProgress: { day: string; score: number }[];
  subjectPerformance: { subject: string; score: number; color: string }[];
  recentResults: {
    testName: string;
    examCategory: string;
    score: number;
    totalMarks: number;
    date: string;
    rank: number;
  }[];
  weakTopics: WeakTopic[];
}

export interface DoubtQuestion {
  id: string;
  question: string;
  subject: string;
  answer: string;
  isPremium: boolean;
}

export interface StudentSuccessStory {
  id: string;
  name: string;
  exam: string;
  rank: string;
  year: number;
  quote: string;
  batch: string;
}

// Enhanced CourseBatch fields (added as optional to CourseBatch above via BatchEnhancement)
export interface BatchEnhancement {
  seatsTotal: number;
  seatsFilled: number;
  enrollmentStatus: "open" | "full" | "closed";
  classTimings: string;
  nextBatchDate: string;
}

// ─── AI Test Generator types ─────────────────────────────────────────────────

export interface AITestRequest {
  exam: string;
  subject: string;
  difficulty: "easy" | "medium" | "hard";
  count: 20 | 50 | 100;
}

export interface AIGeneratedTest {
  id: string;
  questions: Question[];
  exam: string;
  subject: string;
  difficulty: string;
  generatedAt: number;
  used: boolean;
}
