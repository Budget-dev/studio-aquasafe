'use server';
/**
 * @fileOverview An AI-powered solution advisor that recommends water treatment products or systems from Aqua Safe Water Technologies.
 *
 * - solutionAdvisor - A function that handles the water treatment solution recommendation process.
 * - SolutionAdvisorInput - The input type for the solutionAdvisor function.
 * - SolutionAdvisorOutput - The return type for the solutionAdvisor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SolutionAdvisorInputSchema = z.object({
  waterSource: z
    .string()
    .describe(
      'The source of the water, e.g., municipal tap water, well water, river water, industrial wastewater.'
    ),
  application: z
    .string()
    .describe(
      'The intended application for the treated water, e.g., residential drinking water, agricultural irrigation, industrial process water, wastewater treatment.'
    ),
  specificNeeds: z
    .string()
    .describe(
      'Specific treatment needs or desired outcomes, e.g., remove chlorine, reduce hardness, remove heavy metals, sterilize water, high flow rate.'
    ),
});
export type SolutionAdvisorInput = z.infer<typeof SolutionAdvisorInputSchema>;

const SolutionAdvisorOutputSchema = z.object({
  recommendations: z
    .array(
      z.object({
        productName: z
          .string()
          .describe('The name of the recommended Aqua Safe Water Technologies product or system.'),
        description: z
          .string()
          .describe('A brief description of the recommended product or system.'),
        reasoning: z
          .string()
          .describe(
            'The detailed reasoning explaining why this product or system is suitable based on the provided input.'
          ),
      })
    )
    .describe('A list of tailored water treatment solution recommendations.'),
});
export type SolutionAdvisorOutput = z.infer<typeof SolutionAdvisorOutputSchema>;

export async function solutionAdvisor(
  input: SolutionAdvisorInput
): Promise<SolutionAdvisorOutput> {
  return solutionAdvisorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'solutionAdvisorPrompt',
  input: {schema: SolutionAdvisorInputSchema},
  output: {schema: SolutionAdvisorOutputSchema},
  prompt: `You are an AI-powered solution advisor for Aqua Safe Water Technologies, a leading water technology brand. Your goal is to provide tailored recommendations for water treatment products or systems based on the user's specific requirements.

Consider the following information provided by the user:
Water Source: {{{waterSource}}}
Application: {{{application}}}
Specific Needs: {{{specificNeeds}}}

Based on these details, recommend the most suitable water treatment products or systems from Aqua Safe Water Technologies. Your recommendations should be practical, effective, and directly address the user's stated needs. Focus on products or solution types that Aqua Safe Water Technologies offers, such as:
- Featured products: ZEN-X SUPER, ROYAL PEARL, PROTON+ CLOUD, MAGNA MAX
- Solutions: Compact Sewage Treatment Plant, Commercial RO Plant, Compact Effluent Treatment Plant

Provide a clear product name, a brief description of what the product or system does, and detailed reasoning for why each recommendation is suitable for the user's specific water source, application, and needs.

Structure your response as a JSON object with a 'recommendations' array, where each item in the array has 'productName', 'description', and 'reasoning' fields, as described in the output schema.`,
});

const solutionAdvisorFlow = ai.defineFlow(
  {
    name: 'solutionAdvisorFlow',
    inputSchema: SolutionAdvisorInputSchema,
    outputSchema: SolutionAdvisorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('No output received from the solution advisor prompt.');
    }
    return output;
  }
);
