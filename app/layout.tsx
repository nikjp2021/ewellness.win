import './globals.css';
import { Plus_Jakarta_Sans } from 'next/font/google';
import WhatsappFloat from '../components/whatsapp-float';

const jakarta = Plus_Jakarta_Sans({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-jakarta',
});

export const metadata = {
  title: 'eWellness.win — Electronic Wellness, Built to Win',
  description: 'One personal record and video-consultation platform for any practice that meets clients 1:1 — coaches, clinics, studios, trainers, nutritionists and consultants, under your own brand. Try live interactive demo for free.',
  keywords: 'client record platform, Google Meet consultations, coaching platform, behavioral coaching, life coaching, fitness, yoga, nutrition, Ayurveda',
  authors: [{ name: 'Nexus Wellness OS' }],
  creator: 'ewellness.win',
  publisher: 'Nexus Wellness OS',
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  appleMobileWebAppCapability: 'yes',
  appleMobileWebAppStatusBarStyle: 'black-translucent',
  appleMobileWebAppTitle: 'eWellness.win',
  manifest: '/site.webmanifest',
  openGraph: {
    title: 'eWellness.win — Electronic Wellness, Built to Win',
    description: 'One personal record and video-consultation platform for any practice that meets clients 1:1 — coaches, clinics, studios, trainers, nutritionists and consultants, under your own brand.',
    url: 'https://ewellness.win',
    siteName: 'eWellness.win',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&h=630&fit=crop',
        width: 1200,
        height: 630,
        alt: 'eWellness.win platform dashboard showing integrated wellness tools',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'eWellness.win — Electronic Wellness, Built to Win',
    description: 'One personal record and video-consultation platform for any practice that meets clients 1:1 — coaches, clinics, studios, trainers, nutritionists and consultants, under your own brand.',
    images: ['https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&h=630&fit=crop'],
  },
  robots: {
    index: true,
    follow: true,
    nosnippet: false,
    maxImagePreview: 'large',
    maxVideoPreview: -1,
    maxSnippet: -1,
  },
  alternates: {
    languages: {
      en: 'https://ewellness.win/',
      'en-CA': 'https://ewellness.win/',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jakarta.variable}>
      <head />
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
        <WhatsappFloat />
      </body>
    </html>
  );
}