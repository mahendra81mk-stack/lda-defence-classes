import Map "mo:core/Map";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Types "../types/ebooks";
import EbooksLib "../lib/ebooks";

mixin (ebooks : Map.Map<Text, Types.Ebook>, teacherPrincipal : { var value : ?Principal }) {

  public query func getEbooks() : async [Types.Ebook] {
    EbooksLib.getEbooks(ebooks)
  };

  public query func getEbooksByCategory(category : Text) : async [Types.Ebook] {
    EbooksLib.getEbooksByCategory(ebooks, category)
  };

  public shared ({ caller }) func addEbook(input : Types.EbookInput) : async { #ok : Types.Ebook; #err : Text } {
    switch (teacherPrincipal.value) {
      case (?teacher) {
        if (not Principal.equal(caller, teacher)) {
          return #err("Unauthorized: only the teacher can upload ebooks");
        };
        #ok(EbooksLib.addEbook(ebooks, input))
      };
      case null { #err("Teacher not registered yet") };
    }
  };

  public shared ({ caller }) func incrementEbookDownload(id : Text) : async () {
    EbooksLib.incrementDownload(ebooks, id)
  };

};
