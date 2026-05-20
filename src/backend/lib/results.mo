import List "mo:core/List";
import Array "mo:core/Array";
import Time "mo:core/Time";
import ResultTypes "../types/results";

module {
  public type TestResult = ResultTypes.TestResult;
  public type LeaderboardEntry = ResultTypes.LeaderboardEntry;

  public func submitTestResult(results : List.List<TestResult>, userId : Text, userName : Text, testId : Text, score : Nat, totalQuestions : Nat, timeTaken : Nat) {
    let result : TestResult = {
      userId;
      userName;
      testId;
      score;
      totalQuestions;
      timeTaken;
      completedAt = Time.now();
    };
    results.add(result);
  };

  public func getLeaderboard(results : List.List<TestResult>, testId : Text) : [LeaderboardEntry] {
    let testResultsArr = results.filter(func(r) { r.testId == testId }).toArray();
    let sorted = testResultsArr.sort(func(a, b) {
      if (a.score > b.score) { #less }
      else if (a.score < b.score) { #greater }
      else if (a.timeTaken < b.timeTaken) { #less }
      else { #greater }
    });
    sorted.mapEntries<TestResult, LeaderboardEntry>(func(r, i) {
      { rank = i + 1; userId = r.userId; userName = r.userName; testId = r.testId; score = r.score; totalQuestions = r.totalQuestions; timeTaken = r.timeTaken; completedAt = r.completedAt }
    })
  };

  public func getUserResults(results : List.List<TestResult>, userId : Text) : [TestResult] {
    results.filter(func(r) { r.userId == userId }).toArray()
  };

  public func seedLeaderboard(results : List.List<TestResult>) {
    let seed : [(Text, Text, Text, Nat, Nat, Nat, Int)] = [
      ("user-001", "Arjun Singh", "army-gd-mock-2026", 48, 50, 3420, 1736000000000000000),
      ("user-002", "Priya Sharma", "army-gd-mock-2026", 46, 50, 3180, 1736100000000000000),
      ("user-003", "Rahul Verma", "army-gd-mock-2026", 45, 50, 2950, 1736200000000000000),
      ("user-004", "Suresh Kumar", "army-gd-mock-2026", 44, 50, 3600, 1736300000000000000),
      ("user-005", "Anjali Devi", "army-gd-mock-2026", 42, 50, 3300, 1736400000000000000),
      ("user-006", "Vikram Yadav", "nda-mock-series", 140, 150, 8500, 1736500000000000000),
      ("user-007", "Neha Gupta", "nda-mock-series", 135, 150, 8200, 1736600000000000000),
      ("user-008", "Deepak Rao", "nda-mock-series", 130, 150, 8800, 1736700000000000000),
      ("user-009", "Sunita Patel", "ssc-gd-complete-test", 75, 80, 3400, 1736800000000000000),
      ("user-010", "Anil Joshi", "ssc-gd-complete-test", 72, 80, 3550, 1736900000000000000),
    ];
    for ((userId, userName, testId, score, total, timeTaken, completedAt) in seed.vals()) {
      results.add({ userId; userName; testId; score; totalQuestions = total; timeTaken; completedAt });
    };
  };
};
