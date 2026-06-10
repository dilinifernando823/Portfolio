import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dilini Fernando | Software Engineering Undergraduate",
  description:
    "Developer portfolio of Dilini Subodha Fernando, a Software Engineering undergraduate focused on web development, frontend engineering, and modern software solutions.",
  keywords: [
    "Dilini Fernando",
    "Software Engineering Undergraduate",
    "Frontend Developer",
    "Web Developer",
    "React Developer",
    "Next.js Portfolio",
    "Sri Lanka Developer"
  ],
  authors: [{ name: "Dilini Subodha Fernando" }],
  openGraph: {
    title: "Dilini Fernando | Developer Portfolio",
    description:
      "Modern developer portfolio featuring software engineering projects, skills, education, and contact details.",
    type: "website",
    locale: "en_US"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
