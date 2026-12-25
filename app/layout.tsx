import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: "BranchURL FW probe vC",
  description: "Next.js app with metadataBase set explicitly and an app/opengraph-image.png file convention",
  alternates: { canonical: "/" },
  openGraph: {
    title: "BranchURL FW probe vC",
    description: "Next.js app with metadataBase set explicitly",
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
