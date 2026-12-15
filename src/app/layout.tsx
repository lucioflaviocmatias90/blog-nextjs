import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The blog - Este é um Blog do Next.js",
  description: "Essa seria a descrição dessa página",
};

type RootLayoutProps = {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR">
      <body className="min-h-full flex flex-col">

        <header>
          <h1>Header</h1>
        </header>

        {children}

        <footer>
          <h1>Footer</h1>
        </footer>

        </body>
    </html>
  );
}
