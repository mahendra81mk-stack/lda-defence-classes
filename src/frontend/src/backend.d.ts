import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface VideoLessonInput {
    title: string;
    duration: string;
    subject: string;
    description: string;
    fileName: string;
    fileSize: bigint;
    level: string;
    instructorName: string;
    scheduledAt: bigint;
    fileUrl: string;
}
export interface SamplePaper {
    id: string;
    title: string;
    subject: string;
    year: string;
    description: string;
    fileName: string;
    fileSize: string;
    examCategory: string;
    downloadCount: bigint;
    uploadedAt: bigint;
    fileUrl: string;
}
export interface LeaderboardEntry {
    completedAt: bigint;
    userName: string;
    userId: string;
    rank: bigint;
    score: bigint;
    totalQuestions: bigint;
    timeTaken: bigint;
    testId: string;
}
export interface AnswerNote {
    id: string;
    title: string;
    courseCategory: string;
    topicsCovered: string;
    description: string;
    fileName: string;
    fileSize: bigint;
    downloadCount: bigint;
    batchName: string;
    uploadedAt: bigint;
    fileUrl: string;
}
export interface VideoLesson {
    id: string;
    title: string;
    duration: string;
    subject: string;
    description: string;
    fileName: string;
    fileSize: bigint;
    level: string;
    viewCount: bigint;
    uploadedAt: bigint;
    instructorName: string;
    scheduledAt: bigint;
    fileUrl: string;
}
export interface QuotaStatus {
    isPremium: boolean;
    used: bigint;
    resetsAt: string;
    limit: bigint;
}
export interface TestResult {
    completedAt: bigint;
    userName: string;
    userId: string;
    score: bigint;
    totalQuestions: bigint;
    timeTaken: bigint;
    testId: string;
}
export interface CourseInput {
    title: string;
    thumbnailUrl: string;
    originalPrice: bigint;
    batchStartDate: string;
    description: string;
    level: string;
    category: string;
    price: bigint;
    examTags: Array<string>;
    subtitle: string;
    durationWeeks: bigint;
}
export interface Course {
    id: string;
    title: string;
    thumbnailUrl: string;
    originalPrice: bigint;
    subcategory: string;
    batchStartDate: string;
    description: string;
    isFree: boolean;
    isTeacherUploaded: boolean;
    teacherName: string;
    level: string;
    category: CourseCategory;
    price: bigint;
    examTags: Array<string>;
    subtitle: string;
    durationWeeks?: bigint;
    uploadedAt: bigint;
    modules: Array<string>;
}
export interface SamplePaperInput {
    title: string;
    subject: string;
    year: string;
    description: string;
    fileName: string;
    fileSize: string;
    examCategory: string;
    fileUrl: string;
}
export type Result = {
    __kind__: "ok";
    ok: string;
} | {
    __kind__: "err";
    err: string;
};
export interface EbookInput {
    title: string;
    subject: string;
    tags: Array<string>;
    description: string;
    fileName: string;
    fileSize: bigint;
    author: string;
    category: string;
    fileUrl: string;
}
export interface AnswerNoteInput {
    title: string;
    courseCategory: string;
    topicsCovered: string;
    description: string;
    fileName: string;
    fileSize: bigint;
    batchName: string;
    fileUrl: string;
}
export interface Ebook {
    id: string;
    title: string;
    subject: string;
    tags: Array<string>;
    description: string;
    fileName: string;
    fileSize: bigint;
    author: string;
    category: string;
    downloadCount: bigint;
    uploadedAt: bigint;
    fileUrl: string;
}
export interface Question {
    id: string;
    explanation: string;
    questionText: string;
    correctOptionIndex: bigint;
    testId: string;
    options: Array<string>;
}
export interface TestSeries {
    id: string;
    title: string;
    duration: bigint;
    thumbnailUrl: string;
    totalQuestions: bigint;
    category: string;
    price: bigint;
    subtitle: string;
}
export interface Article {
    id: string;
    title: string;
    content: string;
    date: string;
    description: string;
    category: ArticleCategory;
}
export interface Note {
    id: string;
    title: string;
    subject: NoteSubject;
    fileSize: string;
    chapter: string;
    uploadDate: string;
    fileUrl: string;
}
export enum ArticleCategory {
    Defence = "Defence",
    General = "General",
    Politics = "Politics",
    Sports = "Sports",
    Economy = "Economy"
}
export enum CourseCategory {
    SSC = "SSC",
    Police = "Police",
    Defence = "Defence",
    Physical = "Physical",
    Railway = "Railway",
    Subject = "Subject"
}
export enum NoteSubject {
    Reasoning = "Reasoning",
    GKGS = "GKGS",
    Maths = "Maths",
    English = "English"
}
export interface backendInterface {
    addAnswerNote(input: AnswerNoteInput): Promise<{
        __kind__: "ok";
        ok: AnswerNote;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addCourse(input: CourseInput): Promise<{
        __kind__: "ok";
        ok: Course;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addEbook(input: EbookInput): Promise<{
        __kind__: "ok";
        ok: Ebook;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addSamplePaper(input: SamplePaperInput): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addVideo(input: VideoLessonInput): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteAnswerNote(id: string): Promise<{
        __kind__: "ok";
        ok: boolean;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteCourse(courseId: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteVideo(id: string): Promise<{
        __kind__: "ok";
        ok: boolean;
    } | {
        __kind__: "err";
        err: string;
    }>;
    generateAITest(exam: string, subject: string, difficulty: string, count: bigint, userId: string): Promise<{
        __kind__: "ok";
        ok: Array<Question>;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getAITestQuota(userId: string): Promise<QuotaStatus>;
    getAllCourses(): Promise<Array<Course>>;
    getAllNotes(): Promise<Array<Note>>;
    getAnswerNote(id: string): Promise<AnswerNote | null>;
    getAnswerNotes(): Promise<Array<AnswerNote>>;
    getCourseById(id: string): Promise<Course | null>;
    getCourses(category: string): Promise<Array<Course>>;
    getCurrentAffairs(): Promise<Array<Article>>;
    getCurrentAffairsByCategory(category: string): Promise<Array<Article>>;
    getEbooks(): Promise<Array<Ebook>>;
    getEbooksByCategory(category: string): Promise<Array<Ebook>>;
    getLeaderboard(testId: string): Promise<Array<LeaderboardEntry>>;
    getNotesBySubject(subject: string): Promise<Array<Note>>;
    getQuestions(testId: string): Promise<Array<Question>>;
    getSamplePapers(): Promise<Array<SamplePaper>>;
    getSamplePapersByExam(examCategory: string): Promise<Array<SamplePaper>>;
    getTeacherCourses(): Promise<Array<Course>>;
    getTeacherPrincipal(): Promise<string | null>;
    getTestById(id: string): Promise<TestSeries | null>;
    getTestSeries(): Promise<Array<TestSeries>>;
    getUserEnrolledCourses(userId: string): Promise<Array<string>>;
    getUserResults(userId: string): Promise<Array<TestResult>>;
    getVideo(id: string): Promise<VideoLesson | null>;
    getVideos(): Promise<Array<VideoLesson>>;
    getVideosBySubject(subject: string): Promise<Array<VideoLesson>>;
    incrementAnswerNoteDownload(id: string): Promise<void>;
    incrementDownloadCount(paperId: string): Promise<void>;
    incrementEbookDownload(id: string): Promise<void>;
    incrementVideoView(id: string): Promise<void>;
    isTeacher(): Promise<boolean>;
    setTeacherPrincipal(): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    submitPayment(userId: string, courseId: string, amount: bigint, screenshotUrl: string): Promise<Result>;
    submitTestResult(userId: string, userName: string, testId: string, score: bigint, totalQuestions: bigint, timeTaken: bigint): Promise<void>;
    trackDownload(id: string): Promise<boolean>;
}
