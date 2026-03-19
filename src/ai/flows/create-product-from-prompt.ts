

/**
 * @fileOverview Creates a product from a text prompt.
 *
 * - createProductFromPrompt - A function that handles the product creation process.
 */

import {ai} from '@/ai/genkit';
import {
    CreateProductFromPromptInput,
    CreateProductFromPromptInputSchema,
    CreateProductFromPromptOutput,
    CreateProductFromPromptOutputSchema
} from '@/ai/schemas/product-schema';


export async function createProductFromPrompt(
  input: CreateProductFromPromptInput
): Promise<CreateProductFromPromptOutput> {
  return createProductFromPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'createProductFromPromptPrompt',
  input: {schema: CreateProductFromPromptInputSchema},
  output: {schema: CreateProductFromPromptOutputSchema},
  prompt: `You are an expert in creating product listings. Based on the following description, extract the product information.

Product description: {{{prompt}}}`,
});

const createProductFromPromptFlow = ai.defineFlow(
  {
    name: 'createProductFromPromptFlow',
    inputSchema: CreateProductFromPromptInputSchema,
    outputSchema: CreateProductFromPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
