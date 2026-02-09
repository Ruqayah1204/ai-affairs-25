import type { Metadata } from "next";
import {Playfair_Display, Montserrat} from 'next/font/google';
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aishah & Ibrahim | Our Wedding",
  description: "Join us as we celebrate our love and marriage. Share your memories and well-wishes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${montserrat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
    //  <html lang="en" className={`${playfair.variable} ${montserrat.variable}`}>
    //   <body
    //     className='font-montserrat antialiased'
    //   >
    //     {children}
    //   </body>
    // </html>
  );
}
