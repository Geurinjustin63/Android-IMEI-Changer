import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { NavigationMenu } from "@/components/NavigationMenu";
import { SecurityWarning } from "@/components/SecurityWarning";


const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Android IMEI Changer - Educational Research Tool",
  description: "Educational web application for understanding IMEI technology, generation, and validation. For security research and educational purposes only.",
  keywords: "IMEI, Android, security research, mobile device, educational tool",
  authors: [{ name: "SecDet Samurai" }],
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950`}>
        <div className="flex flex-col min-h-screen">
          {/* Security Warning Banner */}
          <SecurityWarning />
          
          {/* Navigation */}
          <NavigationMenu />
          
          {/* Main Content */}
          <main className="flex-1 container mx-auto px-4 py-8">
            {children}
          </main>
          
          {/* Footer */}
          <footer className="border-t border-slate-800 bg-slate-950/50">
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                <div className="text-sm text-slate-400">
                  © 2024 Android IMEI Research Platform - Professional Security Research
                </div>
                <div className="flex space-x-6 text-sm text-slate-400">
                  <span>Security Research</span>
                  <span>•</span>
                  <span>Real-World Tools</span>
                  <span>•</span>
                  <span>Mobile Analysis</span>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}