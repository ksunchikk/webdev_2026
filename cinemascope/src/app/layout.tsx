import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: { default: "CinemaScpe", template: "%s | CinemaScope" },
  description: "Каталог сериалов",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <Link className="brand" href="/">
            CinemaScope
          </Link>
          <nav>
            <Link href="/shows">Каталог</Link>
            <Link href="/search">Поиск</Link>
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer className="footer">Данные</footer>
      </body>
    </html>
  );
}
