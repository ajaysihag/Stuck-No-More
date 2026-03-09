import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "StuckNoMore — From confusion to clarity",
  description:
    "Final-year students and graduates: Get honest feedback on your learning, a clear verdict, and a 30-day action plan. No fluff. No courses. Just clarity.",
};

function ThemeScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          (function() {
            var theme = localStorage.getItem('stucknomore-theme');
            if (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches) theme = 'dark';
            if (!theme) theme = 'light';
            document.documentElement.setAttribute('data-theme', theme);
            if (theme === 'dark') document.documentElement.classList.add('dark');
            else document.documentElement.classList.remove('dark');
          })();
        `,
      }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body
        className={`${inter.variable} font-sans antialiased`}
        style={{
          backgroundColor: "var(--background)",
          color: "var(--foreground)",
          margin: 0,
          minHeight: "100vh",
        }}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
