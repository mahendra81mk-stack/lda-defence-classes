import List "mo:core/List";
import TestTypes "../types/tests";
import TestLib "../lib/tests";

mixin (tests : List.List<TestTypes.TestSeries>, questions : List.List<TestTypes.Question>) {
  public query func getTestSeries() : async [TestLib.TestSeries] {
    TestLib.getTestSeries(tests)
  };

  public query func getTestById(id : Text) : async ?TestLib.TestSeries {
    TestLib.getTestById(tests, id)
  };

  public query func getQuestions(testId : Text) : async [TestLib.Question] {
    TestLib.getQuestions(questions, testId)
  };
};
