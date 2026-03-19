'use client';

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import React, { useState } from "react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

type LoginFormProps = {
    onLoginSuccess?: () => void;
}

export function LoginForm({ onLoginSuccess }: LoginFormProps) {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      await login(email, password);
      onLoginSuccess?.();
      router.push('/dashboard'); // Redirect to a protected route on successful login
    } catch (err: any) {      
      setError(err.message || 'An unexpected error occurred.');
    }
  }

  return (
    <Card className="mx-auto w-full max-w-sm shadow-lg border">
    <CardHeader>
        <CardTitle className="text-2xl font-headline">Login</CardTitle>
        <CardDescription>
        Enter your email below to login to your account
        </CardDescription>
    </CardHeader>
    <CardContent>
      <form onSubmit={handleLogin}>
        <div className="grid gap-4">
          <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="m@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
          </div>
          <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <Link href="#" className="ml-auto inline-block text-sm underline">
                    Forgot your password?
                </Link>
              </div>
              <Input 
                id="password" 
                name="password" 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
          </div>
           <div className="grid gap-2">
              <Label>Account Type</Label>
              <RadioGroup defaultValue="business" name="accountType" className="flex gap-4">
                  <div>
                      <RadioGroupItem value="personal" id="personal-login" className="peer sr-only" />
                      <Label htmlFor="personal-login" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">Personal</Label>
                  </div>
                  <div>
                      <RadioGroupItem value="business" id="business-login" className="peer sr-only" />
                      <Label htmlFor="business-login" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">Business</Label>
                  </div>
              </RadioGroup>
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <Button type="submit" className="w-full">
              Login
          </Button>
          <Button variant="outline" className="w-full" disabled>
              Login with Google
          </Button>
        </div>
      </form>
      <div className="mt-4 text-center text-sm">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="underline">
            Sign up
        </Link>
        </div>
    </CardContent>
    </Card>
  )
}
