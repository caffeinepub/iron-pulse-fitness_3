import { Toaster } from "@/components/ui/sonner";
import {
  Calculator,
  ChevronRight,
  Dumbbell,
  Facebook,
  Heart,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  Star,
  Users,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useSubmitContact } from "./hooks/useQueries";

// ─── Scroll-fade hook ───────────────────────────────────────────────────────
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          obs.unobserve(el);
        }
      },
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ─── Section wrapper ─────────────────────────────────────────────────────────
function FadeSection({
  children,
  className = "",
}: { children: React.ReactNode; className?: string }) {
  const ref = useFadeIn();
  return (
    <div ref={ref} className={`section-fade ${className}`}>
      {children}
    </div>
  );
}

// ─── Section heading ─────────────────────────────────────────────────────────
function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="text-center mb-12">
      <p className="font-oswald text-sm tracking-[0.3em] uppercase text-brand-red mb-2">
        {label}
      </p>
      <h2 className="font-oswald text-4xl md:text-5xl font-bold uppercase text-white">
        {title}
      </h2>
      <div className="red-divider mt-4" />
    </div>
  );
}

// ─── Navigation ──────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "HOME", href: "#home" },
    { label: "PROGRAMS", href: "#programs" },
    { label: "TRAINERS", href: "#trainers" },
    { label: "MEMBERSHIPS", href: "#memberships" },
    { label: "GALLERY", href: "#gallery" },
  ];

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[oklch(0.12_0.006_250/0.97)] backdrop-blur-md shadow-[0_2px_30px_oklch(0_0_0/0.5)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Brand */}
          <div className="flex flex-col leading-none">
            <span className="font-oswald text-xl font-bold uppercase tracking-widest text-white">
              IRON PULSE
            </span>
            <span className="font-oswald text-[10px] font-light tracking-[0.4em] uppercase text-brand-red">
              FITNESS
            </span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <button
                type="button"
                key={l.label}
                data-ocid={`nav.${l.label.toLowerCase()}.link`}
                onClick={() => scrollTo(l.href)}
                className="font-oswald text-xs font-medium tracking-[0.2em] uppercase text-[oklch(0.77_0.01_250)] hover:text-brand-red transition-colors duration-200"
              >
                {l.label}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              data-ocid="nav.join_now.button"
              onClick={() => scrollTo("#memberships")}
              className="bg-brand-red font-oswald text-xs font-semibold tracking-[0.15em] uppercase text-white px-5 py-2 rounded-full hover:brightness-110 transition-all duration-200 shadow-red-glow"
            >
              JOIN NOW
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            data-ocid="nav.menu.toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-white p-2"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[oklch(0.12_0.006_250)] border-t border-[oklch(0.30_0.12_22/0.3)]"
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              {links.map((l) => (
                <button
                  type="button"
                  key={l.label}
                  onClick={() => scrollTo(l.href)}
                  className="font-oswald text-sm tracking-widest uppercase text-[oklch(0.77_0.01_250)] hover:text-brand-red text-left transition-colors"
                >
                  {l.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => scrollTo("#memberships")}
                className="bg-brand-red font-oswald text-sm tracking-widest uppercase text-white px-5 py-2.5 rounded-full w-full mt-2"
              >
                JOIN NOW
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-gym.dim_1920x1080.jpg')",
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.05_0_0/0.8)] via-[oklch(0.05_0_0/0.65)] to-[oklch(0.12_0.006_250)]" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-oswald text-sm tracking-[0.4em] uppercase text-brand-red mb-4"
        >
          Welcome to
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="font-oswald text-7xl sm:text-8xl md:text-[7rem] lg:text-[8.5rem] font-bold uppercase leading-none tracking-tight text-white mb-2"
        >
          PUSH YOUR
          <br />
          <span className="text-brand-red">LIMITS</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="font-oswald text-xl sm:text-2xl tracking-[0.3em] uppercase text-[oklch(0.77_0.01_250)] mt-4 mb-8"
        >
          Iron Pulse Fitness
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            type="button"
            data-ocid="hero.join_now.button"
            onClick={() => scrollTo("#memberships")}
            className="bg-brand-red font-oswald text-sm font-semibold tracking-[0.2em] uppercase text-white px-10 py-4 hover:brightness-110 hover:scale-105 transition-all duration-300 shadow-red-glow-lg"
          >
            JOIN NOW
          </button>
          <button
            type="button"
            data-ocid="hero.view_plans.button"
            onClick={() => scrollTo("#memberships")}
            className="border-2 border-white font-oswald text-sm font-semibold tracking-[0.2em] uppercase text-white px-10 py-4 hover:bg-white hover:text-[oklch(0.12_0.006_250)] transition-all duration-300"
          >
            VIEW PLANS
          </button>
          <button
            type="button"
            data-ocid="hero.free_trial.button"
            onClick={() => scrollTo("#contact")}
            className="border-2 border-brand-red font-oswald text-sm font-semibold tracking-[0.2em] uppercase text-brand-red px-10 py-4 hover:bg-brand-red hover:text-white transition-all duration-300"
          >
            BOOK FREE TRIAL
          </button>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span className="font-oswald text-xs tracking-widest uppercase text-white">
          Scroll
        </span>
        <div className="w-0.5 h-10 bg-brand-red animate-pulse" />
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function About() {
  const stats = [
    { value: "10+", label: "Years Experience" },
    { value: "5K+", label: "Members Trained" },
    { value: "25+", label: "Expert Trainers" },
    { value: "98%", label: "Success Rate" },
  ];
  return (
    <section id="about" className="py-24 px-4 bg-[oklch(0.14_0.007_250)]">
      <div className="max-w-7xl mx-auto">
        <FadeSection>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="font-oswald text-sm tracking-[0.3em] uppercase text-brand-red mb-3">
                About Us
              </p>
              <h2 className="font-oswald text-4xl md:text-5xl font-bold uppercase text-white mb-6 leading-tight">
                BUILT FOR
                <br />
                <span className="text-brand-red">CHAMPIONS</span>
              </h2>
              <div className="red-divider ml-0 mb-6" />
              <p className="text-[oklch(0.77_0.01_250)] text-base leading-relaxed mb-4">
                Iron Pulse Fitness is not just a gym — it's a battleground where
                ordinary people become extraordinary. Since 2014, we've been
                forging champions through sweat, dedication, and elite
                programming.
              </p>
              <p className="text-[oklch(0.77_0.01_250)] text-base leading-relaxed mb-8">
                Our world-class trainers bring expertise in strength, cardio,
                CrossFit, and personal transformation. Whether you're a beginner
                or a seasoned athlete, Iron Pulse is your home for real results.
              </p>
              <button
                type="button"
                data-ocid="about.learn_more.button"
                onClick={() =>
                  document
                    .querySelector("#programs")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="flex items-center gap-2 bg-brand-red font-oswald text-sm tracking-[0.15em] uppercase text-white px-7 py-3 hover:brightness-110 transition-all duration-300"
              >
                OUR PROGRAMS <ChevronRight size={16} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="card-surface p-6 text-center glow-red-hover transition-all duration-300"
                >
                  <div className="font-oswald text-5xl font-bold text-brand-red mb-2">
                    {s.value}
                  </div>
                  <div className="font-oswald text-xs tracking-widest uppercase text-[oklch(0.77_0.01_250)]">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeSection>
      </div>
    </section>
  );
}

// ─── Programs ─────────────────────────────────────────────────────────────────
function Programs() {
  const programs = [
    {
      title: "Weight Training",
      desc: "Build raw strength and muscle with expert-guided barbell and dumbbell programs tailored to your goals.",
      icon: <Dumbbell size={28} />,
      img: "/assets/generated/program-weights.dim_600x400.jpg",
    },
    {
      title: "Cardio Training",
      desc: "Elevate your heart rate and burn fat with high-intensity cardio circuits and endurance programs.",
      icon: <Heart size={28} />,
      img: "/assets/generated/program-cardio.dim_600x400.jpg",
    },
    {
      title: "Personal Training",
      desc: "One-on-one coaching for accelerated results. Your trainer designs every session around your unique needs.",
      icon: <Users size={28} />,
      img: "/assets/generated/program-personal.dim_600x400.jpg",
    },
    {
      title: "Yoga / CrossFit",
      desc: "Blend mobility and explosive functional fitness. CrossFit WODs and yoga flows for complete athleticism.",
      icon: <Zap size={28} />,
      img: "/assets/generated/program-crossfit.dim_600x400.jpg",
    },
  ];

  return (
    <section id="programs" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <FadeSection>
          <SectionHeading label="What We Offer" title="Our Programs" />
        </FadeSection>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((p, i) => (
            <FadeSection key={p.title}>
              <div
                data-ocid={`programs.item.${i + 1}`}
                className="card-surface overflow-hidden group cursor-pointer glow-red-hover transition-all duration-300"
              >
                <div className="overflow-hidden h-44">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="text-brand-red mb-3">{p.icon}</div>
                  <h3 className="font-oswald text-lg font-semibold uppercase tracking-wide text-white mb-2">
                    {p.title}
                  </h3>
                  <p className="text-[oklch(0.58_0.012_250)] text-sm leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            </FadeSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Membership ───────────────────────────────────────────────────────────────
function Memberships() {
  const plans = [
    {
      name: "Basic",
      price: "$29",
      features: [
        "Access to gym equipment",
        "Locker room access",
        "2 group classes/week",
        "Mobile app access",
      ],
      featured: false,
    },
    {
      name: "Standard",
      price: "$49",
      features: [
        "All Basic features",
        "Unlimited group classes",
        "1 PT session/month",
        "Nutrition guide",
        "Progress tracking",
      ],
      featured: true,
    },
    {
      name: "Premium",
      price: "$89",
      features: [
        "All Standard features",
        "Unlimited PT sessions",
        "Custom meal plan",
        "Priority booking",
        "24/7 gym access",
      ],
      featured: false,
    },
  ];

  return (
    <section id="memberships" className="py-24 px-4 bg-[oklch(0.14_0.007_250)]">
      <div className="max-w-7xl mx-auto">
        <FadeSection>
          <SectionHeading label="Choose Your Plan" title="Membership Plans" />
        </FadeSection>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <FadeSection key={plan.name}>
              <div
                data-ocid={`memberships.item.${i + 1}`}
                className={`relative overflow-hidden flex flex-col ${
                  plan.featured
                    ? "bg-[oklch(0.17_0.008_250)] border-2 border-[oklch(0.42_0.17_22)] shadow-red-glow-lg scale-105"
                    : "card-surface"
                } p-8 transition-all duration-300 hover:border-[oklch(0.42_0.17_22)] hover:shadow-red-glow group`}
              >
                {plan.featured && (
                  <div className="absolute top-0 left-0 right-0 bg-brand-red py-1.5 text-center">
                    <span className="font-oswald text-xs tracking-[0.2em] uppercase text-white font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className={plan.featured ? "mt-6" : ""}>
                  <h3 className="font-oswald text-xl uppercase tracking-wide text-[oklch(0.77_0.01_250)] mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-end gap-1 mb-6">
                    <span className="font-oswald text-5xl font-bold text-white">
                      {plan.price}
                    </span>
                    <span className="font-oswald text-sm text-[oklch(0.58_0.012_250)] mb-2">
                      /month
                    </span>
                  </div>
                  <div className="w-full h-px bg-[oklch(0.30_0.12_22/0.3)] mb-6" />
                  <ul className="flex flex-col gap-3 mb-8 flex-1">
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-sm text-[oklch(0.77_0.01_250)]"
                      >
                        <ChevronRight
                          size={16}
                          className="text-brand-red mt-0.5 shrink-0"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    data-ocid={`memberships.get_started.button.${i + 1}`}
                    onClick={() =>
                      document
                        .querySelector("#contact")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className={`w-full font-oswald text-sm tracking-[0.2em] uppercase py-3.5 transition-all duration-300 ${
                      plan.featured
                        ? "bg-brand-red text-white hover:brightness-110 shadow-red-glow"
                        : "border-2 border-brand-red text-brand-red hover:bg-brand-red hover:text-white"
                    }`}
                  >
                    GET STARTED
                  </button>
                </div>
              </div>
            </FadeSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Trainers ─────────────────────────────────────────────────────────────────
function Trainers() {
  const trainers = [
    {
      name: "Marcus Reid",
      specialty: "Strength & Powerlifting",
      img: "/assets/generated/trainer-1.dim_400x500.jpg",
    },
    {
      name: "Sofia Chen",
      specialty: "Cardio & HIIT",
      img: "/assets/generated/trainer-2.dim_400x500.jpg",
    },
    {
      name: "Derek Stone",
      specialty: "CrossFit & Functional",
      img: "/assets/generated/trainer-3.dim_400x500.jpg",
    },
  ];

  return (
    <section id="trainers" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <FadeSection>
          <SectionHeading label="Meet the Team" title="Our Trainers" />
        </FadeSection>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {trainers.map((t, i) => (
            <FadeSection key={t.name}>
              <div
                data-ocid={`trainers.item.${i + 1}`}
                className="group overflow-hidden card-surface glow-red-hover transition-all duration-300"
              >
                <div className="overflow-hidden h-72">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 border-t border-[oklch(0.30_0.12_22/0.4)]">
                  <h3 className="font-oswald text-xl font-semibold uppercase text-white">
                    {t.name}
                  </h3>
                  <p className="text-brand-red font-oswald text-sm tracking-wide uppercase">
                    {t.specialty}
                  </p>
                </div>
              </div>
            </FadeSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Gallery ──────────────────────────────────────────────────────────────────
function Gallery() {
  const images = [
    {
      src: "/assets/generated/gallery-transformation.dim_800x500.jpg",
      alt: "Body Transformation",
      span: "sm:col-span-2",
    },
    {
      src: "/assets/generated/gallery-workout.dim_800x500.jpg",
      alt: "Group Workout",
      span: "sm:col-span-2",
    },
    {
      src: "/assets/generated/gallery-1.dim_600x400.jpg",
      alt: "Pull-ups",
      span: "",
    },
    {
      src: "/assets/generated/gallery-2.dim_600x400.jpg",
      alt: "Powerlifting",
      span: "",
    },
    {
      src: "/assets/generated/gallery-3.dim_600x400.jpg",
      alt: "Kettlebell",
      span: "",
    },
  ];

  return (
    <section id="gallery" className="py-24 px-4 bg-[oklch(0.14_0.007_250)]">
      <div className="max-w-7xl mx-auto">
        <FadeSection>
          <SectionHeading label="Transformations & Moments" title="Gallery" />
        </FadeSection>
        <div className="grid sm:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <FadeSection key={img.alt} className={img.span}>
              <div
                data-ocid={`gallery.item.${i + 1}`}
                className="overflow-hidden group cursor-pointer"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-56 object-cover group-hover:scale-105 group-hover:brightness-110 transition-all duration-500"
                />
              </div>
            </FadeSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials() {
  const reviews = [
    {
      name: "Sarah T.",
      result: "Lost 30 lbs in 3 months",
      text: "Lost 30 lbs in 3 months! Iron Pulse changed my life forever. The trainers are incredibly supportive.",
    },
    {
      name: "James M.",
      result: "+25 lbs muscle mass",
      text: "Gained serious muscle mass. The trainers here are absolutely world class. Best gym I've ever trained at.",
    },
    {
      name: "Priya K.",
      result: "Complete body transformation",
      text: "The community and programs here are unmatched. Best investment I've ever made in myself.",
    },
  ];

  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <FadeSection>
          <SectionHeading label="Client Stories" title="Testimonials" />
        </FadeSection>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <FadeSection key={r.name}>
              <div
                data-ocid={`testimonials.item.${i + 1}`}
                className="card-surface p-8 glow-red-hover transition-all duration-300 relative"
              >
                <div className="font-oswald text-7xl text-brand-red leading-none mb-4 opacity-80">
                  &ldquo;
                </div>
                <div className="flex mb-3">
                  {["1", "2", "3", "4", "5"].map((star) => (
                    <Star
                      key={star}
                      size={14}
                      className="text-brand-red fill-brand-red"
                      fill="currentColor"
                    />
                  ))}
                </div>
                <p className="text-[oklch(0.77_0.01_250)] text-sm leading-relaxed mb-6 italic">
                  {r.text}
                </p>
                <div className="border-t border-[oklch(0.30_0.12_22/0.3)] pt-4">
                  <p className="font-oswald font-semibold text-brand-red uppercase tracking-wide">
                    {r.name}
                  </p>
                  <p className="text-[oklch(0.58_0.012_250)] text-xs uppercase tracking-wide">
                    {r.result}
                  </p>
                </div>
              </div>
            </FadeSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── BMI Calculator ───────────────────────────────────────────────────────────
function BMICalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);

  const getBMICategory = (value: number) => {
    if (value < 18.5) return { label: "Underweight", color: "text-blue-400" };
    if (value < 25) return { label: "Normal Weight", color: "text-green-400" };
    if (value < 30) return { label: "Overweight", color: "text-yellow-400" };
    return { label: "Obese", color: "text-brand-red" };
  };

  const calculate = () => {
    const w = Number.parseFloat(weight);
    const h = Number.parseFloat(height) / 100;
    if (w > 0 && h > 0) {
      setBmi(Math.round((w / (h * h)) * 10) / 10);
    }
  };

  const category = bmi ? getBMICategory(bmi) : null;

  return (
    <section className="py-24 px-4 bg-[oklch(0.14_0.007_250)]">
      <div className="max-w-7xl mx-auto">
        <FadeSection>
          <SectionHeading label="Check Your Health" title="BMI Calculator" />
          <div className="max-w-xl mx-auto card-surface p-8 glow-red">
            <div className="flex items-center gap-3 mb-6">
              <Calculator size={24} className="text-brand-red" />
              <p className="font-oswald text-sm tracking-widest uppercase text-[oklch(0.77_0.01_250)]">
                Calculate Your Body Mass Index
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label
                  htmlFor="bmi-weight"
                  className="font-oswald text-xs tracking-widest uppercase text-[oklch(0.58_0.012_250)] block mb-2"
                >
                  Weight (kg)
                </label>
                <input
                  id="bmi-weight"
                  data-ocid="bmi.weight.input"
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="70"
                  className="w-full bg-[oklch(0.12_0.006_250)] border border-[oklch(0.30_0.12_22/0.4)] text-white px-4 py-3 font-oswald text-base focus:outline-none focus:border-brand-red transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="bmi-height"
                  className="font-oswald text-xs tracking-widest uppercase text-[oklch(0.58_0.012_250)] block mb-2"
                >
                  Height (cm)
                </label>
                <input
                  id="bmi-height"
                  data-ocid="bmi.height.input"
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="175"
                  className="w-full bg-[oklch(0.12_0.006_250)] border border-[oklch(0.30_0.12_22/0.4)] text-white px-4 py-3 font-oswald text-base focus:outline-none focus:border-brand-red transition-colors"
                />
              </div>
            </div>
            <button
              type="button"
              data-ocid="bmi.calculate.button"
              onClick={calculate}
              className="w-full bg-brand-red font-oswald text-sm tracking-[0.2em] uppercase text-white py-4 hover:brightness-110 transition-all duration-300"
            >
              CALCULATE BMI
            </button>
            {bmi && category && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 text-center border border-[oklch(0.30_0.12_22/0.4)] p-6"
                data-ocid="bmi.result.panel"
              >
                <p className="font-oswald text-sm tracking-widest uppercase text-[oklch(0.58_0.012_250)] mb-2">
                  Your BMI
                </p>
                <p className="font-oswald text-6xl font-bold text-white mb-2">
                  {bmi}
                </p>
                <p
                  className={`font-oswald text-lg uppercase tracking-wide font-semibold ${category.color}`}
                >
                  {category.label}
                </p>
              </motion.div>
            )}
          </div>
        </FadeSection>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { mutate, isPending } = useSubmitContact();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast.error("Please fill in all fields.");
      return;
    }
    mutate(
      { name, email, message },
      {
        onSuccess: () => {
          toast.success("Message sent! We'll get back to you soon.");
          setName("");
          setEmail("");
          setMessage("");
        },
        onError: () => toast.error("Failed to send message. Please try again."),
      },
    );
  };

  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <FadeSection>
          <SectionHeading label="Get in Touch" title="Contact Us" />
        </FadeSection>
        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Info */}
          <FadeSection>
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="font-oswald text-2xl font-bold uppercase text-white mb-4">
                  Let's Talk
                </h3>
                <p className="text-[oklch(0.77_0.01_250)] text-sm leading-relaxed">
                  Ready to start your fitness journey? Reach out to us and a
                  member of our team will help you get started with the right
                  program.
                </p>
              </div>
              {[
                { icon: <Phone size={20} />, label: "+1 (555) 123-4567" },
                {
                  icon: <Mail size={20} />,
                  label: "info@ironpulsefitness.com",
                },
                {
                  icon: <MapPin size={20} />,
                  label: "123 Power Ave, New York, NY 10001",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[oklch(0.17_0.008_250)] border border-[oklch(0.30_0.12_22/0.4)] flex items-center justify-center text-brand-red shrink-0">
                    {item.icon}
                  </div>
                  <span className="text-[oklch(0.77_0.01_250)] text-sm">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </FadeSection>

          {/* Form */}
          <FadeSection>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
              data-ocid="contact.form"
            >
              <input
                data-ocid="contact.name.input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="w-full bg-[oklch(0.17_0.008_250)] border border-[oklch(0.25_0.01_250)] text-white px-5 py-4 font-oswald text-sm focus:outline-none focus:border-brand-red transition-colors placeholder:text-[oklch(0.40_0.01_250)]"
              />
              <input
                data-ocid="contact.email.input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email"
                className="w-full bg-[oklch(0.17_0.008_250)] border border-[oklch(0.25_0.01_250)] text-white px-5 py-4 font-oswald text-sm focus:outline-none focus:border-brand-red transition-colors placeholder:text-[oklch(0.40_0.01_250)]"
              />
              <textarea
                data-ocid="contact.message.textarea"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your Message"
                rows={5}
                className="w-full bg-[oklch(0.17_0.008_250)] border border-[oklch(0.25_0.01_250)] text-white px-5 py-4 font-oswald text-sm focus:outline-none focus:border-brand-red transition-colors placeholder:text-[oklch(0.40_0.01_250)] resize-none"
              />
              <button
                data-ocid="contact.submit.button"
                type="submit"
                disabled={isPending}
                className="bg-brand-red font-oswald text-sm tracking-[0.2em] uppercase text-white py-4 hover:brightness-110 disabled:opacity-60 transition-all duration-300"
              >
                {isPending ? "SENDING..." : "SEND MESSAGE"}
              </button>
            </form>
          </FadeSection>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const currentYear = new Date().getFullYear();
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-[oklch(0.10_0.005_250)] border-t border-[oklch(0.30_0.12_22/0.3)] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex flex-col leading-none mb-4">
              <span className="font-oswald text-2xl font-bold uppercase tracking-widest text-white">
                IRON PULSE
              </span>
              <span className="font-oswald text-xs tracking-[0.4em] uppercase text-brand-red">
                FITNESS
              </span>
            </div>
            <p className="text-[oklch(0.58_0.012_250)] text-sm leading-relaxed">
              Forge your strength. Transform your body. Push your limits every
              single day.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-oswald text-sm tracking-[0.2em] uppercase text-white mb-5">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2">
              {[
                { label: "Home", href: "#home" },
                { label: "Programs", href: "#programs" },
                { label: "Plans", href: "#memberships" },
                { label: "Contact", href: "#contact" },
              ].map((l) => (
                <li key={l.label}>
                  <button
                    type="button"
                    data-ocid={`footer.${l.label.toLowerCase()}.link`}
                    onClick={() => scrollTo(l.href)}
                    className="text-[oklch(0.58_0.012_250)] text-sm hover:text-brand-red transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-oswald text-sm tracking-[0.2em] uppercase text-white mb-5">
              Follow Us
            </h4>
            <div className="flex gap-3">
              <a
                data-ocid="footer.instagram.link"
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 border border-[oklch(0.30_0.12_22/0.4)] flex items-center justify-center text-[oklch(0.58_0.012_250)] hover:bg-brand-red hover:border-brand-red hover:text-white transition-all duration-300"
              >
                <Instagram size={18} />
              </a>
              <a
                data-ocid="footer.facebook.link"
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 border border-[oklch(0.30_0.12_22/0.4)] flex items-center justify-center text-[oklch(0.58_0.012_250)] hover:bg-brand-red hover:border-brand-red hover:text-white transition-all duration-300"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[oklch(0.30_0.12_22/0.2)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[oklch(0.45_0.01_250)] text-xs">
            &copy; {currentYear} Iron Pulse Fitness. All rights reserved.
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[oklch(0.45_0.01_250)] text-xs hover:text-[oklch(0.58_0.012_250)] transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster position="top-right" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <Memberships />
        <Trainers />
        <Gallery />
        <Testimonials />
        <BMICalculator />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
