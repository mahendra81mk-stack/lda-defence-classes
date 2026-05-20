import List "mo:core/List";
import NoteTypes "../types/notes";
import NoteLib "../lib/notes";

mixin (notes : List.List<NoteTypes.Note>) {
  public query func getNotesBySubject(subject : Text) : async [NoteLib.Note] {
    NoteLib.getNotesBySubject(notes, subject)
  };

  public query func getAllNotes() : async [NoteLib.Note] {
    NoteLib.getAllNotes(notes)
  };
};
