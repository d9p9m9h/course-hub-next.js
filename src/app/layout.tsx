import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  JetBrains_Mono,
  Noto_Sans_Myanmar,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { SiteHeader } from "@/components/layout/site-header";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const notoSansMyanmar = Noto_Sans_Myanmar({
  subsets: ["myanmar"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-myanmar",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Course Hub",
    template: "%s · Course Hub",
  },
  description:
    "A personal, self-paced learning hub built from local Markdown courses.",
  openGraph: {
    title: "Course Hub",
    description:
      "A personal, self-paced learning hub built from local Markdown courses.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Course Hub",
    description:
      "A personal, self-paced learning hub built from local Markdown courses.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} ${notoSansMyanmar.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-background text-foreground flex min-h-screen flex-col"
      >
        <ThemeProvider>
          <TooltipProvider>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <Toaster position="bottom-right" />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
