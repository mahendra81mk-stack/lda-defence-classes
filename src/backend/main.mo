import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import CourseTypes "types/courses";
import TestTypes "types/tests";
import NoteTypes "types/notes";
import ResultTypes "types/results";
import AffairsTypes "types/affairs";
import PaymentTypes "types/payments";
import AITestTypes "types/ai-tests";
import SamplePaperTypes "types/sample-papers";
import EbookTypes "types/ebooks";
import AnswerNoteTypes "types/answer-notes";
import VideoTypes "types/videos";
import CourseLib "lib/courses";
import TestLib "lib/tests";
import NoteLib "lib/notes";
import ResultLib "lib/results";
import AffairsLib "lib/affairs";
import PaymentLib "lib/payments";
import SamplePaperLib "lib/sample-papers";
import EbooksLib "lib/ebooks";
import CoursesApi "mixins/courses-api";
import TestsApi "mixins/tests-api";
import NotesApi "mixins/notes-api";
import ResultsApi "mixins/results-api";
import AffairsApi "mixins/affairs-api";
import PaymentsApi "mixins/payments-api";
import AITestsApi "mixins/ai-tests-api";
import SamplePapersApi "mixins/sample-papers-api";
import EbooksApi "mixins/ebooks-api";
import AnswerNotesApi "mixins/answer-notes-api";
import VideosApi "mixins/videos-api";

actor {
  let courses = List.empty<CourseTypes.Course>();
  let tests = List.empty<TestTypes.TestSeries>();
  let questions = List.empty<TestTypes.Question>();
  let notes = List.empty<NoteTypes.Note>();
  let testResults = List.empty<ResultTypes.TestResult>();
  let articles = List.empty<AffairsTypes.Article>();
  let payments = List.empty<PaymentTypes.Payment>();
  let enrollments = Map.empty<Text, List.List<Text>>();
  let quotaCounts = Map.empty<Text, AITestTypes.DailyCount>();
  let samplePapers = Map.empty<Text, SamplePaperTypes.SamplePaper>();
  let ebooks = Map.empty<Text, EbookTypes.Ebook>();
  let answerNotes = Map.empty<Text, AnswerNoteTypes.AnswerNote>();
  let videos = Map.empty<Text, VideoTypes.VideoLesson>();

  // Teacher principal — first caller to setTeacherPrincipal wins
  let teacherPrincipal = { var value : ?Principal = null };

  // Auto-incrementing counter for teacher-uploaded course IDs
  let courseIdCounter = { var value : Nat = 0 };

  // Seed all demo data on first init
  CourseLib.seedCourses(courses);
  TestLib.seedTestSeries(tests);
  TestLib.seedQuestions(questions);
  NoteLib.seedNotes(notes);
  ResultLib.seedLeaderboard(testResults);
  AffairsLib.seedArticles(articles);
  PaymentLib.seedEnrollments(enrollments);
  SamplePaperLib.seedSamplePapers(samplePapers);
  EbooksLib.seedEbooks(ebooks);

  // Teacher registration — one-time setup
  public shared ({ caller }) func setTeacherPrincipal() : async { #ok : Text; #err : Text } {
    switch (teacherPrincipal.value) {
      case null {
        teacherPrincipal.value := ?caller;
        #ok("Teacher principal registered: " # caller.toText())
      };
      case (?_) { #err("Teacher principal already set") };
    }
  };

  public query func getTeacherPrincipal() : async ?Text {
    switch (teacherPrincipal.value) {
      case (?p) { ?p.toText() };
      case null { null };
    }
  };

  public shared ({ caller }) func isTeacher() : async Bool {
    switch (teacherPrincipal.value) {
      case (?teacher) { Principal.equal(caller, teacher) };
      case null { false };
    }
  };

  include CoursesApi(courses, teacherPrincipal, courseIdCounter);
  include TestsApi(tests, questions);
  include NotesApi(notes);
  include ResultsApi(testResults);
  include AffairsApi(articles);
  include PaymentsApi(payments, enrollments);
  include AITestsApi(quotaCounts);
  include SamplePapersApi(samplePapers, teacherPrincipal);
  include EbooksApi(ebooks, teacherPrincipal);
  include AnswerNotesApi(answerNotes, teacherPrincipal);
  include VideosApi(videos, teacherPrincipal);
};
