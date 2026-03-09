import { Instagram, Facebook, Twitter, Music2, MapPin, Phone, Mail, Coffee } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-espresso text-cream pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gold rounded flex items-center justify-center">
                <Coffee className="text-espresso w-5 h-5" />
              </div>
              <span className="text-xl font-serif font-bold tracking-tighter">BREW & BLOOM</span>
            </div>
            <p className="text-cream/60 text-sm leading-relaxed">
              Slow Roasted. Fast Poured. Always Smooth. Experience the art of specialty coffee in the heart of Seattle.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center hover:bg-gold hover:text-espresso transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center hover:bg-gold hover:text-espresso transition-all duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center hover:bg-gold hover:text-espresso transition-all duration-300">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center hover:bg-gold hover:text-espresso transition-all duration-300">
                <Music2 className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-gold font-serif text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-cream/60">
              <li><a href="/" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="/menu" className="hover:text-gold transition-colors">Menu</a></li>
              <li><a href="/roastery" className="hover:text-gold transition-colors">Roastery</a></li>
              <li><a href="/community" className="hover:text-gold transition-colors">Community</a></li>
              <li><a href="/contact" className="hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-serif text-lg mb-6">Visit Us</h4>
            <ul className="space-y-4 text-sm text-cream/60">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0" />
                <span>3417 Maplewood Street, Seattle, WA 98116</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <span>(555) 612-9845</span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <span>hello@velvetgrind.co</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-serif text-lg mb-6">Hours</h4>
            <ul className="space-y-4 text-sm text-cream/60">
              <li className="flex justify-between">
                <span>Mon – Fri</span>
                <span>6AM – 8PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sat – Sun</span>
                <span>7AM – 9PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:row justify-between items-center gap-4 text-xs text-cream/40 uppercase tracking-widest">
          <p>© 2024 Brew & Bloom Café. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-gold">Privacy Policy</a>
            <a href="#" className="hover:text-gold">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
