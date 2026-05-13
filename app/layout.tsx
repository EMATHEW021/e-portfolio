import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Erick Mathew Mkingule | Software Developer & Entrepreneur",
  description:
    "Portfolio of Erick Mathew Mkingule — Software Developer, Entrepreneur, and Leader. BSc Computer Science at UCT. Creator of DukaOS, Atlas Digital Vault, and WorkHub.",
  keywords: [
    "Erick Mathew Mkingule",
    "Software Developer",
    "Entrepreneur",
    "UCT",
    "DukaOS",
    "Portfolio",
  ],
};

const themeScript = `
(function(){
  try {
    var t = localStorage.getItem('theme');
    var v = (t && ['dark','light','dusk'].indexOf(t) !== -1) ? t : 'dark';
    document.documentElement.setAttribute('data-theme', v);
  } catch(e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className="min-h-screen"
        style={{ background: "var(--background)", color: "var(--text-primary)" }}
      >
        {children}
      </body>
    </html>
  );
}
