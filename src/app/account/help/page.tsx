
'use client';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { ArrowLeft, LifeBuoy, Mail } from 'lucide-react';
import { useRouter } from 'next/navigation';

const faqItems = [
    {
        question: "How do I change my subscription plan?",
        answer: "You can change your subscription plan at any time through the 'Account' > 'Subscription' page. Select the plan you want and follow the steps."
    },
    {
        question: "Can I watch on multiple devices?",
        answer: "Yes, with the Premium plan, you can watch on up to 3 devices simultaneously. The Free plan is limited to 1 device."
    },
    {
        question: "How do I download movies to watch offline?",
        answer: "The download feature is currently only available for Premium subscribers. Look for the download icon on the movie or episode detail page to save it to your device."
    },
    {
        question: "I forgot my password, what should I do?",
        answer: "On the login page, click the 'Forgot Password' link. We will send you an email with instructions to reset your password."
    },
    {
        question: "How do I cancel my subscription?",
        answer: "We're sad to see you go! You can cancel your subscription through the 'Account' > 'Payment' page. Your subscription will remain active until the end of the current billing cycle."
    }
];

export default function HelpPage() {
  const router = useRouter();

  return (
    <div className="container mx-auto max-w-2xl py-8">
      <div className="relative flex items-center justify-center mb-8">
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-0"
          onClick={() => router.back()}
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-2xl font-bold text-center">Help & Support</h1>
      </div>

      <div className="space-y-8">
        <div>
          <h2 className="text-lg font-semibold mb-4">Frequently Asked Questions (FAQ)</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger>{item.question}</AccordionTrigger>
                    <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div>
            <h2 className="text-lg font-semibold mb-4">Contact Us</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                    <LifeBuoy className="w-8 h-8 text-primary" />
                    <span className="font-semibold">Live Chat</span>
                    <span className="text-xs text-muted-foreground">Talk to our team</span>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                    <Mail className="w-8 h-8 text-primary" />
                    <span className="font-semibold">Support Email</span>
                    <span className="text-xs text-muted-foreground">support@sopera.id</span>
                </Button>
            </div>
        </div>

      </div>
    </div>
  );
}
