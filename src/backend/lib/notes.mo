import List "mo:core/List";
import NoteTypes "../types/notes";

module {
  public type Note = NoteTypes.Note;
  public type NoteSubject = NoteTypes.NoteSubject;

  func subjectMatches(sub : NoteSubject, lbl : Text) : Bool {
    switch (sub) {
      case (#Maths) { lbl == "Maths" };
      case (#Reasoning) { lbl == "Reasoning" };
      case (#English) { lbl == "English" };
      case (#GKGS) { lbl == "GKGS" };
    }
  };

  public func getNotesBySubject(notes : List.List<Note>, subject : Text) : [Note] {
    notes.filter(func(n) { subjectMatches(n.subject, subject) }).toArray()
  };

  public func getAllNotes(notes : List.List<Note>) : [Note] {
    notes.toArray()
  };

  public func seedNotes(notes : List.List<Note>) {
    let seed : [Note] = [
      // Maths notes (5)
      { id = "m1"; subject = #Maths; title = "Number System Complete Notes"; chapter = "Chapter 1: Number System"; fileUrl = "https://example.com/notes/maths-number-system.pdf"; fileSize = "2.4 MB"; uploadDate = "2026-01-10" },
      { id = "m2"; subject = #Maths; title = "Algebra Basics to Advanced"; chapter = "Chapter 2: Algebra"; fileUrl = "https://example.com/notes/maths-algebra.pdf"; fileSize = "3.1 MB"; uploadDate = "2026-01-12" },
      { id = "m3"; subject = #Maths; title = "Geometry and Mensuration"; chapter = "Chapter 3: Geometry"; fileUrl = "https://example.com/notes/maths-geometry.pdf"; fileSize = "4.2 MB"; uploadDate = "2026-01-14" },
      { id = "m4"; subject = #Maths; title = "Trigonometry Complete Guide"; chapter = "Chapter 4: Trigonometry"; fileUrl = "https://example.com/notes/maths-trigonometry.pdf"; fileSize = "2.8 MB"; uploadDate = "2026-01-16" },
      { id = "m5"; subject = #Maths; title = "Percentage, Profit & Loss"; chapter = "Chapter 5: Arithmetic"; fileUrl = "https://example.com/notes/maths-arithmetic.pdf"; fileSize = "1.9 MB"; uploadDate = "2026-01-18" },
      // Reasoning notes (5)
      { id = "r1"; subject = #Reasoning; title = "Verbal Reasoning Complete Notes"; chapter = "Chapter 1: Verbal Reasoning"; fileUrl = "https://example.com/notes/reasoning-verbal.pdf"; fileSize = "2.2 MB"; uploadDate = "2026-01-10" },
      { id = "r2"; subject = #Reasoning; title = "Non-Verbal Reasoning Guide"; chapter = "Chapter 2: Non-Verbal Reasoning"; fileUrl = "https://example.com/notes/reasoning-nonverbal.pdf"; fileSize = "3.5 MB"; uploadDate = "2026-01-12" },
      { id = "r3"; subject = #Reasoning; title = "Blood Relations & Direction"; chapter = "Chapter 3: Blood Relations"; fileUrl = "https://example.com/notes/reasoning-blood-relations.pdf"; fileSize = "1.5 MB"; uploadDate = "2026-01-14" },
      { id = "r4"; subject = #Reasoning; title = "Coding-Decoding Master Notes"; chapter = "Chapter 4: Coding-Decoding"; fileUrl = "https://example.com/notes/reasoning-coding.pdf"; fileSize = "1.8 MB"; uploadDate = "2026-01-16" },
      { id = "r5"; subject = #Reasoning; title = "Series & Analogies Guide"; chapter = "Chapter 5: Series & Analogies"; fileUrl = "https://example.com/notes/reasoning-series.pdf"; fileSize = "2.0 MB"; uploadDate = "2026-01-18" },
      // English notes (5)
      { id = "e1"; subject = #English; title = "English Grammar Complete Guide"; chapter = "Chapter 1: Grammar Fundamentals"; fileUrl = "https://example.com/notes/english-grammar.pdf"; fileSize = "3.0 MB"; uploadDate = "2026-01-10" },
      { id = "e2"; subject = #English; title = "Vocabulary Builder 2000 Words"; chapter = "Chapter 2: Vocabulary"; fileUrl = "https://example.com/notes/english-vocabulary.pdf"; fileSize = "2.7 MB"; uploadDate = "2026-01-12" },
      { id = "e3"; subject = #English; title = "Comprehension Techniques"; chapter = "Chapter 3: Reading Comprehension"; fileUrl = "https://example.com/notes/english-comprehension.pdf"; fileSize = "1.6 MB"; uploadDate = "2026-01-14" },
      { id = "e4"; subject = #English; title = "Synonyms & Antonyms List"; chapter = "Chapter 4: Synonyms & Antonyms"; fileUrl = "https://example.com/notes/english-synonyms.pdf"; fileSize = "1.4 MB"; uploadDate = "2026-01-16" },
      { id = "e5"; subject = #English; title = "Error Detection & Sentence Correction"; chapter = "Chapter 5: Error Detection"; fileUrl = "https://example.com/notes/english-errors.pdf"; fileSize = "1.9 MB"; uploadDate = "2026-01-18" },
      // GK/GS notes (5)
      { id = "g1"; subject = #GKGS; title = "Indian History Complete Notes"; chapter = "Chapter 1: Indian History"; fileUrl = "https://example.com/notes/gk-history.pdf"; fileSize = "4.5 MB"; uploadDate = "2026-01-10" },
      { id = "g2"; subject = #GKGS; title = "Indian Geography & World Geography"; chapter = "Chapter 2: Geography"; fileUrl = "https://example.com/notes/gk-geography.pdf"; fileSize = "3.8 MB"; uploadDate = "2026-01-12" },
      { id = "g3"; subject = #GKGS; title = "Indian Polity & Constitution"; chapter = "Chapter 3: Polity"; fileUrl = "https://example.com/notes/gk-polity.pdf"; fileSize = "3.2 MB"; uploadDate = "2026-01-14" },
      { id = "g4"; subject = #GKGS; title = "General Science (Physics, Chemistry, Bio)"; chapter = "Chapter 4: General Science"; fileUrl = "https://example.com/notes/gk-science.pdf"; fileSize = "4.0 MB"; uploadDate = "2026-01-16" },
      { id = "g5"; subject = #GKGS; title = "Defence & Military GK"; chapter = "Chapter 5: Defence GK"; fileUrl = "https://example.com/notes/gk-defence.pdf"; fileSize = "2.5 MB"; uploadDate = "2026-01-18" },
    ];
    for (n in seed.vals()) {
      notes.add(n);
    };
  };
};
