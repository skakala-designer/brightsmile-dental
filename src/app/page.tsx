import {
  ShieldCheck,
  Sparkles,
  Crown,
  Baby,
  Scan,
  Zap,
  Check,
  Smile,
  Menu,
} from "lucide-react";

function Header() {
  return (
    <header className="w-full bg-white border-b border-border sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between px-5 py-3.5 md:px-10 md:py-4 lg:px-20 lg:py-5">
        <div className="flex items-center gap-2.5">
          <Smile className="w-6 h-6 lg:w-7 lg:h-7 text-primary" />
          <span className="font-heading text-base lg:text-xl font-semibold text-text-primary">
            <span className="sm:hidden">BrightSmile</span>
            <span className="hidden sm:inline">BrightSmile Dental</span>
          </span>
        </div>

        {/* Mobile menu icon */}
        <Menu className="w-6 h-6 text-text-primary md:hidden" />

        {/* Desktop/Tablet nav */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-8">
          <a href="#services" className="text-sm text-text-secondary font-medium hover:text-primary transition-colors">Services</a>
          <a href="#about" className="text-sm text-text-secondary font-medium hover:text-primary transition-colors">About Us</a>
          <a href="#testimonials" className="text-sm text-text-secondary font-medium hover:text-primary transition-colors hidden lg:inline">Testimonials</a>
          <a href="#contact" className="text-sm text-text-secondary font-medium hover:text-primary transition-colors">Contact</a>
          <a href="#book" className="bg-primary text-white text-sm font-semibold px-5 py-2.5 lg:px-6 lg:py-3 rounded-lg hover:bg-primary-dark transition-colors">
            <span className="lg:hidden">Book Now</span>
            <span className="hidden lg:inline">Book Appointment</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-bg-light">
      <div className="max-w-[1440px] mx-auto px-5 py-12 md:px-10 md:py-16 lg:px-20 lg:py-20 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
        <div className="flex flex-col items-center lg:items-start gap-6 flex-1">
          <span className="bg-primary-light text-primary text-xs md:text-sm font-medium px-4 py-1.5 rounded-full">
            ★ Trusted by 5,000+ patients
          </span>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-[52px] font-bold text-text-primary text-center lg:text-left leading-[1.1] tracking-tight">
            Your Smile Deserves the Best Care
          </h1>
          <p className="text-text-secondary text-base md:text-lg leading-relaxed text-center lg:text-left max-w-lg">
            Comprehensive dental care for the whole family. From routine checkups to cosmetic dentistry — experience gentle, modern care in a relaxing environment.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <a href="#book" className="bg-primary text-white text-base font-semibold px-7 py-3.5 rounded-lg hover:bg-primary-dark transition-colors text-center">
              Book Your Visit
            </a>
            <a href="#services" className="border-2 border-primary text-primary text-base font-semibold px-7 py-3.5 rounded-lg hover:bg-primary hover:text-white transition-colors text-center">
              View Services
            </a>
          </div>
        </div>
        <div className="flex-1 w-full lg:w-auto">
          <div className="w-full h-56 md:h-80 lg:h-[420px] rounded-2xl bg-primary-light overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80"
              alt="Modern dental clinic"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const services = [
  { icon: ShieldCheck, title: "Preventive Care", desc: "Regular cleanings, exams, and X-rays to keep your smile healthy and catch issues early." },
  { icon: Sparkles, title: "Cosmetic Dentistry", desc: "Teeth whitening, veneers, and bonding to give you the confident smile you deserve." },
  { icon: Crown, title: "Dental Implants", desc: "Permanent tooth replacement solutions that look, feel, and function like natural teeth." },
  { icon: Baby, title: "Pediatric Dentistry", desc: "Gentle, fun dental visits for kids of all ages in a welcoming, child-friendly environment." },
  { icon: Scan, title: "Orthodontics", desc: "Invisalign and traditional braces to straighten teeth and correct bite alignment." },
  { icon: Zap, title: "Emergency Care", desc: "Same-day appointments for dental emergencies. We're here when you need us most." },
];

function Services() {
  return (
    <section id="services" className="bg-white">
      <div className="max-w-[1440px] mx-auto px-5 py-12 md:px-10 md:py-16 lg:px-20 lg:py-20">
        <div className="text-center mb-10 lg:mb-12 max-w-xl mx-auto">
          <span className="inline-block bg-primary-light text-primary text-xs font-semibold px-4 py-1.5 rounded-full mb-3">
            Our Services
          </span>
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary leading-tight tracking-tight">
            Complete Dental Care Under One Roof
          </h2>
          <p className="text-text-secondary text-sm md:text-base leading-relaxed mt-3">
            From preventive care to advanced treatments, we offer everything you need for a healthy, beautiful smile.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
          {services.map((svc) => (
            <div key={svc.title} className="bg-bg-card border border-border rounded-xl p-5 md:p-6 lg:p-7 flex flex-row md:flex-col items-center md:items-start gap-3.5 md:gap-4 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-lg bg-primary-light flex items-center justify-center shrink-0">
                <svc.icon className="w-5 h-5 lg:w-6 lg:h-6 text-primary" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-heading text-base lg:text-lg font-semibold text-text-primary">{svc.title}</h3>
                <p className="text-text-secondary text-xs md:text-sm leading-relaxed">{svc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const features = [
  { title: "20+ Years of Experience", desc: "Our team of specialists brings decades of combined expertise." },
  { title: "State-of-the-Art Technology", desc: "Digital X-rays, 3D imaging, and laser treatments for precision care." },
  { title: "Comfort-First Approach", desc: "Sedation options and a relaxing environment for anxiety-free visits." },
];

function About() {
  return (
    <section id="about" className="bg-bg-light">
      <div className="max-w-[1440px] mx-auto px-5 py-12 md:px-10 md:py-16 lg:px-20 lg:py-20 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
        <div className="w-full lg:flex-1">
          <div className="w-full h-52 md:h-80 lg:h-[480px] rounded-2xl overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80"
              alt="Modern dental clinic interior"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="flex-1 flex flex-col gap-7">
          <div className="flex flex-col gap-3">
            <span className="inline-block bg-primary-light text-primary text-xs font-semibold px-4 py-1.5 rounded-full w-fit">
              Why Choose Us
            </span>
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary leading-tight tracking-tight">
              Modern Care You Can Trust
            </h2>
            <p className="text-text-secondary text-sm md:text-base leading-relaxed">
              We combine cutting-edge technology with compassionate care to deliver an exceptional dental experience.
            </p>
          </div>
          <div className="flex flex-col gap-4 md:gap-5">
            {features.map((f) => (
              <div key={f.title} className="flex gap-3 md:gap-4 items-start">
                <div className="w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 rounded-lg bg-primary flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-white" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-heading text-sm md:text-base font-semibold text-text-primary">{f.title}</h3>
                  <p className="text-text-secondary text-xs md:text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  { quote: "The entire team made me feel so comfortable. Best dental experience I've ever had. My kids actually look forward to their appointments!", name: "Sarah M.", role: "Patient for 3 years" },
  { quote: "I was terrified of dentists until I came here. Dr. Chen and the staff are incredibly patient and gentle. Truly life-changing care.", name: "James R.", role: "Patient for 1 year" },
  { quote: "Professional, thorough, and always on time. The online booking system is so convenient. Highly recommend to anyone looking for a new dentist.", name: "Lisa K.", role: "Patient for 5 years" },
];

function Testimonials() {
  return (
    <section id="testimonials" className="bg-white">
      <div className="max-w-[1440px] mx-auto px-5 py-12 md:px-10 md:py-16 lg:px-20 lg:py-20">
        <div className="text-center mb-8 lg:mb-12 max-w-xl mx-auto">
          <span className="inline-block bg-primary-light text-primary text-xs font-semibold px-4 py-1.5 rounded-full mb-3">
            Patient Reviews
          </span>
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary leading-tight tracking-tight">
            What Our Patients Say
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white border border-border rounded-xl p-5 md:p-6 lg:p-7 flex flex-col gap-4">
              <div className="text-star text-lg">★★★★★</div>
              <p className="text-text-body text-sm leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary-light" />
                <div>
                  <div className="font-heading text-xs md:text-sm font-semibold text-text-primary">{t.name}</div>
                  <div className="text-text-secondary text-[10px] md:text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="book" className="bg-primary">
      <div className="max-w-[1440px] mx-auto px-5 py-12 md:px-10 md:py-16 lg:px-20 lg:py-20 flex flex-col items-center gap-5 lg:gap-6 text-center">
        <h2 className="font-heading text-2xl md:text-3xl lg:text-[40px] font-bold text-white leading-tight tracking-tight max-w-2xl">
          Ready for a Brighter Smile?
        </h2>
        <p className="text-white/80 text-sm md:text-base lg:text-lg leading-relaxed max-w-xl">
          Book your appointment today and experience the difference of personalized, compassionate dental care.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <a href="#" className="bg-white text-primary text-base font-semibold px-7 py-3.5 rounded-lg hover:bg-gray-100 transition-colors text-center">
            Book Appointment
          </a>
          <a href="tel:5551234567" className="border-2 border-white text-white text-base font-semibold px-7 py-3.5 rounded-lg hover:bg-white/10 transition-colors text-center">
            Call (555) 123-4567
          </a>
        </div>
        <p className="text-white/60 text-sm">No insurance? Ask about our membership plans.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="bg-dark">
      <div className="max-w-[1440px] mx-auto px-5 py-8 md:px-10 md:py-10 lg:px-20 lg:py-12">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12 justify-between mb-8 lg:mb-10">
          <div className="max-w-xs flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Smile className="w-5 h-5 lg:w-6 lg:h-6 text-primary" />
              <span className="font-heading text-base lg:text-lg font-semibold text-white">BrightSmile Dental</span>
            </div>
            <p className="text-dark-text text-xs md:text-sm leading-relaxed">
              Providing compassionate, high-quality dental care for the whole family since 2003.
            </p>
          </div>
          <div className="flex gap-12 md:gap-8 lg:gap-16">
            <div className="flex flex-col gap-3">
              <h4 className="font-heading text-xs md:text-sm font-semibold text-white">Services</h4>
              <a href="#" className="text-dark-text text-xs hover:text-white transition-colors">Preventive Care</a>
              <a href="#" className="text-dark-text text-xs hover:text-white transition-colors">Cosmetic Dentistry</a>
              <a href="#" className="text-dark-text text-xs hover:text-white transition-colors">Dental Implants</a>
              <a href="#" className="text-dark-text text-xs hover:text-white transition-colors">Orthodontics</a>
            </div>
            <div className="hidden md:flex flex-col gap-3">
              <h4 className="font-heading text-xs md:text-sm font-semibold text-white">Company</h4>
              <a href="#" className="text-dark-text text-xs hover:text-white transition-colors">About Us</a>
              <a href="#" className="text-dark-text text-xs hover:text-white transition-colors">Our Team</a>
              <a href="#" className="text-dark-text text-xs hover:text-white transition-colors">Careers</a>
              <a href="#" className="text-dark-text text-xs hover:text-white transition-colors">Blog</a>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="font-heading text-xs md:text-sm font-semibold text-white">Contact</h4>
              <span className="text-dark-text text-xs">(555) 123-4567</span>
              <span className="text-dark-text text-xs">hello@brightsmile.com</span>
              <span className="text-dark-text text-xs hidden lg:inline">123 Dental Way, Suite 200</span>
              <span className="text-dark-text text-xs">Mon-Fri: 8am - 6pm</span>
            </div>
          </div>
        </div>
        <div className="border-t border-dark-muted pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-text-secondary text-[10px] md:text-xs">&copy; 2026 BrightSmile Dental. All rights reserved.</p>
          <div className="flex gap-4 lg:gap-6">
            <a href="#" className="text-text-secondary text-[10px] md:text-xs hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-text-secondary text-[10px] md:text-xs hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="text-text-secondary text-[10px] md:text-xs hover:text-white transition-colors hidden lg:inline">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <About />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
