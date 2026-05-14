import type { Metadata } from "next";
import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "@fontsource/vazirmatn/700.css";
import "@fontsource/vazirmatn/800.css";
import "@fontsource/vazirmatn/900.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "ماما | همراه آرام بارداری و مادرانه",
  description:
    "لندینگ پیج پلتفرم بارداری و مادرانه برای مشاوره آنلاین، آموزش، فروشگاه مادر و کودک و همراهی جامعه مادران.",
  openGraph: {
    title: "ماما | همراه آرام بارداری و مادرانه",
    description:
      "تجربه‌ای گرم، قابل اعتماد و انسانی برای همراهی مادران در مسیر بارداری.",
    type: "website",
    locale: "fa_IR"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
