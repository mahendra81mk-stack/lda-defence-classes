module {
  public type AnswerNote = {
    id : Text;
    title : Text;
    courseCategory : Text;
    batchName : Text;
    topicsCovered : Text;
    fileUrl : Text;
    fileName : Text;
    fileSize : Nat;
    uploadedAt : Int;
    downloadCount : Nat;
    description : Text;
  };

  public type AnswerNoteInput = {
    title : Text;
    courseCategory : Text;
    batchName : Text;
    topicsCovered : Text;
    fileUrl : Text;
    fileName : Text;
    fileSize : Nat;
    description : Text;
  };
};
