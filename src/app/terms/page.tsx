
"use client"

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ArrowLeft } from 'lucide-react';

export default function TermsAndConditionsPage() {
    const router = useRouter();

    const sections = [
        {
            title: "1. Introduction",
            content: "Welcome to TradeSquare. These Terms and Conditions govern your use of our website and services. By accessing or using the service, you agree to be bound by these terms. If you disagree with any part of the terms, you may not access the service."
        },
        {
            title: "2. Accounts",
            content: "When you create an account with us, you must provide information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service."
        },
        {
            title: "3. User Content",
            content: "Our Service allows you to post, link, store, share and otherwise make available certain information, text, graphics, videos, or other material ('Content'). You are responsible for the Content that you post on or through the Service, including its legality, reliability, and appropriateness."
        },
        {
            title: "4. Prohibited Uses",
            content: "You may use the Service only for lawful purposes and in accordance with the Terms. You agree not to use the Service in any way that violates any applicable national or international law or regulation."
        },
        {
            title: "5. Intellectual Property",
            content: "The Service and its original content (excluding Content provided by users), features and functionality are and will remain the exclusive property of TradeSquare and its licensors. The Service is protected by copyright, trademark, and other laws of both the and foreign countries."
        },
        {
            title: "6. Termination",
            content: "We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. Upon termination, your right to use the Service will immediately cease."
        },
        {
            title: "7. Limitation Of Liability",
            content: "In no event shall TradeSquare, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service."
        },
        {
            title: "8. Governing Law",
            content: "These Terms shall be governed and construed in accordance with the laws of the jurisdiction, without regard to its conflict of law provisions."
        },
        {
            title: "9. Changes",
            content: "We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion."
        },
    ];

    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="container mx-auto px-4 py-8">
                <Card className="max-w-4xl mx-auto shadow-lg">
                    <CardHeader className="flex flex-row items-center gap-4">
                        <Button variant="ghost" size="icon" onClick={() => router.back()}>
                            <ArrowLeft className="h-5 w-5" />
                        </Button>
                        <div>
                            <CardTitle className="text-3xl font-headline">Terms and Conditions</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground mb-6">Last updated: July 29, 2024</p>
                        <ScrollArea className="h-[60vh] pr-6">
                            <div className="space-y-6">
                                {sections.map((section, index) => (
                                    <div key={index}>
                                        <h2 className="text-xl font-semibold mb-2">{section.title}</h2>
                                        <p className="text-muted-foreground leading-relaxed">
                                            {section.content}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
