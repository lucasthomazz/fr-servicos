import "./globals.css";

export const metadata = {
  title: "Finance System",
  description: "Monorepo base for the finance system frontend and backend.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
