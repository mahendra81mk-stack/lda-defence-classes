import Map "mo:core/Map";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Int "mo:core/Int";
import Types "../types/videos";

module {
  public type VideoLesson = Types.VideoLesson;
  public type VideoLessonInput = Types.VideoLessonInput;

  func generateId(store : Map.Map<Text, VideoLesson>) : Text {
    let size = store.values().toArray().size();
    "vid-" # debug_show(size + 1)
  };

  public func addVideo(store : Map.Map<Text, VideoLesson>, input : VideoLessonInput) : Text {
    let id = generateId(store);
    let video : VideoLesson = {
      id;
      title = input.title;
      subject = input.subject;
      level = input.level;
      instructorName = input.instructorName;
      fileUrl = input.fileUrl;
      fileName = input.fileName;
      fileSize = input.fileSize;
      duration = input.duration;
      scheduledAt = input.scheduledAt;
      description = input.description;
      uploadedAt = Time.now();
      viewCount = 0;
    };
    store.add(id, video);
    id
  };

  public func getVideos(store : Map.Map<Text, VideoLesson>) : [VideoLesson] {
    let all = store.values().toArray();
    all.sort<VideoLesson>(func(a, b) { Int.compare(b.scheduledAt, a.scheduledAt) })
  };

  public func getVideosBySubject(store : Map.Map<Text, VideoLesson>, subject : Text) : [VideoLesson] {
    let filtered = store.values().toArray().filter(func(v) { v.subject == subject });
    filtered.sort<VideoLesson>(func(a, b) { Int.compare(b.scheduledAt, a.scheduledAt) })
  };

  public func getVideo(store : Map.Map<Text, VideoLesson>, id : Text) : ?VideoLesson {
    store.get(id)
  };

  public func deleteVideo(store : Map.Map<Text, VideoLesson>, id : Text) : Bool {
    switch (store.get(id)) {
      case null { false };
      case (?_) {
        store.remove(id);
        true
      };
    }
  };

  public func incrementViewCount(store : Map.Map<Text, VideoLesson>, id : Text) : () {
    switch (store.get(id)) {
      case null {};
      case (?video) {
        let updated : VideoLesson = { video with viewCount = video.viewCount + 1 };
        store.add(id, updated);
      };
    }
  };
};
