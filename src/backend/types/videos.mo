module {
  public type VideoLesson = {
    id : Text;
    title : Text;
    subject : Text;
    level : Text;
    instructorName : Text;
    fileUrl : Text;
    fileName : Text;
    fileSize : Nat;
    duration : Text;
    scheduledAt : Int;
    description : Text;
    uploadedAt : Int;
    viewCount : Nat;
  };

  public type VideoLessonInput = {
    title : Text;
    subject : Text;
    level : Text;
    instructorName : Text;
    fileUrl : Text;
    fileName : Text;
    fileSize : Nat;
    duration : Text;
    scheduledAt : Int;
    description : Text;
  };
};
