import { defaultLanguage } from '@/i18n/catalog';
import { DocumentLanguage } from '@/i18n/Message';
import { readFileSync } from 'node:fs';
import { BookingPolicyDialog } from '@/components/ui/BookingPolicyDialog';
import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';
import { IntroLoader } from '@/components/layout/IntroLoader';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SmoothScroll } from '@/components/layout/SmoothScroll';

// Inline the small wordmark so the intro never waits for a separate request.
const wordmark = readFileSync('public/images/logo.svg', 'base64');

const cormorant = Cormorant_Garamond({
    subsets: ['latin'],
    style: ['normal', 'italic'],
    weight: ['300'],
    variable: '--font-cormorant',
});

const manrope = Manrope({
    subsets: ['latin'],
    variable: '--font-manrope',
});

export const metadata: Metadata = {
    title: 'NAGI | A quiet corner of Osaka',
    description:
        'A fictional 32-room hotel built around a single maple in Kitahama, Osaka.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang={defaultLanguage} className={`${cormorant.variable} ${manrope.variable}`}>
            <body id="top" className="bg-cream font-sans text-body text-ink antialiased">
                <IntroLoader wordmark={wordmark} />
                <DocumentLanguage />
                <SmoothScroll />
                <BookingPolicyDialog>
                    <Header />
                    {children}
                    <Footer />
                </BookingPolicyDialog>
            </body>
        </html>
    );
}
