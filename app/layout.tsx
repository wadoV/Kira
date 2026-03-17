import type { Metadata } from "next";
import { cookies } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "KIRA",
  description: "Pet care social marketplace — São Paulo MVP",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const store = await cookies();
  const langRaw = store.get("kira_lang")?.value;
  const lang = langRaw === "es" || langRaw === "en" ? langRaw : "pt";

  return (
    <html lang={lang} suppressHydrationWarning>
      <body className="min-h-screen relative font-sans antialiased text-ink">
        {/* Splash Screen Initialization Wrapper (CSS opacity animation) */}
        <div className="animate-fade-in">
          {/* Navbar con Backdrop Blur */}
          <header className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/70 backdrop-blur-md">
            <div className="mx-auto flex h-20 max-w-md items-center justify-center px-4 sm:max-w-2xl lg:max-w-4xl">
              <Link href="/feed" className="flex items-center transition-opacity hover:opacity-80">
                <Image
                  src="/kira_logo.png"
                  alt="KIRA Logo"
                  width={200}
                  height={64}
                  className="h-14 w-auto object-contain mix-blend-multiply"
                  priority
                  suppressHydrationWarning
                />
              </Link>
            </div>
          </header>

          <div className="mx-auto w-full max-w-md px-4 py-6 sm:max-w-2xl lg:max-w-4xl">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
