import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { FeaturedProducts } from '@/components/FeaturedProducts';
import { SolutionsStrip } from '@/components/SolutionsStrip';
import { StatsCounter } from '@/components/StatsCounter';
import { SolutionAdvisor } from '@/components/SolutionAdvisor';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { Badge } from '@/components/ui/badge';
import { Droplets, CheckCircle, Shield, Globe, Award } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      
      <FeaturedProducts />

      {/* Features Strip */}
      <section className="bg-white py-12 border-y border-accent/20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Droplets, title: 'Clean Mission', desc: 'Water for all' },
              { icon: Shield, title: 'Quality First', desc: 'ISO Certified' },
              { icon: Award, title: 'Top Mfr', desc: 'India Leader' },
              { icon: Globe, title: 'Cost Effective', desc: 'Global Reach' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 group">
                <div className="bg-accent/10 p-3 rounded-2xl group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">{item.title}</h4>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SolutionsStrip />
      
      <StatsCounter />

      <SolutionAdvisor />

      {/* Milestone/Trust Section */}
      <section id="profile" className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] aspect-square border-[100px] border-white rounded-full" />
        </div>
        <div className="container mx-auto px-6 text-center relative z-10 space-y-8">
           <h2 className="text-4xl md:text-6xl font-headline font-extrabold text-white leading-tight max-w-4xl mx-auto">
             A Trusted Name in <span className="text-secondary">Water Solutions</span> Worldwide.
           </h2>
           <p className="text-xl text-white/80 max-w-2xl mx-auto">
             With over 25 years of experience, we provide engineering excellence that transforms the future of water purification.
           </p>
           <div className="flex justify-center gap-4">
              <button className="bg-cta text-cta-foreground font-bold px-10 py-4 rounded-full shadow-2xl hover:bg-cta/90 transition-all text-lg">
                GET A QUOTE
              </button>
           </div>
        </div>
      </section>

      {/* Clients Section Placeholder */}
      <section id="clients" className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center space-y-8">
           <div className="space-y-4">
              <h2 className="text-secondary font-bold tracking-widest text-sm uppercase">Global Partnerships</h2>
              <h3 className="text-4xl md:text-5xl font-headline font-extrabold text-foreground">Our Clients</h3>
           </div>
           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 opacity-40">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-20 bg-muted rounded-2xl flex items-center justify-center font-bold text-muted-foreground grayscale hover:grayscale-0 transition-all cursor-not-allowed">
                  LOGO {i}
                </div>
              ))}
           </div>
           <p className="text-muted-foreground italic">Over 10,000 satisfied customers across various industries.</p>
        </div>
      </section>

      <ContactSection />
      
      <Footer />
    </main>
  );
}
