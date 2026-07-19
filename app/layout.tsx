import "./globals.css";

export const metadata = {
  title: "One - Canvas Grade Dashboard",
  description:
    "Grade dashboard for Canvas: view assignments and calculate what-if grades.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
