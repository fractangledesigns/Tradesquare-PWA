
import { Briefcase, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function FreelancePageContent() {
    return (
        <div className="container mx-auto px-4 py-20 flex items-center justify-center min-h-[calc(100vh-15rem)]">
            <Card className="max-w-2xl w-full text-center shadow-lg">
                <CardHeader className="items-center">
                    <div className="p-4 bg-primary/10 rounded-full mb-4">
                        <Briefcase className="w-12 h-12 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-4xl">The Future of Freelance is Coming</CardTitle>
                    <CardDescription className="text-lg text-muted-foreground pt-2">
                        We're building a dedicated space to connect you with talented freelancers and exciting projects. Get ready to hire, collaborate, and grow your business like never before.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="font-semibold mb-4">Be the first to know when we launch!</p>
                    <form className="flex w-full max-w-md mx-auto items-center space-x-2">
                        <div className="relative flex-grow">
                             <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                             <Input type="email" placeholder="Enter your email" className="pl-10" />
                        </div>
                        <Button type="submit">Notify Me</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
