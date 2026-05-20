import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  ChevronDown,
  ChevronUp,
  Clock,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { useState } from "react";

const CONTACT_CARDS = [
  {
    icon: <MessageCircle className="w-6 h-6" />,
    label: "WhatsApp Support",
    value: "7049023083",
    color: "bg-emerald-600/10 text-emerald-400 border-emerald-600/20",
    action: () => window.open("https://wa.me/917049023083", "_blank"),
    clickable: true,
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    label: "Location",
    value: "LDA Defence Classes, Madhya Pradesh",
    color: "bg-blue-600/10 text-blue-400 border-blue-600/20",
    clickable: false,
  },
  {
    icon: <Clock className="w-6 h-6" />,
    label: "Working Hours",
    value: "Mon-Sat: 8 AM – 8 PM",
    color: "bg-accent/10 text-accent border-accent/20",
    clickable: false,
  },
];

const FAQS = [
  {
    q: "Fees kitni hai?",
    a: "Courses ₹0 se ₹999 tak hain. Bahut saare subjects ke courses bilkul free hain. Army GD, SSC GD, NDA jaise exams ke paid courses bhi bahut affordable hain. Details ke liye WhatsApp karein.",
  },
  {
    q: "Demo class kaise dekhen?",
    a: "Har paid course mein free demo video available hai. Course page par 'Watch Demo' button click karein. Ya phir Video Classes section mein free videos dekh sakte hain.",
  },
  {
    q: "Course kaise enroll karein?",
    a: "UPI se payment karein (ID: mahendra81.mk-1@okaxis), screenshot WhatsApp par bhejein (7049023083), aur 2-4 ghante mein access mil jaayega.",
  },
  {
    q: "Certificate milta hai?",
    a: "Haan! Course complete karne par certificate milta hai jo apni profile mein download kar sakte hain. SSB interview aur college admissions mein useful hota hai.",
  },
  {
    q: "Online ya offline?",
    a: "Purely online platform hai. Video lectures, PDF notes, aur live classes — sab mobile ya laptop par access kar sakte hain. Kabhi bhi, kahin bhi.",
  },
  {
    q: "Refund policy kya hai?",
    a: "Purchase se 7 din ke andar refund request kar sakte hain. 24 ghante ke andar WhatsApp par response milega. Content agar access kiya ho toh partial refund milega.",
  },
];

interface FormState {
  name: string;
  phone: string;
  exam: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    exam: "",
    message: "",
  });
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = encodeURIComponent(
      `Namaste Mahendra Sir!\n\nMera naam: ${form.name}\nMobile: ${form.phone}\nExam: ${form.exam}\n\nMessage:\n${form.message}`,
    );
    window.open(`https://wa.me/917049023083?text=${text}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  }

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-10 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-3">
            <div className="w-14 h-14 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 flex items-center justify-center">
              <MessageCircle className="w-7 h-7 text-accent" />
            </div>
          </div>
          <h1 className="text-heading-1 mb-1">Contact Us</h1>
          <p className="text-primary-foreground/80 text-sm">
            Hamse Sampark Karein — Mahendra Sir ki Team Hamesha Ready Hai
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Contact cards */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          data-ocid="contact.info_cards"
        >
          {CONTACT_CARDS.map((card) => (
            <div
              key={card.label}
              className={`card-base p-5 flex flex-col items-center text-center gap-3 border ${card.color} ${card.clickable ? "cursor-pointer hover:scale-105 transition-smooth" : ""}`}
              onClick={card.clickable && card.action ? card.action : undefined}
              onKeyDown={
                card.clickable && card.action
                  ? (e) => e.key === "Enter" && card.action?.()
                  : undefined
              }
              role={card.clickable ? "button" : undefined}
              tabIndex={card.clickable ? 0 : undefined}
              data-ocid={`contact.info_card.${card.label.toLowerCase().replace(/\s+/g, "_")}`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.color}`}
              >
                {card.icon}
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">
                  {card.label}
                </p>
                <p className="font-semibold text-foreground text-sm">
                  {card.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="card-base p-6" data-ocid="contact.form">
          <h2 className="text-heading-2 mb-1">Message Bhejein</h2>
          <p className="text-muted-foreground text-sm mb-5">
            Form fill karein — WhatsApp pe seedha message jayega
          </p>

          {submitted && (
            <div
              className="bg-emerald-600/10 border border-emerald-600/30 text-emerald-400 rounded-lg p-3 text-sm mb-4 flex items-center gap-2"
              data-ocid="contact.success_state"
            >
              ✅ WhatsApp par redirect ho raha hai!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="name">Aapka Naam *</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Ramesh Kumar"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  required
                  className="input-base"
                  data-ocid="contact.name_input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="9876543210"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, phone: e.target.value }))
                  }
                  required
                  className="input-base"
                  data-ocid="contact.phone_input"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="exam">Kaunsa Exam Prepare Kar Rahe Hain? *</Label>
              <Select
                value={form.exam}
                onValueChange={(v) => setForm((p) => ({ ...p, exam: v }))}
              >
                <SelectTrigger
                  className="input-base"
                  data-ocid="contact.exam_select"
                >
                  <SelectValue placeholder="Exam chunein..." />
                </SelectTrigger>
                <SelectContent>
                  {[
                    "Army GD",
                    "SSC GD",
                    "NDA",
                    "Air Force X/Y",
                    "Navy SSR/MR",
                    "MP Police",
                    "BSF/CRPF/CISF",
                    "Others",
                  ].map((ex) => (
                    <SelectItem key={ex} value={ex}>
                      {ex}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="message">Message / Sawaal</Label>
              <Textarea
                id="message"
                placeholder="Koi bhi sawaal poochh sakte hain — course fees, batch details, demo class..."
                value={form.message}
                onChange={(e) =>
                  setForm((p) => ({ ...p, message: e.target.value }))
                }
                rows={4}
                className="input-base resize-none"
                data-ocid="contact.message_textarea"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl transition-smooth flex items-center justify-center gap-2"
              data-ocid="contact.submit_button"
            >
              <Send className="w-4 h-4" />
              WhatsApp pe Bhejein
            </Button>
          </form>
        </div>

        {/* FAQ Section */}
        <div data-ocid="contact.faq_section">
          <h2 className="text-heading-2 mb-4">
            Aksar Pooche Jaane Wale Sawaal
          </h2>
          <div className="space-y-2">
            {FAQS.map((faq, i) => (
              <div
                key={faq.q}
                className="card-base overflow-hidden"
                data-ocid={`contact.faq.${i + 1}`}
              >
                <button
                  type="button"
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/40 transition-smooth"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  data-ocid={`contact.faq_toggle.${i + 1}`}
                >
                  <span className="font-semibold text-foreground text-sm pr-4">
                    {faq.q}
                  </span>
                  {openFaq === i ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="px-4 pb-4">
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Social/WhatsApp CTA */}
        <div
          className="bg-emerald-900/30 border border-emerald-600/30 rounded-xl p-6 text-center"
          data-ocid="contact.whatsapp_section"
        >
          <p className="text-foreground font-bold text-lg mb-1">
            📱 Turant Reply Chahiye?
          </p>
          <p className="text-muted-foreground text-sm mb-4">
            WhatsApp pe message karein — usually 30 min mein reply milta hai
          </p>
          <Button
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 rounded-xl transition-smooth"
            onClick={() =>
              window.open(
                "https://wa.me/917049023083?text=Namaste%20Sir%2C%20mujhe%20coaching%20ke%20baare%20mein%20jaankari%20chahiye.",
                "_blank",
              )
            }
            data-ocid="contact.whatsapp_button"
          >
            💬 WhatsApp: 7049023083
          </Button>
        </div>
      </div>
    </Layout>
  );
}
