import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KIRA",
  description: "Pet care social marketplace — São Paulo MVP",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body className="min-h-screen">
        <div className="mx-auto w-full max-w-md px-4 py-6">{children}</div>
      </body>
    </html>
  );
}

