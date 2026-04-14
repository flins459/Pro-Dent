import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle2, Heart, Shield, Award, Target } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-secondary/30 py-20 lg:py-32">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl space-y-6"
          >
            <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 lg:text-7xl">
              About <span className="text-primary">Pro Dent</span>
            </h1>
            <p className="text-xl text-slate-600">
              Kolkata's leading dental clinic dedicated to providing advanced, pain-free, and compassionate dental care for over 15 years.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">Our Story</h2>
              <p className="text-lg leading-relaxed text-slate-600">
                Founded in 2008, PRO DENT started with a simple mission: to make quality dental care accessible and comfortable for everyone in Kolkata. What began as a small clinic has now grown into a state-of-the-art dental center, trusted by thousands of families.
              </p>
              <p className="text-lg leading-relaxed text-slate-600">
                We believe that a visit to the dentist shouldn't be something to fear. That's why we've invested in the latest pain-free technologies and created an environment that feels more like a spa than a clinic.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-4">
                <div>
                  <div className="text-4xl font-bold text-primary">15+</div>
                  <div className="text-slate-500">Years of Experience</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary">5000+</div>
                  <div className="text-slate-500">Happy Patients</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000"
                alt="Our Clinic"
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-slate-50 py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-12 shadow-xl">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Target className="h-8 w-8" />
              </div>
              <h3 className="mb-6 text-3xl font-bold text-slate-900">Our Mission</h3>
              <p className="text-lg leading-relaxed text-slate-600">
                To provide exceptional dental care using advanced technology and evidence-based practices, ensuring every patient leaves with a healthy, beautiful smile and a positive experience.
              </p>
            </div>
            <div className="rounded-3xl bg-white p-12 shadow-xl">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Heart className="h-8 w-8" />
              </div>
              <h3 className="mb-6 text-3xl font-bold text-slate-900">Our Vision</h3>
              <p className="text-lg leading-relaxed text-slate-600">
                To be the most trusted dental healthcare provider in Kolkata, recognized for our commitment to clinical excellence, patient safety, and compassionate care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-16 text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">Our Core Values</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                icon: Shield,
                title: "Integrity",
                desc: "We believe in transparent communication and ethical practices in everything we do."
              },
              {
                icon: Award,
                title: "Excellence",
                desc: "We strive for perfection in every procedure, using the best materials and techniques."
              },
              {
                icon: Heart,
                title: "Compassion",
                desc: "We treat our patients with the same care and respect we would show our own family."
              }
            ].map((value, i) => (
              <div key={i} className="space-y-6">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <value.icon className="h-10 w-10" />
                </div>
                <h4 className="text-2xl font-bold text-slate-900">{value.title}</h4>
                <p className="text-lg text-slate-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-8 text-4xl font-bold tracking-tight lg:text-5xl">Ready to experience the best dental care?</h2>
          <Button size="lg" variant="secondary" className="h-14 px-10 text-lg" asChild>
            <Link to="/book">Book Your Appointment Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
