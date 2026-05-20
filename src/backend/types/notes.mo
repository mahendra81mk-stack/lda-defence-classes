module {
  public type NoteSubject = { #Maths; #Reasoning; #English; #GKGS };

  public type Note = {
    id : Text;
    subject : NoteSubject;
    title : Text;
    chapter : Text;
    fileUrl : Text;
    fileSize : Text;
    uploadDate : Text;
  };
};
