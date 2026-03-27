import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Ahşap Ayak Görsel Aracı",
  description: "B2B mobilya ayağı görsel pazarlama platformu",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#1C1814",
              border: "1px solid #2E2720",
              color: "#F5F0E8",
              fontFamily: "var(--font-body)",
            },
          }}
        />
      </body>
    </html>
  );
}
