export const metadata = {
  title: "Furlpay Solana Actions Template",
  description: "Shareable Solana checkout links (Actions & Blinks) built on Next.js.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", background: "#000", color: "#fff" }}>
        {children}
      </body>
    </html>
  );
}
