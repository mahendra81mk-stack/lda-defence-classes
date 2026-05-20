import LanguageToggle from "@/components/LanguageToggle";
import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Clock,
  Trophy,
  XCircle,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";

type QuizState = "select" | "playing" | "result";

/** Parse bilingual strings: "Hindi text / English text" */
function parseBilingual(text: string, language: "hindi" | "english"): string {
  const idx = text.indexOf(" / ");
  if (idx === -1) return text;
  return language === "hindi" ? text.slice(0, idx) : text.slice(idx + 3);
}

const QUIZ_CATEGORIES = [
  {
    id: "gk",
    label: "General Knowledge",
    icon: "🌍",
    count: 15,
    color: "bg-blue-600",
  },
  {
    id: "maths",
    label: "Mathematics",
    icon: "🔢",
    count: 15,
    color: "bg-green-600",
  },
  {
    id: "reasoning",
    label: "Reasoning",
    icon: "🧠",
    count: 15,
    color: "bg-purple-600",
  },
  {
    id: "science",
    label: "General Science",
    icon: "🔬",
    count: 15,
    color: "bg-teal-600",
  },
  {
    id: "history",
    label: "Indian History",
    icon: "🏛️",
    count: 15,
    color: "bg-orange-600",
  },
  {
    id: "current",
    label: "Current Affairs",
    icon: "📰",
    count: 15,
    color: "bg-red-600",
  },
];

type Question = {
  q: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explanation: string;
};

const QUIZ_QUESTIONS: Record<string, Question[]> = {
  gk: [
    {
      q: "भारत की राजधानी कौन सी है? / What is the capital of India?",
      options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
      answer: 1,
      explanation: "New Delhi is the capital of India since 1911.",
    },
    {
      q: "भारत का राष्ट्रीय खेल कौन सा है? / What is India's national game?",
      options: ["Cricket", "Kabaddi", "Hockey", "Football"],
      answer: 2,
      explanation: "Hockey is the national game of India.",
    },
    {
      q: "भारत का सबसे बड़ा राज्य (क्षेत्रफल में) / Largest state of India by area?",
      options: ["Maharashtra", "Rajasthan", "UP", "MP"],
      answer: 1,
      explanation: "Rajasthan is the largest state by area.",
    },
    {
      q: "गंगा नदी का उद्गम स्थल / Source of river Ganga?",
      options: ["Yamunotri", "Gangotri", "Kedarnath", "Badrinath"],
      answer: 1,
      explanation: "Ganga originates from Gangotri glacier in Uttarakhand.",
    },
    {
      q: "भारतीय संविधान कब लागू हुआ? / Indian Constitution came into effect on?",
      options: ["15 Aug 1947", "26 Nov 1949", "26 Jan 1950", "2 Oct 1949"],
      answer: 2,
      explanation: "The Constitution came into force on 26 January 1950.",
    },
    {
      q: "भारत का राष्ट्रीय पशु / National animal of India?",
      options: ["Lion", "Tiger", "Elephant", "Leopard"],
      answer: 1,
      explanation: "Bengal Tiger is the national animal of India.",
    },
    {
      q: "भारत में कुल राज्य / Total number of states in India?",
      options: ["27", "28", "29", "30"],
      answer: 1,
      explanation: "India has 28 states and 8 Union Territories.",
    },
    {
      q: "भारत का सर्वोच्च पुरस्कार / Highest civilian award of India?",
      options: [
        "Padma Shri",
        "Padma Bhushan",
        "Padma Vibhushan",
        "Bharat Ratna",
      ],
      answer: 3,
      explanation: "Bharat Ratna is the highest civilian award of India.",
    },
    {
      q: "Indian Army ka motto / Motto of Indian Army?",
      options: [
        "Service Before Self",
        "Touch the Sky with Glory",
        "सेवा परमो धर्मः",
        "Vayam Rakshamah",
      ],
      answer: 2,
      explanation:
        "Indian Army motto is 'सेवा परमो धर्मः' (Service is the Supreme Duty).",
    },
    {
      q: "भारत की सबसे लंबी नदी / Longest river of India?",
      options: ["Yamuna", "Ganga", "Godavari", "Brahmaputra"],
      answer: 1,
      explanation:
        "Ganga is the longest river flowing entirely within India (~2525 km).",
    },
  ],
  maths: [
    {
      q: "15% of 200 = ?",
      options: ["25", "30", "35", "20"],
      answer: 1,
      explanation: "15% of 200 = (15/100) × 200 = 30.",
    },
    {
      q: "A train travels 360 km in 4 hours. Speed = ?",
      options: ["80 km/h", "90 km/h", "100 km/h", "70 km/h"],
      answer: 1,
      explanation: "Speed = Distance/Time = 360/4 = 90 km/h.",
    },
    {
      q: "Simple Interest on ₹5000 at 10% for 2 years?",
      options: ["₹800", "₹900", "₹1000", "₹1200"],
      answer: 2,
      explanation: "SI = (P × R × T)/100 = (5000 × 10 × 2)/100 = ₹1000.",
    },
    {
      q: "LCM of 12 and 18?",
      options: ["24", "36", "48", "72"],
      answer: 1,
      explanation: "LCM(12, 18) = 36.",
    },
    {
      q: "If 30% of a number is 90, the number is?",
      options: ["270", "300", "330", "250"],
      answer: 1,
      explanation: "Number = 90 × 100/30 = 300.",
    },
    {
      q: "Profit on selling at ₹120, cost price ₹100 = ?",
      options: ["10%", "20%", "25%", "15%"],
      answer: 1,
      explanation: "Profit% = (120-100)/100 × 100 = 20%.",
    },
    {
      q: "Average of 10, 20, 30, 40, 50 = ?",
      options: ["25", "30", "35", "40"],
      answer: 1,
      explanation: "Average = (10+20+30+40+50)/5 = 150/5 = 30.",
    },
    {
      q: "HCF of 24 and 36 = ?",
      options: ["6", "12", "18", "24"],
      answer: 1,
      explanation: "HCF(24, 36) = 12.",
    },
    {
      q: "A work done in 6 days by A, in 12 days by B. Together in?",
      options: ["3 days", "4 days", "5 days", "6 days"],
      answer: 1,
      explanation: "Combined rate = 1/6 + 1/12 = 3/12 = 1/4, so 4 days.",
    },
    {
      q: "Compound interest on ₹1000 at 10% for 2 years?",
      options: ["₹200", "₹210", "₹220", "₹190"],
      answer: 1,
      explanation: "CI = 1000 × (1.1)² - 1000 = 1210 - 1000 = ₹210.",
    },
  ],
  reasoning: [
    {
      q: "ARMY : YMRA :: NAVY : ?",
      options: ["YNAV", "YVAN", "YAVN", "VNAY"],
      answer: 2,
      explanation: "The word is reversed: NAVY → YVAN.",
    },
    {
      q: "2, 4, 8, 16, ? — Next number?",
      options: ["24", "28", "32", "36"],
      answer: 2,
      explanation: "Each number is doubled: 16 × 2 = 32.",
    },
    {
      q: "Odd one out: Dog, Cat, Crow, Rabbit",
      options: ["Dog", "Cat", "Crow", "Rabbit"],
      answer: 2,
      explanation: "Crow is a bird; others are animals.",
    },
    {
      q: "If SOLDIER = 1234567, CODE for RIDE?",
      options: ["7485", "7846", "4857", "5846"],
      answer: 0,
      explanation: "R=7, I=4, D=8, E=5 → RIDE = 7485.",
    },
    {
      q: "Mohan is 10th from left, Rama is 15th from right. Total 20 students. Position overlap?",
      options: ["Yes", "No", "Can't say", "None"],
      answer: 0,
      explanation:
        "Mohan: 10 from left. Rama: 15 from right = 6th from left. Total 20. No overlap.",
    },
    {
      q: "A is B ka bhai hai, B ki ma C hai. C ka A se kya rishta? / C is A's?",
      options: ["Aunt", "Mother", "Sister", "Grandmother"],
      answer: 1,
      explanation: "C is B's mother and A is B's brother, so C is A's mother.",
    },
    {
      q: "Series: 1, 4, 9, 16, 25, ? — Next?",
      options: ["30", "36", "49", "35"],
      answer: 1,
      explanation: "These are perfect squares: 1², 2², 3²... 6² = 36.",
    },
    {
      q: "Statements: All soldiers are brave. Ram is a soldier. Conclusion?",
      options: ["Ram may be brave", "Ram is brave", "Ram is not brave", "None"],
      answer: 1,
      explanation:
        "Since all soldiers are brave and Ram is a soldier, Ram is brave.",
    },
    {
      q: "Mirror image: 'DEFENCE' — correct mirror image?",
      options: ["ECNEFED", "DEFENCE", "EDCNEFE", "EFNECED"],
      answer: 0,
      explanation: "Mirror image reverses the word: DEFENCE → ECNEFED.",
    },
    {
      q: "If Monday = 2, then Friday = ?",
      options: ["4", "5", "6", "7"],
      answer: 2,
      explanation: "Monday=2, Tuesday=3, Wednesday=4, Thursday=5, Friday=6.",
    },
  ],
  science: [
    {
      q: "Water ka chemical formula / Chemical formula of water?",
      options: ["H2O2", "H2O", "HO", "H3O"],
      answer: 1,
      explanation: "Water is H2O — 2 hydrogen + 1 oxygen.",
    },
    {
      q: "प्रकाश की गति / Speed of light?",
      options: ["3×10⁶ m/s", "3×10⁸ m/s", "3×10¹⁰ m/s", "3×10⁴ m/s"],
      answer: 1,
      explanation: "Speed of light = 3×10⁸ m/s (approx.).",
    },
    {
      q: "Human body mein sabse badi bone / Largest bone in human body?",
      options: ["Femur", "Tibia", "Radius", "Humerus"],
      answer: 0,
      explanation: "Femur (thigh bone) is the largest bone.",
    },
    {
      q: "Vitamin C ki kami se kya hota hai? / Deficiency of Vitamin C causes?",
      options: ["Rickets", "Scurvy", "Night blindness", "Anaemia"],
      answer: 1,
      explanation: "Vitamin C deficiency causes Scurvy.",
    },
    {
      q: "Sound travels fastest in / Aawaz sabse tez kahan chalti hai?",
      options: ["Air", "Water", "Vacuum", "Solid"],
      answer: 3,
      explanation: "Sound travels fastest in solids due to high density.",
    },
    {
      q: "Photosynthesis mein kaun si gas nikalti hai? / Gas released in photosynthesis?",
      options: ["CO2", "N2", "O2", "H2"],
      answer: 2,
      explanation: "Plants release Oxygen (O2) during photosynthesis.",
    },
    {
      q: "Newton ka pehla niyam / Newton's First Law is also called?",
      options: [
        "Law of Gravity",
        "Law of Inertia",
        "Law of Motion",
        "Law of Reaction",
      ],
      answer: 1,
      explanation: "Newton's First Law is the Law of Inertia.",
    },
    {
      q: "Blood ka pH range / pH of human blood?",
      options: ["6.5–7.0", "7.35–7.45", "7.0–7.2", "8.0–8.5"],
      answer: 1,
      explanation: "Normal human blood pH is 7.35–7.45 (slightly alkaline).",
    },
    {
      q: "Ek cell ki sabse badi organelle / Largest organelle in a cell?",
      options: ["Mitochondria", "Nucleus", "Ribosome", "Golgi body"],
      answer: 1,
      explanation: "Nucleus is the largest organelle in most eukaryotic cells.",
    },
    {
      q: "Ozone layer main kaun sa gas hoti hai? / Gas in ozone layer?",
      options: ["O2", "CO2", "O3", "N2O"],
      answer: 2,
      explanation: "Ozone layer consists of Ozone (O3) molecules.",
    },
  ],
  history: [
    {
      q: "Battle of Plassey — kab hua? / Battle of Plassey took place in?",
      options: ["1757", "1764", "1857", "1772"],
      answer: 0,
      explanation:
        "Battle of Plassey was fought in 1757 between Siraj-ud-Daulah and British.",
    },
    {
      q: "Mahatma Gandhi ka janmdin / Gandhi Ji's birthday?",
      options: ["15 Aug", "26 Jan", "2 Oct", "14 Nov"],
      answer: 2,
      explanation: "Gandhi Ji was born on 2 October 1869.",
    },
    {
      q: "Dandi March kab shuru hua? / Dandi March started in?",
      options: ["1930", "1920", "1942", "1935"],
      answer: 0,
      explanation: "Dandi March (Salt March) started on 12 March 1930.",
    },
    {
      q: "Bhagat Singh ko fansi kab hui? / Bhagat Singh was hanged on?",
      options: ["23 March 1931", "13 April 1919", "15 Aug 1947", "26 Jan 1930"],
      answer: 0,
      explanation: "Bhagat Singh was hanged on 23 March 1931.",
    },
    {
      q: "'Do or Die' nara kisne diya? / 'Do or Die' slogan was given by?",
      options: ["Nehru", "Gandhi", "Patel", "Bose"],
      answer: 1,
      explanation:
        "Gandhi gave the 'Do or Die' slogan during Quit India Movement (1942).",
    },
    {
      q: "Sipaahi vidroh / Sepoy Mutiny year?",
      options: ["1847", "1857", "1867", "1877"],
      answer: 1,
      explanation:
        "The Sepoy Mutiny (First War of Indian Independence) was in 1857.",
    },
    {
      q: "Azad Hind Fauj ke founder / Founder of Indian National Army (INA)?",
      options: ["Bhagat Singh", "Nehru", "Subhash Chandra Bose", "Gandhi"],
      answer: 2,
      explanation:
        "Subhash Chandra Bose founded the Indian National Army (INA).",
    },
    {
      q: "India mein pehli rail kab chali? / First railway in India?",
      options: ["1853", "1869", "1875", "1882"],
      answer: 0,
      explanation:
        "India's first railway ran from Bombay to Thane on 16 April 1853.",
    },
    {
      q: "Simon Commission kab aaya? / Simon Commission arrived in India in?",
      options: ["1919", "1924", "1928", "1932"],
      answer: 2,
      explanation:
        "Simon Commission arrived in India in 1928 and was boycotted.",
    },
    {
      q: "Jallianwala Bagh hatyakand / Jallianwala Bagh massacre year?",
      options: ["1915", "1917", "1919", "1921"],
      answer: 2,
      explanation: "Jallianwala Bagh massacre occurred on 13 April 1919.",
    },
  ],
  current: [
    {
      q: "Bharat ka current President 2024 / President of India in 2024?",
      options: [
        "Ram Nath Kovind",
        "Draupadi Murmu",
        "Pranab Mukherjee",
        "A.P.J. Kalam",
      ],
      answer: 1,
      explanation:
        "Draupadi Murmu is the 15th President of India (since 2022).",
    },
    {
      q: "G20 Summit 2023 hosted by / G20 2023 kahan hua?",
      options: ["Japan", "USA", "India", "UAE"],
      answer: 2,
      explanation: "India hosted G20 Summit 2023 in New Delhi.",
    },
    {
      q: "Chandrayaan-3 Moon pe kab utara? / Chandrayaan-3 landed on moon?",
      options: ["July 2023", "Aug 2023", "Sep 2023", "Oct 2023"],
      answer: 1,
      explanation: "Chandrayaan-3 landed on Moon on 23 August 2023.",
    },
    {
      q: "India's rank in world GDP 2024?",
      options: ["3rd", "4th", "5th", "6th"],
      answer: 2,
      explanation: "India is the 5th largest economy globally in 2024.",
    },
    {
      q: "PM YASASVI scheme is for?",
      options: ["Farmers", "OBC students", "Senior citizens", "Women"],
      answer: 1,
      explanation: "PM YASASVI provides scholarships for OBC/EBC students.",
    },
    {
      q: "India ka pehla solar mission / India's first solar mission?",
      options: ["Mangalyaan", "Aditya-L1", "RISAT", "Cartosat"],
      answer: 1,
      explanation:
        "Aditya-L1 is India's first solar observation mission, launched 2023.",
    },
    {
      q: "2024 Paris Olympics mein India ka gold medal?",
      options: ["Neeraj Chopra", "Manu Bhaker", "Sreejesh", "No gold medal"],
      answer: 3,
      explanation:
        "India won no gold at 2024 Paris Olympics; best were 5 bronze + 1 silver.",
    },
    {
      q: "India's Defence Budget 2024-25 approx?",
      options: ["₹4.5 lakh cr", "₹6.2 lakh cr", "₹5.5 lakh cr", "₹3.5 lakh cr"],
      answer: 1,
      explanation:
        "India's Defence Budget 2024-25 is approximately ₹6.21 lakh crore.",
    },
    {
      q: "Agniveer scheme minimum age to apply?",
      options: ["17.5 years", "18 years", "19 years", "20 years"],
      answer: 0,
      explanation: "Minimum age for Agniveer recruitment is 17.5 years.",
    },
    {
      q: "2023 Cricket World Cup winner / 2023 Cricket World Cup vijeta?",
      options: ["India", "England", "Australia", "New Zealand"],
      answer: 2,
      explanation: "Australia won the 2023 ICC Cricket World Cup in Ahmedabad.",
    },
  ],
};

const TIMER_SECONDS = 300;

export default function QuizPage() {
  const { language } = useLanguage();
  const [quizState, setQuizState] = useState<QuizState>("select");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [showExplanation, setShowExplanation] = useState(false);

  const questions = QUIZ_QUESTIONS[selectedCategory] ?? [];
  const totalQ = questions.length;
  const question = questions[currentQ];

  const handleAnswer = useCallback(
    (idx: number) => {
      if (selected !== null) return;
      setSelected(idx);
      setShowExplanation(true);
    },
    [selected],
  );

  const handleNext = useCallback(() => {
    const newAnswers = [...answers, selected];
    if (currentQ + 1 >= totalQ) {
      setAnswers(newAnswers);
      setQuizState("result");
    } else {
      setAnswers(newAnswers);
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setShowExplanation(false);
    }
  }, [answers, currentQ, selected, totalQ]);

  // Single 5-minute countdown for the whole quiz; auto-submit at 0
  useEffect(() => {
    if (quizState !== "playing") return;
    if (timeLeft <= 0) {
      // Auto-submit: fill remaining answers as null and show result
      const remaining = Array(totalQ - answers.length).fill(null);
      setAnswers((prev) => [...prev, selected, ...remaining]);
      setQuizState("result");
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [quizState, timeLeft, selected, answers, totalQ]);

  const startQuiz = (catId: string) => {
    setSelectedCategory(catId);
    setCurrentQ(0);
    setSelected(null);
    setAnswers([]);
    setTimeLeft(TIMER_SECONDS);
    setShowExplanation(false);
    setQuizState("playing");
  };

  const resetQuiz = () => {
    setQuizState("select");
    setSelectedCategory("");
    setAnswers([]);
    setCurrentQ(0);
  };

  const score =
    quizState === "result"
      ? answers.filter((a, i) => a === questions[i]?.answer).length
      : 0;

  return (
    <Layout>
      {/* Hero bar */}
      <div
        className="py-6 px-4"
        style={{ background: "#1B5E20" }}
        data-ocid="quiz-hero"
      >
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-accent" />
            <h1 className="font-display font-bold text-white text-xl md:text-2xl">
              Daily Quiz
            </h1>
            <Badge className="bg-accent text-accent-foreground border-0 text-[10px]">
              Defence Level
            </Badge>
          </div>
          <LanguageToggle size="sm" />
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Category selection */}
        {quizState === "select" && (
          <div data-ocid="quiz-category-select">
            <p className="text-sm text-muted-foreground mb-4">
              Subject choose karein aur quiz start karein:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {QUIZ_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => startQuiz(cat.id)}
                  className="flex flex-col items-center gap-2 p-4 rounded-xl border border-border bg-card hover:border-accent/50 hover:shadow-md transition-all text-left"
                  data-ocid={`quiz-category-${cat.id}`}
                >
                  <span className="text-3xl">{cat.icon}</span>
                  <span className="text-xs font-semibold text-card-foreground text-center leading-tight">
                    {cat.label}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    {cat.count} Questions
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quiz playing */}
        {quizState === "playing" && question && (
          <div data-ocid="quiz-playing">
            {/* Progress + timer */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-foreground">
                  Q {currentQ + 1} / {totalQ}
                </span>
                <div className="h-1.5 w-32 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${((currentQ + 1) / totalQ) * 100}%` }}
                  />
                </div>
              </div>
              <div
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${
                  timeLeft <= 30
                    ? "bg-destructive/10 text-destructive border-destructive/30 animate-pulse"
                    : "bg-muted text-foreground border-border"
                }`}
                data-ocid="quiz-timer"
              >
                <Clock className="w-3.5 h-3.5" />
                Time Remaining:{" "}
                {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:
                {String(timeLeft % 60).padStart(2, "0")}
              </div>
            </div>

            {/* Question card */}
            <Card
              className="p-5 mb-4 border border-border"
              data-ocid="quiz-question-card"
            >
              <p className="text-sm font-semibold text-card-foreground leading-relaxed">
                {parseBilingual(question.q, language)}
              </p>
            </Card>

            {/* Options */}
            <div className="space-y-2.5 mb-4" data-ocid="quiz-options">
              {(["A", "B", "C", "D"] as const).map((letter, i) => {
                const opt = question.options[i];
                const isCorrect = i === question.answer;
                const isSelected = i === selected;
                let optClass =
                  "border-border text-foreground hover:border-primary/50 hover:bg-muted/50";
                if (selected !== null) {
                  if (isCorrect)
                    optClass =
                      "border-green-500 bg-green-50 text-green-800 dark:bg-green-500/10 dark:text-green-400";
                  else if (isSelected)
                    optClass =
                      "border-destructive bg-destructive/10 text-destructive";
                  else
                    optClass = "border-border text-muted-foreground opacity-60";
                }
                return (
                  <button
                    key={letter}
                    type="button"
                    onClick={() => handleAnswer(i)}
                    disabled={selected !== null}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg border text-sm font-medium text-left transition-all ${optClass}`}
                    data-ocid={`quiz-option-${letter.toLowerCase()}`}
                  >
                    <span className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center text-xs font-bold shrink-0">
                      {letter}
                    </span>
                    <span className="flex-1">{opt}</span>
                    {selected !== null && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                    )}
                    {selected !== null && isSelected && !isCorrect && (
                      <XCircle className="w-4 h-4 text-destructive shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {showExplanation && (
              <div
                className="bg-muted/50 border border-border rounded-lg px-4 py-3 mb-4 text-xs text-muted-foreground leading-relaxed"
                data-ocid="quiz-explanation"
              >
                <span className="font-semibold text-foreground">
                  Explanation:{" "}
                </span>
                {question.explanation}
              </div>
            )}

            {selected !== null && (
              <Button
                className="w-full gap-2"
                onClick={handleNext}
                data-ocid="quiz-next-btn"
              >
                {currentQ + 1 < totalQ ? "Next Question" : "See Result"}
                <ChevronRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        )}

        {/* Result */}
        {quizState === "result" && (
          <div className="text-center" data-ocid="quiz-result">
            <div className="w-20 h-20 rounded-full bg-accent/20 border-4 border-accent/40 flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-10 h-10 text-accent" />
            </div>
            <h2 className="font-display font-bold text-2xl text-foreground mb-1">
              Quiz Complete!
            </h2>
            <p className="text-muted-foreground text-sm mb-4">
              {QUIZ_CATEGORIES.find((c) => c.id === selectedCategory)?.label}
            </p>

            <div className="bg-card border border-border rounded-xl p-6 mb-6 inline-block min-w-48">
              <p className="text-4xl font-display font-bold text-accent">
                {score}/{totalQ}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Correct Answers
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Score: {Math.round((score / totalQ) * 100)}%
              </p>
            </div>

            <div className="flex flex-col gap-2 max-w-xs mx-auto">
              <Button
                className="w-full"
                onClick={() => startQuiz(selectedCategory)}
                data-ocid="quiz-retry-btn"
              >
                Try Again
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={resetQuiz}
                data-ocid="quiz-change-category-btn"
              >
                Change Category
              </Button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
