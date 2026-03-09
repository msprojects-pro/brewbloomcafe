import { motion } from 'motion/react';
import { Users, Calendar, Music, MapPin } from 'lucide-react';

export function Community() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gold uppercase tracking-[0.4em] text-sm mb-4 block"
          >
            More Than Coffee
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl mb-6"
          >
            Our Community
          </motion.h1>
          <p className="max-w-2xl mx-auto opacity-70 text-lg">
            A sanctuary for creators, thinkers, and neighbors. Our space is designed to foster connection and inspire the local Seattle community.
          </p>
        </div>

        {/* Space Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden h-[500px]"
          >
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1000&h=1000"
              alt="Indoor seating area"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-6 left-6 right-6 glass p-8 rounded-2xl">
              <div className="flex items-center gap-4 mb-2">
                <MapPin className="text-gold w-6 h-6" />
                <h3 className="text-2xl text-cream">Indoor Sanctuary</h3>
              </div>
              <p className="text-cream/70">45 comfortable seats with high-speed fiber internet and quiet zones for focused work.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden h-[500px]"
          >
            <img
              src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=1000&h=1000"
              alt="Outdoor patio area"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-6 left-6 right-6 glass p-8 rounded-2xl">
              <div className="flex items-center gap-4 mb-2">
                <Users className="text-gold w-6 h-6" />
                <h3 className="text-2xl text-cream">The Patio</h3>
              </div>
              <p className="text-cream/70">20-seat sun-drenched patio, pet-friendly and surrounded by local flora.</p>
            </div>
          </motion.div>
        </div>

        {/* Events Section */}
        <div className="bg-espresso text-cream rounded-[3rem] p-12 md:p-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
            <div>
              <span className="text-gold uppercase tracking-widest text-sm mb-4 block">Upcoming Gatherings</span>
              <h2 className="text-4xl md:text-6xl mb-8">Events at Brew & Bloom</h2>
              <p className="text-cream/70 text-lg mb-12 leading-relaxed">
                From live jazz sessions to barista workshops, we host a variety of events that celebrate local culture and the craft of coffee.
              </p>
              
              <div className="space-y-8">
                <div className="flex gap-6 items-start">
                  <div className="w-16 h-16 rounded-2xl bg-gold/20 flex flex-col items-center justify-center shrink-0">
                    <span className="text-gold font-bold">15</span>
                    <span className="text-[10px] uppercase tracking-widest">MAR</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-serif mb-1">Live Jazz Night</h4>
                    <p className="text-cream/50 text-sm">7 PM - 9 PM | Featuring The Seattle Trio</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="w-16 h-16 rounded-2xl bg-gold/20 flex flex-col items-center justify-center shrink-0">
                    <span className="text-gold font-bold">22</span>
                    <span className="text-[10px] uppercase tracking-widest">MAR</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-serif mb-1">Latte Art Workshop</h4>
                    <p className="text-cream/50 text-sm">10 AM - 12 PM | Led by Jordan Blake</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex flex-col md:row gap-6">
                <button className="btn-primary">View Full Calendar</button>
                <button className="btn-outline text-cream border-cream/30 hover:bg-cream hover:text-espresso">Host an Event</button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <img src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400&h=500" alt="Live music event" className="rounded-2xl w-full aspect-[4/5] object-cover" referrerPolicy="no-referrer" />
                <img 
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80" 
                  alt="Barista teaching a coffee workshop" 
                  className="w-full rounded-[15px] shadow-[0_4px_15px_rgba(0,0,0,0.3)] object-cover aspect-[4/3]" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-6 pt-12">
                <img src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&q=80&w=400&h=300" alt="Community gathering" className="rounded-2xl w-full aspect-[4/3] object-cover" referrerPolicy="no-referrer" />
                <img src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=400&h=500" alt="Art gallery night" className="rounded-2xl w-full aspect-[4/5] object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
