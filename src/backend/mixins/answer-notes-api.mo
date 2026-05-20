import Map "mo:core/Map";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Types "../types/answer-notes";
import AnswerNotesLib "../lib/answer-notes";

mixin (answerNotes : Map.Map<Text, Types.AnswerNote>, teacherPrincipal : { var value : ?Principal }) {

  public query func getAnswerNotes() : async [Types.AnswerNote] {
    AnswerNotesLib.getAnswerNotes(answerNotes)
  };

  public query func getAnswerNote(id : Text) : async ?Types.AnswerNote {
    AnswerNotesLib.getAnswerNote(answerNotes, id)
  };

  public shared ({ caller }) func addAnswerNote(input : Types.AnswerNoteInput) : async { #ok : Types.AnswerNote; #err : Text } {
    switch (teacherPrincipal.value) {
      case (?teacher) {
        if (not Principal.equal(caller, teacher)) {
          return #err("Unauthorized: only the teacher can upload answer notes");
        };
        #ok(AnswerNotesLib.addAnswerNote(answerNotes, input))
      };
      case null { #err("Teacher not registered yet") };
    }
  };

  public shared ({ caller }) func deleteAnswerNote(id : Text) : async { #ok : Bool; #err : Text } {
    switch (teacherPrincipal.value) {
      case (?teacher) {
        if (not Principal.equal(caller, teacher)) {
          return #err("Unauthorized: only the teacher can delete answer notes");
        };
        #ok(AnswerNotesLib.deleteAnswerNote(answerNotes, id))
      };
      case null { #err("Teacher not registered yet") };
    }
  };

  public shared ({ caller }) func incrementAnswerNoteDownload(id : Text) : async () {
    AnswerNotesLib.incrementAnswerNoteDownload(answerNotes, id)
  };

};
