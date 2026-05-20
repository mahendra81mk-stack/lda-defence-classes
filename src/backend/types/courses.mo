module {
  public type CourseCategory = { #Defence; #SSC; #Railway; #Police; #Subject; #Physical };

  public type Course = {
    id : Text;
    title : Text;
    subtitle : Text;
    category : CourseCategory;
    subcategory : Text;
    teacherName : Text;
    batchStartDate : Text;
    price : Nat;
    originalPrice : Nat;
    isFree : Bool;
    description : Text;
    modules : [Text];
    thumbnailUrl : Text;
    durationWeeks : ?Nat;
    examTags : [Text];
    level : Text;
    uploadedAt : Int;
    isTeacherUploaded : Bool;
  };

  public type CourseInput = {
    title : Text;
    subtitle : Text;
    category : Text;
    price : Nat;
    originalPrice : Nat;
    durationWeeks : Nat;
    description : Text;
    thumbnailUrl : Text;
    batchStartDate : Text;
    examTags : [Text];
    level : Text;
  };
};
