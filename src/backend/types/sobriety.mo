import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;
  public type AddictionId = Common.AddictionId;

  /// Milestone thresholds (days)
  public type MilestoneKind = {
    #days7;
    #days30;
    #days100;
  };

  public type Milestone = {
    kind : MilestoneKind;
    achievedAt : Timestamp;
  };

  public type Relapse = {
    occurredAt : Timestamp;
    note : ?Text;
  };

  /// Internal mutable representation of a single tracked addiction
  public type AddictionInternal = {
    id : AddictionId;
    var name : Text;
    /// Timestamp when the current sober streak started
    var streakStart : Timestamp;
    /// All time longest streak in nanoseconds
    var longestStreakNs : Int;
    var relapses : [Relapse];
    var milestones : [Milestone];
    var totalRelapses : Nat;
  };

  /// Public (shared) representation of a single tracked addiction
  public type Addiction = {
    id : AddictionId;
    name : Text;
    streakStart : Timestamp;
    longestStreakNs : Int;
    relapses : [Relapse];
    milestones : [Milestone];
    totalRelapses : Nat;
  };

  /// Per-user record
  public type UserState = {
    userId : UserId;
    var nextAddictionId : AddictionId;
  };

  /// Input for creating a new addiction entry
  public type AddAddictionRequest = {
    name : Text;
  };

  /// Input for logging a relapse
  public type LogRelapseRequest = {
    addictionId : AddictionId;
    note : ?Text;
  };

  /// Streak statistics for a given addiction
  public type StreakStats = {
    currentStreakDays : Nat;
    longestStreakDays : Nat;
    totalRelapses : Nat;
  };

  /// Timeline event for history view
  public type TimelineEvent = {
    kind : { #start; #relapse : ?Text; #milestone : MilestoneKind };
    occurredAt : Timestamp;
  };
};
