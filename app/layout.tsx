import './globals.css';

export const metadata = {
  title: 'AI Writing Detector - Pattern-level detection',
  description: 'Not just another AI detector. Identify 43 structural patterns and rewrite with 109 natural alternatives.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
