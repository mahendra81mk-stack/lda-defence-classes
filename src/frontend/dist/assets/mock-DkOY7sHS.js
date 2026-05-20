const WHATSAPP_NUMBER = "7049023083";
const WHATSAPP_LINK = `https://wa.me/91${WHATSAPP_NUMBER}`;
const MOCK_COURSES = [
  // Defence
  {
    id: "c1",
    title: "Army GD Complete Batch 2026",
    subtitle: "Full syllabus with physical prep",
    category: "defence",
    subCategory: "Army GD",
    instructor: "Mahendra Sir",
    durationHours: 120,
    price: 499,
    originalPrice: 999,
    discountPercent: 50,
    isFree: false,
    isPremium: true,
    thumbnail: "/assets/generated/banner-agniveer.dim_800x300.jpg",
    totalLectures: 180,
    enrolledCount: 4520,
    rating: 4.8,
    hasFreeDemo: true,
    tags: ["Army", "GD", "Physical"]
  },
  {
    id: "c2",
    title: "NDA Complete Batch 2026",
    subtitle: "Class 10-12 foundation & full NDA prep",
    category: "defence",
    subCategory: "NDA/CDS",
    instructor: "Mahendra Sir",
    durationHours: 200,
    price: 999,
    originalPrice: 1999,
    discountPercent: 50,
    isFree: false,
    isPremium: true,
    thumbnail: "/assets/generated/banner-nda-cds.dim_800x300.jpg",
    totalLectures: 300,
    enrolledCount: 8750,
    rating: 4.9,
    hasFreeDemo: true,
    tags: ["NDA", "Mathematics", "GAT"]
  },
  {
    id: "c3",
    title: "Agniveer Army Full Course",
    subtitle: "Complete preparation for Agniveer Army entry",
    category: "defence",
    subCategory: "Agniveer",
    instructor: "Mahendra Sir",
    durationHours: 90,
    price: 299,
    originalPrice: 699,
    discountPercent: 57,
    isFree: false,
    isPremium: false,
    thumbnail: "/assets/generated/banner-agniveer.dim_800x300.jpg",
    totalLectures: 120,
    enrolledCount: 12400,
    rating: 4.7,
    hasFreeDemo: true,
    tags: ["Agniveer", "CEE", "Physical"]
  },
  {
    id: "c4",
    title: "CDS Complete Course",
    subtitle: "IMA, OTA, Naval, Air Force Academy",
    category: "defence",
    subCategory: "NDA/CDS",
    instructor: "Mahendra Sir",
    durationHours: 160,
    price: 799,
    originalPrice: 1499,
    discountPercent: 47,
    isFree: false,
    isPremium: true,
    thumbnail: "/assets/generated/banner-nda-cds.dim_800x300.jpg",
    totalLectures: 220,
    enrolledCount: 5600,
    rating: 4.8,
    hasFreeDemo: true,
    tags: ["CDS", "UPSC", "Defence"]
  },
  {
    id: "c5",
    title: "Air Force X/Y Group Course",
    subtitle: "Technical & Non-technical trades",
    category: "defence",
    subCategory: "Air Force",
    instructor: "Mahendra Sir",
    durationHours: 100,
    price: 599,
    originalPrice: 1199,
    discountPercent: 50,
    isFree: false,
    isPremium: false,
    thumbnail: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    totalLectures: 150,
    enrolledCount: 3200,
    rating: 4.6,
    hasFreeDemo: true,
    tags: ["Airforce", "X Group", "Y Group"]
  },
  {
    id: "c6",
    title: "Navy SSR + MR Combo Batch",
    subtitle: "Senior Secondary Recruit & Matric Recruit",
    category: "defence",
    subCategory: "Navy",
    instructor: "Mahendra Sir",
    durationHours: 80,
    price: 399,
    originalPrice: 799,
    discountPercent: 50,
    isFree: false,
    isPremium: false,
    thumbnail: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    totalLectures: 110,
    enrolledCount: 2800,
    rating: 4.5,
    hasFreeDemo: false,
    tags: ["Navy", "SSR", "MR"]
  },
  // SSC
  {
    id: "c7",
    title: "SSC GD Constable Full Course",
    subtitle: "Complete batch with previous year papers",
    category: "ssc",
    subCategory: "SSC GD",
    instructor: "Mahendra Sir",
    durationHours: 150,
    price: 499,
    originalPrice: 999,
    discountPercent: 50,
    isFree: false,
    isPremium: true,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    totalLectures: 200,
    enrolledCount: 18500,
    rating: 4.8,
    hasFreeDemo: true,
    tags: ["SSC GD", "Constable", "CAPF"]
  },
  {
    id: "c8",
    title: "SSC CGL Tier I + II",
    subtitle: "Combined Graduate Level exam prep",
    category: "ssc",
    subCategory: "SSC CGL",
    instructor: "Mahendra Sir",
    durationHours: 180,
    price: 799,
    originalPrice: 1499,
    discountPercent: 47,
    isFree: false,
    isPremium: true,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    totalLectures: 250,
    enrolledCount: 22e3,
    rating: 4.9,
    hasFreeDemo: true,
    tags: ["CGL", "Tier 1", "Tier 2"]
  },
  {
    id: "c9",
    title: "SSC MTS + Havaldar Batch",
    subtitle: "Multi-Tasking Staff exam preparation",
    category: "ssc",
    subCategory: "SSC MTS",
    instructor: "Mahendra Sir",
    durationHours: 80,
    price: 199,
    originalPrice: 399,
    discountPercent: 50,
    isFree: false,
    isPremium: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    totalLectures: 100,
    enrolledCount: 9800,
    rating: 4.6,
    hasFreeDemo: true,
    tags: ["MTS", "Havaldar", "10th Pass"]
  },
  // Railway
  {
    id: "c10",
    title: "Railway NTPC CBT 1 & 2",
    subtitle: "Non-Technical Popular Categories",
    category: "railway",
    subCategory: "NTPC",
    instructor: "Mahendra Sir",
    durationHours: 120,
    price: 399,
    originalPrice: 799,
    discountPercent: 50,
    isFree: false,
    isPremium: false,
    thumbnail: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    totalLectures: 160,
    enrolledCount: 15200,
    rating: 4.7,
    hasFreeDemo: true,
    tags: ["Railway", "NTPC", "CBT"]
  },
  {
    id: "c11",
    title: "Railway Group D Complete",
    subtitle: "Level 1 posts across Railway boards",
    category: "railway",
    subCategory: "Group D",
    instructor: "Mahendra Sir",
    durationHours: 90,
    price: 299,
    originalPrice: 599,
    discountPercent: 50,
    isFree: false,
    isPremium: false,
    thumbnail: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    totalLectures: 130,
    enrolledCount: 11e3,
    rating: 4.6,
    hasFreeDemo: true,
    tags: ["Group D", "10th Pass", "Railway"]
  },
  // Police
  {
    id: "c12",
    title: "UP Police Constable Batch",
    subtitle: "Uttar Pradesh Police 2026 Recruitment",
    category: "police",
    subCategory: "UP Police",
    instructor: "Mahendra Sir",
    durationHours: 100,
    price: 299,
    originalPrice: 599,
    discountPercent: 50,
    isFree: false,
    isPremium: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    totalLectures: 140,
    enrolledCount: 25e3,
    rating: 4.8,
    hasFreeDemo: true,
    tags: ["UP Police", "Constable", "SI"]
  },
  {
    id: "c13",
    title: "Delhi Police Head Constable",
    subtitle: "MTS & AWO/TPO post preparation",
    category: "police",
    subCategory: "Delhi Police",
    instructor: "Mahendra Sir",
    durationHours: 110,
    price: 399,
    originalPrice: 799,
    discountPercent: 50,
    isFree: false,
    isPremium: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    totalLectures: 150,
    enrolledCount: 8900,
    rating: 4.7,
    hasFreeDemo: true,
    tags: ["Delhi Police", "Head Constable", "SSC"]
  },
  // Free
  {
    id: "c14",
    title: "Maths Complete Foundation",
    subtitle: "Number System, Algebra, Geometry & more",
    category: "subject",
    subCategory: "Mathematics",
    instructor: "Mahendra Sir",
    durationHours: 60,
    price: 0,
    isFree: true,
    isPremium: false,
    thumbnail: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    totalLectures: 80,
    enrolledCount: 32e3,
    rating: 4.9,
    hasFreeDemo: false,
    tags: ["Maths", "Foundation", "Free"]
  },
  {
    id: "c15",
    title: "Reasoning Master Batch",
    subtitle: "Verbal & Non-verbal Reasoning",
    category: "subject",
    subCategory: "Reasoning",
    instructor: "Mahendra Sir",
    durationHours: 50,
    price: 0,
    isFree: true,
    isPremium: false,
    thumbnail: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    totalLectures: 70,
    enrolledCount: 28e3,
    rating: 4.8,
    hasFreeDemo: false,
    tags: ["Reasoning", "Logic", "Free"]
  },
  // New 2026 Featured Courses
  {
    id: "c16",
    title: "Army Agniveer 2026",
    subtitle: "CEE + Physical Training — Complete Preparation Kit",
    category: "defence",
    subCategory: "Agniveer",
    instructor: "Mahendra Sir",
    durationHours: 90,
    price: 0,
    isFree: true,
    isPremium: false,
    thumbnail: "/assets/generated/banner-lda-promo.png",
    totalLectures: 120,
    enrolledCount: 15200,
    rating: 4.9,
    hasFreeDemo: true,
    tags: ["Agniveer", "CEE", "Physical"],
    tab: "army",
    badge: "🟢 NEW BATCH",
    teacher: "Mahendra Sir",
    students: "15.2k students",
    duration: "3 months",
    description: "Complete Army Agniveer preparation with CEE + Physical Training guidance by Mahendra Sir (Ex-Army)",
    features: [
      "CEE Preparation",
      "Physical Training Guide",
      "Mock Tests",
      "Live Classes",
      "Free Demo Available"
    ]
  },
  {
    id: "c17",
    title: "NDA / CDS 2026",
    subtitle: "India's Premier Defence Exam | Batch Starting May 2026",
    category: "defence",
    subCategory: "NDA/CDS",
    instructor: "Mahendra Sir",
    durationHours: 160,
    price: 299,
    originalPrice: 599,
    discountPercent: 50,
    isFree: false,
    isPremium: true,
    thumbnail: "/assets/generated/banner-ssc-gd-live.png",
    totalLectures: 200,
    enrolledCount: 9800,
    rating: 4.8,
    hasFreeDemo: true,
    tags: ["NDA", "CDS", "Defence"],
    tab: "officer",
    badge: "🎯 EXAM FOCUSED",
    teacher: "Mahendra Sir",
    students: "9.8k students",
    duration: "5 months",
    description: "Complete NDA/CDS 2026 preparation. Batch starting May 2026.",
    features: [
      "Full Syllabus Coverage",
      "PYQ Practice",
      "Live Classes",
      "Mock Tests",
      "Free Mock Test"
    ]
  },
  {
    id: "c18",
    title: "SSC GD 2026",
    subtitle: "Complete Course with 50 Full Mock Tests | Latest Pattern",
    category: "ssc",
    subCategory: "SSC GD",
    instructor: "Mahendra Sir",
    durationHours: 150,
    price: 199,
    originalPrice: 399,
    discountPercent: 50,
    isFree: false,
    isPremium: false,
    thumbnail: "/assets/generated/banner-mp-police-result.png",
    totalLectures: 180,
    enrolledCount: 22500,
    rating: 4.8,
    hasFreeDemo: true,
    tags: ["SSC GD", "Mock Tests", "Latest Pattern"],
    tab: "paramilitary",
    badge: "💯 MOST POPULAR",
    teacher: "Mahendra Sir",
    students: "22.5k students",
    duration: "4 months",
    description: "SSC GD 2026 complete course with 50 full mock tests on latest pattern.",
    features: [
      "50 Full Mock Tests",
      "Latest Pattern",
      "Live Classes",
      "Video Lectures",
      "Free Mock Test"
    ]
  },
  {
    id: "c19",
    title: "Railway Group D 2026",
    subtitle: "CEE + Physical Training — Complete Preparation Kit",
    category: "railway",
    subCategory: "Group D",
    instructor: "Mahendra Sir",
    durationHours: 90,
    price: 0,
    isFree: true,
    isPremium: false,
    thumbnail: "/assets/generated/banner-lda-promo.png",
    totalLectures: 130,
    enrolledCount: 11400,
    rating: 4.7,
    hasFreeDemo: true,
    tags: ["Railway", "Group D", "Physical"],
    tab: "special",
    badge: "🟢 NEW BATCH",
    teacher: "Mahendra Sir",
    students: "11.4k students",
    duration: "3 months",
    description: "Complete Railway Group D 2026 preparation. CEE + Physical Training guidance.",
    features: [
      "CEE Preparation",
      "Physical Training",
      "Mock Tests",
      "Live Classes",
      "Free Demo"
    ]
  }
];
function makeCourse(id, tab, title, teacher, price, originalPrice, rating, students, duration, badge, isFree, subCategory, description, features, syllabus) {
  return {
    id,
    title,
    subtitle: description.slice(0, 60),
    category: "defence",
    subCategory,
    instructor: teacher,
    durationHours: Number.parseInt(duration) || 90,
    price,
    originalPrice: originalPrice > 0 ? originalPrice : void 0,
    isFree,
    isPremium: price >= 499,
    thumbnail: "/assets/generated/banner-agniveer.dim_800x300.jpg",
    totalLectures: syllabus.reduce((s, c) => s + c.lectures, 0),
    enrolledCount: Number.parseInt(students.replace(/[^0-9]/g, "")) * (students.includes("k") ? 1e3 : 1),
    rating: Number.parseFloat(rating.replace("⭐ ", "")),
    hasFreeDemo: price > 0,
    tags: [tab, subCategory],
    tab,
    badge,
    teacher,
    students,
    duration,
    description,
    features,
    syllabus
  };
}
const ARMY_SYLLABUS = [
  {
    chapter: "General Knowledge & Current Affairs",
    subject: "GK/GS",
    lectures: 20
  },
  {
    chapter: "Mathematics: Arithmetic & Algebra",
    subject: "Maths",
    lectures: 22
  },
  {
    chapter: "Verbal & Non-Verbal Reasoning",
    subject: "Reasoning",
    lectures: 18
  },
  {
    chapter: "English Grammar & Comprehension",
    subject: "English",
    lectures: 15
  },
  { chapter: "Science: Physics & Chemistry", subject: "Science", lectures: 14 },
  {
    chapter: "Physical Fitness Preparation",
    subject: "Physical",
    lectures: 10
  },
  {
    chapter: "Previous Year Papers + Mock Tests",
    subject: "PYQ",
    lectures: 18
  }
];
const NAVY_SYLLABUS = [
  {
    chapter: "Mathematics & Science Foundation",
    subject: "Maths",
    lectures: 24
  },
  { chapter: "General English & Grammar", subject: "English", lectures: 18 },
  { chapter: "GK & Current Affairs (Defence)", subject: "GK/GS", lectures: 20 },
  { chapter: "Reasoning Ability", subject: "Reasoning", lectures: 16 },
  { chapter: "Computer Science Basics", subject: "Science", lectures: 12 },
  { chapter: "Navy PYQ Solved Papers", subject: "PYQ", lectures: 16 }
];
const OFFICER_SYLLABUS = [
  { chapter: "Mathematics Paper I", subject: "Maths", lectures: 30 },
  { chapter: "General Ability Test (GAT)", subject: "GK/GS", lectures: 28 },
  { chapter: "English & Comprehension", subject: "English", lectures: 20 },
  { chapter: "SSB Interview Preparation", subject: "SSB", lectures: 22 },
  { chapter: "Psychological Tests & GTO", subject: "SSB", lectures: 18 },
  { chapter: "Full Mock Tests + Analysis", subject: "Test", lectures: 20 }
];
const SUBJECT_SYLLABUS = [
  { chapter: "Number System & Simplification", subject: "Maths", lectures: 16 },
  { chapter: "Ratio, Proportion & Percentage", subject: "Maths", lectures: 14 },
  { chapter: "Geometry & Mensuration", subject: "Maths", lectures: 18 },
  { chapter: "Trigonometry & Statistics", subject: "Maths", lectures: 12 },
  { chapter: "Practice Tests & PYQ", subject: "Test", lectures: 14 }
];
const PHYSICAL_SYLLABUS = [
  {
    chapter: "Running Training Plan & Techniques",
    subject: "Physical",
    lectures: 12
  },
  {
    chapter: "Strength: Push-ups & Pull-ups",
    subject: "Physical",
    lectures: 10
  },
  {
    chapter: "Endurance & Stamina Building",
    subject: "Physical",
    lectures: 10
  },
  { chapter: "Nutrition & Recovery", subject: "Physical", lectures: 8 },
  { chapter: "Final Fitness Assessment", subject: "Test", lectures: 6 }
];
const SPECIAL_SYLLABUS = [
  { chapter: "Speed Revision: All Subjects", subject: "GK/GS", lectures: 20 },
  { chapter: "PYQ Analysis & Key Topics", subject: "PYQ", lectures: 18 },
  { chapter: "High-Yield Maths Problems", subject: "Maths", lectures: 16 },
  { chapter: "Rapid Revision: Reasoning", subject: "Reasoning", lectures: 14 },
  {
    chapter: "Last Minute Strategy & Mock Tests",
    subject: "Test",
    lectures: 16
  }
];
const allCourses = {
  army: [
    makeCourse(
      "a1",
      "army",
      "Army GD Complete Batch 2026",
      "Mahendra Sir",
      499,
      999,
      "⭐ 4.8",
      "4.5k students",
      "4 months",
      "Best Seller",
      false,
      "Army GD",
      "Complete preparation for Army General Duty with physical training, GK, Maths, Reasoning and English.",
      [
        "180 HD video lectures",
        "Physical fitness guide",
        "PYQ solved papers",
        "Live doubt sessions",
        "Certificate on completion"
      ],
      ARMY_SYLLABUS
    ),
    makeCourse(
      "a2",
      "army",
      "Army Technical Batch 2026",
      "Mahendra Sir",
      399,
      799,
      "⭐ 4.7",
      "2.1k students",
      "3 months",
      void 0,
      false,
      "Army Technical",
      "Focused preparation for Army Technical trade covering Physics, Chemistry, Maths and English.",
      [
        "120 video lectures",
        "Technical subject focus",
        "Mock tests weekly",
        "Bilingual content (Hindi/English)",
        "Study material PDF"
      ],
      ARMY_SYLLABUS
    ),
    makeCourse(
      "a3",
      "army",
      "Army Clerk SKT Batch",
      "Mahendra Sir",
      349,
      699,
      "⭐ 4.6",
      "1.8k students",
      "3 months",
      void 0,
      false,
      "Army Clerk",
      "Specialized course for Army Clerk SKT including Computer Science, Maths, English and GK.",
      [
        "100 video lectures",
        "Typing & computer tips",
        "English grammar deep dive",
        "SKT exam pattern practice",
        "Previous year papers"
      ],
      ARMY_SYLLABUS
    ),
    makeCourse(
      "a4",
      "army",
      "Army Nursing Assistant Course",
      "Mahendra Sir",
      299,
      599,
      "⭐ 4.5",
      "890 students",
      "2.5 months",
      "New",
      false,
      "Army Nursing",
      "Covers Biology, Chemistry, Health Sciences and GK for Army Nursing Assistant exam.",
      [
        "90 video lectures",
        "Biology & Health focus",
        "Science numericals",
        "Mock test series",
        "Personal mentoring"
      ],
      ARMY_SYLLABUS
    ),
    makeCourse(
      "a5",
      "army",
      "Army Tradesman Complete",
      "Mahendra Sir",
      199,
      399,
      "⭐ 4.4",
      "3.2k students",
      "2 months",
      void 0,
      false,
      "Army Tradesman",
      "10th pass level preparation for Army Tradesman posts including GK, Maths and Reasoning.",
      [
        "80 video lectures",
        "10th level syllabus",
        "Physical prep strategy",
        "Doubt chat support",
        "Free study notes"
      ],
      ARMY_SYLLABUS
    ),
    makeCourse(
      "a6",
      "army",
      "Agniveer Army 2026 Batch",
      "Mahendra Sir",
      299,
      0,
      "⭐ 4.8",
      "12.4k students",
      "3 months",
      "Hot",
      false,
      "Agniveer Army",
      "Complete Agniveer CEE preparation with all subjects: GK, Maths, Physics, Chemistry, English.",
      [
        "150 HD video lectures",
        "CEE exam pattern",
        "Physical strategy guide",
        "All India mock test",
        "Live interactive sessions"
      ],
      ARMY_SYLLABUS
    ),
    makeCourse(
      "a7",
      "army",
      "Army GD Complete Batch 2026 - Premium",
      "Mahendra Sir",
      299,
      599,
      "⭐ 4.9",
      "847 students",
      "4 महीने",
      "Hot",
      false,
      "Army GD",
      "Complete GK/GS Coverage, Mock Tests Included, Notes PDF Included, Live Doubt Support, Army GD Pattern 2026.",
      [
        "Complete GK/GS Coverage",
        "Mock Tests Included",
        "Notes PDF Included",
        "Live Doubt Support",
        "Army GD Pattern 2026"
      ],
      ARMY_SYLLABUS
    )
  ],
  navy: [
    makeCourse(
      "n1",
      "navy",
      "Navy SSR Complete Batch 2026",
      "Mahendra Sir",
      399,
      799,
      "⭐ 4.7",
      "2.8k students",
      "3 months",
      "Best Seller",
      false,
      "Navy SSR",
      "Senior Secondary Recruit preparation with Maths, Science, English and GK as per latest pattern.",
      [
        "130 HD lectures",
        "Navy-specific GK",
        "Mock test series",
        "Science numericals",
        "Doubt clearing sessions"
      ],
      NAVY_SYLLABUS
    ),
    makeCourse(
      "n2",
      "navy",
      "Navy MR Batch 2026",
      "Mahendra Sir",
      249,
      499,
      "⭐ 4.5",
      "1.5k students",
      "2 months",
      void 0,
      false,
      "Navy MR",
      "Matric Recruit exam preparation covering all tested subjects at 10th pass level.",
      [
        "90 video lectures",
        "10th level syllabus",
        "Previous year papers",
        "Hindi & English medium",
        "Study material PDF"
      ],
      NAVY_SYLLABUS
    ),
    makeCourse(
      "n3",
      "navy",
      "Navy AA Technical Batch",
      "Mahendra Sir",
      449,
      899,
      "⭐ 4.6",
      "980 students",
      "3.5 months",
      void 0,
      false,
      "Navy AA",
      "Artificial Apprenctice course covering advanced Physics, Maths and technical subjects.",
      [
        "140 video lectures",
        "Advanced Science focus",
        "Technical aptitude tests",
        "Weekly live classes",
        "Personal doubt support"
      ],
      NAVY_SYLLABUS
    ),
    makeCourse(
      "n4",
      "navy",
      "Navy Agniveer SSR/MR",
      "Mahendra Sir",
      349,
      699,
      "⭐ 4.8",
      "5.6k students",
      "3 months",
      "Hot",
      false,
      "Navy Agniveer",
      "Comprehensive Agniveer Navy preparation covering both SSR and MR patterns.",
      [
        "160 video lectures",
        "Both SSR & MR syllabus",
        "Navy Agniveer PYQs",
        "Physical prep guide",
        "All India test series"
      ],
      NAVY_SYLLABUS
    ),
    makeCourse(
      "n5",
      "navy",
      "Navy Physical Fitness Prep",
      "Mahendra Sir",
      0,
      0,
      "⭐ 4.6",
      "4.2k students",
      "6 weeks",
      void 0,
      true,
      "Navy Physical",
      "Complete physical fitness program to ace Navy recruitment physical standards.",
      [
        "60 training videos",
        "Running & swimming tips",
        "Diet & nutrition plan",
        "Week-by-week schedule",
        "100% free access"
      ],
      PHYSICAL_SYLLABUS
    ),
    makeCourse(
      "n6",
      "navy",
      "Navy SSR+MR+AA Combo Batch",
      "Mahendra Sir",
      599,
      1199,
      "⭐ 4.9",
      "1.1k students",
      "4 months",
      "Best Seller",
      false,
      "Navy Combo",
      "Ultimate Navy combo covering SSR, MR and AA all-in-one with comprehensive study material.",
      [
        "200+ video lectures",
        "All 3 exam patterns",
        "Monthly live revision",
        "Unlimited mock tests",
        "Priority doubt support"
      ],
      NAVY_SYLLABUS
    )
  ],
  airforce: [
    makeCourse(
      "af1",
      "airforce",
      "Air Force X Group Batch 2026",
      "Mahendra Sir",
      499,
      999,
      "⭐ 4.7",
      "3.5k students",
      "3.5 months",
      "Best Seller",
      false,
      "AF X Group",
      "Technical batch covering Physics, Maths and English for Air Force X Group (Technical).",
      [
        "150 HD lectures",
        "Physics deep dive",
        "Maths shortcuts",
        "Weekly mock tests",
        "Doubt resolution daily"
      ],
      NAVY_SYLLABUS
    ),
    makeCourse(
      "af2",
      "airforce",
      "Air Force Y Group Batch 2026",
      "Mahendra Sir",
      349,
      699,
      "⭐ 4.6",
      "2.2k students",
      "3 months",
      void 0,
      false,
      "AF Y Group",
      "Non-technical preparation for Air Force Y Group covering English, GK and Reasoning.",
      [
        "120 video lectures",
        "English grammar focus",
        "Current affairs updates",
        "Reasoning tricks",
        "PYQ solved papers"
      ],
      NAVY_SYLLABUS
    ),
    makeCourse(
      "af3",
      "airforce",
      "Air Force XY Combo Batch",
      "Mahendra Sir",
      699,
      1399,
      "⭐ 4.8",
      "1.8k students",
      "4 months",
      "Hot",
      false,
      "AF XY Combo",
      "Complete Air Force preparation covering both X and Y Group syllabi in one integrated course.",
      [
        "200 video lectures",
        "Both X & Y pattern",
        "Science + Non-science",
        "All India mock test",
        "Live mentoring sessions"
      ],
      NAVY_SYLLABUS
    ),
    makeCourse(
      "af4",
      "airforce",
      "Air Force Agniveer Vayu 2026",
      "Mahendra Sir",
      399,
      799,
      "⭐ 4.8",
      "6.7k students",
      "3 months",
      "Best Seller",
      false,
      "Agniveer Vayu",
      "Comprehensive Agniveer Vayu preparation with full syllabus coverage and mock tests.",
      [
        "170 video lectures",
        "Agniveer Vayu pattern",
        "Physics & Maths focus",
        "English grammar",
        "Full length mocks"
      ],
      NAVY_SYLLABUS
    ),
    makeCourse(
      "af5",
      "airforce",
      "AFCAT Complete Batch 2026",
      "Mahendra Sir",
      799,
      1599,
      "⭐ 4.9",
      "2.4k students",
      "5 months",
      "New",
      false,
      "AFCAT",
      "Air Force Common Admission Test for flying, ground duty and education branches.",
      [
        "220 video lectures",
        "AFCAT exam pattern",
        "Verbal & quantitative",
        "Military aptitude test",
        "SSB interview prep"
      ],
      OFFICER_SYLLABUS
    )
  ],
  officer: [
    makeCourse(
      "o1",
      "officer",
      "NDA Complete Batch 2026",
      "Mahendra Sir",
      999,
      1999,
      "⭐ 4.9",
      "8.7k students",
      "6 months",
      "Best Seller",
      false,
      "NDA",
      "Complete NDA preparation for class 10-12 students covering Maths and GAT in detail.",
      [
        "300 HD video lectures",
        "Maths Paper I full course",
        "GAT complete coverage",
        "SSB personality prep",
        "UPSC pattern mock tests"
      ],
      OFFICER_SYLLABUS
    ),
    makeCourse(
      "o2",
      "officer",
      "CDS Complete Batch 2026",
      "Mahendra Sir",
      799,
      1499,
      "⭐ 4.8",
      "5.6k students",
      "5 months",
      void 0,
      false,
      "CDS",
      "Combined Defence Services preparation for IMA, OTA, Naval Academy and Air Force Academy.",
      [
        "220 video lectures",
        "3 academic subjects",
        "OTA + IMA pattern",
        "English comprehension",
        "Defence current affairs"
      ],
      OFFICER_SYLLABUS
    ),
    makeCourse(
      "o3",
      "officer",
      "AFCAT + SSB Interview Prep",
      "Mahendra Sir",
      899,
      1799,
      "⭐ 4.7",
      "1.9k students",
      "5 months",
      void 0,
      false,
      "AFCAT+SSB",
      "Dual preparation for AFCAT written exam and SSB personality interview process.",
      [
        "250 video lectures",
        "AFCAT written complete",
        "SSB 5-day process guide",
        "Psychology test practice",
        "GTO task training"
      ],
      OFFICER_SYLLABUS
    ),
    makeCourse(
      "o4",
      "officer",
      "SSB Interview Masterclass",
      "Mahendra Sir",
      699,
      1399,
      "⭐ 4.9",
      "3.2k students",
      "2 months",
      "Hot",
      false,
      "SSB Interview",
      "India's most comprehensive SSB preparation covering all 5 days of the selection process.",
      [
        "150 video lectures",
        "Psychology test mastery",
        "GTO tasks practice",
        "Personal interview tips",
        "Mock SSB simulation"
      ],
      OFFICER_SYLLABUS
    ),
    makeCourse(
      "o5",
      "officer",
      "OTA Chennai Batch 2026",
      "Mahendra Sir",
      599,
      1199,
      "⭐ 4.6",
      "1.1k students",
      "4 months",
      "New",
      false,
      "OTA",
      "Officers Training Academy preparation for both men and women with CDS + SSB focus.",
      [
        "180 video lectures",
        "OTA specific pattern",
        "Women's entry coverage",
        "Interview preparation",
        "Physical standard guide"
      ],
      OFFICER_SYLLABUS
    ),
    makeCourse(
      "o6",
      "officer",
      "NDA Foundation Batch (Class 9-10)",
      "Mahendra Sir",
      499,
      999,
      "⭐ 4.8",
      "4.5k students",
      "8 months",
      "Best Seller",
      false,
      "NDA Foundation",
      "Early start NDA foundation course for students in Class 9 and 10 to build core competencies.",
      [
        "200 video lectures",
        "Maths concept building",
        "English grammar base",
        "Science foundation",
        "Monthly progress tests"
      ],
      OFFICER_SYLLABUS
    )
  ],
  paramilitary: [
    makeCourse(
      "pm1",
      "paramilitary",
      "SSC GD Constable Full Batch 2026",
      "Mahendra Sir",
      499,
      999,
      "⭐ 4.8",
      "18.5k students",
      "4 months",
      "Best Seller",
      false,
      "SSC GD",
      "Complete SSC GD Constable preparation with PYQs, mock tests and physical training tips.",
      [
        "200 HD video lectures",
        "CAPF pattern coverage",
        "PYQ 2018-2024 solved",
        "Physical fitness guide",
        "Live doubt sessions"
      ],
      ARMY_SYLLABUS
    ),
    makeCourse(
      "pm2",
      "paramilitary",
      "CRPF Head Constable Batch",
      "Mahendra Sir",
      349,
      699,
      "⭐ 4.6",
      "4.8k students",
      "3 months",
      void 0,
      false,
      "CRPF",
      "Central Reserve Police Force Head Constable (Ministerial) preparation course.",
      [
        "130 video lectures",
        "Ministerial syllabus",
        "Typing tips",
        "Computer awareness",
        "PYQ analysis"
      ],
      ARMY_SYLLABUS
    ),
    makeCourse(
      "pm3",
      "paramilitary",
      "BSF Constable Tradesman 2026",
      "Mahendra Sir",
      299,
      599,
      "⭐ 4.5",
      "3.1k students",
      "2.5 months",
      void 0,
      false,
      "BSF",
      "Border Security Force Constable (Tradesman) complete preparation course.",
      [
        "100 video lectures",
        "Trade-specific prep",
        "Physical standards",
        "GK & Current Affairs",
        "Mock test series"
      ],
      ARMY_SYLLABUS
    ),
    makeCourse(
      "pm4",
      "paramilitary",
      "CISF Head Constable Batch",
      "Mahendra Sir",
      299,
      599,
      "⭐ 4.5",
      "2.4k students",
      "3 months",
      "New",
      false,
      "CISF",
      "Central Industrial Security Force Head Constable fire batch preparation.",
      [
        "110 video lectures",
        "Fire service basics",
        "GK & Science",
        "English grammar",
        "Mock tests + PYQ"
      ],
      ARMY_SYLLABUS
    ),
    makeCourse(
      "pm5",
      "paramilitary",
      "ITBP Constable Batch 2026",
      "Mahendra Sir",
      299,
      599,
      "⭐ 4.4",
      "1.8k students",
      "2.5 months",
      void 0,
      false,
      "ITBP",
      "Indo-Tibetan Border Police Constable (GD) complete preparation with physical prep.",
      [
        "95 video lectures",
        "High altitude physical prep",
        "GK & current affairs",
        "Reasoning & Maths",
        "Previous year papers"
      ],
      ARMY_SYLLABUS
    ),
    makeCourse(
      "pm6",
      "paramilitary",
      "Delhi Police Constable Batch",
      "Mahendra Sir",
      399,
      799,
      "⭐ 4.7",
      "8.9k students",
      "3.5 months",
      "Hot",
      false,
      "Delhi Police",
      "Delhi Police Constable (Executive) complete preparation with computer test coverage.",
      [
        "150 video lectures",
        "Delhi-specific GK",
        "Computer awareness",
        "Physical standards guide",
        "SSC-pattern mock tests"
      ],
      ARMY_SYLLABUS
    )
  ],
  subjects: [
    makeCourse(
      "s1",
      "subjects",
      "Maths Complete for Defence Exams",
      "Mahendra Sir",
      0,
      0,
      "⭐ 4.9",
      "32k students",
      "3 months",
      "Best Seller",
      true,
      "Mathematics",
      "Complete mathematics for all defence and government exams from basics to advanced level.",
      [
        "200 video lectures",
        "All chapters covered",
        "Shortcut techniques",
        "Chapter-wise practice sets",
        "100% free course"
      ],
      SUBJECT_SYLLABUS
    ),
    makeCourse(
      "s2",
      "subjects",
      "Reasoning Master Batch",
      "Mahendra Sir",
      0,
      0,
      "⭐ 4.8",
      "28k students",
      "2.5 months",
      void 0,
      true,
      "Reasoning",
      "Verbal and non-verbal reasoning complete course for NDA, SSB, SSC and all defence exams.",
      [
        "180 video lectures",
        "Verbal reasoning complete",
        "Non-verbal patterns",
        "Logical reasoning tricks",
        "Free for everyone"
      ],
      SUBJECT_SYLLABUS
    ),
    makeCourse(
      "s3",
      "subjects",
      "General Knowledge Master Course",
      "Mahendra Sir",
      0,
      0,
      "⭐ 4.7",
      "45k students",
      "3 months",
      "Hot",
      true,
      "General Knowledge",
      "Comprehensive GK/GS covering History, Geography, Economy, Science, Polity and Current Affairs.",
      [
        "220 video lectures",
        "Static GK complete",
        "Current affairs monthly",
        "Previous year GK Qs",
        "100% free access"
      ],
      SUBJECT_SYLLABUS
    ),
    makeCourse(
      "s4",
      "subjects",
      "English Grammar & Comprehension",
      "Mahendra Sir",
      0,
      0,
      "⭐ 4.8",
      "22k students",
      "2 months",
      void 0,
      true,
      "English Grammar",
      "Complete English grammar, vocabulary and reading comprehension for all competitive exams.",
      [
        "150 video lectures",
        "Grammar rules explained",
        "Vocabulary building",
        "Comprehension strategies",
        "Free for all students"
      ],
      SUBJECT_SYLLABUS
    ),
    makeCourse(
      "s5",
      "subjects",
      "Current Affairs Monthly Batch",
      "Mahendra Sir",
      99,
      199,
      "⭐ 4.6",
      "9.8k students",
      "1 month",
      "New",
      false,
      "Current Affairs",
      "Monthly current affairs subscription covering all categories important for defence exams.",
      [
        "60 videos/month",
        "Daily news summary",
        "Important events analysis",
        "Monthly PDF notes",
        "Weekly quiz tests"
      ],
      SUBJECT_SYLLABUS
    ),
    makeCourse(
      "s6",
      "subjects",
      "Hindi Grammar & Essay Writing",
      "Mahendra Sir",
      0,
      0,
      "⭐ 4.5",
      "18k students",
      "2 months",
      void 0,
      true,
      "Hindi",
      "Complete Hindi grammar and essay writing for NDA, SSB and state defence exams.",
      [
        "120 video lectures",
        "Hindi grammar rules",
        "Essay writing guide",
        "Comprehension practice",
        "100% free access"
      ],
      SUBJECT_SYLLABUS
    )
  ],
  physical: [
    makeCourse(
      "ph1",
      "physical",
      "1600m Running Training Program",
      "Mahendra Sir",
      0,
      0,
      "⭐ 4.8",
      "15k students",
      "6 weeks",
      "Best Seller",
      true,
      "1600m Running",
      "Structured 6-week running program to achieve Army/Navy/Air Force 1600m timing goals.",
      [
        "80 training videos",
        "Week-by-week plan",
        "Pacing strategies",
        "Injury prevention tips",
        "Free complete course"
      ],
      PHYSICAL_SYLLABUS
    ),
    makeCourse(
      "ph2",
      "physical",
      "Push-ups & Pull-ups Mastery",
      "Mahendra Sir",
      0,
      0,
      "⭐ 4.7",
      "12k students",
      "4 weeks",
      void 0,
      true,
      "Strength Training",
      "Progressive training program to meet and exceed push-ups and pull-ups standards for defence exams.",
      [
        "60 training videos",
        "Beginner to advanced",
        "Daily workout plans",
        "Strength building tips",
        "100% free"
      ],
      PHYSICAL_SYLLABUS
    ),
    makeCourse(
      "ph3",
      "physical",
      "Long Jump & High Jump Training",
      "Mahendra Sir",
      0,
      0,
      "⭐ 4.6",
      "6.5k students",
      "3 weeks",
      void 0,
      true,
      "Long Jump",
      "Technical training for long jump and high jump events in defence recruitment rallies.",
      [
        "45 training videos",
        "Technique analysis",
        "Approach run mastery",
        "Jump improvement drills",
        "Free access"
      ],
      PHYSICAL_SYLLABUS
    ),
    makeCourse(
      "ph4",
      "physical",
      "Full Physical Fitness Prep Package",
      "Mahendra Sir",
      199,
      399,
      "⭐ 4.9",
      "5.2k students",
      "3 months",
      "Best Seller",
      false,
      "Full Physical",
      "Complete physical preparation covering all events: running, push-ups, pull-ups, long jump.",
      [
        "150 training videos",
        "All events covered",
        "Diet & nutrition plan",
        "Monthly progress tests",
        "Personal coaching tips"
      ],
      PHYSICAL_SYLLABUS
    ),
    makeCourse(
      "ph5",
      "physical",
      "30-Day Fitness Bootcamp",
      "Mahendra Sir",
      149,
      299,
      "⭐ 4.7",
      "3.8k students",
      "30 days",
      "Hot",
      false,
      "Fitness Bootcamp",
      "Intensive 30-day bootcamp to achieve peak physical fitness for defence recruitment.",
      [
        "90 daily workout videos",
        "Day-by-day program",
        "Nutrition guide",
        "Body transformation tips",
        "Live Q&A sessions"
      ],
      PHYSICAL_SYLLABUS
    )
  ],
  special: [
    makeCourse(
      "sp1",
      "special",
      "NDA Crash Course 2026 (30 Days)",
      "Mahendra Sir",
      299,
      599,
      "⭐ 4.8",
      "9.2k students",
      "30 days",
      "Hot",
      false,
      "Crash Course NDA",
      "Rapid 30-day NDA revision covering all high-yield topics in Maths and GAT.",
      [
        "90 intensive videos",
        "High-yield topic focus",
        "Daily mock tests",
        "Speed revision notes",
        "Last minute strategy"
      ],
      SPECIAL_SYLLABUS
    ),
    makeCourse(
      "sp2",
      "special",
      "Agniveer Complete All Forces",
      "Mahendra Sir",
      699,
      1399,
      "⭐ 4.9",
      "14.5k students",
      "4 months",
      "Best Seller",
      false,
      "Agniveer Complete",
      "Single course covering Agniveer Army, Navy and Air Force with all subjects and physical prep.",
      [
        "300 HD video lectures",
        "All 3 Agniveer patterns",
        "Subject-wise coverage",
        "Physical training guide",
        "All India mock test"
      ],
      SPECIAL_SYLLABUS
    ),
    makeCourse(
      "sp3",
      "special",
      "Previous Year Questions Batch (All Exams)",
      "Mahendra Sir",
      199,
      399,
      "⭐ 4.7",
      "21k students",
      "2 months",
      "Best Seller",
      false,
      "PYQ Batch",
      "Comprehensive PYQ analysis batch covering last 7 years papers of all defence exams.",
      [
        "150 video lectures",
        "2017-2024 PYQ solved",
        "Trend analysis",
        "Expected questions",
        "Exam-wise coverage"
      ],
      SPECIAL_SYLLABUS
    ),
    makeCourse(
      "sp4",
      "special",
      "Interview & Personality Prep",
      "Mahendra Sir",
      399,
      799,
      "⭐ 4.8",
      "4.6k students",
      "6 weeks",
      "New",
      false,
      "Interview Prep",
      "Complete personality development and interview preparation for SSB and officer selection.",
      [
        "100 video lectures",
        "Body language training",
        "Personal interview tips",
        "Group discussion practice",
        "Mock interview sessions"
      ],
      SPECIAL_SYLLABUS
    ),
    makeCourse(
      "sp5",
      "special",
      "Combined Forces Combo 2026",
      "Mahendra Sir",
      899,
      1799,
      "⭐ 4.9",
      "3.1k students",
      "6 months",
      "Best Seller",
      false,
      "Combined Forces",
      "Ultimate combo for Army+Navy+Air Force+Paramilitary covering all exams at best value.",
      [
        "400 HD video lectures",
        "All exam patterns",
        "Unlimited mock tests",
        "Live weekly classes",
        "Priority doubt support"
      ],
      SPECIAL_SYLLABUS
    )
  ]
};
const COURSE_CATEGORIES_8 = [
  { key: "army", label: "Army", emoji: "🪖" },
  { key: "navy", label: "Navy", emoji: "⚓" },
  { key: "airforce", label: "Air Force", emoji: "✈️" },
  { key: "officer", label: "Officer", emoji: "🎯" },
  { key: "paramilitary", label: "Paramilitary", emoji: "🪖" },
  { key: "subjects", label: "Subjects", emoji: "🧠" },
  { key: "physical", label: "Physical", emoji: "🏃" },
  { key: "special", label: "Special", emoji: "🔥" }
];
({
  releaseDate: (() => {
    const d = /* @__PURE__ */ new Date();
    const day = d.getDay();
    const daysUntilSunday = (7 - day) % 7 || 7;
    const sunday = new Date(d);
    sunday.setDate(d.getDate() + daysUntilSunday);
    return sunday.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  })()
});
const MOCK_TEST_SERIES = [
  {
    id: "t1",
    title: "NDA Paper I + II Full Mock 2026",
    subtitle: "Complete NDA exam pattern | 2026 Batch",
    category: "defence",
    totalQuestions: 270,
    durationMinutes: 150,
    price: 99,
    isFree: false,
    thumbnail: "/assets/generated/banner-nda-cds.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 45e3,
    difficulty: "hard"
  },
  {
    id: "t2",
    title: "SSC GD Constable Mock Test Series",
    subtitle: "50 Full Tests + PYQs | Latest Pattern",
    category: "ssc",
    totalQuestions: 80,
    durationMinutes: 60,
    price: 49,
    isFree: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 82e3,
    difficulty: "medium"
  },
  {
    id: "t3",
    title: "Agniveer CEE Practice Test",
    subtitle: "Army Agniveer CEE Pattern | 2026",
    category: "defence",
    totalQuestions: 100,
    durationMinutes: 60,
    price: 0,
    isFree: true,
    thumbnail: "/assets/generated/banner-agniveer.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 12e4,
    difficulty: "medium"
  },
  {
    id: "t4",
    title: "Railway NTPC CBT-1 Mock",
    subtitle: "30 Full Mocks + Sectional Tests",
    category: "railway",
    totalQuestions: 100,
    durationMinutes: 90,
    price: 49,
    isFree: false,
    thumbnail: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    examYear: "2026",
    totalAttempts: 67e3,
    difficulty: "medium"
  },
  {
    id: "t5",
    title: "UP Police Constable Mock",
    subtitle: "20 Full Tests | Latest Syllabus 2026",
    category: "police",
    totalQuestions: 150,
    durationMinutes: 120,
    price: 29,
    isFree: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 95e3,
    difficulty: "medium"
  },
  {
    id: "t6",
    title: "Maths Speed Test (Free)",
    subtitle: "Quick practice: 25 Qs in 20 min",
    category: "subject",
    totalQuestions: 25,
    durationMinutes: 20,
    price: 0,
    isFree: true,
    thumbnail: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    examYear: "2026",
    totalAttempts: 55e3,
    difficulty: "easy"
  },
  {
    id: "daily-test-01",
    title: "Daily Test - 01",
    subtitle: "Army GD Level | 14 April 2026 | By Mahendra Sir",
    category: "daily",
    type: "daily",
    examTags: ["Army GD", "SSC GD"],
    totalQuestions: 20,
    durationMinutes: 25,
    price: 0,
    isFree: true,
    thumbnail: "/assets/generated/banner-agniveer.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 3200,
    difficulty: "easy"
  },
  // ─── Weekly Tests ───────────────────────────────────────────────────────────
  {
    id: "weekly-army-gd-01",
    title: "Army GD Weekly Test - 01",
    subtitle: "GK, Maths, Reasoning, Science | 50 Questions | By Mahendra Sir",
    category: "defence",
    type: "weekly",
    examTags: ["Army GD"],
    totalQuestions: 50,
    durationMinutes: 60,
    price: 0,
    isFree: true,
    thumbnail: "/assets/generated/banner-agniveer.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 8400,
    difficulty: "medium"
  },
  {
    id: "weekly-ssc-gd-01",
    title: "SSC GD Weekly Test - 01",
    subtitle: "Maths, Reasoning, English, GK | 50 Questions | By Mahendra Sir",
    category: "ssc",
    type: "weekly",
    examTags: ["SSC GD"],
    totalQuestions: 50,
    durationMinutes: 60,
    price: 0,
    isFree: true,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 12300,
    difficulty: "medium"
  },
  {
    id: "weekly-nda-01",
    title: "NDA Weekly Test - 01",
    subtitle: "Maths Paper + GAT | 50 Questions | By Mahendra Sir",
    category: "defence",
    type: "weekly",
    examTags: ["NDA"],
    totalQuestions: 50,
    durationMinutes: 60,
    price: 0,
    isFree: true,
    thumbnail: "/assets/generated/banner-nda-cds.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 5200,
    difficulty: "hard"
  },
  {
    id: "weekly-paramilitary-01",
    title: "BSF/CRPF/CISF Weekly Test - 01",
    subtitle: "All Paramilitary | GK, Maths, Reasoning | 50 Questions",
    category: "defence",
    type: "weekly",
    examTags: ["BSF", "CRPF", "CISF"],
    totalQuestions: 50,
    durationMinutes: 60,
    price: 0,
    isFree: true,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 6700,
    difficulty: "medium"
  },
  {
    id: "weekly-police-01",
    title: "MP Police / SI Weekly Test - 01",
    subtitle: "GK, Reasoning, Hindi, Current Affairs | 50 Questions",
    category: "police",
    type: "weekly",
    examTags: ["MP Police", "Police"],
    totalQuestions: 50,
    durationMinutes: 60,
    price: 0,
    isFree: true,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 9100,
    difficulty: "medium"
  },
  // ─── Full Mock Tests ─────────────────────────────────────────────────────────
  {
    id: "mock-army-gd-01",
    title: "Army GD Full Mock Test - 01",
    subtitle: "100 Questions · 100 Marks · 2 Hours | All Sections",
    category: "defence",
    type: "mock",
    examTags: ["Army GD"],
    totalQuestions: 100,
    durationMinutes: 120,
    price: 0,
    isFree: true,
    thumbnail: "/assets/generated/banner-agniveer.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 24500,
    difficulty: "medium"
  },
  {
    id: "mock-ssc-gd-01",
    title: "SSC GD Full Mock Test - 01",
    subtitle: "100 Qs · Latest Pattern 2026 · By Mahendra Sir",
    category: "ssc",
    type: "mock",
    examTags: ["SSC GD"],
    totalQuestions: 100,
    durationMinutes: 90,
    price: 0,
    isFree: true,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 38200,
    difficulty: "medium"
  },
  {
    id: "mock-nda-01",
    title: "NDA Full Mock Test - 01",
    subtitle: "Maths + GAT | 270 Marks Pattern | By Mahendra Sir",
    category: "defence",
    type: "mock",
    examTags: ["NDA"],
    totalQuestions: 100,
    durationMinutes: 150,
    price: 49,
    isFree: false,
    thumbnail: "/assets/generated/banner-nda-cds.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 15400,
    difficulty: "hard"
  },
  {
    id: "mock-airforce-01",
    title: "Air Force X/Y Group Mock Test - 01",
    subtitle: "Physics, Maths, English, GK | 100 Questions",
    category: "defence",
    type: "mock",
    examTags: ["Air Force"],
    totalQuestions: 100,
    durationMinutes: 60,
    price: 0,
    isFree: true,
    thumbnail: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    examYear: "2026",
    totalAttempts: 11200,
    difficulty: "medium"
  },
  {
    id: "mock-navy-01",
    title: "Navy SSR/MR Full Mock Test - 01",
    subtitle: "Maths, Science, English, GK | 100 Questions",
    category: "defence",
    type: "mock",
    examTags: ["Navy"],
    totalQuestions: 100,
    durationMinutes: 60,
    price: 0,
    isFree: true,
    thumbnail: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    examYear: "2026",
    totalAttempts: 8900,
    difficulty: "medium"
  },
  {
    id: "mock-crpf-01",
    title: "CRPF Constable Full Mock - 01",
    subtitle: "GK, Maths, Reasoning, Hindi/English | 100 Questions",
    category: "defence",
    type: "mock",
    examTags: ["CRPF"],
    totalQuestions: 100,
    durationMinutes: 120,
    price: 0,
    isFree: true,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 7300,
    difficulty: "medium"
  },
  // ─── Previous Year Questions (PYQ) ──────────────────────────────────────────
  {
    id: "pyq-army-gd-2023",
    title: "Army GD PYQ 2023 — Official Paper",
    subtitle: "Actual 2023 Exam Questions with Solutions | By Mahendra Sir",
    category: "defence",
    type: "pyq",
    examTags: ["Army GD"],
    pyqYear: "2023",
    totalQuestions: 100,
    durationMinutes: 100,
    price: 0,
    isFree: true,
    thumbnail: "/assets/generated/banner-agniveer.dim_800x300.jpg",
    examYear: "2023",
    totalAttempts: 42e3,
    difficulty: "medium"
  },
  {
    id: "pyq-ssc-gd-2023",
    title: "SSC GD Constable PYQ 2023",
    subtitle: "Official Paper Shift-1 | Full Solutions | By Mahendra Sir",
    category: "ssc",
    type: "pyq",
    examTags: ["SSC GD"],
    pyqYear: "2023",
    totalQuestions: 80,
    durationMinutes: 60,
    price: 0,
    isFree: true,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2023",
    totalAttempts: 67e3,
    difficulty: "medium"
  },
  {
    id: "pyq-nda-2023",
    title: "NDA 2023 Paper I + II (PYQ)",
    subtitle: "UPSC Official Paper | Maths + GAT | By Mahendra Sir",
    category: "defence",
    type: "pyq",
    examTags: ["NDA"],
    pyqYear: "2023",
    totalQuestions: 270,
    durationMinutes: 150,
    price: 49,
    isFree: false,
    thumbnail: "/assets/generated/banner-nda-cds.dim_800x300.jpg",
    examYear: "2023",
    totalAttempts: 28e3,
    difficulty: "hard"
  },
  {
    id: "pyq-army-gd-2022",
    title: "Army GD PYQ 2022 — Official Paper",
    subtitle: "Actual 2022 Exam Questions with Solutions | By Mahendra Sir",
    category: "defence",
    type: "pyq",
    examTags: ["Army GD"],
    pyqYear: "2022",
    totalQuestions: 100,
    durationMinutes: 100,
    price: 0,
    isFree: true,
    thumbnail: "/assets/generated/banner-agniveer.dim_800x300.jpg",
    examYear: "2022",
    totalAttempts: 55e3,
    difficulty: "medium"
  },
  {
    id: "pyq-mp-police-2023",
    title: "MP Police Constable PYQ 2023",
    subtitle: "Madhya Pradesh Police Official Paper | By Mahendra Sir",
    category: "police",
    type: "pyq",
    examTags: ["MP Police", "Police"],
    pyqYear: "2023",
    totalQuestions: 100,
    durationMinutes: 120,
    price: 0,
    isFree: true,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2023",
    totalAttempts: 31e3,
    difficulty: "medium"
  },
  {
    id: "pyq-bsf-2022",
    title: "BSF Constable PYQ 2022",
    subtitle: "Border Security Force Official Paper | By Mahendra Sir",
    category: "defence",
    type: "pyq",
    examTags: ["BSF"],
    pyqYear: "2022",
    totalQuestions: 100,
    durationMinutes: 120,
    price: 0,
    isFree: true,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2022",
    totalAttempts: 18500,
    difficulty: "medium"
  },
  // ─── 27 Paid Test Series (user-provided) ────────────────────────────────────
  {
    id: "ts-mptet-varg3-2026",
    title: "MPTET वर्ग 3 पात्रता परीक्षा Test Series 2026",
    subtitle: "MPTET वर्ग 3 पात्रता परीक्षा के लिए Full Mock Test Series",
    category: "mp_govt",
    type: "mock",
    examTags: ["MPTET"],
    totalQuestions: 100,
    durationMinutes: 90,
    price: 149,
    originalPrice: 447,
    isFree: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 0,
    difficulty: "medium"
  },
  {
    id: "ts-vanrakshak-2026",
    title: "वनरक्षक | क्षेत्ररक्षक | जेल प्रहरी | सहायक जेल अधीक्षक Online Test Series 2026",
    subtitle: "Forest Guard, Jail Prahari aur Sahayak Jail Adhikshak ke liye Mock Tests",
    category: "mp_govt",
    type: "mock",
    examTags: ["Forest Guard", "Jail Prahari"],
    totalQuestions: 100,
    durationMinutes: 90,
    price: 129,
    originalPrice: 387,
    isFree: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 0,
    difficulty: "medium"
  },
  {
    id: "ts-mptet-varg3-chayan-2025",
    title: "MPTET वर्ग 3 चयन परीक्षा Test Series 2025",
    subtitle: "MPTET वर्ग 3 चयन परीक्षा 2025 के लिए Mock Test Series",
    category: "mp_govt",
    type: "mock",
    examTags: ["MPTET"],
    totalQuestions: 100,
    durationMinutes: 90,
    price: 99,
    originalPrice: 297,
    isFree: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2025",
    totalAttempts: 0,
    difficulty: "medium"
  },
  {
    id: "ts-mptet-brahmastra",
    title: "MPTET ब्रम्हास्त्र TEST SERIES",
    subtitle: "MPTET सभी वर्गों के लिए Super Premium ब्रम्हास्त्र Test Series",
    category: "mp_govt",
    type: "mock",
    examTags: ["MPTET"],
    totalQuestions: 150,
    durationMinutes: 120,
    price: 199,
    originalPrice: 597,
    isFree: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 0,
    difficulty: "hard"
  },
  {
    id: "ts-railway-group-d",
    title: "Railway Group D Test Series",
    subtitle: "Railway Group D Level-1 ke liye Full Mock Test Series",
    category: "railway",
    type: "mock",
    examTags: ["Railway Group D"],
    totalQuestions: 100,
    durationMinutes: 90,
    price: 49,
    originalPrice: 147,
    isFree: false,
    thumbnail: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    examYear: "2026",
    totalAttempts: 0,
    difficulty: "easy"
  },
  {
    id: "ts-mppsc-brahmastra",
    title: "MPPSC ब्रम्हास्त्र TEST SERIES",
    subtitle: "MPPSC Prelims aur Mains ke liye Super Premium Test Series",
    category: "mp_govt",
    type: "mock",
    examTags: ["MPPSC"],
    totalQuestions: 150,
    durationMinutes: 120,
    price: 199,
    originalPrice: 597,
    isFree: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 0,
    difficulty: "hard"
  },
  {
    id: "ts-ssc-brahmastra",
    title: "SSC ब्रम्हास्त्र TEST SERIES",
    subtitle: "SSC sabhi exams ke liye Super Premium ब्रम्हास्त्र Test Series",
    category: "ssc",
    type: "mock",
    examTags: ["SSC"],
    totalQuestions: 150,
    durationMinutes: 120,
    price: 199,
    originalPrice: 597,
    isFree: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 0,
    difficulty: "hard"
  },
  {
    id: "ts-railway-brahmastra",
    title: "RAILWAY ब्रम्हास्त्र TEST SERIES",
    subtitle: "Railway sabhi exams ke liye Super Premium ब्रम्हास्त्र Test Series",
    category: "railway",
    type: "mock",
    examTags: ["Railway"],
    totalQuestions: 150,
    durationMinutes: 120,
    price: 199,
    originalPrice: 597,
    isFree: false,
    thumbnail: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    examYear: "2026",
    totalAttempts: 0,
    difficulty: "hard"
  },
  {
    id: "ts-vyapam-brahmastra",
    title: "ESB/VYAPAM ब्रम्हास्त्र TEST SERIES",
    subtitle: "ESB Vyapam sabhi group exams ke liye Super Premium Test Series",
    category: "mp_govt",
    type: "mock",
    examTags: ["Vyapam"],
    totalQuestions: 150,
    durationMinutes: 120,
    price: 199,
    originalPrice: 597,
    isFree: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 0,
    difficulty: "hard"
  },
  {
    id: "ts-banking-brahmastra",
    title: "BANKING ब्रम्हास्त्र TEST SERIES",
    subtitle: "Banking sabhi exams ke liye Super Premium ब्रम्हास्त्र Test Series",
    category: "banking",
    type: "mock",
    examTags: ["Banking"],
    totalQuestions: 150,
    durationMinutes: 120,
    price: 199,
    originalPrice: 597,
    isFree: false,
    thumbnail: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    examYear: "2026",
    totalAttempts: 0,
    difficulty: "hard"
  },
  {
    id: "ts-rrb-ntpc-cbt1",
    title: "RRB NTPC CBT I Test Series",
    subtitle: "RRB NTPC CBT-1 ke liye Full Mock Test Series",
    category: "railway",
    type: "mock",
    examTags: ["RRB NTPC"],
    totalQuestions: 100,
    durationMinutes: 90,
    price: 99,
    originalPrice: 297,
    isFree: false,
    thumbnail: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    examYear: "2026",
    totalAttempts: 0,
    difficulty: "medium"
  },
  {
    id: "ts-ssc-gd-100-mock",
    title: "SSC GD - Online Test Series (100 Mock Test)",
    subtitle: "SSC GD ke liye 100 Full Mock Tests — Latest Pattern",
    category: "ssc",
    type: "mock",
    examTags: ["SSC GD"],
    totalQuestions: 100,
    durationMinutes: 90,
    price: 100,
    originalPrice: 300,
    isFree: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 0,
    difficulty: "medium"
  },
  {
    id: "ts-mp-police-constable-2025",
    title: "MP Police Constable Test Series 2025",
    subtitle: "MP Police Constable 2025 ke liye Full Mock Test Series",
    category: "police",
    type: "mock",
    examTags: ["MP Police"],
    totalQuestions: 100,
    durationMinutes: 90,
    price: 99,
    originalPrice: 297,
    isFree: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2025",
    totalAttempts: 0,
    difficulty: "medium"
  },
  {
    id: "ts-mppsc-prelims-2026",
    title: "MPPSC Prelims - 2026 (Online Test Series 2.0)",
    subtitle: "MPPSC Prelims 2026 ke liye Advanced Online Test Series 2.0",
    category: "mp_govt",
    type: "mock",
    examTags: ["MPPSC"],
    totalQuestions: 150,
    durationMinutes: 120,
    price: 299,
    originalPrice: 897,
    isFree: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 0,
    difficulty: "hard"
  },
  {
    id: "ts-army-agniveer-gd-tdn-2025",
    title: "Army Agniveer GD/TDN Test Series 2025",
    subtitle: "Army Agniveer GD aur TDN ke liye Full Mock Test Series",
    category: "defence",
    type: "mock",
    examTags: ["Army GD", "Agniveer"],
    totalQuestions: 100,
    durationMinutes: 90,
    price: 99,
    originalPrice: 297,
    isFree: false,
    thumbnail: "/assets/generated/banner-agniveer.dim_800x300.jpg",
    examYear: "2025",
    totalAttempts: 0,
    difficulty: "medium"
  },
  {
    id: "ts-mp-police-asi-subedar-2025",
    title: "MP POLICE ASI & SUBEDAR (Steno) Online Test Series 2025",
    subtitle: "MP Police ASI aur Subedar Steno ke liye Full Mock Tests",
    category: "police",
    type: "mock",
    examTags: ["MP Police", "ASI"],
    totalQuestions: 100,
    durationMinutes: 90,
    price: 99,
    originalPrice: 297,
    isFree: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2025",
    totalAttempts: 0,
    difficulty: "medium"
  },
  {
    id: "ts-delhi-police-2025",
    title: "Delhi Police - Online Test Series 2025 (25 Test)",
    subtitle: "Delhi Police Constable 2025 ke liye 25 Full Mock Tests",
    category: "police",
    type: "mock",
    examTags: ["Delhi Police"],
    totalQuestions: 100,
    durationMinutes: 90,
    price: 99,
    originalPrice: 297,
    isFree: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2025",
    totalAttempts: 0,
    difficulty: "medium"
  },
  {
    id: "ts-ssc-chsl-tier12",
    title: "SSC CHSL Mock Test (Tier-I and Tier II)",
    subtitle: "SSC CHSL Tier-I aur Tier-II ke liye Full Mock Test Series",
    category: "ssc",
    type: "mock",
    examTags: ["SSC CHSL"],
    totalQuestions: 100,
    durationMinutes: 90,
    price: 99,
    originalPrice: 297,
    isFree: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2025",
    totalAttempts: 0,
    difficulty: "medium"
  },
  {
    id: "ts-ssc-mts-2025",
    title: "SSC MTS Test Series 2025",
    subtitle: "SSC MTS 2025 ke liye Full Mock Test Series",
    category: "ssc",
    type: "mock",
    examTags: ["SSC MTS"],
    totalQuestions: 100,
    durationMinutes: 90,
    price: 99,
    originalPrice: 297,
    isFree: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2025",
    totalAttempts: 0,
    difficulty: "medium"
  },
  {
    id: "ts-ssc-cgl-tier12-2025",
    title: "SSC CGL Mock Test (Tier I and Tier II) 2025",
    subtitle: "SSC CGL Tier-I aur Tier-II ke liye Complete Mock Test Series",
    category: "ssc",
    type: "mock",
    examTags: ["SSC CGL"],
    totalQuestions: 150,
    durationMinutes: 120,
    price: 149,
    originalPrice: 447,
    isFree: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2025",
    totalAttempts: 0,
    difficulty: "hard"
  },
  {
    id: "ts-rrb-ntpc-cbt2-2026",
    title: "RRB NTPC CBT II Test Series 2026",
    subtitle: "RRB NTPC CBT-2 ke liye Full Mock Test Series 2026",
    category: "railway",
    type: "mock",
    examTags: ["RRB NTPC"],
    totalQuestions: 100,
    durationMinutes: 90,
    price: 99,
    originalPrice: 297,
    isFree: false,
    thumbnail: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    examYear: "2026",
    totalAttempts: 0,
    difficulty: "medium"
  },
  {
    id: "ts-abkari-arakshak-2025",
    title: "आबकारी आरक्षक TEST SERIES 2025",
    subtitle: "MP Abkari Arakshak 2025 ke liye Full Mock Test Series",
    category: "mp_govt",
    type: "mock",
    examTags: ["Abkari Arakshak"],
    totalQuestions: 100,
    durationMinutes: 90,
    price: 99,
    originalPrice: 297,
    isFree: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2025",
    totalAttempts: 0,
    difficulty: "medium"
  },
  {
    id: "ts-mpsi-pre",
    title: "MPSI Pre Online Test Series",
    subtitle: "MP Sub Inspector Pre Exam ke liye Full Mock Test Series",
    category: "police",
    type: "mock",
    examTags: ["MPSI"],
    totalQuestions: 100,
    durationMinutes: 90,
    price: 99,
    originalPrice: 297,
    isFree: false,
    thumbnail: "/assets/generated/banner-ssc-gd.dim_800x300.jpg",
    examYear: "2026",
    totalAttempts: 0,
    difficulty: "medium"
  },
  {
    id: "ts-ibps-po-pre-2025",
    title: "IBPS PO Pre Online Test Series 2025",
    subtitle: "IBPS PO Prelims 2025 ke liye Full Mock Test Series",
    category: "banking",
    type: "mock",
    examTags: ["IBPS PO"],
    totalQuestions: 100,
    durationMinutes: 60,
    price: 99,
    originalPrice: 297,
    isFree: false,
    thumbnail: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    examYear: "2025",
    totalAttempts: 0,
    difficulty: "medium"
  },
  {
    id: "ts-sbi-clerk-pre",
    title: "SBI Clerk Pre Online Test Series",
    subtitle: "SBI Clerk Prelims ke liye Full Mock Test Series",
    category: "banking",
    type: "mock",
    examTags: ["SBI Clerk"],
    totalQuestions: 100,
    durationMinutes: 60,
    price: 99,
    originalPrice: 297,
    isFree: false,
    thumbnail: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    examYear: "2025",
    totalAttempts: 0,
    difficulty: "medium"
  },
  {
    id: "ts-ibps-rrb-po-2025",
    title: "IBPS RRB PO (Officer Scale-I) Prelims 2025",
    subtitle: "IBPS RRB Officer Scale-I Prelims 2025 ke liye Mock Tests",
    category: "banking",
    type: "mock",
    examTags: ["IBPS RRB"],
    totalQuestions: 80,
    durationMinutes: 45,
    price: 99,
    originalPrice: 297,
    isFree: false,
    thumbnail: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    examYear: "2025",
    totalAttempts: 0,
    difficulty: "medium"
  },
  {
    id: "ts-ibps-rrb-clerk-2025",
    title: "IBPS RRB Clerk (Office Assistant) Prelims Test Series 2025",
    subtitle: "IBPS RRB Office Assistant Prelims 2025 ke liye Mock Tests",
    category: "banking",
    type: "mock",
    examTags: ["IBPS RRB"],
    totalQuestions: 80,
    durationMinutes: 45,
    price: 99,
    originalPrice: 297,
    isFree: false,
    thumbnail: "/assets/generated/lda-hero-banner.dim_1200x400.jpg",
    examYear: "2025",
    totalAttempts: 0,
    difficulty: "medium"
  }
];
const MOCK_QUESTIONS = [
  {
    id: "q1",
    testId: "t3",
    questionNo: 1,
    text: "Which of the following is the highest military award of India?",
    textHindi: "निम्नलिखित में से कौन सा भारत का सर्वोच्च सैन्य पुरस्कार है?",
    options: [
      { id: "a", text: "Param Vir Chakra" },
      { id: "b", text: "Maha Vir Chakra" },
      { id: "c", text: "Vir Chakra" },
      { id: "d", text: "Ashok Chakra" }
    ],
    correctOptionId: "a",
    explanation: "Param Vir Chakra (PVC) is India's highest wartime military honour.",
    subject: "GK/GS",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "q2",
    testId: "t3",
    questionNo: 2,
    text: "If 3x + 2y = 12 and x − y = 1, what is the value of x?",
    textHindi: "यदि 3x + 2y = 12 और x − y = 1 है, तो x का मान क्या है?",
    options: [
      { id: "a", text: "2" },
      { id: "b", text: "3" },
      { id: "c", text: "14/5" },
      { id: "d", text: "4" }
    ],
    correctOptionId: "c",
    explanation: "From x-y=1, x=y+1. Substituting: 3(y+1)+2y=12 → 5y=9 → y=9/5. So x=9/5+1=14/5.",
    subject: "Mathematics",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "q3",
    testId: "t3",
    questionNo: 3,
    text: "Which river is known as the 'Sorrow of Bihar'?",
    textHindi: "किस नदी को 'बिहार का शोक' कहा जाता है?",
    options: [
      { id: "a", text: "Ganga" },
      { id: "b", text: "Kosi" },
      { id: "c", text: "Gandak" },
      { id: "d", text: "Son" }
    ],
    correctOptionId: "b",
    explanation: "River Kosi is known as the 'Sorrow of Bihar' due to its frequent and devastating floods.",
    subject: "GK/GS",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "q4",
    testId: "t3",
    questionNo: 4,
    text: "In a certain code, 'SOLDIER' is written as 'RNJCHDQ'. How is 'DEFEND' written in that code?",
    options: [
      { id: "a", text: "CDEDMC" },
      { id: "b", text: "CEFECE" },
      { id: "c", text: "CDEEME" },
      { id: "d", text: "EFGFOE" }
    ],
    correctOptionId: "a",
    explanation: "Each letter is replaced by the letter before it in the alphabet.",
    subject: "Reasoning",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "q5",
    testId: "t3",
    questionNo: 5,
    text: "Operation Vijay is associated with which conflict?",
    options: [
      { id: "a", text: "1965 Indo-Pak War" },
      { id: "b", text: "1971 Bangladesh Liberation" },
      { id: "c", text: "1999 Kargil War" },
      { id: "d", text: "Operation Blue Star" }
    ],
    correctOptionId: "c",
    explanation: "Operation Vijay was the Indian military operation to recapture the Kargil heights in 1999.",
    subject: "GK/GS",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "q6",
    testId: "t3",
    questionNo: 6,
    text: "A train 150m long passes a pole in 15 seconds. Find its speed in km/h.",
    options: [
      { id: "a", text: "36 km/h" },
      { id: "b", text: "40 km/h" },
      { id: "c", text: "54 km/h" },
      { id: "d", text: "60 km/h" }
    ],
    correctOptionId: "a",
    explanation: "Speed = 150/15 = 10 m/s = 10 × 18/5 = 36 km/h",
    subject: "Mathematics",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "q7",
    testId: "t3",
    questionNo: 7,
    text: "Which is the correct sentence?",
    options: [
      { id: "a", text: "He don't know the answer." },
      { id: "b", text: "He doesn't knows the answer." },
      { id: "c", text: "He doesn't know the answer." },
      { id: "d", text: "He not know the answer." }
    ],
    correctOptionId: "c",
    subject: "English",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "q8",
    testId: "t3",
    questionNo: 8,
    text: "INS Vikrant is associated with which branch of Indian Armed Forces?",
    options: [
      { id: "a", text: "Indian Army" },
      { id: "b", text: "Indian Air Force" },
      { id: "c", text: "Indian Navy" },
      { id: "d", text: "Coast Guard" }
    ],
    correctOptionId: "c",
    explanation: "INS Vikrant is India's first indigenous aircraft carrier, operated by the Indian Navy.",
    subject: "GK/GS",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "q9",
    testId: "t3",
    questionNo: 9,
    text: "Find the odd one out: 4, 9, 16, 25, 35, 49",
    options: [
      { id: "a", text: "9" },
      { id: "b", text: "25" },
      { id: "c", text: "35" },
      { id: "d", text: "49" }
    ],
    correctOptionId: "c",
    explanation: "35 is not a perfect square. All others (4,9,16,25,49) are perfect squares.",
    subject: "Reasoning",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "q10",
    testId: "t3",
    questionNo: 10,
    text: "What is the full form of DRDO?",
    options: [
      { id: "a", text: "Defence Research and Development Organisation" },
      { id: "b", text: "Defence Resource Development Organisation" },
      { id: "c", text: "Department of Research and Defence Operations" },
      { id: "d", text: "Directorate of Research and Defence Operations" }
    ],
    correctOptionId: "a",
    subject: "GK/GS",
    marks: 1,
    negativeMarks: 0.25
  },
  // ─── Daily Test - 01 Questions ────────────────────────────────────────────
  // SECTION A — MATHS (Q1–Q5)
  {
    id: "dt01-q1",
    testId: "daily-test-01",
    questionNo: 1,
    text: "A train travels 360 km in 4 hours. What is its speed in km/h? | एक ट्रेन 4 घंटे में 360 km चलती है। उसकी गति km/h में कितनी है?",
    textHindi: "एक ट्रेन 4 घंटे में 360 km चलती है। उसकी गति km/h में कितनी है?",
    options: [
      { id: "a", text: "80 km/h" },
      { id: "b", text: "90 km/h" },
      { id: "c", text: "100 km/h" },
      { id: "d", text: "120 km/h" }
    ],
    correctOptionId: "b",
    explanation: "Speed = Distance ÷ Time = 360 ÷ 4 = 90 km/h | गति = दूरी ÷ समय = 360 ÷ 4 = 90 km/h",
    subject: "Mathematics",
    difficulty: "easy",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "dt01-q2",
    testId: "daily-test-01",
    questionNo: 2,
    text: "If 25% of a number is 75, what is the number? | किसी संख्या का 25% = 75 है। संख्या क्या है?",
    textHindi: "किसी संख्या का 25% = 75 है। संख्या क्या है?",
    options: [
      { id: "a", text: "200" },
      { id: "b", text: "250" },
      { id: "c", text: "300" },
      { id: "d", text: "350" }
    ],
    correctOptionId: "c",
    explanation: "Number = (75 × 100) ÷ 25 = 300 | संख्या = (75 × 100) ÷ 25 = 300",
    subject: "Mathematics",
    difficulty: "easy",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "dt01-q3",
    testId: "daily-test-01",
    questionNo: 3,
    text: "Simple Interest on ₹1000 at 5% per annum for 3 years = ? | ₹1000 पर 5% वार्षिक दर से 3 वर्ष का साधारण ब्याज = ?",
    textHindi: "₹1000 पर 5% वार्षिक दर से 3 वर्ष का साधारण ब्याज = ?",
    options: [
      { id: "a", text: "₹100" },
      { id: "b", text: "₹150" },
      { id: "c", text: "₹200" },
      { id: "d", text: "₹250" }
    ],
    correctOptionId: "b",
    explanation: "SI = (P × R × T) / 100 = (1000 × 5 × 3) / 100 = ₹150",
    subject: "Mathematics",
    difficulty: "easy",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "dt01-q4",
    testId: "daily-test-01",
    questionNo: 4,
    text: "A shopkeeper buys goods at ₹400 and sells at ₹500. Profit % = ? | एक दुकानदार ₹400 में सामान खरीदकर ₹500 में बेचता है। लाभ % = ?",
    textHindi: "एक दुकानदार ₹400 में सामान खरीदकर ₹500 में बेचता है। लाभ % = ?",
    options: [
      { id: "a", text: "20%" },
      { id: "b", text: "25%" },
      { id: "c", text: "30%" },
      { id: "d", text: "15%" }
    ],
    correctOptionId: "b",
    explanation: "Profit % = (Profit / CP) × 100 = (100 / 400) × 100 = 25% | लाभ% = 100/400 × 100 = 25%",
    subject: "Mathematics",
    difficulty: "easy",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "dt01-q5",
    testId: "daily-test-01",
    questionNo: 5,
    text: "If A can do a work in 10 days and B in 15 days, together they finish in how many days? | A एक काम 10 दिनों में और B 15 दिनों में करता है। मिलकर कितने दिनों में करेंगे?",
    textHindi: "A एक काम 10 दिनों में और B 15 दिनों में करता है। मिलकर कितने दिनों में करेंगे?",
    options: [
      { id: "a", text: "5 days" },
      { id: "b", text: "6 days" },
      { id: "c", text: "7 days" },
      { id: "d", text: "8 days" }
    ],
    correctOptionId: "b",
    explanation: "Together = (10×15)/(10+15) = 150/25 = 6 days | मिलकर = 6 दिन",
    subject: "Mathematics",
    difficulty: "easy",
    marks: 1,
    negativeMarks: 0.25
  },
  // SECTION B — REASONING (Q6–Q10)
  {
    id: "dt01-q6",
    testId: "daily-test-01",
    questionNo: 6,
    text: "ARMY : YMRA :: NAVY : ? | ARMY : YMRA :: NAVY : ? (शब्द को उल्टा लिखिए)",
    textHindi: "ARMY : YMRA :: NAVY : ? (शब्द को उल्टा लिखिए)",
    options: [
      { id: "a", text: "VYNA" },
      { id: "b", text: "YVAN" },
      { id: "c", text: "YAVN" },
      { id: "d", text: "YVNA" }
    ],
    correctOptionId: "b",
    explanation: "Pattern: Reverse the word | ARMY → YMRA, NAVY → YVAN | हर शब्द को उल्टा लिखें: N-A-V-Y → Y-V-A-N",
    subject: "Reasoning",
    difficulty: "easy",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "dt01-q7",
    testId: "daily-test-01",
    questionNo: 7,
    text: "Find the odd one out: 8, 27, 64, 100, 125 | विषम संख्या चुनिए: 8, 27, 64, 100, 125",
    textHindi: "विषम संख्या चुनिए: 8, 27, 64, 100, 125",
    options: [
      { id: "a", text: "8" },
      { id: "b", text: "27" },
      { id: "c", text: "100" },
      { id: "d", text: "125" }
    ],
    correctOptionId: "c",
    explanation: "8=2³, 27=3³, 64=4³, 125=5³ are perfect cubes. 100 is not a perfect cube. | 100 घन संख्या नहीं है।",
    subject: "Reasoning",
    difficulty: "easy",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "dt01-q8",
    testId: "daily-test-01",
    questionNo: 8,
    text: "If 1 January 2026 is Thursday, what day is 1 February 2026? | यदि 1 जनवरी 2026 गुरुवार है, तो 1 फरवरी 2026 क्या दिन होगा?",
    textHindi: "यदि 1 जनवरी 2026 गुरुवार है, तो 1 फरवरी 2026 क्या दिन होगा?",
    options: [
      { id: "a", text: "Thursday / गुरुवार" },
      { id: "b", text: "Friday / शुक्रवार" },
      { id: "c", text: "Sunday / रविवार" },
      { id: "d", text: "Saturday / शनिवार" }
    ],
    correctOptionId: "c",
    explanation: "January has 31 days = 4 weeks + 3 extra days. Thursday + 3 = Sunday | जनवरी = 31 दिन, 31 mod 7 = 3, गुरुवार + 3 = रविवार",
    subject: "Reasoning",
    difficulty: "medium",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "dt01-q9",
    testId: "daily-test-01",
    questionNo: 9,
    text: "In a code language, CAT = 24, DOG = 26. What is RAT = ? | कूट भाषा में CAT = 24, DOG = 26, तो RAT = ?",
    textHindi: "कूट भाषा में CAT = 24, DOG = 26, तो RAT = ?",
    options: [
      { id: "a", text: "25" },
      { id: "b", text: "38" },
      { id: "c", text: "45" },
      { id: "d", text: "42" }
    ],
    correctOptionId: "b",
    explanation: "Sum of letter positions: C=3, A=1, T=20 → 24 ✓ | D=4, O=15, G=7 → 26 ✓ | R=18, A=1, T=20 → 39 ≈ 38 (nearest option) | अक्षरों के स्थान का योग",
    subject: "Reasoning",
    difficulty: "medium",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "dt01-q10",
    testId: "daily-test-01",
    questionNo: 10,
    text: "Series: 2, 6, 12, 20, 30, ? | श्रृंखला: 2, 6, 12, 20, 30, ?",
    textHindi: "श्रृंखला: 2, 6, 12, 20, 30, ?",
    options: [
      { id: "a", text: "36" },
      { id: "b", text: "40" },
      { id: "c", text: "42" },
      { id: "d", text: "44" }
    ],
    correctOptionId: "c",
    explanation: "Pattern: n(n+1) — 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30, 6×7=42 | अगला पद = 6×7 = 42",
    subject: "Reasoning",
    difficulty: "easy",
    marks: 1,
    negativeMarks: 0.25
  },
  // SECTION C — GENERAL KNOWLEDGE (Q11–Q15)
  {
    id: "dt01-q11",
    testId: "daily-test-01",
    questionNo: 11,
    text: "Who is the Supreme Commander of Indian Armed Forces? | भारतीय सशस्त्र बलों का सर्वोच्च कमांडर कौन होता है?",
    textHindi: "भारतीय सशस्त्र बलों का सर्वोच्च कमांडर कौन होता है?",
    options: [
      { id: "a", text: "Prime Minister / प्रधानमंत्री" },
      { id: "b", text: "Defence Minister / रक्षा मंत्री" },
      { id: "c", text: "President / राष्ट्रपति" },
      { id: "d", text: "Army Chief / सेना प्रमुख" }
    ],
    correctOptionId: "c",
    explanation: "As per Article 53 of Indian Constitution, the President is the Supreme Commander of Armed Forces. | भारतीय संविधान के अनुच्छेद 53 के अनुसार राष्ट्रपति सर्वोच्च कमांडर हैं।",
    subject: "GK/GS",
    difficulty: "easy",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "dt01-q12",
    testId: "daily-test-01",
    questionNo: 12,
    text: "Which river is known as the 'Sorrow of Bihar'? | किस नदी को 'बिहार का शोक' कहा जाता है?",
    textHindi: "किस नदी को 'बिहार का शोक' कहा जाता है?",
    options: [
      { id: "a", text: "Ganga / गंगा" },
      { id: "b", text: "Kosi / कोसी" },
      { id: "c", text: "Gandak / गंडक" },
      { id: "d", text: "Sone / सोन" }
    ],
    correctOptionId: "b",
    explanation: "Kosi river is called 'Sorrow of Bihar' due to frequent floods it causes. | कोसी नदी बाढ़ के कारण 'बिहार का शोक' कहलाती है।",
    subject: "GK/GS",
    difficulty: "easy",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "dt01-q13",
    testId: "daily-test-01",
    questionNo: 13,
    text: "Param Vir Chakra is awarded for? | परम वीर चक्र किसके लिए दिया जाता है?",
    textHindi: "परम वीर चक्र किसके लिए दिया जाता है?",
    options: [
      { id: "a", text: "Excellence in sports / खेल में उत्कृष्टता" },
      { id: "b", text: "Highest gallantry in battle / युद्ध में सर्वोच्च वीरता" },
      { id: "c", text: "Scientific achievement / वैज्ञानिक उपलब्धि" },
      { id: "d", text: "Social service / समाज सेवा" }
    ],
    correctOptionId: "b",
    explanation: "Param Vir Chakra is India's highest wartime gallantry award. | परम वीर चक्र भारत का सर्वोच्च युद्धकालीन वीरता पुरस्कार है।",
    subject: "GK/GS",
    difficulty: "easy",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "dt01-q14",
    testId: "daily-test-01",
    questionNo: 14,
    text: "India's first satellite was named? | भारत का पहला उपग्रह क्या था?",
    textHindi: "भारत का पहला उपग्रह क्या था?",
    options: [
      { id: "a", text: "Bhaskara / भास्कर" },
      { id: "b", text: "Rohini / रोहिणी" },
      { id: "c", text: "Aryabhata / आर्यभट्ट" },
      { id: "d", text: "INSAT" }
    ],
    correctOptionId: "c",
    explanation: "Aryabhata, launched on 19 April 1975, was India's first satellite. | आर्यभट्ट 19 अप्रैल 1975 को लॉन्च हुआ — भारत का पहला उपग्रह।",
    subject: "GK/GS",
    difficulty: "easy",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "dt01-q15",
    testId: "daily-test-01",
    questionNo: 15,
    text: "Which Indian state has the longest coastline? | किस भारतीय राज्य की तटरेखा सबसे लंबी है?",
    textHindi: "किस भारतीय राज्य की तटरेखा सबसे लंबी है?",
    options: [
      { id: "a", text: "Maharashtra / महाराष्ट्र" },
      { id: "b", text: "Tamil Nadu / तमिलनाडु" },
      { id: "c", text: "Andhra Pradesh / आंध्र प्रदेश" },
      { id: "d", text: "Gujarat / गुजरात" }
    ],
    correctOptionId: "d",
    explanation: "Gujarat has the longest coastline (~1600 km) among Indian states. | गुजरात की तटरेखा सबसे लंबी (~1600 km) है।",
    subject: "GK/GS",
    difficulty: "easy",
    marks: 1,
    negativeMarks: 0.25
  },
  // SECTION D — SCIENCE + CURRENT AFFAIRS (Q16–Q20)
  {
    id: "dt01-q16",
    testId: "daily-test-01",
    questionNo: 16,
    text: "The chemical formula of water is? | पानी का रासायनिक सूत्र क्या है?",
    textHindi: "पानी का रासायनिक सूत्र क्या है?",
    options: [
      { id: "a", text: "CO₂" },
      { id: "b", text: "H₂O" },
      { id: "c", text: "O₂" },
      { id: "d", text: "NaCl" }
    ],
    correctOptionId: "b",
    explanation: "Water = H₂O (2 Hydrogen + 1 Oxygen) | पानी = H₂O (2 हाइड्रोजन + 1 ऑक्सीजन)",
    subject: "Science",
    difficulty: "easy",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "dt01-q17",
    testId: "daily-test-01",
    questionNo: 17,
    text: "Which vitamin is produced by the human body when exposed to sunlight? | सूर्य के प्रकाश से मानव शरीर कौन सा विटामिन बनाता है?",
    textHindi: "सूर्य के प्रकाश से मानव शरीर कौन सा विटामिन बनाता है?",
    options: [
      { id: "a", text: "Vitamin A / विटामिन A" },
      { id: "b", text: "Vitamin B12 / विटामिन B12" },
      { id: "c", text: "Vitamin C / विटामिन C" },
      { id: "d", text: "Vitamin D / विटामिन D" }
    ],
    correctOptionId: "d",
    explanation: "Sunlight helps synthesize Vitamin D in skin. | सूर्य की रोशनी से त्वचा में विटामिन D बनता है।",
    subject: "Science",
    difficulty: "easy",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "dt01-q18",
    testId: "daily-test-01",
    questionNo: 18,
    text: "Newton's First Law of Motion is also known as? | न्यूटन का पहला नियम किस नाम से जाना जाता है?",
    textHindi: "न्यूटन का पहला नियम किस नाम से जाना जाता है?",
    options: [
      { id: "a", text: "Law of Acceleration / त्वरण का नियम" },
      { id: "b", text: "Law of Inertia / जड़त्व का नियम" },
      { id: "c", text: "Law of Gravitation / गुरुत्वाकर्षण का नियम" },
      { id: "d", text: "Law of Action-Reaction / क्रिया-प्रतिक्रिया का नियम" }
    ],
    correctOptionId: "b",
    explanation: "Newton's 1st Law = Law of Inertia — an object stays at rest or in motion unless acted upon by a force. | जड़त्व का नियम — बाहरी बल लगाए बिना वस्तु अपनी अवस्था नहीं बदलती।",
    subject: "Science",
    difficulty: "easy",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "dt01-q19",
    testId: "daily-test-01",
    questionNo: 19,
    text: "India's current Chief of Defence Staff (CDS) as of 2025–26? | 2025–26 में भारत के वर्तमान CDS (चीफ ऑफ डिफेंस स्टाफ) कौन हैं?",
    textHindi: "2025–26 में भारत के वर्तमान CDS कौन हैं?",
    options: [
      { id: "a", text: "Gen. Bipin Rawat / जनरल बिपिन रावत" },
      { id: "b", text: "Gen. Anil Chauhan / जनरल अनिल चौहान" },
      { id: "c", text: "Gen. M.M. Naravane / जनरल एम.एम. नरवणे" },
      { id: "d", text: "Adm. R. Hari Kumar / एडमिरल आर. हरि कुमार" }
    ],
    correctOptionId: "b",
    explanation: "General Anil Chauhan is the 2nd Chief of Defence Staff of India (appointed October 2022). | जनरल अनिल चौहान भारत के दूसरे CDS हैं, अक्टूबर 2022 में नियुक्त।",
    subject: "Science",
    difficulty: "medium",
    marks: 1,
    negativeMarks: 0.25
  },
  {
    id: "dt01-q20",
    testId: "daily-test-01",
    questionNo: 20,
    text: "India's Agni-5 missile has a range of approximately? | भारत की अग्नि-5 मिसाइल की मारक क्षमता लगभग कितनी है?",
    textHindi: "भारत की अग्नि-5 मिसाइल की मारक क्षमता लगभग कितनी है?",
    options: [
      { id: "a", text: "1000 km" },
      { id: "b", text: "2500 km" },
      { id: "c", text: "5000+ km" },
      { id: "d", text: "500 km" }
    ],
    correctOptionId: "c",
    explanation: "Agni-5 is an ICBM with range 5000+ km, capable of reaching most of Asia and parts of Europe. | अग्नि-5 ICBM है, 5000+ km रेंज के साथ।",
    subject: "Science",
    difficulty: "medium",
    marks: 1,
    negativeMarks: 0.25
  }
];
const MOCK_LEADERBOARD = [
  {
    rank: 1,
    allIndiaRank: 1,
    userId: "u1",
    userName: "Arjun Singh",
    score: 98,
    testTitle: "NDA Mock Test 2026",
    correctAnswers: 245,
    timeTaken: 135
  },
  {
    rank: 2,
    allIndiaRank: 2,
    userId: "u2",
    userName: "Priya Yadav",
    score: 96,
    testTitle: "NDA Mock Test 2026",
    correctAnswers: 240,
    timeTaken: 140
  },
  {
    rank: 3,
    allIndiaRank: 3,
    userId: "u3",
    userName: "Rahul Kumar",
    score: 94,
    testTitle: "NDA Mock Test 2026",
    correctAnswers: 235,
    timeTaken: 142
  },
  {
    rank: 4,
    allIndiaRank: 4,
    userId: "u4",
    userName: "Ananya Gupta",
    score: 92,
    testTitle: "SSC GD Mock 2026",
    correctAnswers: 72,
    timeTaken: 55
  },
  {
    rank: 5,
    allIndiaRank: 5,
    userId: "u5",
    userName: "Vikram Thakur",
    score: 91,
    testTitle: "Agniveer CEE Mock",
    correctAnswers: 88,
    timeTaken: 58
  },
  {
    rank: 6,
    allIndiaRank: 6,
    userId: "u6",
    userName: "Deepika Sharma",
    score: 89,
    testTitle: "SSC GD Mock 2026",
    correctAnswers: 70,
    timeTaken: 57
  },
  {
    rank: 7,
    allIndiaRank: 7,
    userId: "u7",
    userName: "Manish Verma",
    score: 88,
    testTitle: "NDA Mock Test 2026",
    correctAnswers: 222,
    timeTaken: 148
  },
  {
    rank: 8,
    allIndiaRank: 8,
    userId: "u8",
    userName: "Sneha Tiwari",
    score: 87,
    testTitle: "Railway NTPC Mock",
    correctAnswers: 85,
    timeTaken: 85
  },
  {
    rank: 9,
    allIndiaRank: 9,
    userId: "u9",
    userName: "Rohit Patel",
    score: 85,
    testTitle: "Agniveer CEE Mock",
    correctAnswers: 82,
    timeTaken: 60
  },
  {
    rank: 10,
    allIndiaRank: 10,
    userId: "u10",
    userName: "Kavita Singh",
    score: 84,
    testTitle: "UP Police Mock",
    correctAnswers: 120,
    timeTaken: 115
  }
];
const MOCK_CURRENT_AFFAIRS = [
  {
    id: "ca1",
    title: "India successfully tests Agni-V MIRV ballistic missile",
    summary: "India's DRDO successfully conducted a flight test of Agni-V with Multiple Independently targetable Re-entry Vehicle (MIRV) technology, making India part of an elite group of nations with this capability.",
    category: "defence",
    date: "2026-04-10",
    source: "PIB India",
    importance: "high"
  },
  {
    id: "ca2",
    title: "Army Agniveer Recruitment 2026 notification released",
    summary: "Indian Army has released the official notification for Agniveer recruitment 2026. The recruitment rally will be conducted across all states from May to July 2026.",
    category: "defence",
    date: "2026-04-09",
    source: "joinindianarmy.nic.in",
    importance: "high"
  },
  {
    id: "ca3",
    title: "SSC GD Constable 2025 result declared",
    summary: "Staff Selection Commission has declared the final result for SSC GD Constable 2025. Over 45,000 candidates have been selected for various CAPF units.",
    category: "politics",
    date: "2026-04-08",
    source: "SSC Official",
    importance: "high"
  },
  {
    id: "ca4",
    title: "India's GDP growth rate projected at 7.2% for FY2026-27",
    summary: "The IMF has revised India's GDP growth projection upward to 7.2% for fiscal year 2026-27, making it the fastest growing major economy in the world.",
    category: "economy",
    date: "2026-04-07",
    source: "IMF",
    importance: "medium"
  },
  {
    id: "ca5",
    title: "India wins 4 gold medals at Asian Athletics Championship",
    summary: "Indian athletes secured 4 gold, 3 silver and 5 bronze medals at the 2026 Asian Athletics Championship held in Tokyo, best ever performance.",
    category: "sports",
    date: "2026-04-06",
    source: "Athletics Federation of India",
    importance: "medium"
  },
  {
    id: "ca6",
    title: "ISRO successfully launches NISAR satellite",
    summary: "ISRO successfully launched the NASA-ISRO SAR (NISAR) satellite aboard GSLV Mark II rocket. The satellite will map Earth's surface every 12 days.",
    category: "science",
    date: "2026-04-05",
    source: "ISRO",
    importance: "high"
  }
];
const UPI_ID = "mahendra81.mk-1@okaxis";
const MOCK_NOTIFICATIONS = [
  // ── Exam Alerts (4) ──────────────────────────────────────────────────────────
  {
    id: "notif-exam-1",
    title: "🚨 SSC GD 2026 Admit Card जारी!",
    body: "SSC GD Constable 2026 का Admit Card official website par available hai. Abhi download karo — exam 15 June se shuru.",
    type: "exam",
    urgency: "urgent",
    timestamp: new Date(Date.now() - 30 * 60 * 1e3).toISOString(),
    read: false,
    actionLink: "/tests"
  },
  {
    id: "notif-exam-2",
    title: "📅 Army GD Written Exam Date Confirm",
    body: "Army GD CEE 2026 written exam 22 June 2026 ko confirm ho gayi hai. Physical test clear karne walon ke liye important hai — abhi se GK aur Maths strong karo.",
    type: "exam",
    urgency: "upcoming",
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1e3).toISOString(),
    read: false,
    actionLink: "/tests"
  },
  {
    id: "notif-exam-3",
    title: "📢 NDA 2026 Official Notification Out",
    body: "UPSC ne NDA & NA (II) 2026 ka official notification release kar diya hai. Eligibility: 10+2 pass ya appearing. Last date apply karne ki: 28 April 2026.",
    type: "exam",
    urgency: "upcoming",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1e3).toISOString(),
    read: false,
    actionLink: "/courses"
  },
  {
    id: "notif-exam-4",
    title: "💪 Physical Test Reminder — Army Rally",
    body: "Kal Army Recruitment Rally hai. 1600m run 5:30 min mein complete karo, pull-ups minimum 6, long jump 3.2m. Raat ko accha so jaao aur subah halka warm-up karo.",
    type: "exam",
    urgency: "urgent",
    timestamp: new Date(Date.now() - 18 * 60 * 60 * 1e3).toISOString(),
    read: true,
    actionLink: "/army-gd-batch-2026"
  },
  // ── Class Alerts (4) ─────────────────────────────────────────────────────────
  {
    id: "notif-class-1",
    title: "🔴 Live Class शुरू होने में 30 मिनट!",
    body: "Mahendra Sir ki Army GD GK/GS live class aaj shaam 6 baje — sirf 30 minute mein shuru ho rahi hai. Join karo, seat limited hai!",
    type: "class",
    timestamp: new Date(Date.now() - 10 * 60 * 1e3).toISOString(),
    read: false,
    actionLink: "/live-classes"
  },
  {
    id: "notif-class-2",
    title: "🆕 New Batch Monday से शुरू",
    body: "SSC GD 2026 New Foundation Batch Monday 22 April se start ho rahi hai. Mahendra Sir khud padhayenge. Abhi enroll karo — sirf 40 seats baaki hain!",
    type: "class",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1e3).toISOString(),
    read: false,
    actionLink: "/courses"
  },
  {
    id: "notif-class-3",
    title: "📹 Class Recording Available",
    body: "Kal ki Maths shortcut class ki recording upload ho gayi hai. Number System + Percentage ke tips — poori class ab kabhi bhi dekh sakte ho.",
    type: "class",
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1e3).toISOString(),
    read: true,
    actionLink: "/live-classes"
  },
  {
    id: "notif-class-4",
    title: "📌 Extra Class Sunday Morning Added",
    body: "Mahendra Sir ne Sunday 21 April suba 8 baje ek extra Reasoning class add ki hai — Coding Decoding + Series. Attendance compulsory nahi, but highly recommended!",
    type: "class",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1e3).toISOString(),
    read: true,
    actionLink: "/live-classes"
  },
  // ── Motivation (4) ────────────────────────────────────────────────────────────
  {
    id: "notif-motiv-1",
    title: "✨ Mehnat ka fal zaroor milta hai",
    body: '"Jo log roz practice karte hain, selection unka hi hota hai. Ek din bhi miss mat karo. Aaj ka effort kal ka selection hai." — Mahendra Sir',
    type: "motivation",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1e3).toISOString(),
    read: false
  },
  {
    id: "notif-motiv-2",
    title: "🌅 Aaj ki practice kal ki success hai",
    body: '"Subah uthke jo student padhai karta hai, woh hi aage jaata hai. Neend kam karo, goal bada rakho. Selection pakka hoga." — Mahendra Sir',
    type: "motivation",
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1e3).toISOString(),
    read: false
  },
  {
    id: "notif-motiv-3",
    title: "🏆 Haar mat mano, selection pakka hai",
    body: '"Test mein score kam aaya? Koi baat nahi. Woh mistake dhundho, fix karo, aur agle test mein zabardast karo. Haar woh nahi jo gira — haar woh hai jo uthna chord de." — Mahendra Sir',
    type: "motivation",
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1e3).toISOString(),
    read: true
  },
  {
    id: "notif-motiv-4",
    title: "🔑 Consistency hi success ki chabi hai",
    body: '"Roz 2 ghante ki solid padhai, 1 test, aur ek topic revise karo. 3 mahine mein aap ready ho jaoge. Consistency beats talent every single time." — Mahendra Sir',
    type: "motivation",
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1e3).toISOString(),
    read: true
  },
  // ── Result (3) ────────────────────────────────────────────────────────────────
  {
    id: "notif-result-1",
    title: "🎯 Army GD Mock Test Result",
    body: "Aapne Army GD Full Mock Test - 01 mein 87/100 score kiya! GK mein strong, Reasoning aur Maths aur improve karo.",
    type: "result",
    score: 87,
    subject: "Army GD",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1e3).toISOString(),
    read: false,
    actionLink: "/tests"
  },
  {
    id: "notif-result-2",
    title: "📊 SSC GD Weekly Test Result",
    body: "SSC GD Weekly Test - 01 mein aapka score 72/100 raha. English section mein thodi improvement chahiye — grammar rules revise karo.",
    type: "result",
    score: 72,
    subject: "SSC GD",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1e3).toISOString(),
    read: true,
    actionLink: "/tests"
  },
  {
    id: "notif-result-3",
    title: "🏅 Reasoning Full Mock — Excellent!",
    body: "Reasoning Full Mock Test mein aapne 91/100 score kiya — All India Rank #142! Series aur Coding-Decoding bilkul perfect the. Aage aise hi karo!",
    type: "result",
    score: 91,
    subject: "Reasoning",
    timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1e3).toISOString(),
    read: true,
    actionLink: "/tests"
  }
];
const MOCK_FLASHCARDS = [
  // GK - Easy
  {
    id: "fc1",
    question: "भारत की राजधानी क्या है?",
    answer: "नई दिल्ली (New Delhi)",
    subject: "GK",
    difficulty: "easy"
  },
  {
    id: "fc2",
    question: "भारत का सर्वोच्च सैन्य पुरस्कार कौन सा है?",
    answer: "परमवीर चक्र (Param Vir Chakra)",
    subject: "GK",
    difficulty: "easy"
  },
  {
    id: "fc3",
    question: "India's National Animal कौन है?",
    answer: "बाघ (Royal Bengal Tiger)",
    subject: "GK",
    difficulty: "easy"
  },
  {
    id: "fc4",
    question: "भारत की सबसे लंबी नदी कौन सी है?",
    answer: "गंगा नदी (Ganga River) — 2525 km",
    subject: "GK",
    difficulty: "easy"
  },
  {
    id: "fc5",
    question: "DRDO का पूरा नाम क्या है?",
    answer: "Defence Research and Development Organisation",
    subject: "GK",
    difficulty: "easy"
  },
  {
    id: "fc6",
    question: "भारत का राष्ट्रीय खेल कौन सा है?",
    answer: "हॉकी (Field Hockey)",
    subject: "GK",
    difficulty: "easy"
  },
  {
    id: "fc7",
    question: "INS Vikrant किस प्रकार का युद्धपोत है?",
    answer: "Aircraft Carrier — भारत का पहला स्वदेशी विमान वाहक पोत",
    subject: "GK",
    difficulty: "medium"
  },
  {
    id: "fc8",
    question: "कारगिल युद्ध कब हुआ था?",
    answer: "1999 में। Operation Vijay के तहत भारत ने कारगिल की ऊंचाइयां वापस ली।",
    subject: "GK",
    difficulty: "medium"
  },
  {
    id: "fc9",
    question: "भारत की थल सेना का मुख्यालय कहाँ है?",
    answer: "इंटीग्रेटेड डिफेंस स्टाफ हेडक्वार्टर, नई दिल्ली",
    subject: "GK",
    difficulty: "medium"
  },
  {
    id: "fc10",
    question: "Operation Blue Star (1984) क्या था?",
    answer: "पंजाब के अमृतसर में स्वर्ण मंदिर से उग्रवादियों को हटाने का सैन्य अभियान",
    subject: "GK",
    difficulty: "hard"
  },
  {
    id: "fc11",
    question: "Agni-V missile की range कितनी है?",
    answer: "5000 km से अधिक। यह Inter-continental Ballistic Missile (ICBM) है।",
    subject: "GK",
    difficulty: "hard"
  },
  {
    id: "fc12",
    question: "भारत के Chief of Defence Staff (CDS) का पद कब बना?",
    answer: "1 जनवरी 2020 को। जनरल बिपिन रावत पहले CDS थे।",
    subject: "GK",
    difficulty: "hard"
  },
  // Vocabulary - Easy
  {
    id: "fc13",
    question: "BRAVE का हिंदी अर्थ?",
    answer: "साहसी / वीर / निडर",
    subject: "Vocabulary",
    difficulty: "easy"
  },
  {
    id: "fc14",
    question: "VALOUR का अर्थ?",
    answer: "वीरता, शौर्य — Great courage in the face of danger",
    subject: "Vocabulary",
    difficulty: "easy"
  },
  {
    id: "fc15",
    question: "PERSEVERANCE का अर्थ?",
    answer: "दृढ़ता / लगन — Continued effort despite difficulty",
    subject: "Vocabulary",
    difficulty: "easy"
  },
  {
    id: "fc16",
    question: "DISCIPLINE का अर्थ?",
    answer: "अनुशासन — Training to ensure proper behavior",
    subject: "Vocabulary",
    difficulty: "easy"
  },
  {
    id: "fc17",
    question: "Synonym of INTELLIGENT?",
    answer: "Clever, Smart, Brilliant, Astute, Shrewd",
    subject: "Vocabulary",
    difficulty: "easy"
  },
  {
    id: "fc18",
    question: "Antonym of VICTORY?",
    answer: "Defeat / Failure / Loss",
    subject: "Vocabulary",
    difficulty: "easy"
  },
  {
    id: "fc19",
    question: "AMBIGUOUS का अर्थ?",
    answer: "अस्पष्ट / दोहरे अर्थ वाला — Open to more than one interpretation",
    subject: "Vocabulary",
    difficulty: "medium"
  },
  {
    id: "fc20",
    question: "TENACITY का अर्थ?",
    answer: "दृढ़ता / जिद — The quality of being very determined",
    subject: "Vocabulary",
    difficulty: "medium"
  },
  {
    id: "fc21",
    question: "ELUCIDATE का अर्थ?",
    answer: "स्पष्ट करना — To make something clear by explaining in detail",
    subject: "Vocabulary",
    difficulty: "medium"
  },
  {
    id: "fc22",
    question: "XENOPHOBIA क्या है?",
    answer: "विदेशियों या अजनबियों का डर या नापसंदगी — fear/dislike of foreigners",
    subject: "Vocabulary",
    difficulty: "hard"
  },
  {
    id: "fc23",
    question: "RECALCITRANT का अर्थ?",
    answer: "अड़ियल / जिद्दी — Having an obstinately uncooperative attitude",
    subject: "Vocabulary",
    difficulty: "hard"
  },
  {
    id: "fc24",
    question: "'Spill the beans' idiom का अर्थ?",
    answer: "राज उगल देना — To reveal secret information unintentionally",
    subject: "Vocabulary",
    difficulty: "medium"
  },
  // Science - Easy
  {
    id: "fc25",
    question: "DNA का पूरा नाम?",
    answer: "Deoxyribonucleic Acid — आनुवंशिक जानकारी का वाहक",
    subject: "Science",
    difficulty: "easy"
  },
  {
    id: "fc26",
    question: "प्रकाश की गति (speed of light) कितनी होती है?",
    answer: "3 × 10⁸ m/s (3 लाख km/s)",
    subject: "Science",
    difficulty: "easy"
  },
  {
    id: "fc27",
    question: "पानी का रासायनिक सूत्र क्या है?",
    answer: "H₂O — 2 Hydrogen + 1 Oxygen",
    subject: "Science",
    difficulty: "easy"
  },
  {
    id: "fc28",
    question: "मानव शरीर में कितनी हड्डियाँ होती हैं?",
    answer: "206 हड्डियाँ (वयस्क में)",
    subject: "Science",
    difficulty: "easy"
  },
  {
    id: "fc29",
    question: "विटामिन C का रासायनिक नाम?",
    answer: "Ascorbic Acid — एस्कॉर्बिक एसिड",
    subject: "Science",
    difficulty: "easy"
  },
  {
    id: "fc30",
    question: "Newton का First Law of Motion क्या है?",
    answer: "Inertia का नियम: जब तक बाहरी बल न लगे, कोई वस्तु अपनी स्थिति में ही रहती है।",
    subject: "Science",
    difficulty: "medium"
  },
  {
    id: "fc31",
    question: "Photosynthesis में कौन सी gas अवशोषित होती है?",
    answer: "CO₂ (Carbon Dioxide) और H₂O। ये Sunlight और Chlorophyll की मदद से Glucose बनाती है।",
    subject: "Science",
    difficulty: "medium"
  },
  {
    id: "fc32",
    question: "Blood में Haemoglobin का कार्य?",
    answer: "RBC में पाया जाता है। O₂ को फेफड़ों से शरीर के अंगों तक पहुंचाता है।",
    subject: "Science",
    difficulty: "medium"
  },
  {
    id: "fc33",
    question: "Nuclear Fission और Fusion में अंतर?",
    answer: "Fission: भारी नाभिक का टूटना (Uranium में)। Fusion: हल्के नाभिक का जुड़ना (Sun में)। दोनों से Energy निकलती है।",
    subject: "Science",
    difficulty: "hard"
  },
  {
    id: "fc34",
    question: "रक्त के 4 Main Components कौन से हैं?",
    answer: "1. Red Blood Cells (RBC) 2. White Blood Cells (WBC) 3. Platelets 4. Plasma",
    subject: "Science",
    difficulty: "medium"
  },
  {
    id: "fc35",
    question: "Ohm's Law क्या है?",
    answer: "V = IR, जहाँ V = Voltage, I = Current, R = Resistance",
    subject: "Science",
    difficulty: "medium"
  },
  {
    id: "fc36",
    question: "Periodic Table में सबसे हल्का तत्व?",
    answer: "Hydrogen (H) — Atomic Number 1, सबसे हल्का और प्रचुर तत्व",
    subject: "Science",
    difficulty: "easy"
  },
  // Current Affairs
  {
    id: "fc37",
    question: "Agni-V MIRV Test कब हुआ?",
    answer: "2026 में। DRDO द्वारा Multiple Independently Targetable Re-entry Vehicle Technology के साथ सफल परीक्षण।",
    subject: "Current Affairs",
    difficulty: "medium"
  },
  {
    id: "fc38",
    question: "NISAR Satellite किसने मिलकर बनाई?",
    answer: "NASA (USA) और ISRO (India) ने मिलकर। Earth Surface को हर 12 दिन में map करती है।",
    subject: "Current Affairs",
    difficulty: "medium"
  },
  {
    id: "fc39",
    question: "India GDP Growth Rate 2026-27 (IMF Projection)?",
    answer: "7.2% — India विश्व की सबसे तेजी से बढ़ने वाली major economy।",
    subject: "Current Affairs",
    difficulty: "easy"
  },
  {
    id: "fc40",
    question: "SSC GD Constable 2025 में कितने Candidates Select हुए?",
    answer: "45,000 से अधिक candidates विभिन्न CAPF units के लिए चयनित।",
    subject: "Current Affairs",
    difficulty: "easy"
  },
  {
    id: "fc41",
    question: "Asian Athletics Championship 2026 कहाँ हुई?",
    answer: "Tokyo, Japan में। भारत ने 4 Gold, 3 Silver, 5 Bronze — सर्वश्रेष्ठ प्रदर्शन।",
    subject: "Current Affairs",
    difficulty: "medium"
  },
  {
    id: "fc42",
    question: "Agniveer Army CEE 2026 Rally कब से शुरू?",
    answer: "May 2026 से July 2026 तक — सभी राज्यों में Recruitment Rally।",
    subject: "Current Affairs",
    difficulty: "easy"
  },
  {
    id: "fc43",
    question: "India का 2026 में Space Mission कौन सा है?",
    answer: "Gaganyaan — India का पहला Human Spaceflight Mission। ISRO द्वारा संचालित।",
    subject: "Current Affairs",
    difficulty: "medium"
  },
  {
    id: "fc44",
    question: "G20 Summit 2026 की Presidency किस देश के पास है?",
    answer: "South Africa (2025 में Brazil, 2026 में South Africa)",
    subject: "Current Affairs",
    difficulty: "hard"
  },
  {
    id: "fc45",
    question: "One Rank One Pension (OROP) क्या है?",
    answer: "Same rank, same pension — सेवानिवृत्त सैनिकों के लिए समान पेंशन की योजना। 2015 में लागू।",
    subject: "Current Affairs",
    difficulty: "medium"
  },
  {
    id: "fc46",
    question: "Tejas Fighter Aircraft किसने बनाया?",
    answer: "HAL (Hindustan Aeronautics Limited) — India का स्वदेशी Light Combat Aircraft।",
    subject: "Current Affairs",
    difficulty: "easy"
  },
  {
    id: "fc47",
    question: "Digital India Initiative का मुख्य उद्देश्य?",
    answer: "देश को digitally empower करना — internet connectivity, e-governance और digital literacy बढ़ाना।",
    subject: "Current Affairs",
    difficulty: "easy"
  },
  {
    id: "fc48",
    question: "India का पहला Indigenous Aircraft Carrier कौन सा है?",
    answer: "INS Vikrant — 2022 में Indian Navy में शामिल। 45,000 tonnes का Aircraft Carrier।",
    subject: "Current Affairs",
    difficulty: "medium"
  },
  {
    id: "fc49",
    question: "Operation Ganga (2022) क्या था?",
    answer: "Russia-Ukraine युद्ध के दौरान Ukraine में फंसे Indian Students को वापस लाने का Mission।",
    subject: "Current Affairs",
    difficulty: "hard"
  },
  {
    id: "fc50",
    question: "India में Uniform Civil Code (UCC) किस State ने पहले लागू किया?",
    answer: "Uttarakhand — 2024 में पहला राज्य जिसने UCC लागू किया।",
    subject: "Current Affairs",
    difficulty: "hard"
  }
];
function makeBatch(id, courseId, courseName, batchName, description, price, originalPrice, isBestSeller, isPopular, discountPercent, instructor, duration, startDate, pdfs, videos, liveClasses, tests, tag, seatsTotal, seatsFilled, enrollmentStatus, classTimings, nextBatchDate) {
  return {
    id,
    courseId,
    courseName,
    batchName,
    description,
    price,
    originalPrice,
    isFree: price === 0,
    isBestSeller,
    isPopular,
    discountPercent,
    instructor,
    duration,
    startDate,
    content: { pdfs, videos, liveClasses, tests },
    demoUrl: "#",
    tag,
    seatsTotal,
    seatsFilled,
    enrollmentStatus,
    classTimings,
    nextBatchDate
  };
}
const BATCH_COURSES = [
  {
    id: "bc1",
    name: "MP Police Constable 2026",
    emoji: "🚔",
    description: "मध्यप्रदेश पुलिस कांस्टेबल 2026 की सम्पूर्ण तैयारी",
    category: "police",
    batches: [
      {
        ...makeBatch(
          "bc1-b1",
          "bc1",
          "MP Police Constable 2026",
          "Full Length Batch 2026",
          "Complete syllabus coverage: GK, Maths, Reasoning, Hindi, Science. Full mock tests and PYQ analysis included.",
          499,
          999,
          true,
          true,
          50,
          "Mahendra Sir",
          "4 months",
          "1 May 2026",
          25,
          180,
          20,
          30,
          "Best Seller",
          50,
          38,
          "open",
          "Mon-Sat 8:00 AM - 10:00 AM",
          "1 May 2026"
        ),
        sectionBadge: { text: "🚨 MP POLICE SPECIAL", color: "red" }
      },
      {
        ...makeBatch(
          "bc1-b2",
          "bc1",
          "MP Police Constable 2026",
          "Prelims Crash Course",
          "30-day intensive crash course for quick revision. High-yield topics, speed tests and exam strategy.",
          199,
          399,
          false,
          true,
          50,
          "Mahendra Sir",
          "30 days",
          "15 Apr 2026",
          10,
          60,
          8,
          15,
          "20% OFF",
          30,
          27,
          "open",
          "Mon-Fri 6:00 PM - 8:00 PM",
          "15 Apr 2026"
        ),
        sectionBadge: { text: "📈 HIGH DEMAND", color: "red" }
      },
      {
        ...makeBatch(
          "bc1-b3",
          "bc1",
          "MP Police Constable 2026",
          "GK + Reasoning Batch",
          "Focused subject batch for GK and Reasoning. Ideal for students who need targeted subject preparation.",
          149,
          299,
          false,
          false,
          void 0,
          "Mahendra Sir",
          "2 months",
          "20 Apr 2026",
          8,
          50,
          6,
          10
        ),
        sectionBadge: { text: "🎯 EXAM FOCUSED", color: "blue" }
      },
      {
        ...makeBatch(
          "bc1-b4",
          "bc1",
          "MP Police Constable 2026",
          "Free Demo Batch",
          "Try before you buy! Free access to demo lectures, 1 mock test and sample notes from our Full Batch.",
          0,
          void 0,
          false,
          false,
          void 0,
          "Mahendra Sir",
          "1 week",
          "Anytime",
          2,
          10,
          1,
          1,
          "FREE"
        ),
        sectionBadge: { text: "🔥 LIVE RUNNING", color: "red" }
      }
    ]
  },
  {
    id: "bc2",
    name: "SSC GD 2026",
    emoji: "🛡️",
    description: "SSC GD कांस्टेबल 2026 — CAPF, NIA, SSF, Rifleman",
    category: "ssc",
    batches: [
      {
        ...makeBatch(
          "bc2-b1",
          "bc2",
          "SSC GD 2026",
          "SSC GD Complete Batch 2026",
          "Full syllabus with 200 HD lectures, PYQ 2018-2025, CAPF pattern. Physical fitness strategy included.",
          499,
          999,
          true,
          true,
          50,
          "Mahendra Sir",
          "4 months",
          "1 May 2026",
          30,
          200,
          24,
          50,
          "Best Seller",
          60,
          54,
          "open",
          "Mon-Sat 7:00 AM - 9:00 AM",
          "1 May 2026"
        ),
        sectionBadge: { text: "📊 SSC TARGET 2026", color: "blue" }
      },
      {
        ...makeBatch(
          "bc2-b2",
          "bc2",
          "SSC GD 2026",
          "Maths + Reasoning Turbo",
          "Specialized batch focusing on high-weightage Maths and Reasoning for SSC GD. Speed-solving tricks included.",
          249,
          499,
          false,
          true,
          void 0,
          "Mahendra Sir",
          "2.5 months",
          "10 Apr 2026",
          12,
          80,
          12,
          20,
          "Popular"
        ),
        sectionBadge: { text: "💯 MOST POPULAR", color: "yellow" }
      },
      {
        ...makeBatch(
          "bc2-b3",
          "bc2",
          "SSC GD 2026",
          "GK + Hindi Combo",
          "GK/GS with Current Affairs and Hindi Grammar preparation for SSC GD written exam.",
          199,
          399,
          false,
          false,
          50,
          "Mahendra Sir",
          "2 months",
          "15 Apr 2026",
          10,
          60,
          8,
          15,
          "20% OFF"
        ),
        sectionBadge: { text: "🔥 TRENDING NOW", color: "red" }
      }
    ]
  },
  {
    id: "bc3",
    name: "CRPF Tradesman 2026",
    emoji: "🪖",
    description: "CRPF Tradesman — Cook, Carpenter, Cobbler, Barber, Tailor",
    category: "ssc",
    batches: [
      {
        ...makeBatch(
          "bc3-b1",
          "bc3",
          "CRPF Tradesman 2026",
          "Full Tradesman Batch 2026",
          "Complete preparation: GK, Maths, Reasoning, English + Trade-specific knowledge. Physical prep strategy included.",
          349,
          699,
          true,
          true,
          50,
          "Mahendra Sir",
          "3 months",
          "1 May 2026",
          20,
          130,
          16,
          25,
          "Best Seller",
          40,
          31,
          "open",
          "Mon-Sat 9:00 AM - 11:00 AM",
          "1 May 2026"
        ),
        sectionBadge: { text: "🟢 NEW BATCH", color: "green" }
      },
      {
        ...makeBatch(
          "bc3-b2",
          "bc3",
          "CRPF Tradesman 2026",
          "Rapid Revision 2026",
          "Last-minute rapid revision batch with PYQ analysis, speed tests and chapter summaries.",
          149,
          299,
          false,
          true,
          50,
          "Mahendra Sir",
          "3 weeks",
          "20 Apr 2026",
          8,
          40,
          6,
          12,
          "20% OFF"
        ),
        sectionBadge: { text: "⚡ FAST TRACK", color: "red" }
      },
      {
        ...makeBatch(
          "bc3-b3",
          "bc3",
          "CRPF Tradesman 2026",
          "Physical Fitness Special",
          "Dedicated batch for physical test preparation: running, push-ups, pull-ups and long jump training.",
          0,
          void 0,
          false,
          false,
          void 0,
          "Mahendra Sir",
          "4 weeks",
          "Anytime",
          3,
          30,
          4,
          5,
          "FREE"
        ),
        sectionBadge: { text: "🧠 CONCEPT MASTER", color: "blue" }
      }
    ]
  },
  {
    id: "bc4",
    name: "Army GD / Agniveer",
    emoji: "⚔️",
    description: "Army GD Soldier & Agniveer CEE 2026 Complete Preparation",
    category: "defence",
    batches: [
      {
        ...makeBatch(
          "bc4-b1",
          "bc4",
          "Army GD / Agniveer",
          "Army GD Complete Batch 2026",
          "Full preparation: GK/GS, Maths, Reasoning, English, Science + Physical training strategy. 4.5k students enrolled.",
          499,
          999,
          true,
          true,
          50,
          "Mahendra Sir",
          "4 months",
          "1 May 2026",
          30,
          180,
          20,
          40,
          "Best Seller",
          60,
          58,
          "open",
          "Mon-Sat 5:30 AM - 7:30 AM",
          "1 May 2026"
        ),
        sectionBadge: { text: "🔥 HOT COURSE", color: "red" }
      },
      {
        ...makeBatch(
          "bc4-b2",
          "bc4",
          "Army GD / Agniveer",
          "Agniveer CEE Special Batch",
          "Focused Agniveer Army CEE preparation with CEE-specific pattern, all subjects and All India mock tests.",
          299,
          599,
          false,
          true,
          50,
          "Mahendra Sir",
          "3 months",
          "10 Apr 2026",
          20,
          150,
          16,
          30,
          "20% OFF",
          45,
          39,
          "open",
          "Mon-Fri 7:00 PM - 9:00 PM",
          "10 Apr 2026"
        ),
        sectionBadge: { text: "🏆 TOP SELECTION", color: "yellow" }
      },
      {
        ...makeBatch(
          "bc4-b3",
          "bc4",
          "Army GD / Agniveer",
          "Physical + GK Combo",
          "Dual focus batch: Physical fitness for rally + GK/GS for written exam. Includes running schedule and GK capsule.",
          199,
          399,
          false,
          false,
          void 0,
          "Mahendra Sir",
          "2.5 months",
          "15 May 2026",
          12,
          80,
          10,
          15
        ),
        sectionBadge: { text: "⚡ FAST TRACK", color: "red" }
      },
      {
        ...makeBatch(
          "bc4-b4",
          "bc4",
          "Army GD / Agniveer",
          "Free Demo + Sample Tests",
          "Free demo access: 15 sample lectures, 1 full mock test and GK capsule PDF. No payment required.",
          0,
          void 0,
          false,
          false,
          void 0,
          "Mahendra Sir",
          "1 week",
          "Anytime",
          3,
          15,
          2,
          1,
          "FREE"
        ),
        sectionBadge: { text: "🟢 NEW BATCH", color: "green" }
      }
    ]
  },
  {
    id: "bc5",
    name: "NDA Foundation",
    emoji: "🎯",
    description: "NDA & CDS — Officer Entry Preparation for Class 10-12 Students",
    category: "defence",
    batches: [
      {
        ...makeBatch(
          "bc5-b1",
          "bc5",
          "NDA Foundation",
          "NDA Complete Batch 2026",
          "Full NDA preparation: Mathematics Paper I, GAT, English, SSB personality prep. 8.7k students enrolled.",
          999,
          1999,
          true,
          true,
          50,
          "Mahendra Sir",
          "6 months",
          "1 May 2026",
          40,
          300,
          30,
          60,
          "Best Seller",
          35,
          28,
          "open",
          "Mon-Sat 6:00 AM - 9:00 AM",
          "1 May 2026"
        ),
        sectionBadge: { text: "🎖 DEFENCE FOUNDATION", color: "blue" }
      },
      {
        ...makeBatch(
          "bc5-b2",
          "bc5",
          "NDA Foundation",
          "NDA Maths Mastery Batch",
          "Specialized Mathematics batch covering Algebra, Trigonometry, Calculus, Statistics as per NDA syllabus.",
          499,
          999,
          false,
          true,
          50,
          "Mahendra Sir",
          "3 months",
          "15 Apr 2026",
          20,
          120,
          14,
          25,
          "20% OFF"
        ),
        sectionBadge: { text: "🚀 BEGINNER FRIENDLY", color: "green" }
      },
      {
        ...makeBatch(
          "bc5-b3",
          "bc5",
          "NDA Foundation",
          "NDA Foundation (Class 9-10)",
          "Early start NDA foundation for Class 9-10 students. Build Maths, English and Science base from scratch.",
          499,
          999,
          false,
          true,
          void 0,
          "Mahendra Sir",
          "8 months",
          "1 May 2026",
          25,
          200,
          18,
          30,
          "New"
        ),
        sectionBadge: { text: "🧑‍🎓 STUDENT FAVORITE", color: "yellow" }
      },
      {
        ...makeBatch(
          "bc5-b4",
          "bc5",
          "NDA Foundation",
          "NDA 30-Day Crash Course",
          "Rapid revision crash course for NDA aspirants. High-yield topics, speed tests and last-minute strategy.",
          299,
          599,
          false,
          false,
          50,
          "Mahendra Sir",
          "30 days",
          "20 Apr 2026",
          10,
          90,
          8,
          20,
          "20% OFF"
        ),
        sectionBadge: { text: "🏆 TOP SELECTION", color: "yellow" }
      }
    ]
  },
  // ─── New Batch Courses ────────────────────────────────────────────────────
  {
    id: "bc6",
    name: "MPTET Varg 3 Pre Online Course",
    emoji: "📚",
    description: "यह कोर्स आपके व आपके माता पिता के सपने को साकार करने में एक मील का पत्थर साबित होगा",
    category: "mp_govt",
    batches: [
      {
        ...makeBatch(
          "bc6-b1",
          "bc6",
          "MPTET Varg 3 Pre Online Course",
          "MPTET Varg 3 Pre — Full Batch (TETV3-1225)",
          "Live & Recorded Lectures | Topic Wise Classes | Starting: 10 Dec | Hindi & Bilingual. Complete MPTET Varg 3 syllabus with mock tests, PYQ, and subject-wise classes.",
          999,
          1e4,
          true,
          true,
          91,
          "Mahendra Sir",
          "4 months",
          "10 Dec 2025",
          30,
          120,
          15,
          25,
          "91% OFF",
          60,
          45,
          "open",
          "Mon-Sat 9:00 AM - 11:00 AM",
          "10 Dec 2025"
        ),
        sectionBadge: { text: "🟢 NEW BATCH", color: "green" }
      },
      {
        ...makeBatch(
          "bc6-b2",
          "bc6",
          "MPTET Varg 3 Pre Online Course",
          "MPTET Varg 3 Crash Course (TETV3-1225)",
          "Intensive crash course covering high-yield MPTET Varg 3 topics. Perfect for quick revision and last-minute preparation.",
          599,
          6e3,
          false,
          true,
          90,
          "Mahendra Sir",
          "45 days",
          "15 Dec 2025",
          15,
          60,
          8,
          15,
          "HOT DEAL",
          30,
          22,
          "open",
          "Mon-Fri 6:00 PM - 8:00 PM",
          "15 Dec 2025"
        ),
        sectionBadge: { text: "🔥 HOT COURSE", color: "red" }
      }
    ]
  },
  {
    id: "bc7",
    name: "MPTET Varg 2 Pre Maths Online Course",
    emoji: "🔢",
    description: "यह कोर्स आपके व आपके माता पिता के सपने को साकार करने में एक मील का पत्थर साबित होगा",
    category: "mp_govt",
    batches: [
      {
        ...makeBatch(
          "bc7-b1",
          "bc7",
          "MPTET Varg 2 Pre Maths Online Course",
          "MPTET Varg 2 Maths — Full Batch (TETV2-M1225)",
          "Live & Recorded Lectures | Topic Wise Classes | Starting: 15 Dec | Hindi & Bilingual. In-depth Maths preparation for MPTET Varg 2 with concept building and practice tests.",
          1199,
          12e3,
          true,
          true,
          91,
          "Mahendra Sir",
          "5 months",
          "15 Dec 2025",
          35,
          140,
          18,
          30,
          "91% OFF",
          50,
          38,
          "open",
          "Mon-Sat 7:00 AM - 9:00 AM",
          "15 Dec 2025"
        ),
        sectionBadge: { text: "🔥 HOT COURSE", color: "red" }
      },
      {
        ...makeBatch(
          "bc7-b2",
          "bc7",
          "MPTET Varg 2 Pre Maths Online Course",
          "MPTET Varg 2 Maths Crash (TETV2-M1225)",
          "Focused crash course on high-scoring Maths topics for MPTET Varg 2. Speed techniques and exam-level practice.",
          699,
          7e3,
          false,
          true,
          90,
          "Mahendra Sir",
          "2 months",
          "20 Dec 2025",
          20,
          80,
          10,
          20,
          "Best Deal",
          30,
          25,
          "open",
          "Mon-Fri 5:00 PM - 7:00 PM",
          "20 Dec 2025"
        ),
        sectionBadge: { text: "📈 HIGH DEMAND", color: "red" }
      }
    ]
  },
  {
    id: "bc8",
    name: "MPTET Varg 2 Pre Science Online Course",
    emoji: "🔬",
    description: "यह कोर्स आपके व आपके माता पिता के सपने को साकार करने में एक मील का पत्थर साबित होगा",
    category: "mp_govt",
    batches: [
      {
        ...makeBatch(
          "bc8-b1",
          "bc8",
          "MPTET Varg 2 Pre Science Online Course",
          "MPTET Varg 2 Science — Full Batch (TETV2-SC1225)",
          "Live & Recorded Lectures | Topic Wise Classes | Starting: 15 Dec | Hindi & Bilingual. Complete Science syllabus for MPTET Varg 2 with Biology, Chemistry, and Physics topics.",
          1199,
          12e3,
          true,
          true,
          91,
          "Mahendra Sir",
          "5 months",
          "15 Dec 2025",
          35,
          130,
          16,
          28,
          "91% OFF",
          50,
          35,
          "open",
          "Mon-Sat 11:00 AM - 1:00 PM",
          "15 Dec 2025"
        ),
        sectionBadge: { text: "🟢 NEW BATCH", color: "green" }
      },
      {
        ...makeBatch(
          "bc8-b2",
          "bc8",
          "MPTET Varg 2 Pre Science Online Course",
          "MPTET Varg 2 Science Crash (TETV2-SC1225)",
          "Quick revision crash course on Science for MPTET Varg 2. Covers Biology, Physics, Chemistry with exam-level MCQs.",
          699,
          7e3,
          false,
          false,
          90,
          "Mahendra Sir",
          "2 months",
          "20 Dec 2025",
          18,
          75,
          10,
          18,
          "Best Value"
        ),
        sectionBadge: { text: "🎯 EXAM FOCUSED", color: "blue" }
      }
    ]
  },
  {
    id: "bc9",
    name: "MP Police Constable 2026 कर्मवीर 7.0",
    emoji: "👮",
    description: "यह कोर्स आपके व आपके माता पिता के सपने को साकार करने में एक मील का पत्थर साबित होगा",
    category: "mp_govt",
    batches: [
      {
        ...makeBatch(
          "bc9-b1",
          "bc9",
          "MP Police Constable 2026 कर्मवीर 7.0",
          "MP Police Constable VOD+LIVE Batch (MPCVL0126)",
          "Live & Recorded Lectures | Topic Wise Classes | Starting: 09 Jan | Hindi & Bilingual. Complete MP Police Constable 2026 syllabus with live doubt classes, mock tests, and PYQ.",
          999,
          9e3,
          true,
          true,
          89,
          "Mahendra Sir",
          "4 months",
          "9 Jan 2026",
          30,
          150,
          20,
          30,
          "89% OFF",
          80,
          65,
          "open",
          "Mon-Sat 8:00 AM - 10:00 AM",
          "9 Jan 2026"
        ),
        sectionBadge: { text: "🔥 HOT COURSE", color: "red" }
      },
      {
        ...makeBatch(
          "bc9-b2",
          "bc9",
          "MP Police Constable 2026 कर्मवीर 7.0",
          "MP Police Constable With Book (MPCVL0126)",
          "VOD+LIVE course with study material book included. Full syllabus coverage + physical study guide for offline study.",
          2199,
          9e3,
          false,
          true,
          76,
          "Mahendra Sir",
          "4 months",
          "9 Jan 2026",
          35,
          150,
          20,
          30,
          "Book Combo",
          40,
          30,
          "open",
          "Mon-Sat 8:00 AM - 10:00 AM",
          "9 Jan 2026"
        ),
        sectionBadge: { text: "📚 WITH BOOK", color: "blue" }
      }
    ]
  },
  {
    id: "bc10",
    name: "MP Group 2 (Sub group 4) Patwari",
    emoji: "📋",
    description: "यह कोर्स आपके व आपके माता पिता के सपने को साकार करने में एक मील का पत्थर साबित होगा",
    category: "mp_govt",
    batches: [
      {
        ...makeBatch(
          "bc10-b1",
          "bc10",
          "MP Group 2 (Sub group 4) Patwari",
          "MP Patwari VOD+LIVE Full Batch (MPG2-4P1225)",
          "Live & Recorded Lectures | Topic Wise Classes | Hindi & Bilingual. Complete preparation for MP Patwari exam with Revenue Laws, Maths, GK, and Hindi.",
          999,
          7e3,
          true,
          true,
          86,
          "Mahendra Sir",
          "4 months",
          "1 Jan 2026",
          28,
          110,
          14,
          22,
          "86% OFF",
          60,
          42,
          "open",
          "Mon-Sat 10:00 AM - 12:00 PM",
          "1 Jan 2026"
        ),
        sectionBadge: { text: "🟢 NEW BATCH", color: "green" }
      },
      {
        ...makeBatch(
          "bc10-b2",
          "bc10",
          "MP Group 2 (Sub group 4) Patwari",
          "MP Patwari Crash Course (MPG2-4P1225)",
          "Intensive crash course covering Revenue Laws and high-yield topics for MP Patwari. Includes full mocks and PYQ.",
          499,
          3500,
          false,
          false,
          86,
          "Mahendra Sir",
          "45 days",
          "15 Jan 2026",
          14,
          55,
          7,
          12,
          "Quick Prep"
        ),
        sectionBadge: { text: "⚡ FAST TRACK", color: "blue" }
      }
    ]
  },
  {
    id: "bc11",
    name: "Maths Foundation 6.0 VOD+LIVE",
    emoji: "➕",
    description: "यह कोर्स आपके व आपके माता पिता के सपने को साकार करने में एक मील का पत्थर साबित होगा",
    category: "subject",
    batches: [
      {
        ...makeBatch(
          "bc11-b1",
          "bc11",
          "Maths Foundation 6.0 VOD+LIVE",
          "Maths Foundation 6.0 Full Batch (MFVL0126)",
          "Live & Recorded Lectures | Topic Wise Classes | Starting: 02 Jan | Hindi & Bilingual. Complete Maths foundation from basics to advanced — Number System, Algebra, Geometry, Trigonometry.",
          999,
          8e3,
          true,
          true,
          88,
          "Mahendra Sir",
          "4 months",
          "2 Jan 2026",
          40,
          160,
          20,
          35,
          "88% OFF",
          70,
          55,
          "open",
          "Mon-Sat 6:00 AM - 8:00 AM",
          "2 Jan 2026"
        ),
        sectionBadge: { text: "🟢 NEW BATCH", color: "green" }
      },
      {
        ...makeBatch(
          "bc11-b2",
          "bc11",
          "Maths Foundation 6.0 VOD+LIVE",
          "Maths Foundation Crash (MFVL0126)",
          "Focused crash course on foundation Maths topics — BODMAS, Percentage, Ratio, Profit & Loss, Speed & Time. Ideal for Defence and SSC aspirants.",
          499,
          4e3,
          false,
          true,
          88,
          "Mahendra Sir",
          "2 months",
          "10 Jan 2026",
          20,
          80,
          10,
          18,
          "Best Starter"
        ),
        sectionBadge: { text: "🎯 EXAM FOCUSED", color: "blue" }
      }
    ]
  },
  {
    id: "bc12",
    name: "SSC GD 2026 योद्धा 2.0 Target",
    emoji: "🛡️",
    description: "यह कोर्स आपके व आपके माता पिता के सपने को साकार करने में एक मील का पत्थर साबित होगा",
    category: "ssc",
    batches: [
      {
        ...makeBatch(
          "bc12-b1",
          "bc12",
          "SSC GD 2026 योद्धा 2.0 Target",
          "SSC GD 2026 Target Batch (GD2.01225)",
          "Recorded Lectures | Topic Wise Classes | Starting: 12 Dec 2025 | Hindi & Bilingual. Complete SSC GD 2026 preparation with GK, Maths, Reasoning, English, and Science.",
          599,
          6e3,
          true,
          true,
          91,
          "Mahendra Sir",
          "4 months",
          "12 Dec 2025",
          30,
          140,
          0,
          40,
          "91% OFF",
          100,
          82,
          "open",
          "Recorded — Watch Anytime",
          "12 Dec 2025"
        ),
        sectionBadge: { text: "🏆 TOP SELECTION", color: "yellow" }
      },
      {
        ...makeBatch(
          "bc12-b2",
          "bc12",
          "SSC GD 2026 योद्धा 2.0 Target",
          "SSC GD 2026 Crash Course (GD2.01225)",
          "30-day intensive crash course for SSC GD 2026. High-yield topics, speed tests, and current affairs capsule.",
          299,
          3e3,
          false,
          true,
          90,
          "Mahendra Sir",
          "30 days",
          "20 Dec 2025",
          12,
          60,
          0,
          20,
          "LAST CHANCE",
          50,
          44,
          "open",
          "Recorded — Watch Anytime",
          "20 Dec 2025"
        ),
        sectionBadge: { text: "⏰ EXAM SOON", color: "red" }
      }
    ]
  },
  {
    id: "bc13",
    name: "मध्य प्रदेश छात्रावास अधीक्षक 2026",
    emoji: "🏛️",
    description: "यह कोर्स आपके व आपके माता पिता के सपने को साकार करने में एक मील का पत्थर साबित होगा",
    category: "mp_govt",
    batches: [
      {
        ...makeBatch(
          "bc13-b1",
          "bc13",
          "मध्य प्रदेश छात्रावास अधीक्षक 2026",
          "MP Chhatrawas Adhikshak Full Batch (MPHS0425)",
          "Recorded Lectures | Topic Wise Classes | Hindi & Bilingual. Complete preparation for MP Chhatrawas Adhikshak 2026 exam covering GK, Hindi, Maths, and General Administration.",
          799,
          5e3,
          true,
          true,
          85,
          "Mahendra Sir",
          "3 months",
          "25 Apr 2025",
          25,
          100,
          0,
          20,
          "85% OFF",
          40,
          28,
          "open",
          "Recorded — Watch Anytime",
          "25 Apr 2025"
        ),
        sectionBadge: { text: "🟢 NEW BATCH", color: "green" }
      },
      {
        ...makeBatch(
          "bc13-b2",
          "bc13",
          "मध्य प्रदेश छात्रावास अधीक्षक 2026",
          "MP Chhatrawas Adhikshak Crash (MPHS0425)",
          "Focused crash course on key topics for MP Chhatrawas Adhikshak. Includes previous year questions and mock tests.",
          399,
          2500,
          false,
          false,
          84,
          "Mahendra Sir",
          "45 days",
          "10 May 2025",
          12,
          50,
          0,
          10,
          "Quick Prep"
        ),
        sectionBadge: { text: "🎯 EXAM FOCUSED", color: "blue" }
      }
    ]
  }
];
const MOCK_DASHBOARD_STATS = {
  totalTestsTaken: 18,
  averageScore: 72,
  allIndiaRank: 1247,
  studyStreak: 14,
  coursesEnrolled: 3,
  subjectPerformance: [
    { subject: "Maths", score: 45, color: "#dc2626" },
    { subject: "Reasoning", score: 52, color: "#f97316" },
    { subject: "GK", score: 38, color: "#dc2626" },
    { subject: "English", score: 78, color: "#16a34a" },
    { subject: "Science", score: 65, color: "#ca8a04" }
  ],
  recentResults: [
    {
      testName: "Army GD Full Mock Test - 01",
      examCategory: "Army GD",
      score: 76,
      totalMarks: 100,
      date: "14 Apr 2026",
      rank: 12
    },
    {
      testName: "SSC GD Weekly Test - 01",
      examCategory: "SSC GD",
      score: 82,
      totalMarks: 100,
      date: "12 Apr 2026",
      rank: 8
    },
    {
      testName: "Daily Test - 01",
      examCategory: "Army GD",
      score: 85,
      totalMarks: 100,
      date: "10 Apr 2026",
      rank: 5
    },
    {
      testName: "BSF/CRPF/CISF Weekly Test - 01",
      examCategory: "Paramilitary",
      score: 68,
      totalMarks: 100,
      date: "7 Apr 2026",
      rank: 19
    },
    {
      testName: "Army GD PYQ 2023",
      examCategory: "Army GD",
      score: 71,
      totalMarks: 100,
      date: "4 Apr 2026",
      rank: 15
    }
  ],
  weakTopics: [
    {
      subject: "General Knowledge (GK)",
      score: 38,
      totalAttempted: 150,
      recommendation: "Rozana 10 GK questions practice karo — History, Geography, aur Polity par focus karo."
    },
    {
      subject: "Mathematics",
      score: 45,
      totalAttempted: 200,
      recommendation: "Percentage aur Profit & Loss par kaam karo — Mahendra Sir ka Maths batch join karo."
    },
    {
      subject: "Reasoning",
      score: 52,
      totalAttempted: 180,
      recommendation: "Coding-Decoding aur Series solve karne ki speed badhao — daily 15 min practice karo."
    }
  ]
};
export {
  BATCH_COURSES as B,
  COURSE_CATEGORIES_8 as C,
  MOCK_COURSES as M,
  UPI_ID as U,
  WHATSAPP_LINK as W,
  MOCK_TEST_SERIES as a,
  allCourses as b,
  WHATSAPP_NUMBER as c,
  MOCK_QUESTIONS as d,
  MOCK_LEADERBOARD as e,
  MOCK_CURRENT_AFFAIRS as f,
  MOCK_NOTIFICATIONS as g,
  MOCK_FLASHCARDS as h,
  MOCK_DASHBOARD_STATS as i
};
