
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
  Zap, 
  ShieldCheck, 
  FileText, 
  Award, 
  User, 
  Star,
  Package,
  ArrowRight,
  Droplets,
  Settings,
  Info
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

const sidebarMenu = [
  {
    title: 'Products',
    items: [
      { name: 'New Arrivals', icon: Zap, active: true },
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
  
  // Find product details (mock data for now based on the ID)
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
    // Add defaults for others
  };

  const product = (productData as any)[id as string] || productData['zen-x-super'];
  const mainImage = PlaceHolderImages.find(img => img.id === product.imageKey);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0 space-y-8">
            <Card className="border-none shadow-none bg-white p-4 rounded-sm">
              <div className="bg-primary/5 p-4 rounded-sm mb-6 border border-primary/10">
                <div className="flex justify-between items-center mb-1">
                   <span className="text-xs font-bold text-primary">Service Points</span>
                   <Badge variant="secondary" className="rounded-sm bg-primary text-white text-[10px] h-4">123</Badge>
                </div>
                <p className="text-[10px] text-muted-foreground">Redeem points for annual maintenance plans.</p>
              </div>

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
          <main className="flex-1 space-y-6">
            <Link href="/" className="inline-flex items-center text-primary text-sm font-bold hover:underline mb-2">
              <ChevronLeft className="w-4 h-4 mr-1" /> Catalog
            </Link>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
              {/* Product Visuals */}
              <div className="xl:col-span-7 space-y-4">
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
                         <Image src={mainImage?.imageUrl || ''} alt="thumb" fill className="object-contain" />
                       </div>
                    </Card>
                  ))}
                </div>

                {/* Seller & Reviews Placeholder */}
                <div className="grid md:grid-cols-2 gap-4 pt-8">
                   <div className="space-y-4">
                      <h4 className="font-bold text-sm text-muted-foreground uppercase tracking-wider">Manufacturer</h4>
                      <Card className="p-4 border-none shadow-none rounded-sm bg-white flex items-center gap-4">
                        <div className="w-12 h-12 bg-muted rounded-sm flex items-center justify-center">
                          <Droplets className="text-primary" />
                        </div>
                        <div>
                          <p className="font-bold text-sm">Aqua Safe Technologies</p>
                          <div className="flex text-yellow-500">
                             {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
                          </div>
                        </div>
                      </Card>
                   </div>
                   <div className="space-y-4">
                      <h4 className="font-bold text-sm text-muted-foreground uppercase tracking-wider">Latest Review</h4>
                      <Card className="p-4 border-none shadow-none rounded-sm bg-white space-y-2">
                        <div className="flex justify-between items-center">
                          <p className="text-xs font-bold">Industrial User #942</p>
                          <div className="flex text-yellow-500">
                             {[1,2,3,4,5].map(i => <Star key={i} className="w-2 h-2 fill-current" />)}
                          </div>
                        </div>
                        <p className="text-[11px] text-muted-foreground line-clamp-2 italic">"Excellent water quality, the system installation was professional and efficient."</p>
                      </Card>
                   </div>
                </div>
              </div>

              {/* Product Actions & Info */}
              <div className="xl:col-span-5 space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-primary font-bold text-xs">
                    <Droplets className="w-3 h-3" /> INDUSTRIAL SOLUTIONS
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
                    <Zap className="mr-2 w-4 h-4 fill-current" /> BUY NOW
                  </Button>
                  <Button variant="outline" className="flex-1 border-primary/20 hover:bg-primary/5 text-primary font-bold h-14 rounded-sm">
                    <ShoppingCart className="mr-2 w-4 h-4" /> ADD TO CART
                  </Button>
                </div>

                <Separator className="bg-border/50" />

                <div className="space-y-4">
                  <h4 className="font-bold text-sm uppercase tracking-wider">Product Description</h4>
                  <div className="bg-white p-6 rounded-sm space-y-4">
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

                <div className="space-y-4 pt-4">
                  <h4 className="font-bold text-sm uppercase tracking-wider">Specifications</h4>
                  <Card className="border-none shadow-none rounded-sm overflow-hidden bg-white">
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
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
