import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import CourseTypes "../types/courses";
import CourseLib "../lib/courses";

mixin (courses : List.List<CourseTypes.Course>, teacherPrincipal : { var value : ?Principal }, courseIdCounter : { var value : Nat }) {

  public query func getCourses(category : Text) : async [CourseLib.Course] {
    CourseLib.getCourses(courses, category)
  };

  public query func getAllCourses() : async [CourseLib.Course] {
    CourseLib.getAllCourses(courses)
  };

  public query func getCourseById(id : Text) : async ?CourseLib.Course {
    CourseLib.getCourseById(courses, id)
  };

  public query func getTeacherCourses() : async [CourseLib.Course] {
    courses.filter(func(c) { c.isTeacherUploaded }).toArray()
  };

  public shared ({ caller }) func addCourse(input : CourseTypes.CourseInput) : async { #ok : CourseLib.Course; #err : Text } {
    switch (teacherPrincipal.value) {
      case (?teacher) {
        if (not Principal.equal(caller, teacher)) {
          return #err("Unauthorized: only the teacher can upload courses");
        };
        courseIdCounter.value += 1;
        let course = CourseLib.addCourse(input, caller, courseIdCounter.value);
        courses.add(course);
        #ok(course)
      };
      case null { #err("Teacher not registered yet") };
    }
  };

  public shared ({ caller }) func deleteCourse(courseId : Text) : async { #ok : (); #err : Text } {
    CourseLib.deleteCourse(courseId, courses, caller, teacherPrincipal.value)
  };

};
