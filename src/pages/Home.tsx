import { motion } from 'motion/react';
import { ArrowRight, Coffee, Award, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1920&h=1080"
            alt="Atmospheric coffee shop interior"
            className="w-full h-full object-cover brightness-105 dark:brightness-75 transition-all duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-white/10 dark:bg-espresso/70 transition-all duration-500" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <span className="text-espresso dark:text-gold uppercase tracking-[0.6em] text-xs md:text-sm mb-6 block font-black">
              Seattle's Finest Roastery
            </span>
            <h1 className="text-5xl md:text-8xl text-espresso dark:text-cream font-serif mb-8 leading-tight transition-colors duration-500">
              Slow Roasted.<br />
              <span className="italic text-gold">Fast Poured.</span>
            </h1>
            <p className="text-espresso dark:text-cream/90 max-w-2xl mx-auto mb-10 text-lg md:text-xl font-bold leading-relaxed transition-colors duration-500">
              Experience the art of the perfect brew in an atmosphere designed for connection and clarity.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <Link to="/menu" className="btn-primary w-full md:w-auto shadow-lg">
                Explore Menu <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-outline w-full md:w-auto shadow-sm">
                Book a Table
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold/50"
        >
          <div className="w-px h-12 bg-gradient-to-b from-gold/50 to-transparent mx-auto" />
        </motion.div>
      </section>

      {/* Our Story Snippet */}
      <section className="py-24 bg-app-bg text-app-text transition-colors duration-500">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=800&h=1000"
                  alt="Barista crafting latte art"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold rounded-2xl p-8 hidden md:flex flex-col justify-end shadow-xl">
                <span className="text-espresso font-serif text-4xl mb-2">12+</span>
                <p className="text-espresso/70 text-sm uppercase tracking-widest font-bold">Years of Excellence</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-gold uppercase tracking-widest text-sm mb-4 block font-bold">Our Heritage</span>
              <h2 className="text-4xl md:text-5xl mb-8 leading-tight text-app-text">Crafting Moments, One Cup at a Time</h2>
              <p className="text-app-text/70 mb-8 text-lg leading-relaxed">
                Founded in 2012 by Priya Sharma, Brew & Bloom began with a simple mission: to bring the world's most exceptional beans to our Seattle neighborhood. We believe that coffee is more than just a drink—it's a ritual that connects us to the earth and to each other.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <Award className="text-gold w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg mb-1 text-app-text">Award Winning</h4>
                    <p className="text-app-text/60 text-sm">Voted Seattle's Best Roastery 2023</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <Users className="text-gold w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg mb-1 text-app-text">Community First</h4>
                    <p className="text-app-text/60 text-sm">Hosting local artists & events</p>
                  </div>
                </div>
              </div>
              <Link to="/roastery" className="btn-outline text-app-text border-app-text/30 hover:bg-app-text hover:text-app-bg">
                Learn Our Process
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Daily Special Feature */}
      <section className="py-24 bg-app-bg text-app-text relative overflow-hidden transition-colors duration-500">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/5 -skew-x-12 translate-x-1/2" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="text-gold uppercase tracking-widest text-sm mb-4 block">Seasonal Selection</span>
            <h2 className="text-4xl md:text-5xl">The Daily Special</h2>
          </div>

          <div className="max-w-5xl mx-auto glass rounded-3xl p-8 md:p-12 flex flex-col md:row items-center gap-12 glow-hover">
            <div className="w-full md:w-1/2 aspect-square rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800&h=800"
                alt="Signature Lavender Honey Latte"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="w-full md:w-1/2 space-y-6">
              <div className="inline-block px-4 py-1 bg-gold/20 text-gold rounded-full text-xs font-bold uppercase tracking-widest">
                Limited Time
              </div>
              <h3 className="text-3xl md:text-4xl">Lavender Honey Latte</h3>
              <p className="text-app-text/70 text-lg leading-relaxed transition-colors duration-500">
                Our signature lead barista Jordan Blake's creation. Infused with organic culinary lavender and locally sourced wildflower honey, topped with a sprinkle of dried petals.
              </p>
              <div className="flex items-center gap-4 text-2xl font-serif text-gold">
                <span>$6.50</span>
                <div className="h-px flex-grow bg-gold/20" />
              </div>
              <Link to="/menu" className="btn-primary">
                View All Specials
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
