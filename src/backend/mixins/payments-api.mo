import List "mo:core/List";
import Map "mo:core/Map";
import PaymentTypes "../types/payments";
import PaymentLib "../lib/payments";
import Common "../types/common";

mixin (payments : List.List<PaymentTypes.Payment>, enrollments : Map.Map<Text, List.List<Text>>) {
  public func submitPayment(userId : Text, courseId : Text, amount : Nat, screenshotUrl : Text) : async Common.Result<Text> {
    PaymentLib.submitPayment(payments, userId, courseId, amount, screenshotUrl)
  };

  public query func getUserEnrolledCourses(userId : Text) : async [Text] {
    PaymentLib.getUserEnrolledCourses(enrollments, userId)
  };
};
