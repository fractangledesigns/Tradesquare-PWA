
'use server';

/**
 * @fileOverview Creates a list of products from a text or CSV string.
 *
 * - createProductsFromList - A function that handles the product list creation process.
 */

import {ai} from '@/ai/genkit';
import {
    CreateProductsFromListInput,
    CreateProductsFromListInputSchema,
    CreateProductsFromListOutput,
    CreateProductsFromListOutputSchema,
    GeneratedProduct,
} from '@/ai/schemas/product-schema';

export async function createProductsFromList(
  input: CreateProductsFromListInput
): Promise<CreateProductsFromListOutput> {
  return createProductsFromListFlow(input);
}

const productParserPrompt = ai.definePrompt({
  name: 'productParserPrompt',
  input: {schema: CreateProductsFromListInputSchema},
  output: {schema: CreateProductsFromListOutputSchema},
  prompt: `You are an expert at parsing product information and creating structured product listings.
You will be given a block of text that is either a plain list or a CSV.
Your task is to extract each product and its details (name, price, description).
For each product, generate a compelling description, infer a suitable category, and create relevant search tags.
Also provide one or two keywords for the image hint which will be used to generate an image.
Do not generate an image URL.

Product list:
{{{productList}}}
`,
});

const createProductsFromListFlow = ai.defineFlow(
  {
    name: 'createProductsFromListFlow',
    inputSchema: CreateProductsFromListInputSchema,
    outputSchema: CreateProductsFromListOutputSchema,
  },
  async (input) => {
    // Step 1: Parse the text input to get structured product data without images.
    const { output: parsedOutput } = await productParserPrompt(input);
    if (!parsedOutput || !parsedOutput.products) {
        throw new Error("Failed to parse products from the list.");
    }

    // Step 2: Iterate through the parsed products and generate a unique placeholder image URL for each.
    const productsWithImages: GeneratedProduct[] = parsedOutput.products.map((product, index) => {
        // Use a consistent seed for each product to get a unique but repeatable image
        const seed = product.name.replace(/[^a-zA-Z0-9]/g, '') + index;
        const imageUrl = `https://picsum.photos/seed/${seed}/400/400`;

        return {
            ...product,
            imageUrl: imageUrl,
        };
    });
    
    return { products: productsWithImages };
  }
);
