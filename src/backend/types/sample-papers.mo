module {
  public type SamplePaper = {
    id : Text;
    title : Text;
    examCategory : Text;
    subject : Text;
    year : Text;
    fileUrl : Text;
    fileName : Text;
    fileSize : Text;
    uploadedAt : Int;
    downloadCount : Nat;
    description : Text;
  };

  public type SamplePaperInput = {
    title : Text;
    examCategory : Text;
    subject : Text;
    year : Text;
    fileUrl : Text;
    fileName : Text;
    fileSize : Text;
    description : Text;
  };
};
