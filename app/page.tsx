import Navbar from "./components/Navbar";
import ContactForm from "./components/ContactForm";

// ─── Shared primitives ───────────────────────────────────────────────────────

function GoldDivider() {
  return (
    <div className="flex items-center gap-4 justify-center mb-6">
      <div className="h-px w-12 bg-[#C9A84C]" />
      <div className="w-2 h-2 bg-[#C9A84C] rotate-45" />
      <div className="h-px w-12 bg-[#C9A84C]" />
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[#C9A84C] text-xs font-bold tracking-[0.3em] uppercase mb-4 text-center">
      {children}
    </p>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-center leading-tight">
      {children}
    </h2>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a0a]">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0a0a0a] to-[#1a1408]" />
        {/* Decorative lines */}
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#C9A84C]/10 to-transparent" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#C9A84C]/5 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <p className="text-[#C9A84C] text-xs font-bold tracking-[0.4em] uppercase mb-8">
          Elite Personal Training
        </p>

        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold text-white leading-none tracking-tight mb-8">
          FORGE YOUR
          <br />
          <span className="text-[#C9A84C]">BEST SELF</span>
        </h1>

        <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
          Elite training, precision nutrition, and relentless accountability.
          We don&apos;t just change bodies — we transform lives.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="bg-[#C9A84C] hover:bg-[#E8C96A] text-black font-semibold tracking-widest uppercase px-10 py-4 rounded-sm transition-all duration-200 text-sm"
          >
            Book Now — It&apos;s Free
          </a>
          <a
            href="#services"
            className="border border-white/20 hover:border-[#C9A84C] text-white hover:text-[#C9A84C] font-semibold tracking-widest uppercase px-10 py-4 rounded-sm transition-all duration-200 text-sm"
          >
            View Services
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto border-t border-white/10 pt-12">
          {[
            { value: "500+", label: "Clients Transformed" },
            { value: "10+", label: "Years Experience" },
            { value: "98%", label: "Success Rate" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-[#C9A84C]">{stat.value}</div>
              <div className="text-gray-500 text-xs mt-1 tracking-wide uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-px h-12 bg-gradient-to-b from-[#C9A84C] to-transparent" />
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────

function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Photo placeholder */}
          <div className="relative">
            <div className="aspect-[3/4] max-w-md mx-auto lg:mx-0 bg-[#1a1a1a] border border-white/10 rounded-sm overflow-hidden flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-24 h-24 rounded-full bg-[#C9A84C]/10 border-2 border-[#C9A84C]/30 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-12 h-12 text-[#C9A84C]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <p className="text-gray-600 text-sm">Trainer Photo</p>
              </div>
            </div>
            {/* Gold accent border */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-r-2 border-b-2 border-[#C9A84C]/40 rounded-sm" />
            <div className="absolute -top-4 -left-4 w-32 h-32 border-l-2 border-t-2 border-[#C9A84C]/40 rounded-sm" />
          </div>

          {/* Bio */}
          <div>
            <SectionLabel>About Your Coach</SectionLabel>
            <GoldDivider />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Meet <span className="text-[#C9A84C]">Alex Morgan</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              With over a decade of experience in elite fitness coaching, Alex has helped
              hundreds of clients achieve what they once thought impossible. A certified
              NSCA Strength & Conditioning Specialist and precision nutrition coach, Alex
              brings a science-backed, results-driven approach to every session.
            </p>
            <p className="text-gray-400 leading-relaxed mb-10">
              Whether you&apos;re stepping into a gym for the first time or preparing for
              a competitive stage, Alex&apos;s personalized methodology adapts to your
              unique physiology, lifestyle, and goals.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-10">
              {[
                { label: "NSCA Certified", icon: "🏆" },
                { label: "Precision Nutrition", icon: "🥗" },
                { label: "Strength Coach", icon: "💪" },
                { label: "Online Coaching", icon: "📱" },
              ].map((cert) => (
                <div key={cert.label} className="flex items-center gap-3">
                  <span className="text-lg">{cert.icon}</span>
                  <span className="text-gray-300 text-sm font-medium">{cert.label}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-block bg-transparent border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-black font-semibold tracking-widest uppercase px-8 py-3 rounded-sm transition-all duration-200 text-sm"
            >
              Work With Alex
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Services ─────────────────────────────────────────────────────────────────

const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Personal Training",
    description:
      "One-on-one sessions designed around your body, schedule, and goals. Maximum focus, maximum results.",
    features: ["Custom workout plans", "Form & technique coaching", "Progress tracking", "Flexible scheduling"],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "Group Classes",
    description:
      "High-energy small-group sessions that combine community motivation with expert instruction.",
    features: ["Max 8 people per class", "HIIT & strength formats", "Community accountability", "Morning & evening slots"],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
    title: "Nutrition Coaching",
    description:
      "Precision nutrition plans built around real food, your lifestyle, and sustainable habits — no crash diets.",
    features: ["Macro & calorie planning", "Meal prep guidance", "Supplement protocols", "Weekly check-ins"],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: "Online Coaching",
    description:
      "World-class coaching anywhere in the world. Train on your schedule with full remote support.",
    features: ["Video form reviews", "App-based programming", "Direct message access", "Monthly strategy calls"],
  },
];

function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionLabel>What We Offer</SectionLabel>
          <GoldDivider />
          <SectionHeading>
            Services Built for{" "}
            <span className="text-[#C9A84C]">Champions</span>
          </SectionHeading>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-relaxed">
            Every service is designed with one goal: to get you the best results of your life,
            faster than you thought possible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className="group bg-[#111] border border-white/8 hover:border-[#C9A84C]/40 rounded-sm p-8 transition-all duration-300 hover:bg-[#131208]"
            >
              <div className="text-[#C9A84C] mb-6">{service.icon}</div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-gray-400">
                    <div className="w-1.5 h-1.5 bg-[#C9A84C] rounded-full flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Transformations ──────────────────────────────────────────────────────────

const transformations = [
  { name: "Marcus J.", result: "Lost 45 lbs in 16 weeks", duration: "16 weeks" },
  { name: "Sarah K.", result: "Gained 12 lbs of muscle", duration: "6 months" },
  { name: "David R.", result: "Dropped from 28% to 12% body fat", duration: "20 weeks" },
];

function Transformations() {
  return (
    <section id="transformations" className="py-24 lg:py-32 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionLabel>Real Results</SectionLabel>
          <GoldDivider />
          <SectionHeading>
            Client <span className="text-[#C9A84C]">Transformations</span>
          </SectionHeading>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-relaxed">
            These aren&apos;t stock photos. These are real people who committed to the process
            and changed their lives forever.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {transformations.map((t, i) => (
            <div key={i} className="group">
              {/* Before / After photos */}
              <div className="grid grid-cols-2 gap-1 mb-4 rounded-sm overflow-hidden">
                {["Before", "After"].map((label) => (
                  <div
                    key={label}
                    className="relative aspect-[3/4] bg-[#1a1a1a] border border-white/8 flex items-center justify-center"
                  >
                    <div className="text-center">
                      <svg className="w-10 h-10 text-[#C9A84C]/20 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="text-gray-600 text-xs tracking-widest uppercase">{label}</span>
                    </div>
                    <div
                      className={`absolute top-2 left-2 text-[10px] font-bold tracking-widest uppercase px-2 py-1 rounded-sm ${
                        label === "After"
                          ? "bg-[#C9A84C] text-black"
                          : "bg-white/10 text-gray-400"
                      }`}
                    >
                      {label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-white font-bold">{t.name}</h3>
                  <span className="text-[#C9A84C] text-xs font-semibold tracking-wider uppercase">{t.duration}</span>
                </div>
                <p className="text-gray-400 text-sm">{t.result}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-block bg-[#C9A84C] hover:bg-[#E8C96A] text-black font-semibold tracking-widest uppercase px-10 py-4 rounded-sm transition-colors duration-200 text-sm"
          >
            Start Your Transformation
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

const testimonials = [
  {
    name: "Jennifer Walsh",
    role: "Lost 38 lbs · 5 months",
    quote:
      "I'd tried everything before Alex. The difference is the level of accountability and the science behind every decision. I finally have a body I'm proud of — and the knowledge to maintain it.",
    rating: 5,
  },
  {
    name: "Carlos Mendes",
    role: "Gained 18 lbs muscle · 8 months",
    quote:
      "As someone who had never touched a weight in my life, I was intimidated. Alex made the gym feel like home within two weeks. Now I'm coaching my friends on form. Unreal transformation.",
    rating: 5,
  },
  {
    name: "Natalie Torres",
    role: "Half marathon runner · Online client",
    quote:
      "The online coaching is exactly what I needed. Alex responds to every message, reviews my form videos within hours, and the programming is thoughtful and progressive. Worth every dollar.",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-[#C9A84C]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionLabel>Client Stories</SectionLabel>
          <GoldDivider />
          <SectionHeading>
            What Our <span className="text-[#C9A84C]">Clients Say</span>
          </SectionHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-[#111] border border-white/8 rounded-sm p-8 flex flex-col"
            >
              <Stars count={t.rating} />
              <blockquote className="mt-6 text-gray-300 text-sm leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="mt-8 pt-6 border-t border-white/8 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/30 flex items-center justify-center text-[#C9A84C] font-bold text-lg flex-shrink-0">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-[#C9A84C] text-xs mt-0.5">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ──────────────────────────────────────────────────────────────────

const plans = [
  {
    name: "Basic",
    price: "$149",
    period: "/month",
    description: "Perfect for beginners starting their fitness journey.",
    features: [
      "2 sessions per week",
      "Basic nutrition guide",
      "Monthly progress check-in",
      "Access to group classes",
      "Email support",
    ],
    excluded: ["Customized meal plan", "Priority scheduling", "Video analysis"],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$299",
    period: "/month",
    description: "The most popular plan for serious transformations.",
    features: [
      "4 sessions per week",
      "Customized meal plan",
      "Weekly progress check-in",
      "Unlimited group classes",
      "Priority scheduling",
      "WhatsApp direct access",
    ],
    excluded: ["Video analysis"],
    cta: "Most Popular",
    highlighted: true,
  },
  {
    name: "Elite",
    price: "$499",
    period: "/month",
    description: "The ultimate experience for those who want it all.",
    features: [
      "Unlimited sessions",
      "Advanced nutrition & supplementation",
      "Daily check-ins",
      "Unlimited group classes",
      "Priority scheduling",
      "WhatsApp direct access",
      "Video form analysis",
      "Body composition scans",
    ],
    excluded: [],
    cta: "Go Elite",
    highlighted: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="py-24 lg:py-32 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionLabel>Investment</SectionLabel>
          <GoldDivider />
          <SectionHeading>
            Choose Your <span className="text-[#C9A84C]">Plan</span>
          </SectionHeading>
          <p className="text-gray-400 mt-6 max-w-xl mx-auto leading-relaxed">
            No contracts. No hidden fees. Cancel anytime. All plans include a free
            30-minute consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-sm flex flex-col ${
                plan.highlighted
                  ? "bg-[#131208] border-2 border-[#C9A84C]"
                  : "bg-[#111] border border-white/8"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#C9A84C] text-black text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-sm">
                  Most Popular
                </div>
              )}

              <div className="p-8 flex-1 flex flex-col">
                <div className="mb-6">
                  <h3 className={`text-lg font-bold tracking-widest uppercase mb-2 ${plan.highlighted ? "text-[#C9A84C]" : "text-gray-400"}`}>
                    {plan.name}
                  </h3>
                  <div className="flex items-end gap-1 mb-2">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-gray-500 mb-1">{plan.period}</span>
                  </div>
                  <p className="text-gray-400 text-sm">{plan.description}</p>
                </div>

                <div className="flex-1 space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <div key={f} className="flex items-center gap-3 text-sm text-gray-300">
                      <svg className="w-4 h-4 text-[#C9A84C] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </div>
                  ))}
                  {plan.excluded.map((f) => (
                    <div key={f} className="flex items-center gap-3 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-gray-700 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      {f}
                    </div>
                  ))}
                </div>

                <a
                  href="#contact"
                  className={`block text-center font-semibold tracking-widest uppercase py-3 rounded-sm transition-colors duration-200 text-sm ${
                    plan.highlighted
                      ? "bg-[#C9A84C] hover:bg-[#E8C96A] text-black"
                      : "border border-white/20 hover:border-[#C9A84C] text-white hover:text-[#C9A84C]"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────

function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left column */}
          <div>
            <SectionLabel>Get In Touch</SectionLabel>
            <GoldDivider />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Ready to Start Your{" "}
              <span className="text-[#C9A84C]">Journey?</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-10">
              Book a free 30-minute consultation. No pressure, no commitment — just a
              conversation about your goals and how we can help you crush them.
            </p>

            <div className="space-y-6">
              {[
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  ),
                  label: "Phone",
                  value: "+1 (555) 000-0000",
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ),
                  label: "Email",
                  value: "alex@apextraining.com",
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                  label: "Location",
                  value: "123 Fitness Ave, New York, NY 10001",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#C9A84C]/10 border border-[#C9A84C]/20 rounded-sm flex items-center justify-center text-[#C9A84C] flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 tracking-widest uppercase mb-1">{item.label}</div>
                    <div className="text-gray-300 text-sm">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-[#111] border border-white/8 rounded-sm p-8 lg:p-10">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

const socialLinks = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    label: "Twitter / X",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
];

function Footer() {
  return (
    <footer className="bg-black border-t border-white/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#C9A84C] rounded-sm flex items-center justify-center font-bold text-black text-xl">
                A
              </div>
              <span className="text-white font-bold text-2xl tracking-[0.2em] uppercase">APEX</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Elite personal training, precision nutrition, and transformative coaching
              to help you become the best version of yourself.
            </p>
            <div className="flex gap-4 mt-6">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 bg-[#1a1a1a] border border-white/10 hover:border-[#C9A84C]/60 hover:text-[#C9A84C] text-gray-500 rounded-sm flex items-center justify-center transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-widest uppercase mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {["About", "Services", "Transformations", "Testimonials", "Pricing", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-500 hover:text-[#C9A84C] text-sm transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-widest uppercase mb-5">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li>+1 (555) 000-0000</li>
              <li>alex@apextraining.com</li>
              <li className="leading-relaxed">123 Fitness Ave<br />New York, NY 10001</li>
            </ul>
            <div className="mt-6">
              <p className="text-xs text-gray-600 mb-2 uppercase tracking-widest">Hours</p>
              <p className="text-sm text-gray-500">Mon–Fri: 6am – 9pm</p>
              <p className="text-sm text-gray-500">Sat–Sun: 8am – 5pm</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <p>&copy; {new Date().getFullYear()} APEX Elite Training. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#C9A84C] transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-[#C9A84C] transition-colors duration-200">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Transformations />
        <Testimonials />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
