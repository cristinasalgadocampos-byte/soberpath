import Types "types/sobriety";
import Common "types/common";
import SobrietyApi "mixins/sobriety-api";
import List "mo:core/List";
import Map "mo:core/Map";

actor {
  let addictions = Map.empty<Common.UserId, List.List<Types.AddictionInternal>>();
  let users = Map.empty<Common.UserId, Types.UserState>();

  include SobrietyApi(addictions, users);
};
