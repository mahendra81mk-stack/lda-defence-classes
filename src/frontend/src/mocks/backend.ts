import type { backendInterface, Course, Note, Article, Question, TestSeries, LeaderboardEntry, TestResult, Result, SamplePaper, SamplePaperInput, Ebook, EbookInput, AnswerNote, AnswerNoteInput, VideoLesson, VideoLessonInput } from "../backend.d";
import { ArticleCategory, CourseCategory, NoteSubject } from "../backend.d";

export const mockBackend: backendInterface = {
  getAllCourses: async (): Promise<Course[]> => [
    {
      id: "c1",
      title: "Army GD Complete Batch 2026",
      thumbnailUrl: "",
      subcategory: "Army GD",
      batchStartDate: "2026-05-01",
      description: "Complete preparation for Army GD exam with expert faculty",
      isFree: false,
      teacherName: "Maj. Rajesh Kumar",
      category: CourseCategory.Defence,
      price: BigInt(499),
      subtitle: "Complete 6-month batch",
      modules: ["Maths", "Reasoning", "GK/GS", "English", "Physical"],
      originalPrice: BigInt(0),
      isTeacherUploaded: false,
      level: "Beginner",
      examTags: [],
      durationWeeks: BigInt(12),
      uploadedAt: BigInt(0),
    },
    {
      id: "c2",
      title: "SSC GD Constable Full Course",
      thumbnailUrl: "",
      subcategory: "SSC GD",
      batchStartDate: "2026-05-15",
      description: "Full preparation for SSC GD Constable exam 2026",
      isFree: false,
      teacherName: "Sunil Verma",
      category: CourseCategory.SSC,
      price: BigInt(399),
      subtitle: "4-month complete batch",
      modules: ["Maths", "Reasoning", "English", "GK"],
      originalPrice: BigInt(0),
      isTeacherUploaded: false,
      level: "Beginner",
      examTags: [],
      durationWeeks: BigInt(12),
      uploadedAt: BigInt(0),
    },
    {
      id: "c3",
      title: "NDA Foundation Batch",
      thumbnailUrl: "",
      subcategory: "NDA",
      batchStartDate: "2026-06-01",
      description: "Foundation course for NDA aspirants (Class 10-12)",
      isFree: true,
      teacherName: "Col. Anil Sharma (Retd.)",
      category: CourseCategory.Defence,
      price: BigInt(0),
      subtitle: "Free demo batch",
      modules: ["Mathematics", "English", "GK", "SSB Prep"],
      originalPrice: BigInt(0),
      isTeacherUploaded: false,
      level: "Beginner",
      examTags: [],
      durationWeeks: BigInt(12),
      uploadedAt: BigInt(0),
    },
    {
      id: "c4",
      title: "Railway NTPC Complete Batch",
      thumbnailUrl: "",
      subcategory: "NTPC",
      batchStartDate: "2026-05-20",
      description: "Complete Railway NTPC preparation for all zones",
      isFree: false,
      teacherName: "Ravi Gupta",
      category: CourseCategory.Railway,
      price: BigInt(299),
      subtitle: "3-month batch",
      modules: ["Maths", "Reasoning", "GK", "English"],
      originalPrice: BigInt(0),
      isTeacherUploaded: false,
      level: "Beginner",
      examTags: [],
      durationWeeks: BigInt(12),
      uploadedAt: BigInt(0),
    },
    {
      id: "c5",
      title: "UP Police Constable Batch",
      thumbnailUrl: "",
      subcategory: "UP Police",
      batchStartDate: "2026-05-10",
      description: "Complete UP Police Constable preparation course",
      isFree: false,
      teacherName: "Deepak Mishra",
      category: CourseCategory.Police,
      price: BigInt(199),
      subtitle: "2-month intensive batch",
      modules: ["Maths", "Reasoning", "GK", "Hindi"],
      originalPrice: BigInt(0),
      isTeacherUploaded: false,
      level: "Beginner",
      examTags: [],
      durationWeeks: BigInt(12),
      uploadedAt: BigInt(0),
    },
  ],

  getAllNotes: async (): Promise<Note[]> => [
    {
      id: "n1",
      title: "Maths Formula Sheet - Complete",
      subject: NoteSubject.Maths,
      fileSize: "2.4 MB",
      chapter: "All Chapters",
      uploadDate: "2026-04-01",
      fileUrl: "#",
    },
    {
      id: "n2",
      title: "Reasoning Tricks & Short Cuts",
      subject: NoteSubject.Reasoning,
      fileSize: "1.8 MB",
      chapter: "Series, Analogy, Coding-Decoding",
      uploadDate: "2026-04-03",
      fileUrl: "#",
    },
    {
      id: "n3",
      title: "GK/GS Notes - Defence Special",
      subject: NoteSubject.GKGS,
      fileSize: "3.1 MB",
      chapter: "Defence, History, Geography",
      uploadDate: "2026-04-05",
      fileUrl: "#",
    },
    {
      id: "n4",
      title: "English Grammar Complete Notes",
      subject: NoteSubject.English,
      fileSize: "1.5 MB",
      chapter: "Grammar, Vocabulary, Comprehension",
      uploadDate: "2026-04-07",
      fileUrl: "#",
    },
  ],

  getCourseById: async (id: string): Promise<Course | null> => {
    if (id === "c1") return {
      id: "c1",
      title: "Army GD Complete Batch 2026",
      thumbnailUrl: "",
      subcategory: "Army GD",
      batchStartDate: "2026-05-01",
      description: "Complete preparation for Army GD exam with expert faculty",
      isFree: false,
      teacherName: "Maj. Rajesh Kumar",
      category: CourseCategory.Defence,
      price: BigInt(499),
      subtitle: "Complete 6-month batch",
      modules: ["Maths", "Reasoning", "GK/GS", "English", "Physical"],
      originalPrice: BigInt(0),
      isTeacherUploaded: false,
      level: "Beginner",
      examTags: [],
      durationWeeks: BigInt(12),
      uploadedAt: BigInt(0),
    };
    return null;
  },

  getCourses: async (_category: string): Promise<Course[]> => [
    {
      id: "c1",
      title: "Army GD Complete Batch 2026",
      thumbnailUrl: "",
      subcategory: "Army GD",
      batchStartDate: "2026-05-01",
      description: "Complete preparation for Army GD exam",
      isFree: false,
      teacherName: "Maj. Rajesh Kumar",
      category: CourseCategory.Defence,
      price: BigInt(499),
      subtitle: "6-month batch",
      modules: ["Maths", "Reasoning", "GK/GS"],
      originalPrice: BigInt(0),
      isTeacherUploaded: false,
      level: "Beginner",
      examTags: [],
      durationWeeks: BigInt(12),
      uploadedAt: BigInt(0),
    },
  ],

  getCurrentAffairs: async (): Promise<Article[]> => [
    {
      id: "a1",
      title: "Indian Army Agniveer Recruitment 2026 Notification Released",
      content: "The Indian Army has released the official notification for Agniveer recruitment 2026. Eligible candidates can apply online from May 1, 2026.",
      date: "2026-04-10",
      description: "Army Agniveer 2026 notification details and important dates",
      category: ArticleCategory.Defence,
    },
    {
      id: "a2",
      title: "SSC GD 2026 Exam Date Announced",
      content: "Staff Selection Commission has announced the exam date for GD Constable recruitment 2026. The exam will be held in July 2026.",
      date: "2026-04-09",
      description: "SSC GD 2026 exam schedule and application details",
      category: ArticleCategory.General,
    },
    {
      id: "a3",
      title: "India Wins Gold at Asian Games in Shooting",
      content: "Indian shooter Manu Bhaker won gold medal in 10m Air Pistol event at the Asian Games 2026.",
      date: "2026-04-08",
      description: "Indian athletes shine at Asian Games 2026",
      category: ArticleCategory.Sports,
    },
    {
      id: "a4",
      title: "Union Budget 2026: Defence Allocation Increased by 13%",
      content: "The Union Budget 2026-27 has increased defence allocation to Rs. 6.2 lakh crore, a 13% increase from last year.",
      date: "2026-04-07",
      description: "Budget 2026 highlights for defence sector",
      category: ArticleCategory.Economy,
    },
  ],

  getCurrentAffairsByCategory: async (_category: string): Promise<Article[]> => [
    {
      id: "a1",
      title: "Indian Army Agniveer Recruitment 2026",
      content: "Complete details about Agniveer recruitment 2026.",
      date: "2026-04-10",
      description: "Army Agniveer 2026 notification",
      category: ArticleCategory.Defence,
    },
  ],

  getLeaderboard: async (_testId: string): Promise<LeaderboardEntry[]> => [
    {
      completedAt: BigInt(Date.now()),
      userName: "Arjun Singh",
      userId: "u1",
      rank: BigInt(1),
      score: BigInt(95),
      totalQuestions: BigInt(100),
      timeTaken: BigInt(4200),
      testId: "t1",
    },
    {
      completedAt: BigInt(Date.now()),
      userName: "Priya Sharma",
      userId: "u2",
      rank: BigInt(2),
      score: BigInt(92),
      totalQuestions: BigInt(100),
      timeTaken: BigInt(4500),
      testId: "t1",
    },
    {
      completedAt: BigInt(Date.now()),
      userName: "Rahul Verma",
      userId: "u3",
      rank: BigInt(3),
      score: BigInt(89),
      totalQuestions: BigInt(100),
      timeTaken: BigInt(4800),
      testId: "t1",
    },
  ],

  getNotesBySubject: async (_subject: string): Promise<Note[]> => [
    {
      id: "n1",
      title: "Maths Formula Sheet",
      subject: NoteSubject.Maths,
      fileSize: "2.4 MB",
      chapter: "All Chapters",
      uploadDate: "2026-04-01",
      fileUrl: "#",
    },
  ],

  getQuestions: async (_testId: string): Promise<Question[]> => [
    {
      id: "q1",
      explanation: "The LCM of 12 and 18 is 36 because 36 is the smallest number divisible by both 12 and 18.",
      questionText: "What is the LCM of 12 and 18?",
      correctOptionIndex: BigInt(2),
      testId: "t1",
      options: ["24", "30", "36", "48"],
    },
    {
      id: "q2",
      explanation: "If 20% of x = 40, then x = 40/0.20 = 200",
      questionText: "20% of a number is 40. What is the number?",
      correctOptionIndex: BigInt(1),
      testId: "t1",
      options: ["150", "200", "250", "300"],
    },
    {
      id: "q3",
      explanation: "CRPF stands for Central Reserve Police Force",
      questionText: "What does CRPF stand for?",
      correctOptionIndex: BigInt(0),
      testId: "t1",
      options: ["Central Reserve Police Force", "Central Regular Police Force", "Central Rapid Police Force", "Central Reserve Paramilitary Force"],
    },
    {
      id: "q4",
      explanation: "The Battle of Panipat was fought in 1526",
      questionText: "In which year was the First Battle of Panipat fought?",
      correctOptionIndex: BigInt(2),
      testId: "t1",
      options: ["1498", "1515", "1526", "1556"],
    },
    {
      id: "q5",
      explanation: "Synonym of 'Brave' is 'Courageous'",
      questionText: "Choose the synonym of 'Brave':",
      correctOptionIndex: BigInt(1),
      testId: "t1",
      options: ["Timid", "Courageous", "Weak", "Afraid"],
    },
  ],

  getTestById: async (id: string): Promise<TestSeries | null> => {
    if (id === "t1") return {
      id: "t1",
      title: "Army GD Full Mock Test 2026",
      duration: BigInt(3600),
      thumbnailUrl: "",
      totalQuestions: BigInt(100),
      category: "Defence",
      price: BigInt(0),
      subtitle: "Free Practice Test",
    };
    return null;
  },

  getTestSeries: async (): Promise<TestSeries[]> => [
    {
      id: "t1",
      title: "Army GD Full Mock Test 2026",
      duration: BigInt(3600),
      thumbnailUrl: "",
      totalQuestions: BigInt(100),
      category: "Defence",
      price: BigInt(0),
      subtitle: "Free Practice Test",
    },
    {
      id: "t2",
      title: "SSC GD Mock Test Series",
      duration: BigInt(5400),
      thumbnailUrl: "",
      totalQuestions: BigInt(80),
      category: "SSC",
      price: BigInt(99),
      subtitle: "10 Tests Bundle",
    },
    {
      id: "t3",
      title: "NDA Mathematics Mock Test",
      duration: BigInt(7200),
      thumbnailUrl: "",
      totalQuestions: BigInt(120),
      category: "Defence",
      price: BigInt(49),
      subtitle: "Chapter-wise Tests",
    },
    {
      id: "t4",
      title: "UP Police Constable Mock Test",
      duration: BigInt(3600),
      thumbnailUrl: "",
      totalQuestions: BigInt(100),
      category: "Police",
      price: BigInt(0),
      subtitle: "Free Mock Test",
    },
  ],

  getUserEnrolledCourses: async (_userId: string): Promise<string[]> => ["c1", "c3"],

  getUserResults: async (_userId: string): Promise<TestResult[]> => [
    {
      completedAt: BigInt(Date.now() - 86400000),
      userName: "Demo User",
      userId: "demo",
      score: BigInt(75),
      totalQuestions: BigInt(100),
      timeTaken: BigInt(5400),
      testId: "t1",
    },
  ],

  submitPayment: async (_userId: string, _courseId: string, _amount: bigint, _screenshotUrl: string): Promise<Result> => ({
    __kind__: "ok",
    ok: "Payment submitted successfully. Admin will verify and unlock your course within 24 hours.",
  }),

  submitTestResult: async (_userId: string, _userName: string, _testId: string, _score: bigint, _totalQuestions: bigint, _timeTaken: bigint): Promise<void> => {
    // Mock: result recorded
  },

  generateAITest: async (_exam: string, _subject: string, _difficulty: string, count: bigint, _userId: string) => ({
    __kind__: "ok" as const,
    ok: Array.from({ length: Number(count) }, (_, i) => ({
      id: `mock-q-${i}`,
      explanation: "This is the explanation for the correct answer.",
      questionText: `Sample question ${i + 1} for practice?`,
      correctOptionIndex: BigInt(0),
      testId: "mock-ai-test",
      options: ["Option A", "Option B", "Option C", "Option D"],
    })),
  }),

  getAITestQuota: async (_userId: string) => ({
    isPremium: false,
    used: BigInt(0),
    resetsAt: new Date(Date.now() + 86400000).toISOString(),
    limit: BigInt(1),
  }),

  getSamplePapers: async (): Promise<SamplePaper[]> => [],

  getSamplePapersByExam: async (_examCategory: string): Promise<SamplePaper[]> => [],

  addSamplePaper: async (_input: SamplePaperInput): Promise<{ __kind__: "ok"; ok: string } | { __kind__: "err"; err: string }> => ({ __kind__: "ok", ok: "sp-new" }),

  incrementDownloadCount: async (_paperId: string): Promise<void> => {},

  trackDownload: async (_id: string): Promise<boolean> => true,

  getEbooks: async (): Promise<Ebook[]> => [],

  getEbooksByCategory: async (_category: string): Promise<Ebook[]> => [],

  addEbook: async (input: EbookInput): Promise<{ __kind__: "ok"; ok: Ebook } | { __kind__: "err"; err: string }> => ({
    __kind__: "ok",
    ok: {
      id: `ebook-${Date.now()}`,
      title: input.title,
      author: input.author,
      category: input.category,
      subject: input.subject,
      description: input.description,
      fileUrl: input.fileUrl,
      fileName: input.fileName,
      fileSize: input.fileSize,
      downloadCount: BigInt(0),
      uploadedAt: BigInt(Date.now()),
      tags: input.tags,
    },
  }),

  incrementEbookDownload: async (_id: string): Promise<void> => {},

  getAnswerNotes: async (): Promise<AnswerNote[]> => [],

  getAnswerNote: async (_id: string): Promise<AnswerNote | null> => null,

  addAnswerNote: async (input: AnswerNoteInput): Promise<{ __kind__: "ok"; ok: AnswerNote } | { __kind__: "err"; err: string }> => ({
    __kind__: "ok",
    ok: {
      id: `an-${Date.now()}`,
      title: input.title,
      courseCategory: input.courseCategory,
      batchName: input.batchName,
      topicsCovered: input.topicsCovered,
      description: input.description,
      fileName: input.fileName,
      fileSize: input.fileSize,
      fileUrl: input.fileUrl,
      uploadedAt: BigInt(Date.now()),
      downloadCount: BigInt(0),
    },
  }),

  deleteAnswerNote: async (_id: string): Promise<{ __kind__: "ok"; ok: boolean } | { __kind__: "err"; err: string }> => ({ __kind__: "ok", ok: false }),

  incrementAnswerNoteDownload: async (_id: string): Promise<void> => {},

  getVideos: async (): Promise<VideoLesson[]> => [],

  getVideo: async (_id: string): Promise<VideoLesson | null> => null,

  getVideosBySubject: async (_subject: string): Promise<VideoLesson[]> => [],

  addVideo: async (input: VideoLessonInput): Promise<{ __kind__: "ok"; ok: string } | { __kind__: "err"; err: string }> => {
    const id = `video-${Date.now()}`;
    void input;
    return { __kind__: "ok", ok: id };
  },

  deleteVideo: async (_id: string): Promise<{ __kind__: "ok"; ok: boolean } | { __kind__: "err"; err: string }> => ({ __kind__: "ok", ok: false }),

  incrementVideoView: async (_id: string): Promise<void> => {},

  getTeacherPrincipal: async (): Promise<string | null> => null,

  isTeacher: async (): Promise<boolean> => false,

  setTeacherPrincipal: async (): Promise<{ __kind__: "ok"; ok: string } | { __kind__: "err"; err: string }> => ({ __kind__: "ok", ok: "mock-principal" }),

  addCourse: async (input: Parameters<backendInterface["addCourse"]>[0]) => ({
    __kind__: "ok" as const,
    ok: {
      id: "mock-" + Date.now(),
      title: input.title,
      thumbnailUrl: input.thumbnailUrl,
      subcategory: "",
      batchStartDate: input.batchStartDate,
      description: input.description,
      isFree: input.price === BigInt(0),
      isTeacherUploaded: true,
      teacherName: "Mahendra Sir",
      level: input.level,
      category: input.category as Course["category"],
      price: input.price,
      originalPrice: input.originalPrice,
      examTags: input.examTags,
      subtitle: input.subtitle,
      durationWeeks: input.durationWeeks,
      modules: [],
      uploadedAt: BigInt(Date.now()),
    } as Course,
  }),

  deleteCourse: async (_courseId: string) => ({ __kind__: "ok" as const, ok: null }),

  getTeacherCourses: async (): Promise<Course[]> => [],
};
