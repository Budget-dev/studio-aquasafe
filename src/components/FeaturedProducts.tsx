"use client"

import React from 'react';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const products = [
  {
    id: 'zen-x-super',
    name: 'ZEN-X SUPER',
    category: 'Industrial RO',
    price: '₹2,45,000',
    tag: 'Best Seller',
    imageKey: 'zen-x-super'
  },
  {
    id: 'royal-pearl',
    name: 'ROYAL PEARL',
    category: 'Commercial Purifier',
    price: '₹18,500',
    tag: 'New',
    imageKey: 'royal-pearl'
  },
  {
    id: 'proton-cloud',
    name: 'PROTON+ CLOUD',
    category: 'Smart Water System',
    price: '₹65,000',
    tag: 'Premium',
    imageKey: 'proton-cloud'
  },
  {
    id: 'magna-max',
    name: 'MAGNA MAX',
    category: 'Heavy Duty Plant',
    price: '₹4,80,000',
    tag: 'Eco-Friendly',
    imageKey: 'magna-max'
  }
];

export const FeaturedProducts = () => {
  return (
    <section id="products" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div className="space-y-4">
            <h2 className="text-secondary font-bold tracking-widest text-sm uppercase">Elite Collection</h2>
            <h3 className="text-4xl md:text-5xl font-headline font-extrabold text-foreground">
              Featured <span className="text-primary">Water Systems</span>
            </h3>
          </div>
          <Button variant="outline" className="rounded-full border-primary text-primary hover:bg-primary hover:text-white font-bold px-8">
            VIEW ALL PRODUCTS
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => {
            const img = PlaceHolderImages.find(p => p.id === product.imageKey);
            return (
              <Card key={product.id} className="group glass border-none rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl hover:shadow-primary/20">
                <CardHeader className="relative p-0 aspect-square overflow-hidden">
                  <Badge className="absolute top-4 left-4 z-10 bg-cta text-cta-foreground font-bold shadow-md">
                    {product.tag}
                  </Badge>
                  <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 space-y-2">
                    <Button size="icon" variant="secondary" className="rounded-full w-8 h-8 shadow-md">
                      <Heart className="w-4 h-4" />
                    </Button>
                    <Button size="icon" variant="secondary" className="rounded-full w-8 h-8 shadow-md">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                  <Image 
                    src={img?.imageUrl || ''}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    data-ai-hint={img?.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8">
                    <Button className="bg-white text-primary hover:bg-accent rounded-full font-bold px-6">
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      QUICK BUY
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-6 text-center space-y-1">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{product.category}</p>
                  <CardTitle className="text-xl font-headline font-bold text-foreground group-hover:text-primary transition-colors">
                    {product.name}
                  </CardTitle>
                  <p className="text-lg font-bold text-primary">{product.price}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
