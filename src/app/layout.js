import "./globals.css";

export const metadata = {
  title: "DLUX Solar Solution | Business Control Centre",
  description: "Solar and electrical business management platform.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
