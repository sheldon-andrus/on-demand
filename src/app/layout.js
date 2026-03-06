export const metadata = {
  title: "Advisory On-Demand | Andrus Advisory",
  description: "20+ years of church consulting. Ask us anything.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
