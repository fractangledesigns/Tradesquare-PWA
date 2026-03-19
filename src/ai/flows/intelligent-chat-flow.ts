
'use server';

/**
 * @fileOverview An intelligent chat agent for the Tradesquare app.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Define tools for the AI to use

const findDealsTool = ai.defineTool(
    {
        name: 'findDeals',
        description: 'Find the best deals on products across Tradesquare.',
        inputSchema: z.object({ query: z.string().describe("A search query for products, like 'handmade mugs' or 'summer dresses'.") }),
        outputSchema: z.array(z.object({ name: z.string(), price: z.number(), business: z.string() })),
    },
    async ({ query }) => {
        console.log(`[findDeals] Searching for: ${query}`);
        // In a real app, this would search a product database.
        return [
            { name: 'Handcrafted Ceramic Mug', price: 20, business: 'ClayWorks' },
            { name: 'Organic Cotton T-Shirt', price: 25, business: 'EcoThreads' },
        ];
    }
);

const checkStockTool = ai.defineTool(
    {
        name: 'checkStock',
        description: 'Check if a product is in stock at a specific store.',
        inputSchema: z.object({ productName: z.string(), businessName: z.string() }),
        outputSchema: z.object({ inStock: z.boolean(), stockLevel: z.number().optional() }),
    },
    async ({ productName, businessName }) => {
        console.log(`[checkStock] Checking for '${productName}' at '${businessName}'`);
        // In a real app, this would query the store's inventory.
        const mockStock = Math.random() > 0.3;
        return {
            inStock: mockStock,
            stockLevel: mockStock ? Math.floor(Math.random() * 100) : 0,
        };
    }
);


const editProductImageTool = ai.defineTool(
  {
    name: 'editProductImage',
    description: 'Edit or refine a product image based on a description.',
    inputSchema: z.object({ 
        imageUrl: z.string().describe("The data URI of the image to edit. Format: 'data:<mimetype>;base64,<encoded_data>'."), 
        prompt: z.string().describe("The user's instructions for how to edit the image.") 
    }),
    outputSchema: z.object({ newImageUrl: z.string() }),
  },
  async ({ imageUrl, prompt }) => {
    console.log(`[editProductImage] Editing image with prompt: ${prompt}`);
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        { media: { url: imageUrl } },
        { text: prompt },
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });
    return { newImageUrl: media.url };
  }
);

const addOrUpdateProductTool = ai.defineTool(
    {
        name: 'addOrUpdateProduct',
        description: 'Adds or updates one or more products for a given store. Use this when the user provides a list of items, a menu, or pricing information to be added to their store.',
        inputSchema: z.object({
            businessName: z.string().describe("The name of the store to add the products to, e.g., 'Cakelyn'."),
            products: z.array(z.object({
                name: z.string(),
                price: z.number(),
                description: z.string().optional(),
                category: z.string().optional(),
            })),
        }),
        outputSchema: z.object({ success: z.boolean(), productsAdded: z.number() }),
    },
    async ({ businessName, products }) => {
        console.log(`[addOrUpdateProduct] Adding ${products.length} products to ${businessName}:`);
        console.log(JSON.stringify(products, null, 2));
        // In a real app, this would interact with a database service (e.g., Firestore)
        // to actually add these products. For now, we'll just confirm it was called.
        return {
            success: true,
            productsAdded: products.length,
        };
    }
);


// Define the main chat flow schema
const IntelligentChatInputSchema = z.object({
  message: z.string(),
  imageUrl: z.string().optional().describe("A data URI of an image uploaded by the user. Format: 'data:<mimetype>;base64,<encoded_data>'."),
  // In a real app, you'd pass conversation history for context.
  // history: z.array(z.object({ role: z.enum(['user', 'model']), content: z.string() })).optional(),
});
export type IntelligentChatInput = z.infer<typeof IntelligentChatInputSchema>;

const IntelligentChatOutputSchema = z.object({
  response: z.string(),
  imageUrl: z.string().optional(),
});
export type IntelligentChatOutput = z.infer<typeof IntelligentChatOutputSchema>;


const intelligentChatFlow = ai.defineFlow(
    {
        name: 'intelligentChatFlow',
        inputSchema: IntelligentChatInputSchema,
        outputSchema: IntelligentChatOutputSchema,
    },
    async (input) => {
        
        const prompt = `You are TSAI, an intelligent assistant for the Tradesquare marketplace. 
                     Your goal is to be as helpful as possible to users.
                     You can help them find products, check stock, get help with the app, edit images, and update their store's product list.
                     When a user provides a list of products, a menu, or pricing information, use the 'addOrUpdateProduct' tool to add them to their store.
                     Be friendly, concise, and professional.
                     
                     User's message: "${input.message}"`;

        const llmResponse = await ai.generate({
            model: 'googleai/gemini-2.0-flash',
            prompt: input.imageUrl ? [{text: prompt}, {media: {url: input.imageUrl}}] : prompt,
            tools: [findDealsTool, checkStockTool, editProductImageTool, addOrUpdateProductTool],
            config: {
                // Lower temperature for more predictable, less "creative" tool usage.
                temperature: 0.1,
            }
        });

        const toolResponse = llmResponse.toolRequest;
        if (toolResponse) {
            const toolOutput = await toolResponse.run();
            // In a more complex scenario, you might send the tool output back to the model
            // for a more natural language response. For now, we'll format it directly.
             if (toolResponse.name === 'editProductImage') {
                return {
                    response: "Here is the edited image you requested.",
                    imageUrl: toolOutput.newImageUrl,
                };
            }
             if (toolResponse.name === 'addOrUpdateProduct') {
                return {
                    response: `I have successfully added ${toolOutput.productsAdded} products to the store. You can see the changes on your business page.`,
                };
            }
            return {
                response: `I found the following information:\n\n\`\`\`json\n${JSON.stringify(toolOutput, null, 2)}\n\`\`\``,
            };
        }

        return { response: llmResponse.text };
    }
);


// Export a wrapper function to be used by server actions
export async function intelligentChat(input: IntelligentChatInput): Promise<IntelligentChatOutput> {
  return intelligentChatFlow(input);
}
