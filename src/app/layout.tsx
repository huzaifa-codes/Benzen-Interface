import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import dynamic from 'next/dynamic';
const Header = dynamic(() => import('./components/Header'));
const Footer = dynamic(() => import('./components/Footer'));
const inter = Inter({ subsets: ['latin'] });
import Providers from './providers';
import FooterMobile from './components/FooterMobile';

export const metadata: Metadata = {
    title: 'Benzene.win Deflationary Model',
    description: 'Benzene.win Deflationary Model',
    icons: {
        icon: '/favicon.svg',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang='en'>
            <body className={inter.className}>
                <Header />
                <main className='max-w-[1440px] mx-auto overflow-hidden'>
                    <Providers>{children}</Providers>
                </main>
                <Footer />
                <FooterMobile />
            </body>
        </html>
    );
}
