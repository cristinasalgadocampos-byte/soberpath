import Types "../types/sobriety";
import Common "../types/common";
import SobrietyLib "../lib/sobriety";
import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

mixin (
  addictions : Map.Map<Common.UserId, List.List<Types.AddictionInternal>>,
  users : Map.Map<Common.UserId, Types.UserState>,
) {
  // ── Addiction management ──────────────────────────────────────────────────

  /// Add a new addiction to track (contract: addAddiction)
  public shared ({ caller }) func addAddiction(req : Types.AddAddictionRequest) : async Types.Addiction {
    if (caller.isAnonymous()) { Runtime.trap("Anonymous callers not allowed") };
    let now = Time.now();
    let result = SobrietyLib.addAddiction(addictions, users, caller, req, now);
    // Check milestones after creation (day 0 — none will fire, but wires the flow)
    switch (SobrietyLib.findAddiction(addictions, caller, result.id)) {
      case (?entry) { SobrietyLib.checkAndAwardMilestones(entry, now) };
      case null {};
    };
    result
  };

  /// Get a single addiction by id (contract: getAddiction)
  public shared query ({ caller }) func getAddiction(addictionId : Common.AddictionId) : async ?Types.Addiction {
    if (caller.isAnonymous()) { return null };
    switch (SobrietyLib.findAddiction(addictions, caller, addictionId)) {
      case null { null };
      case (?entry) { ?(entry.toPublic()) };
    }
  };

  /// List all addictions for the caller (contract: listAddictions)
  public shared query ({ caller }) func listAddictions() : async [Types.Addiction] {
    if (caller.isAnonymous()) { return [] };
    SobrietyLib.listAddictions(addictions, caller)
  };

  /// Remove an addiction entry (contract: deleteAddiction)
  public shared ({ caller }) func deleteAddiction(addictionId : Common.AddictionId) : async Bool {
    if (caller.isAnonymous()) { Runtime.trap("Anonymous callers not allowed") };
    SobrietyLib.removeAddiction(addictions, caller, addictionId)
  };

  /// Rename an existing addiction
  public shared ({ caller }) func renameAddiction(addictionId : Common.AddictionId, newName : Text) : async Bool {
    if (caller.isAnonymous()) { Runtime.trap("Anonymous callers not allowed") };
    SobrietyLib.renameAddiction(addictions, caller, addictionId, newName)
  };

  // ── Sobriety tracking ─────────────────────────────────────────────────────

  /// Log a relapse for a specific addiction (contract: recordRelapse)
  public shared ({ caller }) func recordRelapse(req : Types.LogRelapseRequest) : async ?Types.Addiction {
    if (caller.isAnonymous()) { Runtime.trap("Anonymous callers not allowed") };
    let now = Time.now();
    let result = SobrietyLib.logRelapse(addictions, caller, req, now);
    // After relapse, check if any milestones were newly earned on the fresh streak
    switch (SobrietyLib.findAddiction(addictions, caller, req.addictionId)) {
      case (?entry) { SobrietyLib.checkAndAwardMilestones(entry, now) };
      case null {};
    };
    result
  };

  // ── Statistics & history ──────────────────────────────────────────────────

  /// Get the full timeline of events for a specific addiction (contract: getTimeline)
  public shared query ({ caller }) func getTimeline(addictionId : Common.AddictionId) : async [Types.TimelineEvent] {
    if (caller.isAnonymous()) { return [] };
    SobrietyLib.getTimeline(addictions, caller, addictionId)
  };

  /// List all milestones achieved for a specific addiction (contract: listMilestones)
  public shared query ({ caller }) func listMilestones(addictionId : Common.AddictionId) : async [Types.Milestone] {
    if (caller.isAnonymous()) { return [] };
    SobrietyLib.listMilestones(addictions, caller, addictionId)
  };

  /// Get an encouraging message for a specific addiction (contract: getEncouragement)
  public shared query ({ caller }) func getEncouragement(addictionId : Common.AddictionId) : async Text {
    if (caller.isAnonymous()) { return "Keep going — every day counts!" };
    let now = Time.now();
    SobrietyLib.getEncouragement(addictions, caller, addictionId, now)
  };

  /// Get streak statistics for a specific addiction
  public shared query ({ caller }) func getStreakStats(addictionId : Common.AddictionId) : async ?Types.StreakStats {
    if (caller.isAnonymous()) { return null };
    let now = Time.now();
    SobrietyLib.getStreakStats(addictions, caller, addictionId, now)
  };
};
