
"use client"
import { useFormState } from "react-dom"
import { createStorefrontAction } from "@/lib/actions"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Terminal, Wand2 } from "lucide-react"
import { GenerateButton } from "@/components/ui/GenerateButton"

const initialState = {
  storefrontDescription: "",
}

export default function CreateStorefrontPage() {
  const [state, formAction] = useFormState(createStorefrontAction, initialState);

  return (
    <div className="container mx-auto px-4 py-12">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Create Your Storefront</CardTitle>
          <CardDescription>
            Describe your business, and our AI will generate a stunning storefront description for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="prompt">Business Description</Label>
              <Textarea
                id="prompt"
                name="prompt"
                placeholder="e.g., 'A cozy cafe in San Francisco that sells artisanal coffee and homemade pastries. We focus on organic, locally-sourced ingredients.'"
                className="min-h-[120px]"
                required
              />
            </div>
            <GenerateButton type="submit">
              Generate
            </GenerateButton>
          </form>

          {state.storefrontDescription && (
             <div className="mt-8">
                <Alert>
                    <Terminal className="h-4 w-4" />
                    <AlertTitle className="font-headline">AI Generated Description!</AlertTitle>
                    <AlertDescription className="mt-2">
                        <p>{state.storefrontDescription}</p>
                        <div className="flex gap-2 mt-4">
                            <Button>Use this Description</Button>
                            <Button variant="outline">Regenerate</Button>
                        </div>
                    </AlertDescription>
                </Alert>
             </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
