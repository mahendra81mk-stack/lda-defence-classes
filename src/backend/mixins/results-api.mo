import List "mo:core/List";
import ResultTypes "../types/results";
import ResultLib "../lib/results";

mixin (testResults : List.List<ResultTypes.TestResult>) {
  public func submitTestResult(userId : Text, userName : Text, testId : Text, score : Nat, totalQuestions : Nat, timeTaken : Nat) : async () {
    ResultLib.submitTestResult(testResults, userId, userName, testId, score, totalQuestions, timeTaken)
  };

  public query func getLeaderboard(testId : Text) : async [ResultLib.LeaderboardEntry] {
    ResultLib.getLeaderboard(testResults, testId)
  };

  public query func getUserResults(userId : Text) : async [ResultLib.TestResult] {
    ResultLib.getUserResults(testResults, userId)
  };
};
