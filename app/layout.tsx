import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "翻訳できない言葉の単語帳",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
