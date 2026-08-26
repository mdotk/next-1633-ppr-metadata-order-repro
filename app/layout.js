export const metadata = {
  metadataBase: new URL("https://example.com"),
  title: "Parent layout metadata",
  description: "Static metadata from the parent layout.",
  alternates: { canonical: "/" },
  robots: {
    googleBot: { "max-image-preview": "large" },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

