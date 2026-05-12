import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ui/ToastProvider";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tijarah Sirkular — E-Commerce Halal & Green Tech",
  description:
    "Marketplace UMKM halal dengan sistem kemasan sirkular (take-back) dan verifikasi sertifikat halal MUI.",
  applicationName: "Tijarah Sirkular",
  openGraph: {
    title: "Tijarah Sirkular",
    description: "E-commerce halal + ekonomi sirkular untuk UMKM Indonesia.",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
