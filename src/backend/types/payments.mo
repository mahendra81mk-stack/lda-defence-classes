module {
  public type PaymentStatus = { #Pending; #Approved; #Rejected };

  public type Payment = {
    id : Text;
    userId : Text;
    courseId : Text;
    amount : Nat;
    upiId : Text;
    screenshotUrl : Text;
    status : PaymentStatus;
    submittedAt : Int;
  };
};
