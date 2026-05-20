import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import PaymentTypes "../types/payments";
import Common "../types/common";

module {
  public type Payment = PaymentTypes.Payment;
  public type PaymentStatus = PaymentTypes.PaymentStatus;
  public type Result<T> = Common.Result<T>;

  public func submitPayment(payments : List.List<Payment>, userId : Text, courseId : Text, amount : Nat, screenshotUrl : Text) : Result<Text> {
    let paymentId = "PAY-" # payments.size().toText();
    let payment : Payment = {
      id = paymentId;
      userId;
      courseId;
      amount;
      upiId = "11265694539@okbizaxis19";
      screenshotUrl;
      status = #Pending;
      submittedAt = Time.now();
    };
    payments.add(payment);
    #ok(paymentId)
  };

  public func getUserEnrolledCourses(enrollments : Map.Map<Text, List.List<Text>>, userId : Text) : [Text] {
    switch (enrollments.get(userId)) {
      case (?courseList) { courseList.toArray() };
      case null { [] };
    }
  };

  public func approvePayment(payments : List.List<Payment>, enrollments : Map.Map<Text, List.List<Text>>, paymentId : Text) : Result<Text> {
    switch (payments.findIndex(func(p) { p.id == paymentId })) {
      case (?idx) {
        let payment = payments.at(idx);
        payments.put(idx, { payment with status = #Approved });
        let userId = payment.userId;
        let courseId = payment.courseId;
        switch (enrollments.get(userId)) {
          case (?courses) { courses.add(courseId) };
          case null {
            let newList = List.empty<Text>();
            newList.add(courseId);
            enrollments.add(userId, newList);
          };
        };
        #ok("Payment approved and course enrolled")
      };
      case null { #err("Payment not found") };
    }
  };

  public func seedEnrollments(enrollments : Map.Map<Text, List.List<Text>>) {
    let demoList = List.empty<Text>();
    demoList.add("army-physical");
    demoList.add("running-1600m");
    demoList.add("current-affairs");
    enrollments.add("demo-user-1", demoList);
  };
};
