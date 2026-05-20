import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Types "../types/ebooks";

module {
  public type Ebook = Types.Ebook;
  public type EbookInput = Types.EbookInput;

  func generateId(store : Map.Map<Text, Ebook>) : Text {
    let size = store.values().toArray().size();
    "eb-" # debug_show(size + 1)
  };

  public func addEbook(store : Map.Map<Text, Ebook>, input : EbookInput) : Ebook {
    let id = generateId(store);
    let ebook : Ebook = {
      id;
      title = input.title;
      author = input.author;
      category = input.category;
      subject = input.subject;
      description = input.description;
      fileUrl = input.fileUrl;
      fileName = input.fileName;
      fileSize = input.fileSize;
      uploadedAt = Time.now();
      downloadCount = 0;
      tags = input.tags;
    };
    store.add(id, ebook);
    ebook
  };

  public func getEbooks(store : Map.Map<Text, Ebook>) : [Ebook] {
    store.values().toArray()
  };

  public func getEbooksByCategory(store : Map.Map<Text, Ebook>, category : Text) : [Ebook] {
    store.values().filter(func(e : Ebook) : Bool { e.category == category }).toArray()
  };

  public func getEbookById(store : Map.Map<Text, Ebook>, id : Text) : ?Ebook {
    store.get(id)
  };

  public func incrementDownload(store : Map.Map<Text, Ebook>, id : Text) : () {
    switch (store.get(id)) {
      case null {};
      case (?ebook) {
        let updated : Ebook = { ebook with downloadCount = ebook.downloadCount + 1 };
        store.add(id, updated);
      };
    }
  };

  public func seedEbooks(store : Map.Map<Text, Ebook>) {
    let seeds : [(Text, Text, Text, Text, Text, Text, Text, Nat, [Text])] = [
      (
        "Army GD Complete Guide 2026",
        "Mahendra Sir",
        "Army GD",
        "Full Syllabus",
        "Complete Army GD preparation ebook covering CEE pattern, Physical Test tips, Maths shortcuts, Reasoning tricks, and GK capsule for 2026 batch.",
        "#ebook-army-gd-2026",
        "army-gd-complete-guide-2026.pdf",
        3145728,
        ["Army GD", "CEE", "Maths", "Reasoning", "GK"]
      ),
      (
        "SSC GD Constable Master Book 2026",
        "Mahendra Sir",
        "SSC GD",
        "Full Syllabus",
        "Comprehensive SSC GD study material with 50 practice sets, previous year papers, and detailed solutions. Bilingual Hindi/English.",
        "#ebook-ssc-gd-2026",
        "ssc-gd-master-book-2026.pdf",
        4194304,
        ["SSC GD", "Constable", "Practice Sets", "PYQ"]
      ),
      (
        "Air Force Agniveer Vayu Study Material",
        "Mahendra Sir",
        "Air Force",
        "Full Syllabus",
        "Air Force Agniveer Vayu complete study guide — Science, Maths, English, and Reasoning chapters with solved examples and model tests.",
        "#ebook-airforce-agniveer",
        "airforce-agniveer-vayu-guide.pdf",
        2621440,
        ["Air Force", "Agniveer", "Science", "Maths"]
      ),
      (
        "Indian Navy MR/AA Preparation Book",
        "Mahendra Sir",
        "Navy",
        "Full Syllabus",
        "Complete preparation material for Indian Navy MR and AA exams including Science, Maths, GK, and English sections with Hinglish notes.",
        "#ebook-navy-mr-aa",
        "navy-mr-aa-preparation.pdf",
        2097152,
        ["Navy", "MR", "AA", "Science", "GK"]
      ),
      (
        "NDA Mathematics Crash Course",
        "Mahendra Sir",
        "NDA",
        "Mathematics",
        "NDA Maths crash course covering Algebra, Trigonometry, Calculus, Statistics, and Vector Algebra with 500+ solved questions and shortcuts.",
        "#ebook-nda-maths",
        "nda-maths-crash-course.pdf",
        3670016,
        ["NDA", "Mathematics", "Algebra", "Trigonometry"]
      ),
      (
        "MP Police Constable GK Capsule 2026",
        "Mahendra Sir",
        "Police",
        "General Knowledge",
        "MP Police special GK capsule — MP State GK, Current Affairs, History, Geography, and Polity. Exam-focused short notes in Hinglish.",
        "#ebook-mp-police-gk",
        "mp-police-gk-capsule-2026.pdf",
        1572864,
        ["Police", "MP Police", "GK", "Current Affairs"]
      ),
      (
        "Forest Guard Exam Complete Notes",
        "Mahendra Sir",
        "Forest Guard",
        "Full Syllabus",
        "Forest Guard exam notes covering Forestry basics, Environment & Ecology, Science, Maths, GK, and Reasoning. State-level exam focused.",
        "#ebook-forest-guard",
        "forest-guard-complete-notes.pdf",
        1835008,
        ["Forest Guard", "Ecology", "Environment", "Science"]
      ),
      (
        "Defence Exam Maths Tricks & Shortcuts",
        "Mahendra Sir",
        "Study Material",
        "Mathematics",
        "Ultimate Maths tricks and shortcuts for all defence and govt exams — Percentage, Profit & Loss, Time & Work, Speed, Algebra, and more.",
        "#ebook-maths-tricks",
        "defence-maths-tricks-shortcuts.pdf",
        2359296,
        ["Maths", "Shortcuts", "Tricks", "All Exams"]
      ),
    ];

    for ((title, author, category, subject, description, fileUrl, fileName, fileSize, tags) in seeds.vals()) {
      let id = generateId(store);
      let ebook : Ebook = {
        id;
        title;
        author;
        category;
        subject;
        description;
        fileUrl;
        fileName;
        fileSize;
        uploadedAt = 0;
        downloadCount = 0;
        tags;
      };
      store.add(id, ebook);
    };
  };
};
