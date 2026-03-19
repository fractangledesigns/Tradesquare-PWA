
"use client"

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicyPage() {
    const router = useRouter();

    const sections = [
        {
            title: "1. Information We Collect",
            content: "We collect information you provide directly to us. For example, we collect information when you create an account, update your profile, post content, communicate with us via third-party social media sites, request customer support, or otherwise communicate with us. The types of information we may collect include your name, email address, postal address, phone number, and any other information you choose to provide."
        },
        {
            title: "2. How We Use Your Information",
            content: "We may use the information we collect for various purposes, including to: Provide, maintain, and improve our services; Process transactions and send you related information, including confirmations and invoices; Send you technical notices, updates, security alerts, and support and administrative messages; Respond to your comments, questions, and requests and provide customer service; Communicate with you about products, services, offers, promotions, rewards, and events offered by TradeSquare and others."
        },
        {
            title: "3. Sharing of Information",
            content: "We may share information about you as follows or as otherwise described in this Privacy Policy: With vendors, consultants, and other service providers who need access to such information to carry out work on our behalf; In response to a request for information if we believe disclosure is in accordance with, or required by, any applicable law, regulation, or legal process; If we believe your actions are inconsistent with our user agreements or policies, or to protect the rights, property, and safety of TradeSquare or others."
        },
        {
            title: "4. Your Choices",
            content: "You may update, correct or delete information about you at any time by logging into your online account. If you wish to delete or deactivate your account, please email us, but note that we may retain certain information as required by law or for legitimate business purposes."
        },
        {
            title: "5. Data Security",
            content: "TradeSquare takes reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction."
        },
        {
            title: "6. Changes to the Privacy Policy",
            content: "We may change this Privacy Policy from time to time. If we make changes, we will notify you by revising the date at the top of the policy and, in some cases, we may provide you with additional notice (such as adding a statement to our homepage or sending you a notification)."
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
                            <CardTitle className="text-3xl font-headline">Privacy Policy</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground mb-6">Last updated: July 31, 2024</p>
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
