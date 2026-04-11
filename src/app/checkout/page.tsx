'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ChevronLeft, ShieldCheck, Truck, CreditCard, Lock } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function CheckoutPage() {
  const product = PlaceHolderImages.find((img) => img.id === 'zen-x-super');

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />
      <main className="container mx-auto px-4 py-8 pt-[104px] md:pt-[124px] max-w-6xl">
        <Link
          href="/"
          className="inline-flex items-center text-primary text-xs font-bold uppercase tracking-widest hover:underline mb-8"
        >
          <ChevronLeft className="w-4 h-4 mr-1" /> Back to Catalog
        </Link>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-7 space-y-6">
            <Card className="border-none shadow-sm rounded-none p-8 bg-white space-y-8">
              <div className="space-y-4">
                <h2 className="text-xl font-headline font-black uppercase tracking-tight flex items-center gap-2">
                  <Truck className="w-5 h-5 text-primary" /> 1. Shipping Information
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">First Name</Label>
                    <Input className="rounded-none border-accent/20 focus:ring-primary" placeholder="Enter first name" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Last Name</Label>
                    <Input className="rounded-none border-accent/20 focus:ring-primary" placeholder="Enter last name" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Delivery Address</Label>
                  <Input className="rounded-none border-accent/20 focus:ring-primary" placeholder="Street address" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">City</Label>
                    <Input className="rounded-none border-accent/20 focus:ring-primary" placeholder="City" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Pin Code</Label>
                    <Input className="rounded-none border-accent/20 focus:ring-primary" placeholder="000000" />
                  </div>
                </div>
              </div>

              <Separator className="bg-border/30" />

              <div className="space-y-4">
                <h2 className="text-xl font-headline font-black uppercase tracking-tight flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-primary" /> 2. Payment Method
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button className="flex items-center justify-between p-4 border-2 border-primary bg-primary/5 text-left transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full border-4 border-primary" />
                      <span className="font-bold text-xs uppercase tracking-widest">Net Banking / UPI</span>
                    </div>
                  </button>
                  <button className="flex items-center justify-between p-4 border border-accent/20 text-left hover:bg-muted transition-all opacity-50 cursor-not-allowed">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full border border-accent/20" />
                      <span className="font-bold text-xs uppercase tracking-widest">Credit Card</span>
                    </div>
                  </button>
                </div>
              </div>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="border-none shadow-sm rounded-none p-8 bg-white sticky top-[124px]">
              <h3 className="text-lg font-headline font-black uppercase tracking-tight mb-6">Order Summary</h3>
              
              <div className="flex gap-4 items-center mb-6">
                <div className="relative w-20 h-20 bg-muted border border-accent/10 shrink-0">
                  <Image src={product?.imageUrl || ''} alt="Product" fill className="object-contain p-2" />
                </div>
                <div className="flex-1">
                  <h4 className="font-black text-xs uppercase tracking-tight text-foreground">{product?.description}</h4>
                  <p className="text-[10px] font-bold text-primary mt-1 uppercase tracking-widest">Industrial Grade</p>
                </div>
                <div className="font-black text-xs">₹2,09,000</div>
              </div>

              <Separator className="bg-border/30 mb-6" />

              <div className="space-y-4">
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₹2,09,000</span>
                </div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <span>Shipping</span>
                  <span className="text-green-600">FREE</span>
                </div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <span>Tax (GST 18%)</span>
                  <span>₹37,620</span>
                </div>
                
                <Separator className="bg-border/30" />
                
                <div className="flex justify-between text-xl font-black uppercase tracking-tight text-foreground">
                  <span>Total</span>
                  <span className="text-primary">₹2,46,620</span>
                </div>
              </div>

              <Button className="w-full bg-primary hover:bg-primary/90 text-white font-black h-14 rounded-none shadow-xl shadow-primary/20 uppercase tracking-[0.2em] text-xs mt-8">
                COMPLETE PURCHASE
              </Button>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="flex flex-col items-center text-center space-y-2">
                  <ShieldCheck className="w-5 h-5 text-green-600" />
                  <span className="text-[8px] font-bold uppercase tracking-widest leading-tight">ISO Certified Manufacturing</span>
                </div>
                <div className="flex flex-col items-center text-center space-y-2">
                  <Lock className="w-5 h-5 text-primary" />
                  <span className="text-[8px] font-bold uppercase tracking-widest leading-tight">Secure 256-bit Encryption</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
