import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "BerrySkin – Berries to Beyond",
  description:
    "Fruit-powered Korean-formula skincare with a modern conversion-first shopping and education experience."
};

const navItems = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/bundles", label: "Bundles" },
  { href: "/ingredients", label: "Ingredients" },
  { href: "/blog", label: "Blog" },
  { href: "/skin-quiz", label: "Skin Quiz" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" }
];

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="topbar">
          <div className="container nav">
            <Link className="brand" href="/">
              BerrySkin
            </Link>
            <nav>
              <ul>
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
