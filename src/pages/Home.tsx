import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { 
  ShieldCheck, 
  Users, 
  Stethoscope, 
  Clock, 
  ArrowRight, 
  Star, 
  Phone,
  CheckCircle2,
  MapPin
} from "lucide-react";
import { motion } from "motion/react";

const trustIndicators = [
  {
    icon: Users,
    title: "Experienced Dentists",
    description: "Our team consists of highly qualified specialists with years of experience."
  },
  {
    icon: Stethoscope,
    title: "Advanced Equipment",
    description: "We use the latest dental technology for precise and pain-free treatments."
  },
  {
    icon: ShieldCheck,
    title: "Sterilized Environment",
    description: "We maintain the highest standards of hygiene and sterilization protocols."
  },
  {
    icon: Clock,
    title: "Affordable Care",
    description: "Premium dental services at competitive prices with transparent billing."
  }
];

const services = [
  {
    title: "General Dentistry",
    description: "Routine checkups, cleanings, and preventive care for all ages.",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Root Canal Treatment",
    description: "Pain-free root canal procedures to save your natural teeth.",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Teeth Whitening",
    description: "Professional whitening for a brighter, more confident smile.",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Dental Implants",
    description: "Permanent and natural-looking solutions for missing teeth.",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Braces & Aligners",
    description: "Straighten your teeth with traditional braces or clear aligners.",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Pediatric Dentistry",
    description: "Specialized dental care for children in a friendly environment.",
    image: "https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=800"
  }
];

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Patient",
    content: "The best dental experience I've ever had. The staff is professional and the treatment was completely pain-free.",
    rating: 5
  },
  {
    name: "Priya Das",
    role: "Patient",
    content: "Highly recommend Pro Dent for anyone looking for quality dental care in Kolkata. Very clean and modern clinic.",
    rating: 5
  },
  {
    name: "Amit Sen",
    role: "Patient",
    content: "Got my dental implants done here. The results are amazing and the process was smooth. Thank you, doctors!",
    rating: 5
  }
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-secondary/30 py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
                <span className="mr-2">✨</span>
                Trusted by 5000+ Patients in Kolkata
              </div>
              <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 lg:text-7xl">
                Advanced Dental Care for a <span className="text-primary">Confident Smile</span>
              </h1>
              <p className="max-w-[600px] text-lg text-slate-600 lg:text-xl">
                Pain-free treatments with modern technology in Kolkata. Experience world-class dental services tailored to your needs.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="h-14 px-8 text-lg" asChild>
                  <Link to="/book">Book Appointment</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg" asChild>
                  <a href="tel:+911234567890" className="flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    Call Now
                  </a>
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200"
                  alt="Modern Dental Clinic"
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 z-20 hidden rounded-2xl bg-white p-6 shadow-xl lg:block">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white">
                    <Star className="h-6 w-6 fill-current" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-slate-900">4.9/5</div>
                    <div className="text-sm text-slate-500">Google Rating</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {trustIndicators.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-none bg-slate-50 shadow-none transition-all hover:bg-white hover:shadow-xl">
                  <CardContent className="p-8">
                    <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <item.icon className="h-7 w-7" />
                    </div>
                    <h3 className="mb-3 text-xl font-bold text-slate-900">{item.title}</h3>
                    <p className="text-slate-600">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section Snippet */}
      <section className="bg-slate-50 py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1000"
                alt="About Pro Dent"
                className="rounded-3xl shadow-xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -right-8 hidden h-48 w-48 items-center justify-center rounded-3xl bg-primary p-8 text-center text-white shadow-2xl lg:flex">
                <div>
                  <div className="text-4xl font-bold">15+</div>
                  <div className="text-sm font-medium">Years of Excellence</div>
                </div>
              </div>
            </div>
            <div className="space-y-8">
              <div className="text-sm font-bold uppercase tracking-widest text-primary">About Pro Dent</div>
              <h2 className="text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">
                Your Journey to a Perfect Smile Starts Here
              </h2>
              <p className="text-lg leading-relaxed text-slate-600">
                At PRO DENT, we combine expertise with empathy. Our clinic is designed to provide a relaxing environment while our doctors use the latest technology to ensure your treatment is as comfortable as possible.
              </p>
              <ul className="space-y-4">
                {[
                  "Personalized treatment plans",
                  "State-of-the-art diagnostic tools",
                  "Strict hygiene and safety protocols",
                  "Compassionate and friendly staff"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-slate-700">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" variant="outline" asChild>
                <Link to="/about">Learn More About Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-16 space-y-4">
            <div className="text-sm font-bold uppercase tracking-widest text-primary">Our Services</div>
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">
              Comprehensive Dental Solutions
            </h2>
            <p className="mx-auto max-w-[700px] text-lg text-slate-600">
              From routine checkups to complex cosmetic procedures, we offer a wide range of services to keep your smile healthy and beautiful.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="group overflow-hidden border-none shadow-lg transition-all hover:-translate-y-2 hover:shadow-2xl">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                  <CardContent className="p-8 text-left">
                    <h3 className="mb-3 text-2xl font-bold text-slate-900">{service.title}</h3>
                    <p className="mb-6 text-slate-600">{service.description}</p>
                    <Link to="/services" className="inline-flex items-center font-bold text-primary hover:underline">
                      Read More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="mt-16">
            <Button size="lg" asChild>
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-primary py-24 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold tracking-tight lg:text-5xl">
                Why Patients Choose Pro Dent?
              </h2>
              <p className="text-lg text-white/80">
                We are committed to providing the highest quality dental care in a comfortable and friendly environment.
              </p>
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                {[
                  { title: "Pain-free Procedures", desc: "Advanced anesthesia and gentle techniques." },
                  { title: "Latest Technology", desc: "Digital X-rays, 3D imaging, and laser dentistry." },
                  { title: "Personalized Care", desc: "Treatment plans tailored to your specific needs." },
                  { title: "Easy Appointments", desc: "Flexible scheduling and online booking system." }
                ].map((item) => (
                  <div key={item.title} className="space-y-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h4 className="text-xl font-bold">{item.title}</h4>
                    <p className="text-white/70">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=1000"
                alt="Modern Equipment"
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-16 space-y-4">
            <div className="text-sm font-bold uppercase tracking-widest text-primary">Testimonials</div>
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">
              What Our Patients Say
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {testimonials.map((t, index) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-none bg-slate-50 p-8 text-left shadow-none transition-all hover:bg-white hover:shadow-xl">
                  <CardContent className="p-0 space-y-6">
                    <div className="flex gap-1 text-yellow-400">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-current" />
                      ))}
                    </div>
                    <p className="text-lg italic text-slate-600">"{t.content}"</p>
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                        {t.name[0]}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{t.name}</div>
                        <div className="text-sm text-slate-500">{t.role}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="bg-slate-50 py-24">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-16 space-y-4">
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">
              Our Clinic Gallery
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=600"
            ].map((img, i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-2xl">
                <img
                  src={img}
                  alt={`Gallery ${i}`}
                  className="h-full w-full object-cover transition-transform hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment CTA Banner */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-[2rem] bg-slate-900 px-8 py-16 text-center text-white md:px-16 lg:py-24">
            <div className="relative z-10 mx-auto max-w-3xl space-y-8">
              <h2 className="text-4xl font-bold tracking-tight lg:text-6xl">
                Book Your Appointment Today
              </h2>
              <p className="text-xl text-slate-400">
                Get expert dental care without delay. Our team is ready to help you achieve the smile you've always wanted.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="h-14 px-10 text-lg" asChild>
                  <Link to="/book">Book Appointment Now</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-10 text-lg border-white/20 text-white hover:bg-white/10" asChild>
                  <a href="tel:+911234567890">Call Us: +91 12345 67890</a>
                </Button>
              </div>
            </div>
            {/* Background decorative elements */}
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
          </div>
        </div>
      </section>

      {/* Contact Section Snippet */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">
                Visit Our Clinic
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-slate-900">Address</div>
                    <p className="text-slate-600">123 Dental Street, Park Street Area, Kolkata, West Bengal 700016</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-slate-900">Opening Hours</div>
                    <p className="text-slate-600">Mon - Sat: 10:00 AM - 08:00 PM</p>
                    <p className="text-slate-600">Sunday: Closed</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-slate-900">Contact</div>
                    <p className="text-slate-600">+91 12345 67890</p>
                    <p className="text-slate-600">info@prodentkolkata.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[400px] overflow-hidden rounded-3xl bg-slate-200">
              {/* Placeholder for Google Map */}
              <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.567890123456!2d88.35678901234567!3d22.54567890123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02771234567890%3A0x1234567890abcdef!2sPark%20Street%2C%20Kolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1234567890123"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
