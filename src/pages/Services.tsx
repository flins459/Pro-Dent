import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    title: "General Dentistry",
    description: "Comprehensive dental care for the whole family, including routine checkups, cleanings, and fillings.",
    benefits: ["Preventive care", "Early detection", "Professional cleaning"],
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Root Canal Treatment",
    description: "Specialized procedure to save infected or damaged teeth, performed with advanced pain-free techniques.",
    benefits: ["Pain relief", "Saves natural tooth", "Prevents infection spread"],
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Dental Implants",
    description: "The gold standard for replacing missing teeth, providing a permanent and natural-looking solution.",
    benefits: ["Natural appearance", "Improved speech", "Long-lasting durability"],
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Braces & Aligners",
    description: "Orthodontic treatments to straighten teeth and correct bite issues for children and adults.",
    benefits: ["Perfect alignment", "Improved oral health", "Boosts confidence"],
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Teeth Whitening",
    description: "Professional in-office whitening treatments that can brighten your smile by several shades in one visit.",
    benefits: ["Instant results", "Safe procedure", "Long-lasting brightness"],
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Pediatric Dentistry",
    description: "Friendly and gentle dental care specifically designed for the unique needs of infants, children, and teens.",
    benefits: ["Child-friendly environment", "Habit counseling", "Preventive treatments"],
    image: "https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Cosmetic Dentistry",
    description: "Enhance the appearance of your smile with veneers, bonding, and full smile makeovers.",
    benefits: ["Customized solutions", "Aesthetic improvement", "Natural-looking results"],
    image: "https://images.unsplash.com/photo-1460676701067-900ca8306ee1?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Emergency Dental Care",
    description: "Immediate assistance for dental emergencies like severe pain, broken teeth, or knocked-out teeth.",
    benefits: ["Quick relief", "Priority scheduling", "Expert intervention"],
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Services() {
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
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-xl text-slate-600">
              We provide a full spectrum of dental services using the latest technology and techniques to ensure the best outcomes for our patients.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-1 items-center gap-16 lg:grid-cols-2 ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className={`space-y-8 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h2 className="text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">
                    {service.title}
                  </h2>
                  <p className="text-lg leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                  <div className="space-y-4">
                    <h4 className="text-xl font-bold text-slate-900">Key Benefits:</h4>
                    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-center gap-3 text-slate-700">
                          <CheckCircle2 className="h-5 w-5 text-primary" />
                          <span className="font-medium">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button size="lg" asChild>
                    <Link to="/book" className="flex items-center gap-2">
                      Book This Service <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section Snippet */}
      <section className="bg-slate-50 py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-16 text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">Common Questions</h2>
          <div className="mx-auto max-w-3xl space-y-6 text-left">
            {[
              { q: "How often should I visit the dentist?", a: "We recommend a routine checkup and cleaning every 6 months to maintain optimal oral health." },
              { q: "Are dental implants painful?", a: "The procedure is performed under local anesthesia, so you won't feel pain. Most patients report only minor discomfort during recovery." },
              { q: "Do you accept dental insurance?", a: "Yes, we work with most major dental insurance providers. Please contact us to verify your specific plan." }
            ].map((faq, i) => (
              <Card key={i} className="border-none shadow-md">
                <CardContent className="p-8">
                  <h4 className="mb-3 text-xl font-bold text-slate-900">{faq.q}</h4>
                  <p className="text-slate-600">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
