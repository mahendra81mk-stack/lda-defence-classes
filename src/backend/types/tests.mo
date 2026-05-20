module {
  public type TestSeries = {
    id : Text;
    title : Text;
    category : Text;
    subtitle : Text;
    price : Nat;
    totalQuestions : Nat;
    duration : Nat;
    thumbnailUrl : Text;
  };

  public type Question = {
    id : Text;
    testId : Text;
    questionText : Text;
    options : [Text];
    correctOptionIndex : Nat;
    explanation : Text;
  };
};
