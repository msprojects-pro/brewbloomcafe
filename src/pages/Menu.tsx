import { motion } from 'motion/react';
import { Coffee, Leaf, Croissant } from 'lucide-react';

const menuData = {
  coffee: [
    { name: 'Espresso', price: '$3.50', desc: 'Double shot of our signature house blend.' },
    { name: 'Cortado', price: '$4.25', desc: 'Equal parts espresso and steamed milk.' },
    { name: 'Flat White', price: '$4.75', desc: 'Micro-foam poured over a double ristretto.' },
    { name: 'Pour Over', price: '$5.50', desc: 'Single origin beans, hand-brewed to order.' },
    { name: 'Cold Brew', price: '$5.00', desc: 'Steeped for 18 hours for maximum smoothness.' },
  ],
  tea: [
    { name: 'Matcha Latte', price: '$5.75', desc: 'Ceremonial grade matcha with oat milk.' },
    { name: 'Earl Grey', price: '$4.00', desc: 'Bergamot infused black tea with citrus notes.' },
    { name: 'Hibiscus Rose', price: '$4.50', desc: 'Caffeine-free herbal blend, served hot or iced.' },
    { name: 'Chai Latte', price: '$5.25', desc: 'House-made spice blend with black tea.' },
  ],
  pastries: [
    { name: 'Butter Croissant', price: '$4.50', desc: 'Flaky, buttery, and baked fresh daily.' },
    { name: 'Almond Twice-Baked', price: '$5.50', desc: 'Filled with frangipane and topped with sliced almonds.' },
    { name: 'Pain au Chocolat', price: '$5.00', desc: 'Dark chocolate batons wrapped in golden pastry.' },
    { name: 'Seasonal Galette', price: '$6.00', desc: 'Open-faced tart with local seasonal fruits.' },
  ]
};

export function Menu() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gold uppercase tracking-[0.4em] text-sm mb-4 block"
          >
            Curated Selection
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl mb-6"
          >
            Our Menu
          </motion.h1>
          <div className="w-24 h-1 bg-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Coffee Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
                <Coffee className="text-gold w-6 h-6" />
              </div>
              <h2 className="text-3xl">Coffee</h2>
            </div>
            <div className="space-y-8">
              {menuData.coffee.map((item, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="flex justify-between items-end mb-2">
                    <h3 className="text-xl font-serif group-hover:text-gold transition-colors">{item.name}</h3>
                    <span className="text-gold font-serif">{item.price}</span>
                  </div>
                  <p className="text-sm opacity-60 leading-relaxed">{item.desc}</p>
                  <div className="h-px w-0 group-hover:w-full bg-gold/20 transition-all duration-500 mt-4" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Tea Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-10"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
                <Leaf className="text-gold w-6 h-6" />
              </div>
              <h2 className="text-3xl">Tea & Botanicals</h2>
            </div>
            <div className="space-y-8">
              {menuData.tea.map((item, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="flex justify-between items-end mb-2">
                    <h3 className="text-xl font-serif group-hover:text-gold transition-colors">{item.name}</h3>
                    <span className="text-gold font-serif">{item.price}</span>
                  </div>
                  <p className="text-sm opacity-60 leading-relaxed">{item.desc}</p>
                  <div className="h-px w-0 group-hover:w-full bg-gold/20 transition-all duration-500 mt-4" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Pastries Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="space-y-10"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
                <Croissant className="text-gold w-6 h-6" />
              </div>
              <h2 className="text-3xl">Pastries</h2>
            </div>
            <div className="space-y-8">
              {menuData.pastries.map((item, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="flex justify-between items-end mb-2">
                    <h3 className="text-xl font-serif group-hover:text-gold transition-colors">{item.name}</h3>
                    <span className="text-gold font-serif">{item.price}</span>
                  </div>
                  <p className="text-sm opacity-60 leading-relaxed">{item.desc}</p>
                  <div className="h-px w-0 group-hover:w-full bg-gold/20 transition-all duration-500 mt-4" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Menu Footer Image */}
        <div className="mt-24 rounded-3xl overflow-hidden h-[400px] relative">
          <img
            src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=1920&h=600"
            alt="Coffee beans and brewing equipment"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-espresso/40 flex items-center justify-center">
            <p className="text-cream text-2xl md:text-3xl font-serif italic text-center px-6">
              "Quality is never an accident; it is always the result of intelligent effort."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
