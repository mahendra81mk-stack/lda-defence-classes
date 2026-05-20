module {
  public type ArticleCategory = { #Defence; #Economy; #Sports; #Politics; #General };

  public type Article = {
    id : Text;
    title : Text;
    date : Text;
    category : ArticleCategory;
    description : Text;
    content : Text;
  };
};
