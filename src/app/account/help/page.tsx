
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
        question: "Bagaimana cara mengubah paket langganan saya?",
        answer: "Anda dapat mengubah paket langganan Anda kapan saja melalui halaman 'Akun' > 'Langganan'. Pilih paket yang Anda inginkan dan ikuti langkah-langkahnya."
    },
    {
        question: "Apakah saya bisa menonton di beberapa perangkat?",
        answer: "Ya, dengan paket Premium, Anda dapat menonton di hingga 3 perangkat secara bersamaan. Paket Gratis terbatas pada 1 perangkat."
    },
    {
        question: "Bagaimana cara mengunduh film untuk ditonton offline?",
        answer: "Fitur unduh saat ini hanya tersedia untuk pelanggan Premium. Cari ikon unduh di halaman detail film atau episode untuk menyimpannya ke perangkat Anda."
    },
    {
        question: "Saya lupa kata sandi saya, apa yang harus saya lakukan?",
        answer: "Pada halaman login, klik tautan 'Lupa Kata Sandi'. Kami akan mengirimkan email berisi instruksi untuk mengatur ulang kata sandi Anda."
    },
    {
        question: "Bagaimana cara membatalkan langganan saya?",
        answer: "Kami sedih melihat Anda pergi! Anda dapat membatalkan langganan melalui halaman 'Akun' > 'Pembayaran'. Langganan Anda akan tetap aktif hingga akhir siklus penagihan saat ini."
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
        <h1 className="text-2xl font-bold text-center">Bantuan & Dukungan</h1>
      </div>

      <div className="space-y-8">
        <div>
          <h2 className="text-lg font-semibold mb-4">Pertanyaan Umum (FAQ)</h2>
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
            <h2 className="text-lg font-semibold mb-4">Hubungi Kami</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                    <LifeBuoy className="w-8 h-8 text-primary" />
                    <span className="font-semibold">Live Chat</span>
                    <span className="text-xs text-muted-foreground">Bicara dengan tim kami</span>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                    <Mail className="w-8 h-8 text-primary" />
                    <span className="font-semibold">Email Dukungan</span>
                    <span className="text-xs text-muted-foreground">support@sopera.id</span>
                </Button>
            </div>
        </div>

      </div>
    </div>
  );
}
