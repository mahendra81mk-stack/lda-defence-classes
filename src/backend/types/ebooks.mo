module {
  public type Ebook = {
    id : Text;
    title : Text;
    author : Text;
    category : Text;
    subject : Text;
    description : Text;
    fileUrl : Text;
    fileName : Text;
    fileSize : Nat;
    uploadedAt : Int;
    downloadCount : Nat;
    tags : [Text];
  };

  public type EbookInput = {
    title : Text;
    author : Text;
    category : Text;
    subject : Text;
    description : Text;
    fileUrl : Text;
    fileName : Text;
    fileSize : Nat;
    tags : [Text];
  };
};
