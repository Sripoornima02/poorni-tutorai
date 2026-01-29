import type { Metadata } from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MessageSquare } from 'lucide-react';

export const metadata: Metadata = {
  title: 'EduConnect',
  description: 'A modern and inviting tutor web app designed to connect students with qualified educators.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased h-full">
        <FirebaseClientProvider>
          {children}
          <Toaster />
          <div className="fixed bottom-6 right-6 z-50">
            <Button asChild size="icon" className="h-14 w-14 rounded-full shadow-lg">
              <Link href="/chat">
                <MessageSquare className="h-7 w-7" />
                <span className="sr-only">Open Chatbot</span>
              </Link>
            </Button>
          </div>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
