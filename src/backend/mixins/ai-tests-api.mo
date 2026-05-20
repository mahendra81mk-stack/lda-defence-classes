import Map "mo:core/Map";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import AITestTypes "../types/ai-tests";
import AITestLib "../lib/ai-tests";

mixin (
  quotaCounts : Map.Map<Text, AITestTypes.DailyCount>,
) {
  // Generate AI-powered MCQ questions via OpenAI GPT API.
  // exam: one of 18 supported exams, subject: one of 7 subjects, difficulty: Easy/Medium/Hard
  // count: number of questions (recommended: 20 for daily, 50 for weekly, 100 for full mock)
  public shared ({ caller }) func generateAITest(
    exam : Text,
    subject : Text,
    difficulty : Text,
    count : Nat,
    userId : Text,
  ) : async { #ok : [AITestLib.Question]; #err : Text } {
    // Quota check — premium users are identified by non-empty userId prefix "premium:"
    let isPremium = userId.startsWith(#text "premium:");
    let allowed = AITestLib.checkAndIncrementQuota(quotaCounts, userId, isPremium);
    if (not allowed) {
      return #err("Daily quota exceeded. Free users get 1 AI test per day. Upgrade to premium for unlimited tests.");
    };

    let testId = exam # "-" # subject # "-" # difficulty # "-" # (Int.abs(Time.now())).toText();
    await AITestLib.generateQuestions(exam, subject, difficulty, count, testId);
  };

  // Returns the current quota status for the given userId.
  public query func getAITestQuota(userId : Text) : async AITestLib.QuotaStatus {
    let isPremium = userId.startsWith(#text "premium:");
    AITestLib.getQuotaStatus(quotaCounts, userId, isPremium);
  };
};
