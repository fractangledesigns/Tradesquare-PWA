

/**
 * @fileOverview Creates a basic storefront from a text prompt.
 *
 * - createStorefrontFromPrompt - A function that handles the storefront creation process.
 * - CreateStorefrontFromPromptInput - The input type for the createStorefrontFromPrompt function.
 * - CreateStorefrontFromPromptOutput - The return type for the createStorefrontFromPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CreateStorefrontFromPromptInputSchema = z.object({
  prompt: z
    .string()
    .describe('A text prompt describing the business for which to create a storefront.'),
});
export type CreateStorefrontFromPromptInput = z.infer<
  typeof CreateStorefrontFromPromptInputSchema
>;

const CreateStorefrontFromPromptOutputSchema = z.object({
  storeName: z.string().describe('A creative and relevant name for the store.'),
  storeSlug: z.string().describe('A URL-friendly slug based on the store name.'),
  storefrontDescription: z
    .string()
    .describe('A compelling, SEO-friendly description of the storefront created from the prompt.'),
});
export type CreateStorefrontFromPromptOutput = z.infer<
  typeof CreateStorefrontFromPromptOutputSchema
>;

export async function createStorefrontFromPrompt(
  input: CreateStorefrontFromPromptInput
): Promise<CreateStorefrontFromPromptOutput> {
  return createStorefrontFromPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'createStorefrontFromPromptPrompt',
  input: {schema: CreateStorefrontFromPromptInputSchema},
  output: {schema: CreateStorefrontFromPromptOutputSchema},
  prompt: `You are an expert in creating online storefronts. Based on the following business description, generate a creative store name, a URL-friendly slug for that name, and a compelling description for the storefront.

Business description: {{{prompt}}}`,
});

const createStorefrontFromPromptFlow = ai.defineFlow(
  {
    name: 'createStorefrontFromPromptFlow',
    inputSchema: CreateStorefrontFromPromptInputSchema,
    outputSchema: CreateStorefrontFromPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
