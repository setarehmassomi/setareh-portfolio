import "./globals.css";

export const metadata = {
  title: "Setareh Massomi · AI Product Manager",
  description: "Portfolio of Setareh Massomi: product management, AI-assisted development and shipped internal tools.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
