import { RouterProvider, createRouter } from "@tanstack/react-router";
import { Outlet, createRootRoute, createRoute } from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import Spinner from "./components/Spinner";
import { AuthProvider } from "./contexts/AuthContext";
import { LanguageProvider } from "./contexts/LanguageContext";

// Lazy-loaded pages
const HomePage = lazy(() => import("./pages/Home"));
const CoursesPage = lazy(() => import("./pages/Courses"));
const CourseDetailPage = lazy(() => import("./pages/CourseDetail"));
const TestsPage = lazy(() => import("./pages/Tests"));
const ExamPage = lazy(() => import("./pages/Exam"));
const NotesPage = lazy(() => import("./pages/Notes"));
const ResultsPage = lazy(() => import("./pages/Results"));
const AffairsPage = lazy(() => import("./pages/Affairs"));
const ProfilePage = lazy(() => import("./pages/Profile"));
const NotificationsPage = lazy(() => import("./pages/Notifications"));
const FlashcardsPage = lazy(() => import("./pages/Flashcards"));
const PlannerPage = lazy(() => import("./pages/Planner"));
const VideosPage = lazy(() => import("./pages/Videos"));
const DashboardPage = lazy(() => import("./pages/Dashboard"));
const AboutPage = lazy(() => import("./pages/About"));
const ContactPage = lazy(() => import("./pages/Contact"));
const SscGdLiveSeriesPage = lazy(() => import("./pages/SscGdLiveSeries"));
const DoubtSolverPage = lazy(() => import("./pages/DoubtSolver"));
const AITestGeneratorPage = lazy(() => import("./pages/AITestGenerator"));
const ArmyGdBatch2026Page = lazy(() => import("./pages/ArmyGdBatch2026"));
const SamplePapersPage = lazy(() => import("./pages/SamplePapers"));
const EbooksPage = lazy(() => import("./pages/Ebooks"));
const AnswerClassNotesPage = lazy(() => import("./pages/AnswerClassNotes"));
const TeacherLoginPage = lazy(() => import("./pages/TeacherLogin"));
const FreeCoursesPage = lazy(() => import("./pages/FreeCourses"));
const NumberSystemPage = lazy(() => import("./pages/NumberSystem"));
const TeacherDashboardPage = lazy(() => import("./pages/TeacherDashboard"));
const DailyTestPage = lazy(() => import("./pages/DailyTest"));
const ExamSubjectTestPage = lazy(() => import("./pages/ExamSubjectTest"));
const MockTestPage = lazy(() => import("./pages/MockTest"));

function PageLoader() {
  return (
    <div className="flex-1 flex items-center justify-center min-h-[50vh]">
      <Spinner size="lg" label="Loading page..." />
    </div>
  );
}

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Outlet />
    </Suspense>
  ),
});

// Routes
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <HomePage />
    </Suspense>
  ),
});

const coursesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/courses",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <CoursesPage />
    </Suspense>
  ),
});

const courseDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/courses/$courseId",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <CourseDetailPage />
    </Suspense>
  ),
});

const testsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/tests",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <TestsPage />
    </Suspense>
  ),
});

const examRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/tests/$testId/exam",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ExamPage />
    </Suspense>
  ),
});

const notesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notes",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <NotesPage />
    </Suspense>
  ),
});

const resultsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/results",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ResultsPage />
    </Suspense>
  ),
});

const affairsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/affairs",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AffairsPage />
    </Suspense>
  ),
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ProfilePage />
    </Suspense>
  ),
});

const notificationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notifications",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <NotificationsPage />
    </Suspense>
  ),
});

const flashcardsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/flashcards",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <FlashcardsPage />
    </Suspense>
  ),
});

const plannerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/planner",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <PlannerPage />
    </Suspense>
  ),
});

const videosRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/videos",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <VideosPage />
    </Suspense>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <DashboardPage />
    </Suspense>
  ),
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AboutPage />
    </Suspense>
  ),
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ContactPage />
    </Suspense>
  ),
});

const sscGdLiveSeriesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/ssc-gd-live-series",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SscGdLiveSeriesPage />
    </Suspense>
  ),
});

const doubtSolverRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/doubt-solver",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <DoubtSolverPage />
    </Suspense>
  ),
});

const aiTestsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/ai-tests",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AITestGeneratorPage />
    </Suspense>
  ),
});

const armyGdBatch2026Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/army-gd-batch-2026",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ArmyGdBatch2026Page />
    </Suspense>
  ),
});

const samplePapersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/sample-papers",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SamplePapersPage />
    </Suspense>
  ),
});

const ebooksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/ebooks",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <EbooksPage />
    </Suspense>
  ),
});

const answerClassNotesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/answer-class-notes",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AnswerClassNotesPage />
    </Suspense>
  ),
});

const teacherLoginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/teacher-login",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <TeacherLoginPage />
    </Suspense>
  ),
});

const freeCoursesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/free-courses",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <FreeCoursesPage />
    </Suspense>
  ),
});

const numberSystemRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/number-system",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <NumberSystemPage />
    </Suspense>
  ),
});

const teacherDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/teacher-dashboard",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <TeacherDashboardPage />
    </Suspense>
  ),
});

const dailyTestRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/daily-test",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <DailyTestPage />
    </Suspense>
  ),
});

const examSubjectTestRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/exam-subject-test",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ExamSubjectTestPage />
    </Suspense>
  ),
});

const mockTestRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/mock-test",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <MockTestPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  coursesRoute,
  courseDetailRoute,
  testsRoute,
  examRoute,
  notesRoute,
  resultsRoute,
  affairsRoute,
  profileRoute,
  notificationsRoute,
  flashcardsRoute,
  plannerRoute,
  videosRoute,
  dashboardRoute,
  aboutRoute,
  contactRoute,
  sscGdLiveSeriesRoute,
  doubtSolverRoute,
  aiTestsRoute,
  armyGdBatch2026Route,
  samplePapersRoute,
  ebooksRoute,
  answerClassNotesRoute,
  teacherLoginRoute,
  freeCoursesRoute,
  numberSystemRoute,
  teacherDashboardRoute,
  dailyTestRoute,
  examSubjectTestRoute,
  mockTestRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </LanguageProvider>
  );
}
