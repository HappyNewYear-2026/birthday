import "./globals.css";

export const metadata = {
  title: "🎂 A Special Gift 🎂",
  description: "Birthday Surprise"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
