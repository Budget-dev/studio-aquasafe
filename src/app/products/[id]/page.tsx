
"use client"

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  ChevronLeft, 
  ShoppingCart, 
  ShieldCheck, 
  FileText, 
  Award, 
  Star,
  Package,
  Droplets,
  Settings,
  Info,
  Play
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

const sidebarMenu = [
  {
    title: 'Products',
    items: [
      { name: 'New Arrivals', icon: Droplets, active: true },
      { name: 'Sale', icon: Info, active: false },
      { name: 'Popular', icon: Award, active: false },
      { name: 'Best Sellers', icon: Star, active: false },
    ]
  },
  {
    title: 'Documents',
    items: [
      { name: 'About Us', icon: Info, active: false },
      { name: 'Security', icon: ShieldCheck, active: false },
      { name: 'Certificates', icon: FileText, active: false },
    ]
  },
  {
    title: 'Service',
    items: [
      { name: 'AMC Plans', icon: Settings, active: false },
      { name: 'Installation', icon: Package, active: false },
    ]
  }
];

export default function ProductDetailsPage() {
  const { id } = useParams();
  
  const productData = {
    'zen-x-super': {
      name: 'ZEN-X SUPER RO Plant',
      price: '2,09,000',
      description: 'The ZEN-X SUPER is our flagship industrial reverse osmosis plant designed for high-purity water requirements. It features advanced multi-stage filtration with smart monitoring capabilities.',
      specs: [
        { label: 'Type', value: 'Industrial RO System' },
        { label: 'Purification Capacity', value: '250 LPH to 50,000 LPH' },
        { label: 'Power Consumption', value: '2.5 kW' },
        { label: 'Membrane Type', value: 'High Rejection Thin Film' },
        { label: 'Control System', value: 'PLC with HMI Interface' },
      ],
      imageKey: 'zen-x-super'
    },
    'royal-pearl': {
      name: 'ROYAL PEARL Purifier',
      price: '2,07,000',
      description: 'Royal Pearl offers domestic excellence with industrial-grade filtration. Perfect for large residential complexes or offices looking for mineral-rich pure water.',
      specs: [
        { label: 'Type', value: 'Commercial Purifier' },
        { label: 'Stages', value: '7-Stage Advanced' },
        { label: 'Storage', value: '20 Liters' },
        { label: 'Installation', value: 'Wall Mount / Table Top' },
      ],
      imageKey: 'royal-pearl'
    },
    'proton-cloud': {
      name: 'PROTON+ CLOUD System',
      price: '2,15,000',
      description: 'The PROTON+ CLOUD is an intelligent filtration system with real-time water quality monitoring and IoT capabilities.',
      specs: [
        { label: 'Type', value: 'Smart Filtration' },
        { label: 'IoT Support', value: 'Yes' },
        { label: 'Cloud App', value: 'Available' },
        { label: 'Connectivity', value: 'Wi-Fi / Ethernet' },
      ],
      imageKey: 'proton-cloud'
    },
    'magna-max': {
      name: 'MAGNA MAX Unit',
      price: '1,88,000',
      description: 'Heavy duty commercial water treatment unit built for 24/7 continuous operation in harsh industrial environments.',
      specs: [
        { label: 'Type', value: 'Commercial RO' },
        { label: 'Durability', value: 'Heavy Duty' },
        { label: 'Operation', value: 'Automatic' },
        { label: 'Filter Life', value: 'Enhanced' },
      ],
      imageKey: 'magna-max'
    }
  };

  const product = (productData as any)[id as string] || productData['zen-x-super'];
  const mainImage = PlaceHolderImages.find(img => img.id === product.imageKey);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />
      
      <div className="container mx-auto px-4 py-8 pt-[92px] md:pt-[104px]">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0 space-y-8">
            <Card className="border-none shadow-none bg-white p-4 rounded-sm">
              {sidebarMenu.map((group, idx) => (
                <div key={idx} className="mb-6">
                  <h5 className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-3 px-2 flex justify-between items-center">
                    {group.title} <ChevronLeft className="w-3 h-3 rotate-180" />
                  </h5>
                  <ul className="space-y-1">
                    {group.items.map((item, i) => (
                      <li key={i}>
                        <button className={cn(
                          "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-sm transition-colors",
                          item.active ? "bg-primary text-white" : "text-foreground hover:bg-muted"
                        )}>
                          <item.icon className="w-4 h-4" />
                          {item.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </Card>
          </aside>

          {/* Main Content */}
          <main className="flex-1 space-y-8">
            <Link href="/" className="inline-flex items-center text-primary text-sm font-bold hover:underline mb-2">
              <ChevronLeft className="w-4 h-4 mr-1" /> Back to Catalog
            </Link>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
              {/* Product Visuals */}
              <div className="xl:col-span-7 space-y-6">
                <Card className="border-none shadow-none bg-white p-6 rounded-sm overflow-hidden flex items-center justify-center aspect-[16/10]">
                  <div className="relative w-full h-full">
                    <Image 
                      src={mainImage?.imageUrl || ''}
                      alt={product.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                </Card>
                
                {/* Thumbnails */}
                <div className="grid grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <Card key={i} className="border-none shadow-none bg-white rounded-sm aspect-square p-2 cursor-pointer hover:ring-2 ring-primary transition-all">
                       <div className="relative w-full h-full opacity-60">
                         <Image src={mainImage?.imageUrl || ''} alt="thumbnail" fill className="object-contain" />
                       </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Product Actions & Info */}
              <div className="xl:col-span-5 space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
                    <Droplets className="w-3 h-3" /> Industrial Solutions
                  </div>
                  <h1 className="text-3xl font-headline font-black text-foreground tracking-tight">
                    {product.name}
                  </h1>
                </div>

                <div className="space-y-1">
                  <p className="text-3xl font-black text-primary">₹{product.price}</p>
                  <p className="text-xs text-green-600 font-bold uppercase">Inclusive of all taxes</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold h-14 rounded-sm shadow-xl shadow-primary/20">
                    BUY NOW
                  </Button>
                  <Button variant="outline" className="flex-1 border-primary/20 hover:bg-primary/5 text-primary font-bold h-14 rounded-sm">
                    <ShoppingCart className="mr-2 w-4 h-4" /> ADD TO CART
                  </Button>
                </div>

                <Separator className="bg-border/50" />

                <div className="space-y-4">
                  <h4 className="font-bold text-sm uppercase tracking-wider">Product Description</h4>
                  <div className="bg-white p-6 rounded-sm space-y-4 shadow-sm">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {product.description}
                    </p>
                    <p className="text-sm font-bold text-foreground">
                      Designed for engineered excellence.
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      All Aqua Safe systems undergo rigorous 48-hour pressure testing and ISO certification protocols before shipment.
                    </p>
                  </div>
                </div>

                <div className="space-y-4 pt-2">
                  <h4 className="font-bold text-sm uppercase tracking-wider">Specifications</h4>
                  <Card className="border-none shadow-sm rounded-sm overflow-hidden bg-white">
                    <div className="divide-y divide-border/30">
                      {product.specs.map((spec: any, i: number) => (
                        <div key={i} className="grid grid-cols-2 p-4 text-sm">
                          <span className="text-muted-foreground font-medium">{spec.label}</span>
                          <span className="text-foreground font-bold">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>
            </div>

            {/* Product Media Section - Video and Extra Images */}
            <div className="pt-12 space-y-12">
              <div className="space-y-6">
                <h3 className="text-2xl font-headline font-black uppercase tracking-tight text-foreground border-l-4 border-primary pl-4">
                  Product Showcase
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Video Section */}
                  <Card className="relative aspect-video rounded-sm overflow-hidden bg-zinc-900 flex items-center justify-center group cursor-pointer border-none">
                    <Image 
                      src="https://picsum.photos/seed/productvideo/1200/800"
                      alt="Product Video Preview"
                      fill
                      className="object-cover opacity-50 transition-transform duration-700 group-hover:scale-105"
                      data-ai-hint="industrial factory"
                    />
                    <div className="relative z-10 w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
                      <Play className="text-white w-8 h-8 fill-current ml-1" />
                    </div>
                    <div className="absolute bottom-4 left-4 z-10">
                      <Badge className="bg-primary text-white rounded-none font-bold uppercase text-[10px]">Video Demonstration</Badge>
                    </div>
                  </Card>

                  {/* Additional Images / Technical Views */}
                  <div className="grid grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                      <Card key={i} className="relative aspect-square rounded-sm overflow-hidden border-none bg-white p-4 shadow-sm group">
                        <Image 
                          src={`https://picsum.photos/seed/view-${i}/600/600`}
                          alt={`Technical View ${i}`}
                          fill
                          className="object-contain p-4 group-hover:scale-110 transition-transform duration-500"
                          data-ai-hint="technical equipment"
                        />
                        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Card>
                    ))}
                  </div>
                </div>
              </div>

              {/* Manufacturing Details Strip */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 bg-white border-none rounded-sm shadow-sm space-y-3">
                   <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center">
                     <ShieldCheck className="text-primary w-5 h-5" />
                   </div>
                   <h5 className="font-black text-sm uppercase tracking-wider">Quality Certified</h5>
                   <p className="text-xs text-muted-foreground">Certified ISO 9001:2015 standards for industrial excellence and safety.</p>
                </Card>
                <Card className="p-6 bg-white border-none rounded-sm shadow-sm space-y-3">
                   <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center">
                     <Settings className="text-primary w-5 h-5" />
                   </div>
                   <h5 className="font-black text-sm uppercase tracking-wider">Precision Engineering</h5>
                   <p className="text-xs text-muted-foreground">Manufactured using state-of-the-art CNC machinery for zero-defect output.</p>
                </Card>
                <Card className="p-6 bg-white border-none rounded-sm shadow-sm space-y-3">
                   <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center">
                     <Package className="text-primary w-5 h-5" />
                   </div>
                   <h5 className="font-black text-sm uppercase tracking-wider">Safe Transit</h5>
                   <p className="text-xs text-muted-foreground">Premium industrial packaging ensures your system arrives in perfect condition.</p>
                </Card>
              </div>
            </div>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
