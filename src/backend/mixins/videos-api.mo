import Map "mo:core/Map";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Types "../types/videos";
import VideosLib "../lib/videos";

mixin (videos : Map.Map<Text, Types.VideoLesson>, teacherPrincipal : { var value : ?Principal }) {

  public query func getVideos() : async [Types.VideoLesson] {
    VideosLib.getVideos(videos)
  };

  public query func getVideosBySubject(subject : Text) : async [Types.VideoLesson] {
    VideosLib.getVideosBySubject(videos, subject)
  };

  public query func getVideo(id : Text) : async ?Types.VideoLesson {
    VideosLib.getVideo(videos, id)
  };

  public shared ({ caller }) func addVideo(input : Types.VideoLessonInput) : async { #ok : Text; #err : Text } {
    switch (teacherPrincipal.value) {
      case (?teacher) {
        if (not Principal.equal(caller, teacher)) {
          return #err("Unauthorized: only the teacher can upload videos");
        };
        #ok(VideosLib.addVideo(videos, input))
      };
      case null { #err("Teacher not registered yet") };
    }
  };

  public shared ({ caller }) func deleteVideo(id : Text) : async { #ok : Bool; #err : Text } {
    switch (teacherPrincipal.value) {
      case (?teacher) {
        if (not Principal.equal(caller, teacher)) {
          return #err("Unauthorized: only the teacher can delete videos");
        };
        #ok(VideosLib.deleteVideo(videos, id))
      };
      case null { #err("Teacher not registered yet") };
    }
  };

  public shared ({ caller }) func incrementVideoView(id : Text) : async () {
    VideosLib.incrementViewCount(videos, id)
  };

};
