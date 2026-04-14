import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar as CalendarIcon, Clock, User, Phone, Stethoscope, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import React, { useState } from "react";

export default function BookAppointment() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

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
              Book <span className="text-primary">Appointment</span>
            </h1>
            <p className="text-xl text-slate-600">
              Take the first step towards a healthier smile. Schedule your visit with our expert team today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            {/* Form */}
            <Card className="border-none shadow-2xl">
              <CardContent className="p-8 lg:p-12">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center space-y-6 py-12"
                  >
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
                      <CheckCircle2 className="h-10 w-10" />
                    </div>
                    <h3 className="text-3xl font-bold text-slate-900">Appointment Requested!</h3>
                    <p className="text-lg text-slate-600">
                      Thank you for choosing Pro Dent. Our team will call you shortly to confirm your preferred date and time.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)} variant="outline">
                      Book Another Appointment
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                          <Input id="name" placeholder="John Doe" required className="pl-10 h-12" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                          <Input id="phone" type="tel" placeholder="+91 12345 67890" required className="pl-10 h-12" />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="date">Preferred Date</Label>
                        <div className="relative">
                          <CalendarIcon className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                          <Input id="date" type="date" required className="pl-10 h-12" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="time">Preferred Time</Label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                          <Input id="time" type="time" required className="pl-10 h-12" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="treatment">Treatment Type</Label>
                      <div className="relative">
                        <Stethoscope className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                        <select
                          id="treatment"
                          className="flex h-12 w-full rounded-md border border-input bg-background px-10 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          required
                        >
                          <option value="">Select Treatment</option>
                          <option value="general">General Checkup</option>
                          <option value="rct">Root Canal Treatment</option>
                          <option value="implants">Dental Implants</option>
                          <option value="braces">Braces & Aligners</option>
                          <option value="whitening">Teeth Whitening</option>
                          <option value="cosmetic">Cosmetic Dentistry</option>
                          <option value="emergency">Emergency Care</option>
                        </select>
                      </div>
                    </div>

                    <Button type="submit" size="lg" className="w-full h-14 text-lg">
                      Confirm Booking Request
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>

            {/* Info */}
            <div className="space-y-12">
              <div className="space-y-8">
                <h2 className="text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">Why Book With Us?</h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  We understand your time is valuable. Our streamlined booking process ensures you get the care you need when you need it.
                </p>
              </div>

              <div className="space-y-8">
                {[
                  { title: "Instant Confirmation", desc: "Our team will call you back within 30 minutes to confirm your slot." },
                  { title: "Expert Consultation", desc: "Get diagnosed by our senior specialists using 3D imaging." },
                  { title: "Zero Waiting Time", desc: "We value your time. Our appointments are strictly scheduled to avoid delays." },
                  { title: "WhatsApp Support", desc: "Get reminders and post-treatment support directly on WhatsApp." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900">{item.title}</h4>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Card className="bg-slate-900 text-white border-none p-8 rounded-3xl">
                <div className="space-y-4">
                  <h4 className="text-2xl font-bold">Need Help?</h4>
                  <p className="text-slate-400">If you're having trouble booking online, feel free to call us directly.</p>
                  <div className="text-3xl font-bold text-primary">+91 12345 67890</div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
