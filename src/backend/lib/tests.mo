import List "mo:core/List";
import TestTypes "../types/tests";

module {
  public type TestSeries = TestTypes.TestSeries;
  public type Question = TestTypes.Question;

  public func getTestSeries(tests : List.List<TestSeries>) : [TestSeries] {
    tests.toArray()
  };

  public func getTestById(tests : List.List<TestSeries>, id : Text) : ?TestSeries {
    tests.find(func(t) { t.id == id })
  };

  public func getQuestions(questions : List.List<Question>, testId : Text) : [Question] {
    questions.filter(func(q) { q.testId == testId }).toArray()
  };

  public func seedTestSeries(tests : List.List<TestSeries>) {
    let seed : [TestSeries] = [
      { id = "army-gd-mock-2026"; title = "Army GD Mock Test 2026"; category = "Defence"; subtitle = "Full length Army GD practice test"; price = 99; totalQuestions = 50; duration = 60; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Army+GD+Mock" },
      { id = "nda-mock-series"; title = "NDA Mock Test Series"; category = "Defence"; subtitle = "NDA written exam practice set"; price = 199; totalQuestions = 150; duration = 150; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=NDA+Mock" },
      { id = "ssc-gd-complete-test"; title = "SSC GD Complete Test"; category = "SSC"; subtitle = "Full SSC GD practice test"; price = 99; totalQuestions = 80; duration = 60; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=SSC+GD+Test" },
      { id = "reasoning-practice-set"; title = "Reasoning Practice Set"; category = "Subject"; subtitle = "Free reasoning practice questions"; price = 0; totalQuestions = 30; duration = 30; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=Reasoning+Practice" },
      { id = "gkgs-practice-test"; title = "GK/GS Practice Test"; category = "Subject"; subtitle = "Free GK and GS practice test"; price = 0; totalQuestions = 40; duration = 40; thumbnailUrl = "https://placehold.co/400x225/1B5E20/white?text=GK+GS+Test" },
    ];
    for (t in seed.vals()) {
      tests.add(t);
    };
  };

  public func seedQuestions(questions : List.List<Question>) {
    let seed : [Question] = [
      // Army GD Mock questions (10)
      { id = "q1"; testId = "army-gd-mock-2026"; questionText = "If 2x + 3 = 11, then x = ?"; options = ["3", "4", "5", "6"]; correctOptionIndex = 1; explanation = "2x = 8, so x = 4" },
      { id = "q2"; testId = "army-gd-mock-2026"; questionText = "The square root of 144 is:"; options = ["11", "12", "13", "14"]; correctOptionIndex = 1; explanation = "12 x 12 = 144" },
      { id = "q3"; testId = "army-gd-mock-2026"; questionText = "Who is the Supreme Commander of the Indian Armed Forces?"; options = ["Prime Minister", "Defence Minister", "President", "Chief of Army Staff"]; correctOptionIndex = 2; explanation = "The President of India is the Supreme Commander of the Armed Forces" },
      { id = "q4"; testId = "army-gd-mock-2026"; questionText = "In a series 2, 4, 8, 16, __, the next number is:"; options = ["24", "28", "32", "36"]; correctOptionIndex = 2; explanation = "Each number is multiplied by 2, so 16 x 2 = 32" },
      { id = "q5"; testId = "army-gd-mock-2026"; questionText = "The capital of India is:"; options = ["Mumbai", "Delhi", "Kolkata", "Chennai"]; correctOptionIndex = 1; explanation = "New Delhi is the capital of India" },
      { id = "q6"; testId = "army-gd-mock-2026"; questionText = "Simplify: 15% of 200"; options = ["25", "30", "35", "40"]; correctOptionIndex = 1; explanation = "15/100 x 200 = 30" },
      { id = "q7"; testId = "army-gd-mock-2026"; questionText = "Operation Vijay was related to which conflict?"; options = ["1962 Indo-China War", "1971 Bangladesh War", "1999 Kargil War", "1965 Indo-Pak War"]; correctOptionIndex = 2; explanation = "Operation Vijay was the Indian military operation during the 1999 Kargil War" },
      { id = "q8"; testId = "army-gd-mock-2026"; questionText = "If A is 2 years older than B, and B is 3 years older than C, how much older is A than C?"; options = ["3 years", "4 years", "5 years", "6 years"]; correctOptionIndex = 2; explanation = "A - C = (A - B) + (B - C) = 2 + 3 = 5 years" },
      { id = "q9"; testId = "army-gd-mock-2026"; questionText = "The national animal of India is:"; options = ["Lion", "Elephant", "Tiger", "Peacock"]; correctOptionIndex = 2; explanation = "The Bengal Tiger is the national animal of India" },
      { id = "q10"; testId = "army-gd-mock-2026"; questionText = "What is 25% of 400?"; options = ["75", "100", "125", "150"]; correctOptionIndex = 1; explanation = "25/100 x 400 = 100" },
      // NDA Mock questions (10)
      { id = "q11"; testId = "nda-mock-series"; questionText = "The value of sin 30 degrees is:"; options = ["0", "1/2", "root3/2", "1"]; correctOptionIndex = 1; explanation = "sin 30 = 1/2" },
      { id = "q12"; testId = "nda-mock-series"; questionText = "Who wrote the national anthem of India?"; options = ["Bankim Chandra Chatterjee", "Rabindranath Tagore", "Sarojini Naidu", "Subhash Chandra Bose"]; correctOptionIndex = 1; explanation = "Jana Gana Mana was composed by Rabindranath Tagore" },
      { id = "q13"; testId = "nda-mock-series"; questionText = "Differentiate x2 + 3x with respect to x:"; options = ["x + 3", "2x + 3", "x2 + 3", "2x"]; correctOptionIndex = 1; explanation = "d/dx(x2) = 2x and d/dx(3x) = 3, so total = 2x + 3" },
      { id = "q14"; testId = "nda-mock-series"; questionText = "The speed of light in vacuum is approximately:"; options = ["3 x 10^6 m/s", "3 x 10^8 m/s", "3 x 10^10 m/s", "3 x 10^4 m/s"]; correctOptionIndex = 1; explanation = "Speed of light is approximately 3 x 10^8 m/s" },
      { id = "q15"; testId = "nda-mock-series"; questionText = "India's first satellite was:"; options = ["INSAT-1A", "Aryabhata", "Bhaskara", "Rohini"]; correctOptionIndex = 1; explanation = "Aryabhata was India's first satellite, launched in 1975" },
      { id = "q16"; testId = "nda-mock-series"; questionText = "Which battle established British supremacy in India?"; options = ["Battle of Plassey", "Battle of Panipat", "Battle of Buxar", "Battle of Assaye"]; correctOptionIndex = 0; explanation = "Battle of Plassey (1757) established British dominance in India" },
      { id = "q17"; testId = "nda-mock-series"; questionText = "The area of a circle with radius 7 is (pi = 22/7):"; options = ["144", "154", "164", "174"]; correctOptionIndex = 1; explanation = "Area = pi*r^2 = (22/7) x 7 x 7 = 154" },
      { id = "q18"; testId = "nda-mock-series"; questionText = "Which gas is most abundant in Earth's atmosphere?"; options = ["Oxygen", "Carbon dioxide", "Nitrogen", "Argon"]; correctOptionIndex = 2; explanation = "Nitrogen (78%) is the most abundant gas in Earth's atmosphere" },
      { id = "q19"; testId = "nda-mock-series"; questionText = "The Lok Sabha has a maximum strength of:"; options = ["495", "530", "545", "552"]; correctOptionIndex = 2; explanation = "The Lok Sabha has a maximum strength of 545 members" },
      { id = "q20"; testId = "nda-mock-series"; questionText = "If cos = 3/5, then sin = ?"; options = ["4/5", "3/4", "5/4", "5/3"]; correctOptionIndex = 0; explanation = "sin2 + cos2 = 1, so sin = 4/5" },
      // SSC GD questions (10)
      { id = "q21"; testId = "ssc-gd-complete-test"; questionText = "LCM of 12 and 18 is:"; options = ["24", "36", "48", "72"]; correctOptionIndex = 1; explanation = "LCM(12, 18) = 36" },
      { id = "q22"; testId = "ssc-gd-complete-test"; questionText = "Choose the odd one out: Apple, Mango, Banana, Potato"; options = ["Apple", "Mango", "Banana", "Potato"]; correctOptionIndex = 3; explanation = "Potato is a root vegetable, others are fruits" },
      { id = "q23"; testId = "ssc-gd-complete-test"; questionText = "The Headquarters of CRPF is in:"; options = ["Mumbai", "New Delhi", "Lucknow", "Bhopal"]; correctOptionIndex = 1; explanation = "CRPF Headquarters is in New Delhi" },
      { id = "q24"; testId = "ssc-gd-complete-test"; questionText = "Complete the series: 3, 9, 27, 81, __"; options = ["162", "243", "324", "729"]; correctOptionIndex = 1; explanation = "Each term is multiplied by 3, so 81 x 3 = 243" },
      { id = "q25"; testId = "ssc-gd-complete-test"; questionText = "India got independence in:"; options = ["1945", "1947", "1948", "1950"]; correctOptionIndex = 1; explanation = "India got independence on 15 August 1947" },
      { id = "q26"; testId = "ssc-gd-complete-test"; questionText = "A train travels 180 km in 3 hours. Its speed is:"; options = ["45 km/h", "50 km/h", "55 km/h", "60 km/h"]; correctOptionIndex = 3; explanation = "Speed = Distance/Time = 180/3 = 60 km/h" },
      { id = "q27"; testId = "ssc-gd-complete-test"; questionText = "The largest state in India by area is:"; options = ["Maharashtra", "Uttar Pradesh", "Rajasthan", "Madhya Pradesh"]; correctOptionIndex = 2; explanation = "Rajasthan is the largest state in India by area" },
      { id = "q28"; testId = "ssc-gd-complete-test"; questionText = "Find the missing letter: A, C, E, G, __"; options = ["H", "I", "J", "K"]; correctOptionIndex = 1; explanation = "Skip one letter pattern: A, C, E, G, I" },
      { id = "q29"; testId = "ssc-gd-complete-test"; questionText = "HCF of 24 and 36 is:"; options = ["6", "8", "12", "18"]; correctOptionIndex = 2; explanation = "HCF(24, 36) = 12" },
      { id = "q30"; testId = "ssc-gd-complete-test"; questionText = "First Chief of Defence Staff (CDS) of India was:"; options = ["General Bipin Rawat", "General V.K. Singh", "General Naravane", "Admiral Karambir Singh"]; correctOptionIndex = 0; explanation = "General Bipin Rawat was India's first Chief of Defence Staff" },
      // Reasoning practice (10)
      { id = "q31"; testId = "reasoning-practice-set"; questionText = "If CAT = 24, then DOG = ?"; options = ["26", "28", "30", "32"]; correctOptionIndex = 0; explanation = "C(3)+A(1)+T(20) = 24; D(4)+O(15)+G(7) = 26" },
      { id = "q32"; testId = "reasoning-practice-set"; questionText = "Clock shows 3:00. What angle does the hour hand make with minute hand?"; options = ["60 degrees", "75 degrees", "90 degrees", "120 degrees"]; correctOptionIndex = 2; explanation = "At 3:00, hour hand at 90 degrees from 12 (3x30), minute hand at 0, difference = 90 degrees" },
      { id = "q33"; testId = "reasoning-practice-set"; questionText = "Find the odd one: 2, 5, 10, 17, 26, 36"; options = ["5", "10", "26", "36"]; correctOptionIndex = 3; explanation = "Series: n^2+1 gives 2,5,10,17,26,37. So 36 is the odd one out (should be 37)" },
      { id = "q34"; testId = "reasoning-practice-set"; questionText = "BOOK : LIBRARY :: PAINTING : ?"; options = ["Museum", "Artist", "Canvas", "Gallery"]; correctOptionIndex = 3; explanation = "Books are kept in Library, Paintings are kept in Gallery" },
      { id = "q35"; testId = "reasoning-practice-set"; questionText = "A runs faster than B, B runs faster than C. Who runs slowest?"; options = ["A", "B", "C", "Cannot determine"]; correctOptionIndex = 2; explanation = "A > B > C, so C runs slowest" },
      { id = "q36"; testId = "reasoning-practice-set"; questionText = "Mirror Image: The mirror image of lowercase p is:"; options = ["q", "d", "b", "p"]; correctOptionIndex = 0; explanation = "Mirror image of lowercase p is q (left-right flip)" },
      { id = "q37"; testId = "reasoning-practice-set"; questionText = "A woman says about a man: his mother is the only daughter of my mother. How is the man related to the woman?"; options = ["Brother", "Son", "Nephew", "Father"]; correctOptionIndex = 1; explanation = "The only daughter of the woman's mother is herself. So the man's mother is the woman herself. The man is her son." },
      { id = "q38"; testId = "reasoning-practice-set"; questionText = "In 5 years, A will be twice as old as B was 5 years ago. If A is now 40, how old is B approximately?"; options = ["25", "30", "35", "40"]; correctOptionIndex = 0; explanation = "A+5 = 2x(B-5). 45 = 2B-10. 2B = 55. B = 27.5, closest is 25" },
      { id = "q39"; testId = "reasoning-practice-set"; questionText = "Water image flips which direction?"; options = ["Left-Right", "Top-Bottom", "Diagonal", "No flip"]; correctOptionIndex = 1; explanation = "Water image (reflection in water) flips the image top to bottom (vertical flip)" },
      { id = "q40"; testId = "reasoning-practice-set"; questionText = "Which direction does a person face after turning right from South?"; options = ["North", "East", "West", "South"]; correctOptionIndex = 2; explanation = "Facing South and turning right means facing West" },
      // GK/GS practice (10)
      { id = "q41"; testId = "gkgs-practice-test"; questionText = "Which planet is known as the Red Planet?"; options = ["Venus", "Mars", "Jupiter", "Saturn"]; correctOptionIndex = 1; explanation = "Mars is called the Red Planet due to iron oxide on its surface" },
      { id = "q42"; testId = "gkgs-practice-test"; questionText = "The chemical formula of water is:"; options = ["HO", "H2O", "H2O2", "HO2"]; correctOptionIndex = 1; explanation = "Water is H2O - two hydrogen atoms and one oxygen atom" },
      { id = "q43"; testId = "gkgs-practice-test"; questionText = "Who invented the telephone?"; options = ["Thomas Edison", "Nikola Tesla", "Alexander Graham Bell", "Benjamin Franklin"]; correctOptionIndex = 2; explanation = "Alexander Graham Bell invented the telephone in 1876" },
      { id = "q44"; testId = "gkgs-practice-test"; questionText = "The Indian Constitution was adopted on:"; options = ["15 August 1947", "26 January 1950", "26 November 1949", "2 October 1948"]; correctOptionIndex = 2; explanation = "The Constitution was adopted on 26 November 1949 (Constitution Day)" },
      { id = "q45"; testId = "gkgs-practice-test"; questionText = "Which is the highest peak in India?"; options = ["Mount Everest", "K2", "Kangchenjunga", "Nanda Devi"]; correctOptionIndex = 2; explanation = "Kangchenjunga (8,586m) is the highest peak entirely within India" },
      { id = "q46"; testId = "gkgs-practice-test"; questionText = "Photosynthesis in plants occurs in:"; options = ["Roots", "Stem", "Chloroplast", "Mitochondria"]; correctOptionIndex = 2; explanation = "Photosynthesis occurs in chloroplasts using chlorophyll" },
      { id = "q47"; testId = "gkgs-practice-test"; questionText = "The Battle of Panipat (First) was fought in:"; options = ["1526", "1556", "1761", "1857"]; correctOptionIndex = 0; explanation = "First Battle of Panipat was fought in 1526 between Babur and Ibrahim Lodi" },
      { id = "q48"; testId = "gkgs-practice-test"; questionText = "Which is the largest ocean?"; options = ["Atlantic", "Indian", "Arctic", "Pacific"]; correctOptionIndex = 3; explanation = "The Pacific Ocean is the largest ocean, covering about 165 million km" },
      { id = "q49"; testId = "gkgs-practice-test"; questionText = "Which vitamin is required for blood clotting?"; options = ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"]; correctOptionIndex = 3; explanation = "Vitamin K is essential for the synthesis of proteins required for blood clotting" },
      { id = "q50"; testId = "gkgs-practice-test"; questionText = "Which river is called the Ganga of the South?"; options = ["Krishna", "Kaveri", "Godavari", "Tungabhadra"]; correctOptionIndex = 2; explanation = "Godavari is called the Ganga of the South or Dakshin Ganga" },
    ];
    for (q in seed.vals()) {
      questions.add(q);
    };
  };
};
