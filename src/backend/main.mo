import Array "mo:core/Array";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Text "mo:core/Text";

actor {
  let applicationsMap = Map.empty<Principal, Application>();

  type Application = {
    name : Text;
    email : Text;
    motivation : Text;
  };

  module Application {
    public func compare(application1 : Application, application2 : Application) : Order.Order {
      switch (Text.compare(application1.name, application2.name)) {
        case (#equal) { Text.compare(application1.email, application2.email) };
	      case (order) { order };
      };
    };
  };

  public shared ({ caller }) func submitApplication(name : Text, email : Text, motivation : Text) : async () {
    if (applicationsMap.containsKey(caller)) { Runtime.trap("This applicant is already registered.") };
    let application : Application = {
      name;
      email;
      motivation;
    };
    applicationsMap.add(caller, application);
  };

  public query ({ caller }) func getApplications() : async [Application] {
    applicationsMap.values().toArray().sort();
  };
};
