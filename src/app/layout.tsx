import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SiteHeader from "@/components/site-header";
import { themeScript } from "@/msingi/theme-script";
import { frameworkScript } from "@/components/docs/framework";
import "./globals.css";

// Placeholder fonts until Msingi core's own type is decided.
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Msingi", template: "%s · Msingi" },
  description:
    "Msingi is a design system with no brand of its own. Products bring their colours and fonts. Msingi brings the components, tokens and rules.",
};

// themeScript sets the theme before the page paints, so there is no flash.
// frameworkScript does the same for the docs' React / Vue / Svelte choice.

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: frameworkScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <SiteHeader />
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
