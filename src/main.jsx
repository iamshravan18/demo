import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import "./styles.css";

const images = {
  hero: "https://res.cloudinary.com/duqgve1tv/image/upload/v1779228910/hero-luxury-consultation.webp",
  consultation:
    "https://res.cloudinary.com/duqgve1tv/image/upload/v1779228983/consultation-room.webp",
  suite: "https://res.cloudinary.com/duqgve1tv/image/upload/v1779229003/treatment-suite.webp",
  injectable:
    "https://res.cloudinary.com/duqgve1tv/image/upload/v1779228989/injectable-prep.webp",
  laser: "https://res.cloudinary.com/duqgve1tv/image/upload/v1779228992/laser-facial.webp",
  skincare:
    "https://res.cloudinary.com/duqgve1tv/image/upload/v1779229000/skincare-still-life.webp",
  provider:
    "https://res.cloudinary.com/duqgve1tv/image/upload/v1779228997/provider-portrait.webp",
  results:
    "https://res.cloudinary.com/duqgve1tv/image/upload/v1779228980/before-after-natural-results.webp",
  membership:
    "https://res.cloudinary.com/duqgve1tv/image/upload/v1779228995/membership-lifestyle.webp",
  cta: "https://res.cloudinary.com/duqgve1tv/image/upload/v1779228987/final-cta-reception.webp",
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

function Button({ children, variant = "primary", href = "#booking", className = "" }) {
  return (
    <a className={`button ${variant} ${className}`} href={href}>
      <span>{children}</span>
      {variant !== "ghost" && <ArrowRight size={17} strokeWidth={1.8} />}
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const nav = ["Treatments", "Results", "Process", "Pricing", "Reviews", "FAQ"];

  return (
    <>
      <div className="announcement">
        <span>New client consultations available this week</span>
        <a href="#booking">Book now</a>
      </div>
      <header className="site-header">
        <a href="#" className="brand" aria-label="Astra Medical Aesthetics home">
          <span className="brand-mark">A</span>
          <span>Astra Medical Aesthetics</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </nav>
        <Button className="header-cta">Book Consultation</Button>
        <button className="menu-button" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu size={22} />
        </button>
      </header>
      {open && (
        <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <button className="menu-close" onClick={() => setOpen(false)} aria-label="Close menu">
            <X size={24} />
          </button>
          {nav.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}>
              {item}
            </a>
          ))}
          <Button>Book Consultation</Button>
        </motion.div>
      )}
    </>
  );
}

function SectionIntro({ eyebrow, title, copy, align = "center" }) {
  return (
    <motion.div
      className={`section-intro ${align}`}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </motion.div>
  );
}

function Hero() {
  return (
    <section className="hero">
      <motion.div className="hero-copy" initial="hidden" animate="visible" variants={stagger}>
        <motion.span className="hero-kicker" variants={fadeUp}>
          <Sparkles size={15} /> Natural-looking medical aesthetics
        </motion.span>
        <motion.h1 variants={fadeUp}>
          Subtle enhancements. Clinical precision. Confidence that still looks like you.
        </motion.h1>
        <motion.p variants={fadeUp}>
          Personalized injectables, laser treatments, and skin health plans designed for
          refreshed results in a calm boutique clinic.
        </motion.p>
        <motion.div className="hero-actions" variants={fadeUp}>
          <Button>Book Consultation</Button>
          <Button variant="secondary" href="#treatments">
            View Treatments
          </Button>
        </motion.div>
        <motion.div className="hero-proof" variants={fadeUp}>
          <span>
            <Star size={16} fill="currentColor" /> 4.9-star client experience
          </span>
          <span>
            <ShieldCheck size={16} /> Licensed providers
          </span>
          <span>
            <Clock size={16} /> Consult-first care
          </span>
        </motion.div>
      </motion.div>
      <motion.div
        className="hero-image-wrap"
        initial={{ opacity: 0, scale: 0.97, x: 28 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src={images.hero} alt="Client in a premium med spa consultation lounge" />
        <div className="floating-card">
          <strong>Consultation first</strong>
          <span>Your plan is built around your face, skin, and comfort level.</span>
        </div>
      </motion.div>
    </section>
  );
}

function TrustStrip() {
  const items = [
    ["1:1", "Personalized treatment planning"],
    ["Licensed", "Medical aesthetic providers"],
    ["Natural", "Refreshing results, never overdone"],
    ["Clear", "Transparent recommendations"],
  ];

  return (
    <motion.section
      className="trust-strip"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {items.map(([label, text]) => (
        <motion.div variants={fadeUp} key={label}>
          <strong>{label}</strong>
          <span>{text}</span>
        </motion.div>
      ))}
    </motion.section>
  );
}

function ConcernFinder() {
  const concerns = [
    "Fine lines",
    "Volume loss",
    "Texture & pores",
    "Uneven tone",
    "Acne scars",
    "Preventative aging",
  ];

  return (
    <section id="treatments" className="section concern-section">
      <div className="split-grid">
        <div>
          <SectionIntro
            align="left"
            eyebrow="Start here"
            title="Choose what you want to improve."
            copy="Not sure which treatment is right? Start with the concern, then we guide you toward the safest natural path."
          />
          <motion.div
            className="concern-grid"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {concerns.map((concern) => (
              <motion.a variants={fadeUp} href="#booking" className="concern-card" key={concern}>
                <span>{concern}</span>
                <ArrowRight size={16} />
              </motion.a>
            ))}
          </motion.div>
        </div>
        <motion.figure
          className="consultation-photo"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <img src={images.consultation} alt="Provider reviewing a skin plan with a client" />
        </motion.figure>
      </div>
    </section>
  );
}

function Treatments() {
  const treatments = [
    {
      title: "Injectables",
      copy: "Wrinkle relaxers and dermal fillers for soft facial balancing.",
      image: images.injectable,
      cta: "Explore Injectables",
    },
    {
      title: "Laser & Skin",
      copy: "Advanced treatments for tone, texture, pigmentation, and glow.",
      image: images.laser,
      cta: "Explore Skin Treatments",
    },
    {
      title: "Skin Health Plans",
      copy: "Facials, peels, and homecare plans built around your skin goals.",
      image: images.skincare,
      cta: "Build My Plan",
    },
  ];

  return (
    <section className="section treatments-section">
      <SectionIntro
        eyebrow="Signature treatments"
        title="Treatment options with a reason behind every recommendation."
        copy="No trend chasing. No pressure packages. Just measured treatment planning built around natural results."
      />
      <motion.div
        className="treatment-grid"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {treatments.map((treatment) => (
          <motion.article className="treatment-card" variants={fadeUp} key={treatment.title}>
            <img src={treatment.image} alt={`${treatment.title} treatment at Astra`} />
            <div>
              <h3>{treatment.title}</h3>
              <p>{treatment.copy}</p>
              <a href="#booking">
                {treatment.cta} <ArrowRight size={15} />
              </a>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="section philosophy">
      <motion.div
        className="editorial-panel"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={stagger}
      >
        <motion.div variants={fadeUp}>
          <span className="eyebrow">Our philosophy</span>
          <h2>The best aesthetic work should look like you, just rested.</h2>
          <p>
            We believe in thoughtful treatment plans, conservative technique, and results that
            move naturally with your face. Every visit begins with a consultation, not a sales
            pitch.
          </p>
          <ul className="check-list">
            <li>
              <Check size={17} /> Facial harmony before trends
            </li>
            <li>
              <Check size={17} /> Skin quality before quick fixes
            </li>
            <li>
              <Check size={17} /> Honest recommendations before packages
            </li>
          </ul>
          <Button variant="secondary" href="#provider">
            Meet Your Provider
          </Button>
        </motion.div>
        <motion.img
          variants={fadeUp}
          src={images.suite}
          alt="Modern premium aesthetic treatment suite"
        />
      </motion.div>
    </section>
  );
}

function Provider() {
  const points = ["Licensed clinical care", "Detailed consultation", "Conservative dosing", "Follow-up guidance"];

  return (
    <section id="provider" className="section provider-section">
      <div className="provider-grid">
        <motion.img
          src={images.provider}
          alt="Astra medical aesthetics provider portrait"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.span variants={fadeUp} className="eyebrow">
            Provider-led care
          </motion.span>
          <motion.h2 variants={fadeUp}>Led by experienced aesthetic providers.</motion.h2>
          <motion.p variants={fadeUp}>
            Your treatment is planned around anatomy, safety, proportion, and long-term skin
            health, so every recommendation has a reason behind it.
          </motion.p>
          <motion.div className="provider-points" variants={stagger}>
            {points.map((point) => (
              <motion.span variants={fadeUp} key={point}>
                <ShieldCheck size={16} /> {point}
              </motion.span>
            ))}
          </motion.div>
          <motion.div variants={fadeUp}>
            <Button>Book With Our Team</Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Results() {
  return (
    <section id="results" className="section results-section">
      <SectionIntro
        eyebrow="Results"
        title="Realistic results. No overdone look."
        copy="The goal is not to change your features. It is to restore balance, softness, and confidence."
      />
      <div className="results-grid">
        <motion.img
          src={images.results}
          alt="Natural-looking before and after skin result"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        />
        <motion.div
          className="quote-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={18} fill="currentColor" />
            ))}
          </div>
          <blockquote>
            “I wanted to look refreshed, not different. The consultation felt honest, careful,
            and completely tailored to me.”
          </blockquote>
          <span>Individual results vary. Consultation required.</span>
        </motion.div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    ["Book Consultation", "Choose a time that works for you."],
    ["Skin & Facial Assessment", "We review your goals, history, and options."],
    ["Personalized Plan", "You get a clear recommendation before anything begins."],
    ["Treatment & Follow-Up", "Leave with guidance and next steps."],
  ];

  return (
    <section id="process" className="section process-section">
      <SectionIntro
        eyebrow="First visit"
        title="A calm process from booking to aftercare."
        copy="You should never feel rushed into a treatment. The consultation gives you clarity first."
      />
      <motion.div
        className="process-grid"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {steps.map(([title, copy], index) => (
          <motion.article className="process-card" variants={fadeUp} key={title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

function Pricing() {
  const prices = [
    ["Consultation", "From $75"],
    ["Wrinkle Relaxers", "From $12/unit"],
    ["Dermal Filler", "From $650"],
    ["Skin Treatments", "From $175"],
  ];

  return (
    <section id="pricing" className="section pricing-section">
      <div className="pricing-grid">
        <div>
          <SectionIntro
            align="left"
            eyebrow="Pricing"
            title="Clear starting points before you book."
            copy="Final pricing depends on your consultation, treatment area, and plan. You will know the recommendation before treatment begins."
          />
          <div className="price-list">
            {prices.map(([name, price]) => (
              <div key={name}>
                <span>{name}</span>
                <strong>{price}</strong>
              </div>
            ))}
          </div>
        </div>
        <motion.div
          className="membership-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <img src={images.membership} alt="Client leaving a med spa after a membership visit" />
          <div>
            <h3>Make skin maintenance feel effortless.</h3>
            <p>Monthly plans, priority booking, and member-only treatment savings.</p>
            <Button variant="ghost">Ask About Membership</Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Reviews() {
  const reviews = [
    "The consultation felt honest and never rushed.",
    "My skin looks better, but still completely natural.",
    "They explained every option before recommending anything.",
  ];

  return (
    <section id="reviews" className="section reviews-section">
      <SectionIntro eyebrow="Reviews" title="Clients come for polish and stay for trust." />
      <motion.div
        className="review-grid"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {reviews.map((review) => (
          <motion.article variants={fadeUp} className="review-card" key={review}>
            <div className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={16} fill="currentColor" />
              ))}
            </div>
            <p>“{review}”</p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    ["Do I need a consultation first?", "Yes. Every new client starts with a consultation so your plan is safe, realistic, and tailored."],
    ["Will I look overdone?", "Our approach is conservative and focused on facial harmony, not dramatic changes."],
    ["How long do results last?", "It depends on the treatment. We explain expected timelines clearly during your consultation."],
    ["Is there downtime?", "Many treatments have little downtime, while others need a short recovery window. We prepare you before anything begins."],
    ["What should I start with?", "Start with the concern you want to improve. We will recommend the most appropriate first step."],
  ];

  return (
    <section id="faq" className="section faq-section">
      <SectionIntro eyebrow="FAQ" title="A few answers before you book." />
      <div className="faq-list">
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>
              {question}
              <ChevronDown size={18} />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="booking" className="final-cta">
      <img src={images.cta} alt="Luxury med spa reception at golden hour" />
      <div className="final-overlay" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="eyebrow">Book consultation</span>
        <h2>Ready for a treatment plan that actually fits your face?</h2>
        <p>Book a consultation and get expert guidance before choosing any service.</p>
        <div className="hero-actions">
          <Button>Book Consultation</Button>
          <Button variant="secondary" href="tel:+15550148022">
            Call the Clinic
          </Button>
        </div>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <a href="#" className="brand">
          <span className="brand-mark">A</span>
          <span>Astra Medical Aesthetics</span>
        </a>
        <p>Premium aesthetic treatments designed for natural-looking confidence.</p>
      </div>
      <div>
        <strong>Visit</strong>
        <span>1280 Westlake Avenue, Suite 400</span>
        <span>Mon-Fri 9am-6pm</span>
      </div>
      <div>
        <strong>Contact</strong>
        <a href="tel:+15550148022">
          <Phone size={15} /> (555) 014-8022
        </a>
        <a href="#booking">
          <CalendarDays size={15} /> Book online
        </a>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <ConcernFinder />
        <Treatments />
        <Philosophy />
        <Provider />
        <Results />
        <Process />
        <Pricing />
        <Reviews />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <a className="mobile-sticky-cta" href="#booking">
        Book Consultation
      </a>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
