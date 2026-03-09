import { motion } from 'motion/react';
import { Flame, Thermometer, Zap } from 'lucide-react';

export function Roastery() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold uppercase tracking-widest text-sm mb-4 block">Small Batch Excellence</span>
            <h1 className="text-5xl md:text-7xl mb-8 leading-tight">The Art of the Roast</h1>
            <p className="text-lg opacity-70 leading-relaxed mb-8">
              At Brew & Bloom, we don't just brew coffee; we curate it. Our on-site roastery is the heart of our operation, where science meets intuition to unlock the hidden potential of every bean.
            </p>
            <div className="flex items-center gap-6 p-6 glass rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200"
                alt="Head Roaster Diego Fernandez"
                className="w-20 h-20 rounded-full object-cover border-2 border-gold"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="font-serif text-xl">Diego Fernandez</h4>
                <p className="text-gold text-sm uppercase tracking-widest font-bold">Head Roaster</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1525193612562-0ec53b0e5d7c?auto=format&fit=crop&q=80&w=1000&h=1000"
                alt="Coffee roasting machine in action"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gold rounded-full flex items-center justify-center text-espresso font-serif text-center p-4 shadow-xl rotate-12">
              <span className="text-sm font-bold">Roasted Daily in Seattle</span>
            </div>
          </motion.div>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          <motion.div
            whileHover={{ y: -10 }}
            className="p-10 glass rounded-3xl space-y-6 glow-hover"
          >
            <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center">
              <Thermometer className="text-gold w-8 h-8" />
            </div>
            <h3 className="text-2xl">Precision Sourcing</h3>
            <p className="opacity-60 text-sm leading-relaxed">
              Diego travels annually to Ethiopia, Colombia, and Vietnam to build direct-trade relationships with farmers who share our commitment to sustainability.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="p-10 glass rounded-3xl space-y-6 glow-hover"
          >
            <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center">
              <Flame className="text-gold w-8 h-8" />
            </div>
            <h3 className="text-2xl">Profile Development</h3>
            <p className="opacity-60 text-sm leading-relaxed">
              We roast in small 5kg batches, meticulously tracking temperature curves to ensure every origin's unique flavor profile is highlighted, not hidden.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="p-10 glass rounded-3xl space-y-6 glow-hover"
          >
            <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center">
              <Zap className="text-gold w-8 h-8" />
            </div>
            <h3 className="text-2xl">Freshness Guarantee</h3>
            <p className="opacity-60 text-sm leading-relaxed">
              Coffee is a seasonal fruit. We only serve beans roasted within the last 7 days, ensuring you experience the peak of their aromatic complexity.
            </p>
          </motion.div>
        </div>

        {/* Full Width Image Section */}
        <div className="relative rounded-3xl overflow-hidden h-[600px]">
          <img
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=1920&h=800"
            alt="Close up of roasted coffee beans"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/80 to-transparent flex items-center">
            <div className="max-w-2xl px-12 space-y-6">
              <h2 className="text-4xl md:text-5xl text-cream">Experience the Roastery</h2>
              <p className="text-cream/70 text-lg">
                Join us every Saturday at 10 AM for a public cupping session. Diego leads a guided tasting of our current seasonal rotations.
              </p>
              <button className="btn-primary">Reserve a Spot</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
