'use client';

import React from 'react';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Upload, ImageIcon, Save, RefreshCw, Eye } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AdminBanner() {
  const banner = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-black uppercase tracking-tight text-foreground">Banner Settings</h1>
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mt-2">Configure the visual identity of your landing page</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Editor */}
        <div className="xl:col-span-7 space-y-6">
          <Card className="border-none shadow-sm rounded-none bg-white p-8 space-y-8">
            <div className="space-y-4">
              <h3 className="text-sm font-black uppercase tracking-widest text-primary border-l-4 border-primary pl-4">Banner Visuals</h3>
              <div className="border-2 border-dashed border-accent/20 p-12 flex flex-col items-center justify-center text-center space-y-4 hover:bg-muted/30 transition-colors cursor-pointer group">
                 <div className="w-16 h-16 bg-primary/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                   <Upload className="w-8 h-8 text-primary" />
                 </div>
                 <div>
                   <p className="text-xs font-black uppercase tracking-widest">Upload New Hero Banner</p>
                   <p className="text-[10px] font-bold text-muted-foreground uppercase mt-2">Recommended: 1920x1080px (MAX 2MB)</p>
                 </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-sm font-black uppercase tracking-widest text-primary border-l-4 border-primary pl-4">Overlay Content</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Primary Headline</Label>
                  <Input 
                    className="rounded-none border-accent/20 h-12 uppercase text-xs font-black tracking-tight" 
                    placeholder="Advanced Water Solutions..."
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Sub-text Description</Label>
                  <Textarea 
                    className="rounded-none border-accent/20 min-h-[120px] text-xs font-medium leading-relaxed" 
                    placeholder="Revolutionizing water purification with cutting-edge technology..."
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button className="flex-1 bg-primary hover:bg-primary/90 text-white font-black h-12 rounded-none shadow-lg shadow-primary/20 uppercase tracking-widest text-xs">
                <Save className="w-4 h-4 mr-2" /> SAVE CHANGES
              </Button>
              <Button variant="outline" className="flex-1 rounded-none border-accent/20 text-foreground font-black h-12 uppercase tracking-widest text-xs">
                <RefreshCw className="w-4 h-4 mr-2" /> RESET TO DEFAULT
              </Button>
            </div>
          </Card>
        </div>

        {/* Live Preview */}
        <div className="xl:col-span-5 space-y-6">
          <div className="sticky top-[124px] space-y-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <Eye className="w-4 h-4" /> Live Mobile Preview
            </h3>
            <Card className="border-[12px] border-foreground rounded-[40px] overflow-hidden bg-white aspect-[9/19] shadow-2xl relative">
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-6 bg-foreground rounded-b-2xl z-20" />
               <div className="absolute inset-0 z-0">
                  <Image src={banner?.imageUrl || ''} alt="Preview" fill className="object-cover" />
               </div>
               <div className="absolute inset-0 bg-black/40 z-10 flex flex-col justify-center px-6 text-center text-white space-y-4">
                  <h4 className="text-xl font-black uppercase tracking-tight leading-none">Advanced Water Solutions</h4>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 leading-relaxed">Leading the future of industrial filtration.</p>
                  <div className="pt-4">
                    <div className="w-full h-10 bg-primary flex items-center justify-center text-[10px] font-black uppercase tracking-widest">Get Quote</div>
                  </div>
               </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
