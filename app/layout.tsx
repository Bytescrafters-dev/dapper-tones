import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "./pageComponents/common/header";
import Footer from "./pageComponents/common/footer";
import QueryProvider from "./providers/QueryProvider";
import { Toaster } from "sonner";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-jetbrainsMono",
});

export const metadata: Metadata = {
  title: "Dapper Tones",
  description: "Dapper tones clothing - where night meets style",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={jetbrainsMono.variable}>
        <QueryProvider>
          <Toaster
            richColors
            position="top-right"
            style={{ zIndex: 9999 }}
            toastOptions={{
              classNames: {
                toast: "mb-2",
              },
            }}
          />
          <Header />
          {children}
          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}
