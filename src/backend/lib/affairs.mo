import List "mo:core/List";
import AffairsTypes "../types/affairs";

module {
  public type Article = AffairsTypes.Article;
  public type ArticleCategory = AffairsTypes.ArticleCategory;

  func categoryMatches(cat : ArticleCategory, lbl : Text) : Bool {
    switch (cat) {
      case (#Defence) { lbl == "Defence" };
      case (#Economy) { lbl == "Economy" };
      case (#Sports) { lbl == "Sports" };
      case (#Politics) { lbl == "Politics" };
      case (#General) { lbl == "General" };
    }
  };

  public func getCurrentAffairs(articles : List.List<Article>) : [Article] {
    articles.toArray()
  };

  public func getCurrentAffairsByCategory(articles : List.List<Article>, category : Text) : [Article] {
    articles.filter(func(a) { categoryMatches(a.category, category) }).toArray()
  };

  public func seedArticles(articles : List.List<Article>) {
    let seed : [Article] = [
      { id = "ca1"; title = "India Conducts Successful Missile Test"; date = "2026-04-10"; category = #Defence; description = "DRDO successfully tests Agni-V missile with new guidance system"; content = "India's Defence Research and Development Organisation (DRDO) conducted a successful test of the Agni-V intercontinental ballistic missile with enhanced accuracy and range capabilities from Abdul Kalam Island." },
      { id = "ca2"; title = "Indian Army Celebrates Army Day"; date = "2026-04-09"; category = #Defence; description = "Indian Army celebrates its 78th Army Day with parade in New Delhi"; content = "The Indian Army celebrated its 78th Army Day with a grand parade in New Delhi, showcasing modern weapons, equipment, and military prowess. Chief of Army Staff addressed the nation on the occasion." },
      { id = "ca3"; title = "Navy Commissions New Destroyer INS Surat"; date = "2026-04-08"; category = #Defence; description = "Indian Navy gets powerful new destroyer warship"; content = "The Indian Navy commissioned the powerful guided missile destroyer INS Surat into active service. This warship is equipped with advanced anti-ship missiles and air defence systems." },
      { id = "ca4"; title = "Budget 2026-27 Defence Allocation Increases 10%"; date = "2026-04-07"; category = #Economy; description = "Government increases defence spending in Union Budget"; content = "The Union Budget 2026-27 has allocated ₹6.2 lakh crore for defence, marking a 10% increase from last year. The focus is on indigenous manufacturing and modernization of armed forces." },
      { id = "ca5"; title = "India GDP Growth at 7.2% in Q4"; date = "2026-04-06"; category = #Economy; description = "India maintains strong economic growth trajectory"; content = "India's GDP growth rate stood at 7.2% in the fourth quarter of FY2025-26, making it the fastest-growing major economy in the world. Manufacturing and services sectors led the growth." },
      { id = "ca6"; title = "GST Collections Hit Record ₹2 Lakh Crore"; date = "2026-04-05"; category = #Economy; description = "GST revenue collection reaches all-time high"; content = "India's Goods and Services Tax collections crossed the ₹2 lakh crore mark for the first time in March 2026, indicating strong economic activity and improved compliance." },
      { id = "ca7"; title = "India Wins Gold in Asian Games Wrestling"; date = "2026-04-04"; category = #Sports; description = "Indian wrestler wins gold medal at Asian Games 2026"; content = "Indian wrestler Bajrang Punia won the gold medal in the 65 kg freestyle category at the Asian Games 2026 held in Nagoya, Japan. India's total medal tally reached 82 medals." },
      { id = "ca8"; title = "ICC Test Rankings: India Maintains Top Spot"; date = "2026-04-03"; category = #Sports; description = "Team India continues to lead ICC Test rankings"; content = "India maintained its top position in ICC Test rankings following a comprehensive series victory. Virat Kohli was named Player of the Series for his outstanding batting performance." },
      { id = "ca9"; title = "Neeraj Chopra Breaks Javelin World Record"; date = "2026-04-02"; category = #Sports; description = "Indian javelin thrower sets new world record"; content = "Olympic champion Neeraj Chopra set a new world record in javelin throw with a stunning 92.4m throw at the Diamond League meet in Doha, Qatar, becoming the undisputed world leader." },
      { id = "ca10"; title = "Election Commission Announces State Election Schedule"; date = "2026-04-01"; category = #Politics; description = "EC announces schedule for upcoming state assembly elections"; content = "The Election Commission of India announced the schedule for assembly elections in four major states including UP and Bihar. The election process will be conducted in multiple phases." },
      { id = "ca11"; title = "Supreme Court Upholds Reservation Policy"; date = "2026-03-31"; category = #Politics; description = "SC ruling on reservation in government jobs"; content = "The Supreme Court of India upheld the constitutional validity of the reservation policy for Scheduled Castes and Scheduled Tribes in government jobs, reaffirming the principles of social justice." },
      { id = "ca12"; title = "Parliament Passes New Defence Procurement Bill"; date = "2026-03-30"; category = #Politics; description = "New legislation to boost indigenous defence production"; content = "Parliament passed the Defence Procurement Amendment Bill 2026 which aims to streamline the procurement process and boost indigenous manufacturing under the Atmanirbhar Bharat initiative." },
      { id = "ca13"; title = "ISRO Successfully Launches Gaganyaan Test Flight"; date = "2026-03-29"; category = #General; description = "India's crewed space mission takes major step forward"; content = "ISRO successfully launched the Gaganyaan mission test flight (TV-D2) from Sriharikota, demonstrating crew escape system capabilities. The uncrewed test flight paved the way for India's first crewed space mission." },
      { id = "ca14"; title = "India Hosts G20 Digital Economy Summit"; date = "2026-03-28"; category = #General; description = "New Delhi hosts major digital economy conference"; content = "New Delhi hosted the G20 Digital Economy Working Group Summit with participation from 20 major economies. Discussions focused on AI governance, digital public infrastructure, and cybersecurity." },
      { id = "ca15"; title = "Operation Sindoor Launched Against Terrorism"; date = "2026-03-27"; category = #Defence; description = "Indian forces conduct surgical strikes"; content = "Indian Armed Forces launched a precision operation targeting terrorist infrastructure across the border. The operation was described as highly successful with minimal collateral damage and zero casualties on the Indian side." },
      { id = "ca16"; title = "India Signs Defence Deal with France"; date = "2026-03-26"; category = #Defence; description = "Agreement for Rafale Marine jets for Indian Navy"; content = "India and France signed a major defence deal for 26 Rafale Marine jets for the Indian Navy. The deal worth ₹64,000 crore includes technology transfer and maintenance support." },
      { id = "ca17"; title = "RBI Cuts Repo Rate by 25 Basis Points"; date = "2026-03-25"; category = #Economy; description = "Monetary policy eased to boost economic growth"; content = "The Reserve Bank of India's Monetary Policy Committee cut the repo rate by 25 basis points to 6.25%, in line with expectations. The move is aimed at spurring economic growth and credit availability." },
      { id = "ca18"; title = "India Becomes 3rd Largest Economy"; date = "2026-03-24"; category = #Economy; description = "India surpasses Japan to become world's 3rd largest economy"; content = "India officially surpassed Japan to become the world's third largest economy by nominal GDP at $4.3 trillion, according to IMF projections. This milestone was achieved ahead of schedule." },
      { id = "ca19"; title = "Commonwealth Games: India Wins 61 Medals"; date = "2026-03-23"; category = #Sports; description = "Strong performance by Indian athletes at Commonwealth Games"; content = "Indian athletes delivered a strong performance at the Commonwealth Games 2026 held in Melbourne, winning 61 medals including 22 gold, 16 silver, and 23 bronze medals." },
      { id = "ca20"; title = "New Education Policy: 5 Lakh Students Enrolled in Skill Courses"; date = "2026-03-22"; category = #General; description = "NEP 2020 implementation shows positive results"; content = "Five lakh students have enrolled in new skill-based courses introduced under the National Education Policy 2020. The courses focus on vocational training, coding, and defence studies." },
    ];
    for (a in seed.vals()) {
      articles.add(a);
    };
  };
};
