module {
  public type TestResult = {
    userId : Text;
    userName : Text;
    testId : Text;
    score : Nat;
    totalQuestions : Nat;
    timeTaken : Nat;
    completedAt : Int;
  };

  public type LeaderboardEntry = {
    rank : Nat;
    userId : Text;
    userName : Text;
    testId : Text;
    score : Nat;
    totalQuestions : Nat;
    timeTaken : Nat;
    completedAt : Int;
  };
};
