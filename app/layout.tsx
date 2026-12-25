import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BranchURL FW probe",
  description: "Minimal Next.js app with relative metadata URLs, no metadataBase, no VERCEL env access",
  alternates: { canonical: "/" },
  openGraph: {
    title: "BranchURL FW probe",
    description: "Minimal Next.js app with relative metadata URLs",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
