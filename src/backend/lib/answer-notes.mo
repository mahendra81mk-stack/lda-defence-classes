import Map "mo:core/Map";
import Time "mo:core/Time";
import Types "../types/answer-notes";

module {
  public type AnswerNote = Types.AnswerNote;
  public type AnswerNoteInput = Types.AnswerNoteInput;

  func generateId(store : Map.Map<Text, AnswerNote>) : Text {
    let size = store.values().toArray().size();
    "an-" # debug_show(size + 1)
  };

  public func addAnswerNote(store : Map.Map<Text, AnswerNote>, input : AnswerNoteInput) : AnswerNote {
    let id = generateId(store);
    let note : AnswerNote = {
      id;
      title = input.title;
      courseCategory = input.courseCategory;
      batchName = input.batchName;
      topicsCovered = input.topicsCovered;
      fileUrl = input.fileUrl;
      fileName = input.fileName;
      fileSize = input.fileSize;
      uploadedAt = Time.now();
      downloadCount = 0;
      description = input.description;
    };
    store.add(id, note);
    note
  };

  public func getAnswerNotes(store : Map.Map<Text, AnswerNote>) : [AnswerNote] {
    store.values().toArray()
  };

  public func getAnswerNote(store : Map.Map<Text, AnswerNote>, id : Text) : ?AnswerNote {
    store.get(id)
  };

  public func deleteAnswerNote(store : Map.Map<Text, AnswerNote>, id : Text) : Bool {
    switch (store.get(id)) {
      case null { false };
      case (?_) {
        store.remove(id);
        true
      };
    }
  };

  public func incrementAnswerNoteDownload(store : Map.Map<Text, AnswerNote>, id : Text) : () {
    switch (store.get(id)) {
      case null {};
      case (?note) {
        let updated : AnswerNote = { note with downloadCount = note.downloadCount + 1 };
        store.add(id, updated);
      };
    }
  };
};
