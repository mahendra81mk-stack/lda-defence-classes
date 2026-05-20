import List "mo:core/List";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import CourseTypes "../types/courses";

module {
  public type Course = CourseTypes.Course;
  public type CourseCategory = CourseTypes.CourseCategory;
  public type CourseInput = CourseTypes.CourseInput;

  func textToCategory(cat : Text) : CourseCategory {
    switch (cat) {
      case "SSC" { #SSC };
      case "Railway" { #Railway };
      case "Police" { #Police };
      case "Subject" { #Subject };
      case "Physical" { #Physical };
      case _ { #Defence };
    }
  };

  func categoryMatches(cat : CourseCategory, lbl : Text) : Bool {
    switch (cat) {
      case (#Defence) { lbl == "Defence" };
      case (#SSC) { lbl == "SSC" };
      case (#Railway) { lbl == "Railway" };
      case (#Police) { lbl == "Police" };
      case (#Subject) { lbl == "Subject" };
      case (#Physical) { lbl == "Physical" };
    }
  };

  public func getCourses(courses : List.List<Course>, category : Text) : [Course] {
    courses.filter(func(c) { categoryMatches(c.category, category) }).toArray()
  };

  public func getAllCourses(courses : List.List<Course>) : [Course] {
    courses.toArray()
  };

  public func getCourseById(courses : List.List<Course>, id : Text) : ?Course {
    courses.find(func(c) { c.id == id })
  };

  public func addCourse(input : CourseInput, _teacherPrincipal : Principal, idCounter : Nat) : Course {
    let id = "teacher-course-" # idCounter.toText();
    {
      id;
      title = input.title;
      subtitle = input.subtitle;
      category = textToCategory(input.category);
      subcategory = input.category;
      teacherName = "Mahendra Sir";
      batchStartDate = input.batchStartDate;
      price = input.price;
      originalPrice = input.originalPrice;
      isFree = input.price == 0;
      description = input.description;
      modules = [];
      thumbnailUrl = input.thumbnailUrl;
      durationWeeks = ?input.durationWeeks;
      examTags = input.examTags;
      level = input.level;
      uploadedAt = Time.now();
      isTeacherUploaded = true;
    }
  };

  public func deleteCourse(courseId : Text, courses : List.List<Course>, caller : Principal, teacherPrincipal : ?Principal) : { #ok : (); #err : Text } {
    switch (teacherPrincipal) {
      case (?teacher) {
        if (not (caller == teacher)) {
          return #err("Unauthorized: only the teacher can delete courses");
        };
        let filtered = courses.filter(func(c : Course) : Bool { c.id != courseId });
        if (filtered.size() < courses.size()) {
          courses.clear();
          for (c in filtered.values()) { courses.add(c) };
          #ok(())
        } else { #err("Course not found") }
      };
      case null { #err("Teacher not registered yet") };
    }
  };

  public func seedCourses(courses : List.List<Course>) {
    let seed : [Course] = [
      // Army Courses
      { id = "army-gd-2026"; title = "Army GD Complete Batch 2026"; subtitle = "Complete preparation for Army GD exam"; category = #Defence; subcategory = "Army GD"; teacherName = "Maj. Rajesh Kumar"; batchStartDate = "2026-02-01"; price = 499; originalPrice = 799; isFree = false; description = "Full course covering all subjects for Army GD 2026 exam"; modules = ["Maths", "Reasoning", "GK/GS", "English", "Physical Prep"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Army+GD+2026"; durationWeeks = ?12; examTags = ["Army GD"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "army-technical"; title = "Army Technical Batch"; subtitle = "Technical entry scheme preparation"; category = #Defence; subcategory = "Army Technical"; teacherName = "Col. Suresh Singh"; batchStartDate = "2026-02-15"; price = 199; originalPrice = 399; isFree = false; description = "Complete preparation for Army Technical entry scheme"; modules = ["Physics", "Maths", "Chemistry", "GK"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Army+Technical"; durationWeeks = ?8; examTags = ["Army Technical"]; level = "Intermediate"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "army-clerk"; title = "Army Clerk (SKT) Course"; subtitle = "Clerk Store Keeper Technical batch"; category = #Defence; subcategory = "Army Clerk"; teacherName = "Subedar Ramesh"; batchStartDate = "2026-03-01"; price = 199; originalPrice = 399; isFree = false; description = "Comprehensive course for Army Clerk SKT exam"; modules = ["English", "Maths", "GK", "Computer"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Army+Clerk"; durationWeeks = ?8; examTags = ["Army Clerk"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "army-tradesman"; title = "Army Tradesman Course"; subtitle = "Tradesman exam preparation"; category = #Defence; subcategory = "Army Tradesman"; teacherName = "Havildar Vinod"; batchStartDate = "2026-03-10"; price = 99; originalPrice = 199; isFree = false; description = "Complete preparation for Army Tradesman exam"; modules = ["Maths", "Reasoning", "GK"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Army+Tradesman"; durationWeeks = ?6; examTags = ["Army Tradesman"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "agniveer-army"; title = "Agniveer Army Full Course"; subtitle = "Agniveer Sena complete batch"; category = #Defence; subcategory = "Agniveer Army"; teacherName = "Maj. Anil Sharma"; batchStartDate = "2026-01-20"; price = 499; originalPrice = 799; isFree = false; description = "Full preparation for Agniveer Army scheme"; modules = ["Maths", "Reasoning", "GK/GS", "Physical"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Agniveer+Army"; durationWeeks = ?10; examTags = ["Agniveer Army"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "army-physical"; title = "Army Physical Training Course"; subtitle = "Physical fitness for army exams"; category = #Physical; subcategory = "Army Physical"; teacherName = "PTI Ramakant"; batchStartDate = "2026-01-15"; price = 0; originalPrice = 0; isFree = true; description = "Free physical training guide for army aspirants"; modules = ["1600m Run", "Push-ups", "Pull-ups", "Long Jump"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Army+Physical"; durationWeeks = ?4; examTags = ["Army GD", "Army Physical"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      // Navy Courses
      { id = "navy-ssr"; title = "Navy SSR Complete Course"; subtitle = "Senior Secondary Recruit preparation"; category = #Defence; subcategory = "Navy SSR"; teacherName = "Cdr. Pradeep Nair"; batchStartDate = "2026-02-10"; price = 499; originalPrice = 799; isFree = false; description = "Complete Navy SSR exam preparation course"; modules = ["Maths", "Physics", "Chemistry", "English"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Navy+SSR"; durationWeeks = ?12; examTags = ["Navy SSR"]; level = "Intermediate"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "navy-mr"; title = "Navy MR Complete Course"; subtitle = "Matric Recruit complete batch"; category = #Defence; subcategory = "Navy MR"; teacherName = "Cdr. Pradeep Nair"; batchStartDate = "2026-02-20"; price = 199; originalPrice = 399; isFree = false; description = "Full preparation for Navy Matric Recruit exam"; modules = ["Maths", "Science", "GK"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Navy+MR"; durationWeeks = ?8; examTags = ["Navy MR"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "navy-combo"; title = "Navy SSR + MR Combo Batch"; subtitle = "Best value Navy preparation"; category = #Defence; subcategory = "Navy Combo"; teacherName = "Cdr. Pradeep Nair"; batchStartDate = "2026-02-10"; price = 499; originalPrice = 799; isFree = false; description = "Combined SSR and MR course at best price"; modules = ["Maths", "Physics", "Chemistry", "English", "Science", "GK"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Navy+Combo"; durationWeeks = ?16; examTags = ["Navy SSR", "Navy MR"]; level = "Intermediate"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "navy-agniveer"; title = "Navy Agniveer Batch"; subtitle = "Agniveer Vayu Sena preparation"; category = #Defence; subcategory = "Navy Agniveer"; teacherName = "Lt. Cdr. Anand"; batchStartDate = "2026-03-01"; price = 199; originalPrice = 399; isFree = false; description = "Complete batch for Navy Agniveer scheme"; modules = ["Maths", "Science", "GK", "English"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Navy+Agniveer"; durationWeeks = ?8; examTags = ["Navy Agniveer"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "navy-physical"; title = "Navy Physical+Written Combo"; subtitle = "Physical and written test prep"; category = #Defence; subcategory = "Navy Physical"; teacherName = "Lt. Cdr. Anand"; batchStartDate = "2026-03-15"; price = 99; originalPrice = 199; isFree = false; description = "Combined physical and written test preparation"; modules = ["Physical Fitness", "Written Test", "Interview Prep"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Navy+Physical"; durationWeeks = ?6; examTags = ["Navy"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      // Air Force Courses
      { id = "airforce-x"; title = "Air Force X Group Course"; subtitle = "Technical group complete batch"; category = #Defence; subcategory = "Air Force X"; teacherName = "Sqn Ldr. Vikram"; batchStartDate = "2026-02-05"; price = 499; originalPrice = 799; isFree = false; description = "Complete preparation for Air Force X Group exam"; modules = ["Physics", "Maths", "Reasoning", "English"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=AF+X+Group"; durationWeeks = ?12; examTags = ["Air Force X"]; level = "Intermediate"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "airforce-y"; title = "Air Force Y Group Course"; subtitle = "Non-technical group batch"; category = #Defence; subcategory = "Air Force Y"; teacherName = "Sqn Ldr. Vikram"; batchStartDate = "2026-02-12"; price = 199; originalPrice = 399; isFree = false; description = "Complete preparation for Air Force Y Group exam"; modules = ["Reasoning", "English", "GK/GS"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=AF+Y+Group"; durationWeeks = ?8; examTags = ["Air Force Y"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "airforce-xy-combo"; title = "Airforce XY Combo Batch"; subtitle = "X and Y group combined preparation"; category = #Defence; subcategory = "Air Force XY"; teacherName = "Sqn Ldr. Vikram"; batchStartDate = "2026-02-05"; price = 499; originalPrice = 799; isFree = false; description = "Combined X and Y group preparation at best value"; modules = ["Physics", "Maths", "Reasoning", "English", "GK/GS"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=AF+XY+Combo"; durationWeeks = ?16; examTags = ["Air Force X", "Air Force Y"]; level = "Intermediate"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "agniveer-vayu"; title = "Agniveer Vayu Full Course"; subtitle = "Air Force Agniveer complete batch"; category = #Defence; subcategory = "Agniveer Vayu"; teacherName = "Sqn Ldr. Manish"; batchStartDate = "2026-03-05"; price = 199; originalPrice = 399; isFree = false; description = "Full course for Agniveer Vayu scheme"; modules = ["Science & Maths", "Reasoning", "English", "GK"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Agniveer+Vayu"; durationWeeks = ?8; examTags = ["Agniveer Vayu"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "afcat"; title = "AFCAT Preparation Course"; subtitle = "Air Force Common Admission Test"; category = #Defence; subcategory = "AFCAT"; teacherName = "Wg Cdr. Harish"; batchStartDate = "2026-02-25"; price = 199; originalPrice = 399; isFree = false; description = "Complete AFCAT preparation for officer level entry"; modules = ["Verbal Ability", "Numerical Ability", "Reasoning", "Military Aptitude"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=AFCAT"; durationWeeks = ?8; examTags = ["AFCAT"]; level = "Advanced"; uploadedAt = 0; isTeacherUploaded = false },
      // Officer Level Courses
      { id = "nda-foundation"; title = "NDA Foundation Batch (Class 10-12)"; subtitle = "NDA preparation from school level"; category = #Defence; subcategory = "NDA"; teacherName = "Col. Ravi Yadav"; batchStartDate = "2026-01-25"; price = 499; originalPrice = 799; isFree = false; description = "Long-term NDA foundation course for class 10-12 students"; modules = ["Maths", "Physics", "Chemistry", "English", "History", "GK"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=NDA+Foundation"; durationWeeks = ?24; examTags = ["NDA"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "nda-complete"; title = "NDA Complete Course"; subtitle = "Full NDA written exam preparation"; category = #Defence; subcategory = "NDA"; teacherName = "Col. Ravi Yadav"; batchStartDate = "2026-02-01"; price = 499; originalPrice = 799; isFree = false; description = "Complete NDA written examination preparation course"; modules = ["Maths", "GAT", "English", "Science", "Current Affairs"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=NDA+Complete"; durationWeeks = ?16; examTags = ["NDA"]; level = "Intermediate"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "cds-complete"; title = "CDS Complete Course"; subtitle = "Combined Defence Services exam prep"; category = #Defence; subcategory = "CDS"; teacherName = "Brig. S.K. Sharma"; batchStartDate = "2026-02-08"; price = 499; originalPrice = 799; isFree = false; description = "Complete CDS exam preparation for all three academies"; modules = ["English", "GK", "Maths", "Interview Prep"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=CDS+Complete"; durationWeeks = ?16; examTags = ["CDS"]; level = "Advanced"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "afcat-ssb"; title = "AFCAT + SSB Interview Course"; subtitle = "Technical and interview preparation"; category = #Defence; subcategory = "AFCAT"; teacherName = "Wg Cdr. Harish"; batchStartDate = "2026-03-01"; price = 499; originalPrice = 799; isFree = false; description = "Combined AFCAT written and SSB interview preparation"; modules = ["AFCAT Written", "SSB Psychology", "GTO Tasks", "Interview"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=AFCAT+SSB"; durationWeeks = ?12; examTags = ["AFCAT", "SSB"]; level = "Advanced"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "ssb-special"; title = "SSB Interview Special Batch"; subtitle = "Services Selection Board interview prep"; category = #Defence; subcategory = "SSB"; teacherName = "Col. Ravi Yadav"; batchStartDate = "2026-02-20"; price = 499; originalPrice = 799; isFree = false; description = "Intensive SSB interview preparation with psychology tests"; modules = ["OIR", "PPDT", "TAT", "WAT", "SRT", "GTO", "Interview"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=SSB+Special"; durationWeeks = ?8; examTags = ["SSB"]; level = "Advanced"; uploadedAt = 0; isTeacherUploaded = false },
      // Paramilitary Courses
      { id = "ssc-gd-constable"; title = "SSC GD Constable Full Course"; subtitle = "Central Armed Police Forces exam prep"; category = #SSC; subcategory = "SSC GD"; teacherName = "Mohit Kapoor"; batchStartDate = "2026-01-20"; price = 499; originalPrice = 799; isFree = false; description = "Complete SSC GD Constable exam preparation"; modules = ["Maths", "Reasoning", "English/Hindi", "GK/GS"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=SSC+GD"; durationWeeks = ?12; examTags = ["SSC GD"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "crpf-tradesman"; title = "CRPF Tradesman Batch"; subtitle = "Central Reserve Police Force prep"; category = #Police; subcategory = "CRPF"; teacherName = "Inspector Rahul"; batchStartDate = "2026-03-10"; price = 199; originalPrice = 399; isFree = false; description = "Complete CRPF Tradesman examination preparation"; modules = ["Maths", "Reasoning", "GK", "Trade Theory"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=CRPF+Tradesman"; durationWeeks = ?8; examTags = ["CRPF"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "bsf-cisf-itbp"; title = "BSF/CISF/ITBP Course"; subtitle = "Border and industrial security forces"; category = #Police; subcategory = "BSF/CISF"; teacherName = "Inspector Rahul"; batchStartDate = "2026-03-05"; price = 199; originalPrice = 399; isFree = false; description = "Comprehensive preparation for BSF, CISF, and ITBP exams"; modules = ["Maths", "Reasoning", "GK", "Current Affairs"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=BSF+CISF+ITBP"; durationWeeks = ?8; examTags = ["BSF", "CISF", "ITBP"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "delhi-police"; title = "Delhi Police Constable Course"; subtitle = "Delhi Police exam preparation"; category = #Police; subcategory = "Delhi Police"; teacherName = "SI Deepak"; batchStartDate = "2026-02-15"; price = 199; originalPrice = 399; isFree = false; description = "Complete Delhi Police Constable exam preparation"; modules = ["Maths", "Reasoning", "Hindi/English", "GK/GS"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Delhi+Police"; durationWeeks = ?8; examTags = ["Delhi Police"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      // Subject Wise Courses
      { id = "maths-complete"; title = "Maths Complete Course"; subtitle = "All topics from basics to advanced"; category = #Subject; subcategory = "Maths"; teacherName = "Rakesh Yadav"; batchStartDate = "2026-01-15"; price = 199; originalPrice = 399; isFree = false; description = "Complete mathematics course covering all exam topics"; modules = ["Number System", "Algebra", "Geometry", "Mensuration", "Trigonometry"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Maths+Complete"; durationWeeks = ?10; examTags = ["All Exams"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "reasoning-master"; title = "Reasoning Master Batch"; subtitle = "Verbal and non-verbal reasoning"; category = #Subject; subcategory = "Reasoning"; teacherName = "Neetu Singh"; batchStartDate = "2026-01-20"; price = 99; originalPrice = 199; isFree = false; description = "Master verbal and non-verbal reasoning for all exams"; modules = ["Verbal Reasoning", "Non-Verbal", "Analytical", "Puzzles"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Reasoning"; durationWeeks = ?6; examTags = ["All Exams"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "gkgs-complete"; title = "GK/GS Complete Course"; subtitle = "General Knowledge and Science"; category = #Subject; subcategory = "GK/GS"; teacherName = "Praveen Kumar"; batchStartDate = "2026-01-25"; price = 99; originalPrice = 199; isFree = false; description = "Comprehensive GK and GS course for defence exams"; modules = ["History", "Geography", "Polity", "Science", "Current Affairs"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=GK+GS"; durationWeeks = ?8; examTags = ["All Exams"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "current-affairs"; title = "Current Affairs Daily Course"; subtitle = "Daily current affairs updates"; category = #Subject; subcategory = "Current Affairs"; teacherName = "News Team"; batchStartDate = "2026-01-01"; price = 0; originalPrice = 0; isFree = true; description = "Free daily current affairs for all competitive exams"; modules = ["Defence", "Economy", "Sports", "Politics", "International"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Current+Affairs"; durationWeeks = ?52; examTags = ["All Exams"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "english-hindi"; title = "English/Hindi Course"; subtitle = "Language skills for exams"; category = #Subject; subcategory = "English"; teacherName = "Anita Sharma"; batchStartDate = "2026-02-01"; price = 99; originalPrice = 199; isFree = false; description = "English and Hindi language skills for competitive exams"; modules = ["Grammar", "Vocabulary", "Comprehension", "Writing"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=English+Hindi"; durationWeeks = ?8; examTags = ["All Exams"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      // Physical Training
      { id = "running-1600m"; title = "Army Running Training (1600m)"; subtitle = "Build stamina for army run"; category = #Physical; subcategory = "Running"; teacherName = "PTI Ramakant"; batchStartDate = "2026-01-10"; price = 0; originalPrice = 0; isFree = true; description = "Free 1600m running training program for army aspirants"; modules = ["Warm Up", "Interval Training", "Stamina Building", "Race Day Prep"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=1600m+Run"; durationWeeks = ?4; examTags = ["Army GD", "Army Physical"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "pushup-pullup"; title = "Push-up / Pull-up Training"; subtitle = "Upper body strength training"; category = #Physical; subcategory = "Strength"; teacherName = "PTI Ramakant"; batchStartDate = "2026-01-10"; price = 0; originalPrice = 0; isFree = true; description = "Free push-up and pull-up training guide"; modules = ["Beginner", "Intermediate", "Advanced", "Army Standard"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Pushup+Pullup"; durationWeeks = ?4; examTags = ["Army GD", "Army Physical"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "jump-training"; title = "Long Jump / High Jump Guide"; subtitle = "Jump training for army selection"; category = #Physical; subcategory = "Jumping"; teacherName = "PTI Suresh"; batchStartDate = "2026-01-10"; price = 0; originalPrice = 0; isFree = true; description = "Complete long jump and high jump training guide"; modules = ["Technique", "Practice Drills", "Strength", "Competition Prep"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Jump+Training"; durationWeeks = ?4; examTags = ["Army GD", "Army Physical"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "full-physical"; title = "Full Physical Test Preparation"; subtitle = "Complete physical fitness program"; category = #Physical; subcategory = "Full Fitness"; teacherName = "PTI Ramakant"; batchStartDate = "2026-01-15"; price = 99; originalPrice = 199; isFree = false; description = "Complete physical fitness program for all army tests"; modules = ["Running", "Push-ups", "Pull-ups", "Jumps", "Beam Balance"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Full+Physical"; durationWeeks = ?6; examTags = ["Army GD", "Army Physical"]; level = "Intermediate"; uploadedAt = 0; isTeacherUploaded = false },
      // Special Batches
      { id = "army-gd-crash"; title = "Army GD Crash Course (30 Days)"; subtitle = "Intensive 30-day preparation"; category = #Defence; subcategory = "Army GD"; teacherName = "Maj. Rajesh Kumar"; batchStartDate = "2026-04-01"; price = 499; originalPrice = 799; isFree = false; description = "30-day intensive crash course for Army GD exam"; modules = ["Quick Revision Maths", "Reasoning Speed", "GK Capsule", "Mock Tests"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Army+GD+Crash"; durationWeeks = ?4; examTags = ["Army GD"]; level = "Advanced"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "sscgd-army-combo"; title = "SSC GD + Army Combo Batch"; subtitle = "Two-in-one preparation course"; category = #Defence; subcategory = "Combo"; teacherName = "Mohit Kapoor"; batchStartDate = "2026-02-01"; price = 499; originalPrice = 799; isFree = false; description = "Combined SSC GD and Army preparation at best price"; modules = ["Maths", "Reasoning", "GK/GS", "English/Hindi", "Physical"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=SSC+GD+Army"; durationWeeks = ?16; examTags = ["SSC GD", "Army GD"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "defence-allinone"; title = "Defence All-in-One Batch"; subtitle = "Complete defence preparation"; category = #Defence; subcategory = "All Defence"; teacherName = "Expert Panel"; batchStartDate = "2026-01-20"; price = 499; originalPrice = 799; isFree = false; description = "One batch for all defence exams - Army, Navy, Air Force"; modules = ["Maths", "Reasoning", "GK/GS", "English", "Science", "Physical"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Defence+All+in+One"; durationWeeks = ?20; examTags = ["Army GD", "Navy", "Air Force"]; level = "Beginner"; uploadedAt = 0; isTeacherUploaded = false },
      { id = "pyq-batch"; title = "Previous Year Questions (PYQ) Batch"; subtitle = "Practice with real exam questions"; category = #Subject; subcategory = "PYQ"; teacherName = "Expert Panel"; batchStartDate = "2026-01-15"; price = 199; originalPrice = 399; isFree = false; description = "Practice with 10 years of previous year questions for all exams"; modules = ["Army GD PYQ", "Navy PYQ", "Air Force PYQ", "SSC GD PYQ"]; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=PYQ+Batch"; durationWeeks = ?8; examTags = ["All Exams"]; level = "Intermediate"; uploadedAt = 0; isTeacherUploaded = false },
    ];
    for (c in seed.vals()) {
      courses.add(c);
    };
  };
};
