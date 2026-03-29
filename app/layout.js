import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/header";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";

const inter = Inter({ subsets: ["latin"]});

export const metadata = {
title: "SENSAI - AI CAREER ASSISTANT",
  description: "SENSAI is an AI-powered career assistant designed to help you navigate your professional journey with personalized guidance and support. Whether you're looking for job recommendations, interview preparation, or career advice, SENSAI is here to assist you every step of the way.",
};

export default function RootLayout({ children }) {
  return (
  <ClerkProvider appearance={{
    baseTheme: dark,
  }}>
    <html lang="en" suppressHydrationWarning>

      <body className={`${inter.className}`}>
        <ThemeProvider defaultTheme="dark">
          <Header />
          <main className="min-h-screen">{children}</main>
            {/* footer */}
            <footer className="bg-muted/50 py-12">
              <div className="container mx-auto px-4 text-center text-gray-200">
                <p>Made with ❤️ by Yash Chalke</p>
              </div>
            </footer>
          </ThemeProvider>
      </body>
    </html>
  </ClerkProvider>
  );
}
