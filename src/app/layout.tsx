import { Container } from "@/components/Container";
import Header from "@/components/Header";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "The blog - Este é um Blog do Next.js",
    template: "%s | The Blog",
  },
  description: "Essa seria a descrição dessa página",
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR" className="dark">
      <body>
        <Container>
          <Header />
          {children}
          <footer>
            <h1 className="text-6xl font-bold text-center py-8">Footer</h1>
          </footer>
        </Container>
      </body>
    </html>
  );
}
