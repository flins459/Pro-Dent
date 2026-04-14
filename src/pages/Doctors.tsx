import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

const doctors = [
  {
    name: "Dr. Henry Courtneyo John",
    role: "Principal Dentist & Orthodontist",
    experience: "15+ Years",
    specialization: "Orthodontics, Dental Implants",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800",
    bio: "Dr. Henry is a visionary in modern dentistry with a passion for creating perfect smiles using advanced technology."
  },
  {
    name: "Dr. Sarah Ahmed",
    role: "Cosmetic Dentist",
    experience: "10+ Years",
    specialization: "Smile Design, Veneers",
    image: "https://images.unsplash.com/photo-1559839734-2b71f153678f?auto=format&fit=crop&q=80&w=800",
    bio: "Dr. Sarah specializes in aesthetic dentistry, helping patients achieve their dream smiles through personalized treatments."
  },
  {
    name: "Dr. Rajesh Gupta",
    role: "Endodontist",
    experience: "12+ Years",
    specialization: "Root Canal Specialist",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800",
    bio: "Dr. Rajesh is known for his gentle touch and expertise in pain-free root canal treatments."
  },
  {
    name: "Dr. Ananya Sen",
    role: "Pediatric Dentist",
    experience: "8+ Years",
    specialization: "Child Dental Care",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800",
    bio: "Dr. Ananya loves working with children and making their first dental visits fun and educational."
  }
];

export default function Doctors() {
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
              Meet Our <span className="text-primary">Experts</span>
            </h1>
            <p className="text-xl text-slate-600">
              Our team of highly qualified and experienced dentists is dedicated to providing you with the best possible care.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-2">
            {doctors.map((doctor, index) => (
              <motion.div
                key={doctor.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden border-none shadow-xl transition-all hover:shadow-2xl">
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="h-80 md:h-full overflow-hidden">
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <CardContent className="p-8 space-y-6">
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900">{doctor.name}</h3>
                        <p className="text-primary font-semibold">{doctor.role}</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Experience:</span>
                          <span className="font-bold text-slate-900">{doctor.experience}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Specialization:</span>
                          <span className="font-bold text-slate-900">{doctor.specialization}</span>
                        </div>
                      </div>
                      <p className="text-slate-600 italic">"{doctor.bio}"</p>
                      <Button className="w-full" asChild>
                        <Link to="/book">Book Appointment</Link>
                      </Button>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="bg-slate-50 py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-16 text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">Our Certifications</h2>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale transition-all hover:grayscale-0">
            {/* Placeholder for certification logos */}
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex h-24 w-40 items-center justify-center rounded-xl bg-white shadow-sm">
                <span className="text-xl font-bold text-slate-300">LOGO {i}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
