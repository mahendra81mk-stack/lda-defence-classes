import Map "mo:core/Map";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Types "../types/sample-papers";
import SamplePaperLib "../lib/sample-papers";

mixin (samplePapers : Map.Map<Text, Types.SamplePaper>, teacherPrincipal : { var value : ?Principal }) {

  public query func getSamplePapers() : async [Types.SamplePaper] {
    SamplePaperLib.getSamplePapers(samplePapers)
  };

  public query func getSamplePapersByExam(examCategory : Text) : async [Types.SamplePaper] {
    SamplePaperLib.getSamplePapersByExam(samplePapers, examCategory)
  };

  public shared ({ caller }) func addSamplePaper(input : Types.SamplePaperInput) : async { #ok : Text; #err : Text } {
    switch (teacherPrincipal.value) {
      case (?teacher) {
        if (not Principal.equal(caller, teacher)) {
          return #err("Unauthorized: only the teacher can upload sample papers");
        };
        #ok(SamplePaperLib.addSamplePaper(samplePapers, input))
      };
      case null { #err("Teacher not registered yet") };
    }
  };

  public shared ({ caller }) func trackDownload(id : Text) : async Bool {
    SamplePaperLib.incrementDownload(samplePapers, id)
  };

  public shared ({ caller }) func incrementDownloadCount(paperId : Text) : async () {
    ignore SamplePaperLib.incrementDownload(samplePapers, paperId)
  };

};
