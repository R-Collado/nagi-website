import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';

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
        'A 32-room hotel built around a single maple in Kitahama, Osaka.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
            <body className="bg-cream font-sans text-body text-ink antialiased">
                <Header />
                {children}
            </body>
        </html>
    );
}
