import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export function Contact() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gold uppercase tracking-[0.4em] text-sm mb-4 block"
          >
            Get In Touch
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl mb-6"
          >
            Contact Us
          </motion.h1>
          <p className="max-w-2xl mx-auto opacity-70 text-lg">
            Whether you're looking to book a table, host an event, or just say hello, we'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 glass rounded-3xl space-y-4">
                <MapPin className="text-gold w-8 h-8" />
                <h3 className="text-xl font-serif">Location</h3>
                <p className="text-sm opacity-60">3417 Maplewood Street,<br />Seattle, WA 98116</p>
              </div>
              <div className="p-8 glass rounded-3xl space-y-4">
                <Phone className="text-gold w-8 h-8" />
                <h3 className="text-xl font-serif">Phone</h3>
                <p className="text-sm opacity-60">(555) 612-9845</p>
              </div>
              <div className="p-8 glass rounded-3xl space-y-4">
                <Mail className="text-gold w-8 h-8" />
                <h3 className="text-xl font-serif">Email</h3>
                <p className="text-sm opacity-60">hello@velvetgrind.co</p>
              </div>
              <div className="p-8 glass rounded-3xl space-y-4">
                <Clock className="text-gold w-8 h-8" />
                <h3 className="text-xl font-serif">Hours</h3>
                <p className="text-sm opacity-60">Mon–Fri: 6AM–8PM<br />Sat–Sun: 7AM–9PM</p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-3xl overflow-hidden h-[300px] relative shadow-xl border border-gold/20">
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000&h=600"
                alt="Map location of Seattle"
                className="w-full h-full object-cover grayscale brightness-75"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass p-4 rounded-2xl flex items-center gap-3">
                  <div className="w-4 h-4 bg-gold rounded-full animate-ping" />
                  <span className="text-cream font-bold tracking-widest text-xs uppercase">Find Us Here</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 md:p-12 glass rounded-[3rem] shadow-2xl"
          >
            <h2 className="text-3xl md:text-4xl mb-8">Send a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold opacity-50">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold opacity-50">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold opacity-50">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-gold transition-colors appearance-none">
                  <option className="bg-espresso">General Inquiry</option>
                  <option className="bg-espresso">Table Booking</option>
                  <option className="bg-espresso">Event Hosting</option>
                  <option className="bg-espresso">Wholesale Inquiry</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold opacity-50">Message</label>
                <textarea
                  rows={5}
                  placeholder="How can we help you?"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-gold transition-colors resize-none"
                ></textarea>
              </div>
              <button className="btn-primary w-full py-5 text-lg">
                Send Message <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
