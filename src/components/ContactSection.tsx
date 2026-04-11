"use client"

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

export const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-secondary font-bold tracking-widest text-sm uppercase">Get In Touch</h2>
          <h3 className="text-4xl md:text-5xl font-headline font-extrabold text-foreground">
            Contact <span className="text-primary">Our Experts</span>
          </h3>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ready to start your project or need maintenance? We're here to help you 24/7.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Details */}
          <div className="space-y-6">
            <Card className="glass border-none rounded-3xl p-8 hover:shadow-xl transition-shadow">
               <div className="flex items-center gap-4 mb-8">
                  <div className="bg-primary/10 p-3 rounded-2xl">
                    <MessageSquare className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">Contact Info</h4>
                    <p className="text-xs text-muted-foreground">Always available for you</p>
                  </div>
               </div>
               <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h5 className="font-bold text-sm">Headquarters</h5>
                      <p className="text-sm text-muted-foreground">Industrial Area Phase II, New Delhi, India</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h5 className="font-bold text-sm">Phone Number</h5>
                      <p className="text-sm text-muted-foreground">+91 98765 43210</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h5 className="font-bold text-sm">Support Email</h5>
                      <p className="text-sm text-muted-foreground">help@aquapulse.com</p>
                    </div>
                  </div>
               </div>
            </Card>
            
            {/* Map Placeholder */}
            <div className="w-full h-64 bg-muted rounded-3xl relative overflow-hidden group">
               <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                  <p className="text-primary font-bold">Google Maps Placeholder</p>
               </div>
               <div className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: `url('https://picsum.photos/seed/map/600/400')` }} />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="glass border-none rounded-3xl p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-accent/20 rounded-full blur-3xl" />
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                <div className="space-y-2">
                  <Label htmlFor="name" className="font-bold">Full Name</Label>
                  <Input id="name" placeholder="John Doe" className="rounded-xl border-primary/20 h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="font-bold">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@example.com" className="rounded-xl border-primary/20 h-12" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label htmlFor="subject" className="font-bold">Subject</Label>
                  <Input id="subject" placeholder="Quote for Commercial RO Plant" className="rounded-xl border-primary/20 h-12" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label htmlFor="message" className="font-bold">Your Message</Label>
                  <Textarea id="message" placeholder="How can we help you?" className="rounded-xl border-primary/20 min-h-[150px]" />
                </div>
                <div className="md:col-span-2 pt-4">
                  <Button size="lg" className="w-full bg-cta hover:bg-cta/90 text-cta-foreground font-bold h-14 rounded-xl text-lg shadow-lg shadow-cta/20">
                    SEND MESSAGE <Send className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
