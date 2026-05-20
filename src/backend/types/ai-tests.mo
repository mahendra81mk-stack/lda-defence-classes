import TestTypes "tests";

module {
  public type Question = TestTypes.Question;

  public type AITestRequest = {
    exam : Text;
    subject : Text;
    difficulty : Text;
    count : Nat;
    userId : Text;
  };

  public type AITestResult = {
    questions : [Question];
    generatedAt : Int;
    exam : Text;
    subject : Text;
  };

  public type QuotaStatus = {
    used : Nat;
    limit : Nat;
    isPremium : Bool;
    resetsAt : Text;
  };

  public type DailyCount = {
    count : Nat;
    date : Text;
  };
};
