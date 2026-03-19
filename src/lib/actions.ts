'use server';

import { createStorefrontFromPrompt, CreateStorefrontFromPromptInput, CreateStorefrontFromPromptOutput } from "@/ai/flows/create-storefront-from-prompt";
import { createProductFromPrompt, CreateProductFromPromptInput, CreateProductFromPromptOutput } from "@/ai/flows/create-product-from-prompt";
import { intelligentChat, IntelligentChatInput, IntelligentChatOutput } from "@/ai/flows/intelligent-chat-flow";
import { createProductsFromList, CreateProductsFromListInput, CreateProductsFromListOutput } from "@/ai/flows/create-products-from-list-flow";
import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function createStorefrontAction(
  prevState: any,
  formData: FormData
): Promise<CreateStorefrontFromPromptOutput> {
  const prompt = formData.get('prompt') as string;
  return createStorefrontFromPrompt({ prompt });
}

export async function createProductAction(
    input: CreateProductFromPromptInput
): Promise<CreateProductFromPromptOutput> {
    return createProductFromPrompt(input);
}

export async function createProductsFromListAction(
    input: CreateProductsFromListInput
): Promise<CreateProductsFromListOutput> {
    return createProductsFromList(input);
}

export async function intelligentChatAction(
    input: IntelligentChatInput
): Promise<IntelligentChatOutput> {
    return intelligentChat(input);
}

export async function signUpWithEmail(formData: FormData) {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const cookieStore = cookies();
    const supabase = createClient(cookieStore);

    const { data, error } = await supabase.auth.signUp({
        email,
        password,
    });

    if (error) {
        console.error('Sign up error', error);
        // redirect("/error");
    }

    return data;
}

export async function signInWithEmail(formData: FormData) {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const cookieStore = cookies();
    const supabase = createClient(cookieStore);

    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) {
        console.error('Sign in error', error);
        // redirect("/login?message=Could not authenticate user");
    }

    // redirect("/dashboard");

    return data;
}

export async function signOut() {
    const cookieStore = cookies();
    const supabase = createClient(cookieStore);
    await supabase.auth.signOut();
    // redirect("/");
}
