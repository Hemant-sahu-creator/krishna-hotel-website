import type {Metadata} from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Krishna Hotel & Restaurant | Best Pure Veg & Fast Food in Khimlasa, MP',
  description: 'Welcome to Krishna Hotel & Krishna Restaurant & Fast Food, Khimlasa. Enjoy delicious pure veg food, fast food, custom cakes, and book our premium party hall. Dine-in, drive-through, and delivery available.',
  keywords: 'Krishna Restaurant Khimlasa, Krishna Hotel Khimlasa, Best Restaurant in Khimlasa, Best Hotel in Khimlasa, Pure Veg Restaurant in Khimlasa, Fast Food Restaurant in Khimlasa, Family Restaurant in Khimlasa, Restaurant near Khimlasa, Cake shop in Khimlasa, Bakery in Khimlasa, Party Hall in Khimlasa, MP',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-stone-50 text-stone-900" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

