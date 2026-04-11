"use client"

import React, { useState } from 'react';
import { solutionAdvisor, SolutionAdvisorOutput } from '@/ai/flows/solution-advisor-flow';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Droplets, Loader2, Sparkles, CheckCircle, Info } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export const SolutionAdvisor = () => {
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<SolutionAdvisorOutput | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    waterSource: '',
    application: '',
    specificNeeds: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.waterSource || !formData.application) {
      toast({
        title: "Missing Information",
        description: "Please provide at least water source and application.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const result = await solutionAdvisor(formData);
      setRecommendations(result);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to get AI recommendations. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="advisor" className="py-24 bg-gradient-to-b from-primary/5 to-white relative overflow-hidden">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center bg-primary/10 text-primary border border-primary/20 px-4 py-1 rounded-md text-sm font-semibold uppercase">
              <Sparkles className="w-3 h-3 mr-2" />
              AI-POWERED TOOL
            </div>
            <h2 className="text-4xl md:text-5xl font-headline font-extrabold text-foreground">
              Water <span className="text-secondary">Solution Advisor</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Not sure which system fits your needs? Let our AI analyze your requirements and recommend the perfect setup from Aqua Safe.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12">
            <Card className="lg:col-span-2 glass border-none rounded-xl p-6 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="waterSource" className="font-bold">Water Source</Label>
                  <Input 
                    id="waterSource" 
                    placeholder="e.g., Well water, Municipal tap" 
                    className="rounded-md border-primary/20 bg-white/50"
                    value={formData.waterSource}
                    onChange={(e) => setFormData({...formData, waterSource: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="application" className="font-bold">Application</Label>
                  <Input 
                    id="application" 
                    placeholder="e.g., Industrial drinking water" 
                    className="rounded-md border-primary/20 bg-white/50"
                    value={formData.application}
                    onChange={(e) => setFormData({...formData, application: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="needs" className="font-bold">Specific Needs</Label>
                  <Input 
                    id="needs" 
                    placeholder="e.g., Remove iron, High flow rate" 
                    className="rounded-md border-primary/20 bg-white/50"
                    value={formData.specificNeeds}
                    onChange={(e) => setFormData({...formData, specificNeeds: e.target.value})}
                  />
                </div>
                <Button 
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-12 rounded-md"
                >
                  {loading ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2 w-4 h-4" />}
                  GET RECOMMENDATIONS
                </Button>
              </form>
            </Card>

            <div className="lg:col-span-3 space-y-6">
              {!recommendations && !loading && (
                <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-primary/20 rounded-xl bg-white/30">
                  <div className="bg-primary/10 p-6 rounded-lg mb-6">
                    <Droplets className="w-12 h-12 text-primary opacity-50" />
                  </div>
                  <h4 className="text-xl font-bold text-foreground">Awaiting Your Input</h4>
                  <p className="text-muted-foreground">Fill in the form to receive tailored water treatment solutions for your project.</p>
                </div>
              )}

              {loading && (
                <div className="h-full flex flex-col items-center justify-center space-y-4">
                  <Loader2 className="w-12 h-12 text-primary animate-spin" />
                  <p className="font-bold text-primary">Analyzing your requirements...</p>
                </div>
              )}

              {recommendations && !loading && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                   <h4 className="text-xl font-bold flex items-center gap-2">
                     <CheckCircle className="text-secondary" /> 
                     Recommended for You
                   </h4>
                   {recommendations.recommendations.map((rec, index) => (
                     <Card key={index} className="border-l-4 border-l-secondary rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow bg-white">
                       <CardHeader className="pb-2">
                         <div className="flex justify-between items-start">
                            <CardTitle className="text-primary font-bold">{rec.productName}</CardTitle>
                            <div className="border border-secondary text-secondary px-2 py-0.5 rounded-md text-xs font-bold uppercase">Expert Pick</div>
                         </div>
                         <CardDescription className="text-sm font-medium">{rec.description}</CardDescription>
                       </CardHeader>
                       <CardContent className="space-y-3">
                         <div className="flex items-start gap-3 p-3 bg-accent/10 rounded-lg">
                            <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                            <p className="text-xs md:text-sm text-foreground leading-relaxed italic">
                              "{rec.reasoning}"
                            </p>
                         </div>
                         <Button variant="link" className="p-0 h-auto text-secondary font-bold hover:no-underline hover:text-primary transition-colors">
                           VIEW PRODUCT SPECS →
                         </Button>
                       </CardContent>
                     </Card>
                   ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};