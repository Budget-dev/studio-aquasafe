import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Logos3 } from '@/components/blocks/logos3';
import { FeaturedProducts } from '@/components/FeaturedProducts';
import { SolutionsStrip } from '@/components/SolutionsStrip';
import { StatsCounter } from '@/components/StatsCounter';
import { SolutionAdvisor } from '@/components/SolutionAdvisor';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { Droplets, Shield, Globe, Award } from 'lucide-react';

const clientLogos = {
  heading: "Trusted by Global Water Leaders",
  logos: [
    {
      id: "logo-1",
      description: "HYDRO PURE SOLUTIONS",
      image: "https://www.shadcnblocks.com/images/block/logos/tailwind.svg", // Eco Water Systems logo style as requested
    },
    {
      id: "logo-2",
      description: "OCEANIC FLOW TECH",
      image: "https://www.shadcnblocks.com/images/block/logos/figma.svg",
    },
    {
      id: "logo-3",
      description: "AQUA SYSTEMS GLOBAL",
      image: "https://www.shadcnblocks.com/images/block/logos/nextjs.svg",
    },
    {
      id: "logo-4",
      description: "BLUE WAVE INDUSTRIAL",
      image: "https://www.shadcnblocks.com/images/block/logos/supabase.svg",
    },
    {
      id: "logo-5",
      description: "CRYSTAL TECH PURITY",
      image: "https://www.shadcnblocks.com/images/block/logos/tailwind.svg", // Eco Water Systems logo style as requested
    },
    {
      id: "logo-6",
      description: "ECO WATER SYSTEMS",
      image: "https://www.shadcnblocks.com/images/block/logos/tailwind.svg",
    },
  ],
};

export default function Home() {
  return (
    <main className="min-h-screen pt-[72px] md:pt-[84px]">
      <Header />
      <section id="home">
        <Hero />
      </section>
      
      <section id="clients">
        <Logos3 {...clientLogos} />
      </section>

      {/* Features Strip */}
      <section className="bg-white py-12 border-b border-accent/20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Droplets, title: 'clean mission', desc: 'water for all' },
              { icon: Shield, title: 'quality first', desc: 'iso certified' },
              { icon: Award, title: 'top mfr', desc: 'india leader' },
              { icon: Globe, title: 'cost effective', desc: 'global reach' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 group">
                <div className="bg-primary/5 p-3 rounded-none group-hover:bg-primary/10 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-tight">{item.title}</h4>
                  <p className="text-[10px] text-muted-foreground uppercase">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="products">
        <FeaturedProducts />
      </section>

      <section id="solutions">
        <SolutionsStrip />
      </section>
      
      <StatsCounter />

      <section id="advisor">
        <SolutionAdvisor />
      </section>

      {/* Milestone/Trust Section */}
      <section id="profile" className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] aspect-square border-[100px] border-white" />
        </div>
        <div className="container mx-auto px-6 text-center relative z-10 space-y-8">
           <h2 className="text-4xl md:text-6xl font-headline font-extrabold text-white leading-tight max-w-4xl mx-auto">
             A Trusted Name in <span className="text-secondary">Water Solutions</span> Worldwide.
           </h2>
           <p className="text-xl text-white/80 max-w-2xl mx-auto">
             With over 25 years of experience, we provide engineering excellence that transforms the future of water purification.
           </p>
           <div className="flex justify-center gap-4">
              <button className="bg-cta text-cta-foreground font-bold px-10 py-4 rounded-none shadow-2xl hover:bg-cta/90 transition-all text-lg uppercase">
                GET A QUOTE
              </button>
           </div>
        </div>
      </section>

      <section id="contact">
        <ContactSection />
      </section>
      
      <Footer />
    </main>
  );
}
