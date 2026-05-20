import List "mo:core/List";
import AffairsTypes "../types/affairs";
import AffairsLib "../lib/affairs";

mixin (articles : List.List<AffairsTypes.Article>) {
  public query func getCurrentAffairs() : async [AffairsLib.Article] {
    AffairsLib.getCurrentAffairs(articles)
  };

  public query func getCurrentAffairsByCategory(category : Text) : async [AffairsLib.Article] {
    AffairsLib.getCurrentAffairsByCategory(articles, category)
  };
};
