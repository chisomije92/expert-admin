import type { Metadata } from "next";
import "./globals.css";
import { ModalProvider } from "../store/ModalProvider";

export const metadata: Metadata = {
  title: "Expert Listing Admin",
  description: "Admin panel for managing listings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-euclid antialiased`}>
        <ModalProvider>{children}</ModalProvider>
      </body>
    </html>
  );
}
