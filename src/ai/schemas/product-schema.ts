
import {z} from 'genkit';

export const CreateProductFromPromptInputSchema = z.object({
  prompt: z.string().describe('A text prompt describing the product to create.'),
});
export type CreateProductFromPromptInput = z.infer<
  typeof CreateProductFromPromptInputSchema
>;

export const CreateProductFromPromptOutputSchema = z.object({
    name: z.string().describe("The name of the product."),
    shortDescription: z.string().describe("A short, one-sentence description of the product."),
    fullDescription: z.string().describe("A full, detailed description of the product."),
    price: z.number().describe("The price of the product."),
    category: z.string().describe("The category of the product."),
    tags: z.array(z.string()).describe("A list of relevant tags for the product."),
});
export type CreateProductFromPromptOutput = z.infer<
  typeof CreateProductFromPromptOutputSchema
>;

// Schema for generating multiple products from a list
export const CreateProductsFromListInputSchema = z.object({
  productList: z.string().describe('A plain text or CSV-formatted string containing a list of products, which may include names, prices, and descriptions.'),
});
export type CreateProductsFromListInput = z.infer<typeof CreateProductsFromListInputSchema>;

export const GeneratedProductSchema = z.object({
  name: z.string().describe("The name of the product."),
  description: z.string().describe("A compelling, SEO-friendly description of the product based on the input."),
  price: z.number().describe("The price of the product. Extract it accurately from the input if available."),
  category: z.string().describe("A relevant category for the product, chosen from a list of common e-commerce categories.").optional(),
  tags: z.array(z.string()).describe("A list of 3-5 relevant search tags for the product.").optional(),
  imageUrl: z.string().describe("A data URI for the generated product image. Expected format: 'data:<mimetype>;base64,<encoded_data>'.").optional(),
  imageHint: z.string().describe("One or two keywords that describe the image, to be used for a real image search later."),
});
export type GeneratedProduct = z.infer<typeof GeneratedProductSchema>;

export const CreateProductsFromListOutputSchema = z.object({
  products: z.array(GeneratedProductSchema).describe('An array of generated product objects.'),
});
export type CreateProductsFromListOutput = z.infer<typeof CreateProductsFromListOutputSchema>;
