import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  Award,
  CheckCircle,
  MapPin,
  MessageCircle,
  Phone,
  Shield,
  Star,
} from "lucide-react";

const EXAMS = [
  "Army GD",
  "Air Force",
  "Navy",
  "NDA",
  "SSC GD",
  "BSF",
  "CRPF",
  "CISF",
  "ITBP",
  "SSB",
  "Assam Rifles",
  "Coast Guard",
  "RPF",
  "MP Police",
  "SI",
  "Forest Guard",
  "NCB",
  "CBI",
];

const TRUST_BADGES = [
  { icon: "✅", label: "Govt. Registered Institute" },
  { icon: "🏆", label: "50,000+ Selections" },
  { icon: "⭐", label: "4.9 Rating" },
  { icon: "🎖", label: "15+ Years Experience" },
  { icon: "📚", label: "18 Exams Covered" },
  { icon: "🔒", label: "Secure Payments" },
];

const LDA_FEATURES = [
  {
    emoji: "🪖",
    title: "सभी डिफेंस परीक्षाओं की तैयारी",
    desc: "Army GD, SSC GD, NDA, CRPF, BSF, MP Police, SI, Forest Guard — सब एक ही स्थान पर",
    color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  },
  {
    emoji: "👨‍🏫",
    title: "महेंद्र सर का सीधा मार्गदर्शन",
    desc: "सरल और प्रभावी पढ़ाने का तरीका — सीधे Mahendra Sir से सीखें",
    color: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  },
  {
    emoji: "📚",
    title: "हिंग्लिश कंटेंट",
    desc: "आसान भाषा में समझाने वाली पढ़ाई — Hindi + English mix",
    color: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  {
    emoji: "📝",
    title: "नियमित मॉक टेस्ट",
    desc: "परीक्षा जैसा अनुभव — Daily, Weekly, Full Mock & PYQ",
    color: "bg-red-500/10 text-red-400 border-red-500/20",
  },
  {
    emoji: "💰",
    title: "किफायती फीस",
    desc: "हर विद्यार्थी के बजट में — quality coaching at affordable price",
    color: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  },
];

const REVIEWS = [
  {
    name: "Rahul Yadav",
    exam: "Army GD Selected ✅",
    year: "2024",
    rating: 5,
    quote:
      "Mahendra Sir ne meri zindagi badal di. Pehle 2 baar fail hua tha, phir LDA join kiya aur third attempt mein Army GD clear kar liya. Sir ka method ekdum alag hai — concept se result tak.",
  },
  {
    name: "Priya Kushwaha",
    exam: "MP Police SI Selected ✅",
    year: "2024",
    rating: 5,
    quote:
      "LDA ke mock tests ne mujhe real exam ke liye confident banaya. Mahendra Sir hamesha available rehte hain WhatsApp pe — koi bhi doubt ho, turant reply milta hai. Best coaching Baihar mein!",
  },
  {
    name: "Ankit Verma",
    exam: "SSC GD Selected ✅",
    year: "2025",
    rating: 5,
    quote:
      "PDF notes aur daily tests ka combination best hai. Maine 3 months mein SSC GD crack kiya. Sir ka GK aur Reasoning ka shortcut methods gold hai — ratta nahi, samajhke padhna seekha.",
  },
  {
    name: "Deepak Patel",
    exam: "BSF GD Selected ✅",
    year: "2025",
    rating: 4,
    quote:
      "Affordable fees mein itna content milna mushkil hai. Mahendra Sir ex-army hain toh unka experience directly kaam aata hai — physical test tips se lekar written exam strategy tak sab mila.",
  },
  {
    name: "Suman Rajput",
    exam: "NDA Selected ✅",
    year: "2025",
    rating: 5,
    quote:
      "NDA Maths bahut mushkil lagta tha lekin Mahendra Sir ke sessions ke baad confidence aaya. 6 months mein NDA qualify kiya. LDA Defence Classes — best decision of my life!",
  },
  {
    name: "Vikas Thakur",
    exam: "CRPF Constable Selected ✅",
    year: "2026",
    rating: 5,
    quote:
      "Mock tests ekdum real exam jaisi feel dete hain. CRPF written aur physical dono clear kiye pehle hi attempt mein. Mahendra Sir ka guidance invaluable hai — highly recommend!",
  },
];

const STAR_POSITIONS = [1, 2, 3, 4, 5];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {STAR_POSITIONS.map((pos) => (
        <Star
          key={`star-${pos}`}
          className={`w-4 h-4 ${pos <= count ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`}
        />
      ))}
    </div>
  );
}

export default function About() {
  return (
    <Layout>
      {/* ── Director Hero ── */}
      <section
        className="relative py-14 px-4 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.18 0.08 139) 0%, oklch(0.10 0.04 139) 60%, oklch(0.08 0.02 66) 100%)",
        }}
        data-ocid="about.director_hero"
      >
        {/* Decorative dots */}
        <div
          className="absolute inset-0 opacity-5 pointer-events-none select-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, oklch(0.95 0 0) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-8 text-center sm:text-left">
          {/* Avatar */}
          <div className="shrink-0 flex flex-col items-center gap-3">
            <div
              className="w-32 h-32 rounded-full border-4 border-amber-400 shadow-2xl flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.74 0.16 66), oklch(0.60 0.14 66))",
              }}
            >
              <span className="text-5xl font-display font-bold text-card-foreground">
                MR
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 text-amber-400 border border-amber-400/30">
              <Shield className="w-3 h-3" /> Verified Director
            </span>
          </div>
          {/* Info */}
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-amber-400 mb-1">
              Mahendra Rahangdale Sir
            </h1>
            <p className="text-base font-semibold text-amber-300/80 mb-1">
              Ex-Retired Army Officer | Head of LDA Defence Classes
            </p>
            <p className="text-sm text-primary-foreground/60 mb-2">
              Expert in Army GD · SSC GD · NDA · Police SI
            </p>
            {/* Tagline badge */}
            <div className="mb-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold bg-amber-400/10 text-amber-300 border border-amber-400/40">
                🎯 "कोचिंग नहीं, चयन की तैयारी"
              </span>
            </div>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2 mb-4">
              {[
                "15+ Years Teaching",
                "50,000+ Students Selected",
                "बैहर, MP",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/30 text-primary-foreground border border-primary/40"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed max-w-md mx-auto sm:mx-0">
              "Army mein jo discipline seekha, wahi discipline mein apne
              students ko sikhata hoon. Result nahi — selection guaranteed
              mindset chahiye."
            </p>
          </div>
        </div>
      </section>

      {/* ── Stats Strip ── */}
      <section className="bg-amber-500 py-4 px-4" data-ocid="about.stats_strip">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
          {[
            { value: "50,000+", label: "Students Selected" },
            { value: "18", label: "Exams Covered" },
            { value: "15+ Yrs", label: "Experience" },
            { value: "4.9 ⭐", label: "Student Rating" },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-xl font-display font-bold text-card-foreground">
                {s.value}
              </p>
              <p className="text-xs text-card-foreground/80">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Certificate of Trust Strip ── */}
      <section
        className="py-3 px-4 border-b border-border"
        style={{
          background:
            "linear-gradient(90deg, #0a1f0a 0%, #1B5E20 50%, #0a1f0a 100%)",
        }}
        data-ocid="about.trust_cert_strip"
      >
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
          <div className="flex items-center gap-2">
            <span className="text-amber-400 text-lg">🛡️</span>
            <span className="text-white font-bold text-sm">
              LDA Defence Classes — Verified Coaching Institute
            </span>
            <span className="hidden sm:inline text-white/40">|</span>
          </div>
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <span className="flex items-center gap-1 text-white/80 text-xs">
              <CheckCircle className="w-3 h-3 text-green-400" /> Govt.
              Registered
            </span>
            <span className="flex items-center gap-1 text-white/80 text-xs">
              <CheckCircle className="w-3 h-3 text-green-400" /> बैहर, MP
            </span>
            <span className="flex items-center gap-1 text-white/80 text-xs">
              <CheckCircle className="w-3 h-3 text-green-400" /> UPI Secured
              Payments
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-12">
        {/* ── About Academy ── */}
        <section data-ocid="about.academy_section">
          <h2 className="text-heading-2 mb-3">
            LDA Defence Classes — बैहर की विश्वसनीय डिफेंस कोचिंग 🏛️
          </h2>
          <div className="bg-muted/40 rounded-xl p-6 border border-border">
            {/* Tagline */}
            <div className="mb-4">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold bg-amber-400/10 text-amber-400 border border-amber-400/30">
                🎯 "कोचिंग नहीं, चयन की तैयारी"
              </span>
            </div>
            <p className="text-foreground leading-relaxed text-base mb-3">
              <span className="font-bold text-amber-400">
                महेंद्र सर के मार्गदर्शन में
              </span>{" "}
              हजारों विद्यार्थियों ने Army, Navy, Airforce, SSC GD, Police जैसे परीक्षाओं
              में सफलता प्राप्त की है।
            </p>
            <p className="text-foreground leading-relaxed text-base">
              यहाँ सिर्फ कोचिंग नहीं दी जाती —{" "}
              <span className="font-semibold text-amber-300">
                यहाँ चयन (Selection) के लिए तैयारी कराई जाती है।
              </span>
            </p>
            <p className="text-muted-foreground text-sm mt-3 leading-relaxed">
              Army GD, SSC GD, NDA, CRPF, BSF, MP Police, SI, Forest Guard — सब
              exams की preparation एक ही जगह। Hinglish content, affordable fees,
              aur Mahendra Sir ka direct support — यही है LDA का फर्क।
            </p>
          </div>
        </section>

        {/* ── Trust Badges ── */}
        <section data-ocid="about.trust_section">
          <h2 className="text-heading-2 mb-4">Why Students Trust Us</h2>
          <div className="flex flex-wrap gap-3">
            {TRUST_BADGES.map((b) => (
              <span
                key={b.label}
                className="badge-trust text-sm py-2 px-4"
                data-ocid="about.trust_badge"
              >
                <span>{b.icon}</span> {b.label}
              </span>
            ))}
          </div>
        </section>

        {/* ── LDA विशेषताएँ (replaces Why Choose LDA) ── */}
        <section data-ocid="about.why_choose_section">
          <h2 className="text-heading-2 mb-2">🎯 LDA की विशेषताएँ</h2>
          <p className="text-muted-foreground text-sm mb-5">
            जो बात LDA को बाकी coaching से अलग बनाती है
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {LDA_FEATURES.map((card, idx) => (
              <div
                key={card.title}
                className={`card-base p-5 flex gap-4 items-start border ${card.color} ${idx === 4 ? "sm:col-span-2" : ""}`}
                data-ocid={`about.why_card.${idx + 1}`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-2xl border ${card.color}`}
                >
                  {card.emoji}
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">
                    {card.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Student Reviews ── */}
        <section data-ocid="about.reviews_section">
          <div className="flex items-center gap-3 mb-5">
            <h2 className="text-heading-2">Student Reviews ⭐</h2>
            <span className="badge-premium text-xs px-3 py-1">
              4.9/5 Average
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {REVIEWS.map((r, i) => (
              <div
                key={r.name}
                className="card-testimonial relative overflow-hidden"
                data-ocid={`about.review_card.${i + 1}`}
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 to-amber-600 rounded-t-lg" />
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
                    <span className="font-bold text-sm text-amber-400">
                      {r.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-foreground text-sm truncate">
                      {r.name}
                    </p>
                    <p className="text-xs text-emerald-400 font-semibold truncate">
                      {r.exam}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0">
                    {r.year}
                  </span>
                </div>
                <StarRating count={r.rating} />
                <p className="text-sm text-muted-foreground leading-relaxed mt-2 italic">
                  "{r.quote}"
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Exams Grid ── */}
        <section data-ocid="about.exams_section">
          <h2 className="text-heading-2 mb-4">Exams Hum Cover Karte Hain 📋</h2>
          <div className="flex flex-wrap gap-2">
            {EXAMS.map((exam) => (
              <span
                key={exam}
                className="px-3 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20"
                data-ocid="about.exam_badge"
              >
                {exam}
              </span>
            ))}
          </div>
        </section>

        {/* ── Address & Contact ── */}
        <section data-ocid="about.contact_section">
          <h2 className="text-heading-2 mb-5">Address & Contact 📍</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Address Card */}
            <div className="card-base p-5" data-ocid="about.address_card">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">
                    Our Location
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    LDA Defence Classes
                    <br />
                    बिरसा सलेटेकरी रोड, कैनदटोला,
                    <br />
                    बिरसा, बैहर (Birsa Baihar),
                    <br />
                    मध्य प्रदेश – 481051
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-full text-amber-400 border-amber-500/30 hover:bg-amber-500/10 transition-smooth"
                onClick={() =>
                  window.open(
                    "https://www.google.com/maps/search/Birsa+Saltekarai+Road+Kaindatola+Baihar+Madhya+Pradesh+481051",
                    "_blank",
                  )
                }
                data-ocid="about.get_directions_button"
              >
                <MapPin className="w-4 h-4 mr-1.5" /> Get Directions
              </Button>
            </div>

            {/* Contact Info */}
            <div className="card-base p-5" data-ocid="about.contact_info_card">
              <h3 className="font-bold text-foreground mb-4">Contact Info</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      WhatsApp / Call
                    </p>
                    <a
                      href="tel:+918269577263"
                      className="text-sm font-semibold text-foreground hover:text-amber-400 transition-colors"
                    >
                      082695 77263
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <a
                      href="mailto:ldadefence@gmail.com"
                      className="text-sm font-semibold text-foreground hover:text-amber-400 transition-colors"
                    >
                      ldadefence@gmail.com
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Working Hours
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      Mon–Sat · 7 AM – 9 PM
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── WhatsApp CTA ── */}
        <section
          className="rounded-xl p-7 text-center border border-emerald-600/30 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.14 0.06 142) 0%, oklch(0.10 0.03 139) 100%)",
          }}
          data-ocid="about.cta_section"
        >
          <div className="relative z-10">
            <p className="text-3xl mb-2">🚀</p>
            <h2 className="text-heading-2 mb-2 text-foreground">
              Aaj Hi Join Karein!
            </h2>
            <p className="text-muted-foreground text-sm mb-1 max-w-xs mx-auto">
              Mahendra Sir se seedha baat karein — course details, demo class,
              ya koi bhi sawaal
            </p>
            <p className="text-amber-400/80 text-xs font-semibold mb-5">
              🎯 "कोचिंग नहीं, चयन की तैयारी"
            </p>
            <Button
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-3 text-base rounded-xl transition-smooth shadow-lg"
              onClick={() =>
                window.open(
                  "https://wa.me/918269577263?text=Namaste%20Sir%2C%20LDA%20Defence%20Classes%20join%20karna%20chahta%20hun.",
                  "_blank",
                )
              }
              data-ocid="about.whatsapp_cta_button"
            >
              💬 WhatsApp pe Join Karein
            </Button>
            <p className="text-muted-foreground text-xs mt-3">
              📱 082695 77263 — Mon-Sat, 7 AM – 9 PM
            </p>
          </div>
        </section>
      </div>
    </Layout>
  );
}
