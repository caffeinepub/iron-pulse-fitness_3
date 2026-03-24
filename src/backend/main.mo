import Array "mo:core/Array";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";

actor {
  type Submission = {
    name : Text;
    email : Text;
    message : Text;
  };

  module Submission {
    public func compare(sub1 : Submission, sub2 : Submission) : Order.Order {
      switch (sub1.name.compare(sub2.name)) {
        case (#equal) { sub1.email.compare(sub2.email) };
        case (order) { order };
      };
    };
  };

  let submissions = Map.empty<Nat, Submission>();

  let admins = Map.empty<Principal, Bool>();
  admins.add(Principal.fromText("aaaaa-aa"), true); // Temporary admin
  var nextId = 0;

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, message : Text) : async () {
    let submission : Submission = {
      name;
      email;
      message;
    };
    let id = nextId;
    submissions.add(id, submission);
    nextId += 1;
  };

  public query ({ caller }) func getAllSubmissions() : async [Submission] {
    if (not admins.containsKey(caller)) {
      Runtime.trap("Not authorized");
    };
    submissions.values().toArray().sort();
  };
};
