import Types "../types/sobriety";
import Common "../types/common";
import List "mo:core/List";
import Map "mo:core/Map";
import Int "mo:core/Int";

module {
  public type AddictionInternal = Types.AddictionInternal;
  public type Addiction = Types.Addiction;
  public type UserState = Types.UserState;
  public type AddAddictionRequest = Types.AddAddictionRequest;
  public type LogRelapseRequest = Types.LogRelapseRequest;
  public type StreakStats = Types.StreakStats;
  public type TimelineEvent = Types.TimelineEvent;
  public type MilestoneKind = Types.MilestoneKind;
  public type Milestone = Types.Milestone;
  public type Relapse = Types.Relapse;
  public type UserId = Common.UserId;
  public type AddictionId = Common.AddictionId;
  public type Timestamp = Common.Timestamp;

  let NANOS_PER_DAY : Int = 86_400_000_000_000;

  /// Convert an internal addiction to its public (shared) form
  public func toPublic(self : AddictionInternal) : Addiction {
    {
      id = self.id;
      name = self.name;
      streakStart = self.streakStart;
      longestStreakNs = self.longestStreakNs;
      relapses = self.relapses;
      milestones = self.milestones;
      totalRelapses = self.totalRelapses;
    }
  };

  /// Current streak in days (floored)
  public func currentStreakDays(streakStart : Timestamp, now : Timestamp) : Nat {
    let elapsed = now - streakStart;
    if (elapsed <= 0) { 0 } else { (elapsed / NANOS_PER_DAY).toNat() }
  };

  /// Ensure a UserState entry exists for the caller; return it
  public func ensureUser(
    users : Map.Map<UserId, UserState>,
    caller : UserId,
  ) : UserState {
    switch (users.get(caller)) {
      case (?state) { state };
      case null {
        let state : UserState = { userId = caller; var nextAddictionId = 0 };
        users.add(caller, state);
        state
      };
    }
  };

  /// Create a new addiction entry for the given user
  public func addAddiction(
    addictions : Map.Map<UserId, List.List<AddictionInternal>>,
    users : Map.Map<UserId, UserState>,
    caller : UserId,
    req : AddAddictionRequest,
    now : Timestamp,
  ) : Addiction {
    let user = ensureUser(users, caller);
    let id = user.nextAddictionId;
    user.nextAddictionId += 1;

    let entry : AddictionInternal = {
      id;
      var name = req.name;
      var streakStart = now;
      var longestStreakNs = 0;
      var relapses = [];
      var milestones = [];
      var totalRelapses = 0;
    };

    switch (addictions.get(caller)) {
      case (?list) { list.add(entry) };
      case null {
        let list = List.empty<AddictionInternal>();
        list.add(entry);
        addictions.add(caller, list);
      };
    };

    toPublic(entry)
  };

  /// Find a user's addiction by id; returns null if not found
  public func findAddiction(
    addictions : Map.Map<UserId, List.List<AddictionInternal>>,
    caller : UserId,
    addictionId : AddictionId,
  ) : ?AddictionInternal {
    switch (addictions.get(caller)) {
      case null { null };
      case (?list) { list.find(func(a) { a.id == addictionId }) };
    }
  };

  /// Remove an addiction entry for the given user
  public func removeAddiction(
    addictions : Map.Map<UserId, List.List<AddictionInternal>>,
    caller : UserId,
    addictionId : AddictionId,
  ) : Bool {
    switch (addictions.get(caller)) {
      case null { false };
      case (?list) {
        let sizeBefore = list.size();
        let filtered = list.filter(func(a) { a.id != addictionId });
        if (filtered.size() < sizeBefore) {
          addictions.add(caller, filtered);
          true
        } else {
          false
        }
      };
    }
  };

  /// Rename an addiction
  public func renameAddiction(
    addictions : Map.Map<UserId, List.List<AddictionInternal>>,
    caller : UserId,
    addictionId : AddictionId,
    newName : Text,
  ) : Bool {
    switch (findAddiction(addictions, caller, addictionId)) {
      case null { false };
      case (?entry) {
        entry.name := newName;
        true
      };
    }
  };

  /// List all addictions for the caller
  public func listAddictions(
    addictions : Map.Map<UserId, List.List<AddictionInternal>>,
    caller : UserId,
  ) : [Addiction] {
    switch (addictions.get(caller)) {
      case null { [] };
      case (?list) { list.map<AddictionInternal, Addiction>(toPublic).toArray() };
    }
  };

  /// Check and award new milestones for an addiction given current streak days
  func awardMilestone(
    entry : AddictionInternal,
    kind : MilestoneKind,
    now : Timestamp,
  ) {
    let alreadyAwarded = entry.milestones.any(func(m : Milestone) : Bool { m.kind == kind });
    if (not alreadyAwarded) {
      let newMilestone : Milestone = { kind; achievedAt = now };
      entry.milestones := entry.milestones.concat([newMilestone]);
    }
  };

  /// Compute and award any newly unlocked milestones; mutates entry in place
  public func checkAndAwardMilestones(
    entry : AddictionInternal,
    now : Timestamp,
  ) {
    let days = currentStreakDays(entry.streakStart, now);
    if (days >= 7)   { awardMilestone(entry, #days7, now) };
    if (days >= 30)  { awardMilestone(entry, #days30, now) };
    if (days >= 100) { awardMilestone(entry, #days100, now) };
  };

  /// Log a relapse for a specific addiction
  public func logRelapse(
    addictions : Map.Map<UserId, List.List<AddictionInternal>>,
    caller : UserId,
    req : LogRelapseRequest,
    now : Timestamp,
  ) : ?Addiction {
    switch (findAddiction(addictions, caller, req.addictionId)) {
      case null { null };
      case (?entry) {
        // Track longest streak before resetting
        let currentNs = now - entry.streakStart;
        if (currentNs > entry.longestStreakNs) {
          entry.longestStreakNs := currentNs;
        };

        // Append relapse record
        let relapse : Relapse = { occurredAt = now; note = req.note };
        entry.relapses := entry.relapses.concat([relapse]);
        entry.totalRelapses += 1;

        // Reset streak
        entry.streakStart := now;

        ?(toPublic(entry))
      };
    }
  };

  /// Get streak statistics for a specific addiction
  public func getStreakStats(
    addictions : Map.Map<UserId, List.List<AddictionInternal>>,
    caller : UserId,
    addictionId : AddictionId,
    now : Timestamp,
  ) : ?StreakStats {
    switch (findAddiction(addictions, caller, addictionId)) {
      case null { null };
      case (?entry) {
        let currentNs = now - entry.streakStart;
        let longestNs = if (currentNs > entry.longestStreakNs) { currentNs } else { entry.longestStreakNs };
        ?{
          currentStreakDays = currentStreakDays(entry.streakStart, now);
          longestStreakDays = if (longestNs <= 0) { 0 } else { (longestNs / NANOS_PER_DAY).toNat() };
          totalRelapses = entry.totalRelapses;
        }
      };
    }
  };

  /// Build a chronological timeline for a specific addiction
  public func getTimeline(
    addictions : Map.Map<UserId, List.List<AddictionInternal>>,
    caller : UserId,
    addictionId : AddictionId,
  ) : [TimelineEvent] {
    switch (findAddiction(addictions, caller, addictionId)) {
      case null { [] };
      case (?entry) {
        var events : [TimelineEvent] = [];

        // Start event
        let startEvent : TimelineEvent = { kind = #start; occurredAt = entry.streakStart };
        events := events.concat([startEvent]);

        // Relapse events
        for (r in entry.relapses.values()) {
          let ev : TimelineEvent = { kind = #relapse(r.note); occurredAt = r.occurredAt };
          events := events.concat([ev]);
        };

        // Milestone events
        for (m in entry.milestones.values()) {
          let ev : TimelineEvent = { kind = #milestone(m.kind); occurredAt = m.achievedAt };
          events := events.concat([ev]);
        };

        // Sort by occurredAt ascending
        events.sort<TimelineEvent>(func(a, b) { Int.compare(a.occurredAt, b.occurredAt) })
      };
    }
  };

  /// List all milestones achieved for a specific addiction
  public func listMilestones(
    addictions : Map.Map<UserId, List.List<AddictionInternal>>,
    caller : UserId,
    addictionId : AddictionId,
  ) : [Types.Milestone] {
    switch (findAddiction(addictions, caller, addictionId)) {
      case null { [] };
      case (?entry) { entry.milestones };
    }
  };

  /// Return a context-aware encouraging message based on days sober and addiction name
  public func getEncouragement(
    addictions : Map.Map<UserId, List.List<AddictionInternal>>,
    caller : UserId,
    addictionId : AddictionId,
    now : Timestamp,
  ) : Text {
    switch (findAddiction(addictions, caller, addictionId)) {
      case null { "Keep going — every day counts!" };
      case (?entry) {
        let days = currentStreakDays(entry.streakStart, now);
        let name = entry.name;
        if (days == 0) {
          "Today is day one — the hardest and most important step. You've got this!"
        } else if (days < 3) {
          "Day " # days.toText() # " without " # name # ". The first few days are the toughest — you're doing it!"
        } else if (days < 7) {
          "Almost a week free from " # name # "! Your body is already thanking you. Stay strong!"
        } else if (days == 7) {
          "One full week! 🎉 Seven days free from " # name # ". That's a huge win — keep building on it!"
        } else if (days < 14) {
          days.toText() # " days clean from " # name # ". You proved you can do a week — now aim for two!"
        } else if (days < 30) {
          days.toText() # " days without " # name # "! You're in the zone. Keep your momentum going!"
        } else if (days == 30) {
          "One whole month! 🏆 30 days free from " # name # ". This is a milestone to be incredibly proud of!"
        } else if (days < 60) {
          days.toText() # " days free from " # name # ". Over a month strong — your resolve is incredible!"
        } else if (days < 100) {
          days.toText() # " days clean! You're well on your way to 100 days free from " # name # ". Remarkable!"
        } else if (days == 100) {
          "100 DAYS! 🌟 A century of freedom from " # name # ". You are an inspiration!"
        } else {
          days.toText() # " days free from " # name # ". You're living proof that lasting change is possible. Amazing!"
        }
      };
    }
  };
};
