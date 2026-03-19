
"use client"

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { ArrowRight, Search, Users, Briefcase, BarChart, MessageCircle, Star, Network } from 'lucide-react';
import { SiteLogo } from '@/components/SiteLogo';

export default function Home() {
  const features = [
    {
      icon: <Search className="w-8 h-8 text-primary" />,
      title: "Discover Products & Services",
      description: "Explore a vast marketplace of unique goods and professional services from local businesses and artisans."
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Connect with Vendors",
      description: "Communicate directly with business owners, ask questions, and build lasting relationships."
    },
    {
      icon: <Network className="w-8 h-8 text-primary" />,
      title: "Join Trade Hubs",
      description: "Engage with communities of like-minded individuals, share ideas, and discover new opportunities."
    }
  ];

  const testimonials = [
    {
      quote: "TradeSquare has been a game-changer for my small pottery business. I've connected with so many local customers who appreciate handmade quality.",
      author: "Sarah L.",
      business: "Owner, ClayWorks",
      avatar: "https://placehold.co/100x100.png"
    },
    {
      quote: "As a buyer, I love the variety and the ability to find unique items I can't get anywhere else. The direct chat with sellers is a fantastic feature!",
      author: "Michael B.",
      business: "Enthusiast Buyer",
      avatar: "https://placehold.co/100x100.png"
    }
  ]

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] bg-white">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_500px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-4">
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline text-gray-800">
                    Your Marketplace for Local Commerce & Community
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    TradeSquare is where you discover unique products, connect with skilled professionals, and join vibrant local trade communities.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/discover">
                      Start Exploring
                      <ArrowRight className="ml-2" />
                    </Link>
                  </Button>
                   <Button asChild size="lg" variant="outline">
                    <Link href="/register/vendor">
                      Become a Vendor
                    </Link>
                  </Button>
                </div>
              </div>
              <Image
                src="https://placehold.co/600x400.png"
                width="600"
                height="400"
                alt="Hero"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
                data-ai-hint="marketplace products"
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm">Key Features</div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Everything You Need to Succeed</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Whether you're buying, selling, or connecting, our platform provides the tools for a seamless experience.
                        </p>
                    </div>
                </div>
                <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:grid-cols-3 lg:gap-12 mt-12">
                    {features.map((feature) => (
                        <div key={feature.title} className="grid gap-2 text-center">
                           <div className="flex justify-center">{feature.icon}</div>
                            <h3 className="text-lg font-bold font-headline">{feature.title}</h3>
                            <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Getting Started is Easy</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Start your journey on TradeSquare in just a few simple steps.
                        </p>
                    </div>
                </div>
                <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 text-center">
                    <div className="flex flex-col items-center gap-4">
                        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground font-bold text-2xl">1</div>
                        <h3 className="text-xl font-bold font-headline">Create Account</h3>
                        <p className="text-muted-foreground">Sign up as a buyer or a vendor to get started.</p>
                    </div>
                    <div className="flex flex-col items-center gap-4">
                        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground font-bold text-2xl">2</div>
                        <h3 className="text-xl font-bold font-headline">Explore & Connect</h3>
                        <p className="text-muted-foreground">Browse the marketplace, follow stores, and join hubs.</p>
                    </div>
                    <div className="flex flex-col items-center gap-4">
                        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground font-bold text-2xl">3</div>
                        <h3 className="text-xl font-bold font-headline">Buy & Sell</h3>
                        <p className="text-muted-foreground">Make secure purchases or start selling your own products.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                 <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Loved by our Community</h2>
                    </div>
                </div>
                <div className="mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                    {testimonials.map((testimonial) => (
                        <div key={testimonial.author} className="bg-gray-50 rounded-lg p-6 flex flex-col items-center text-center">
                            <Image src={testimonial.avatar} alt={testimonial.author} width={80} height={80} className="rounded-full mb-4" data-ai-hint="person face" />
                            <p className="text-muted-foreground italic mb-4">"{testimonial.quote}"</p>
                            <h4 className="font-semibold">{testimonial.author}</h4>
                            <p className="text-sm text-muted-foreground">{testimonial.business}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* CTA Section */}
        <section id="cta" className="w-full py-12 md:py-24 lg:py-32 bg-gray-800 text-white">
            <div className="container px-4 md:px-6 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Ready to Join?</h2>
                <p className="mx-auto max-w-[600px] text-gray-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mt-4">
                    Become a part of the TradeSquare community today. Sign up now and start your journey.
                </p>
                <div className="mt-6">
                     <Button asChild size="lg" className="bg-white text-gray-800 hover:bg-gray-200">
                        <Link href="/register">
                            Sign Up Now
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
      </main>

       {/* Footer */}
      <footer className="bg-gray-50 border-t">
          <div className="container px-4 md:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <SiteLogo />
              <p className="text-xs text-muted-foreground">&copy; 2024 TradeSquare. All rights reserved.</p>
              <nav className="flex gap-4 sm:gap-6">
                <Link href="/terms" className="text-xs hover:underline underline-offset-4" prefetch={false}>
                    Terms of Service
                </Link>
                <Link href="/privacy" className="text-xs hover:underline underline-offset-4" prefetch={false}>
                    Privacy
                </Link>
                </nav>
          </div>
      </footer>
    </div>
  );
}
