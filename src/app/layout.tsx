import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { LineChart, Search, TrendingUp, Github } from "lucide-react";
import Image from "next/image";
import { SearchBar } from "@/components/SearchBar";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";

const inter = Inter({ subsets: ["latin"] });
// const geistSans = GeistSans(); // Uncomment if using geist fonts
// const geistMono = GeistMono(); // Uncomment if using geist fonts


export const metadata: Metadata = {
  title: "StochasTrack | Visualizing Market Probability",
  description: "Financial portfolio monitoring with Monte Carlo simulations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        // className={`${inter.className} min-h-screen flex flex-col bg-slate-50 text-slate-900`} // Original class
        // Updated class based on the provided code edit, assuming geist fonts are imported
        className={`${inter.className} antialiased bg-slate-50 text-slate-900 min-h-screen flex flex-col`}
      >
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
        {/* Navigation */}
        <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 sticky top-0 z-50">
           <div className="max-w-7xl mx-auto flex justify-between items-center">
               <Link href="/" className="flex items-center gap-3">
                  <div className="relative h-10 w-10 overflow-hidden rounded-lg">
                     <Image 
                       src="/stochastrack_logo.png" 
                       alt="StochasTrack" 
                       fill
                       className="object-cover"
                     />
                  </div>
                  <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
                    StochasTrack
                  </span>
               </Link>
               
               <div className="flex items-center gap-4">
                   <div className="hidden md:flex items-center gap-6 mr-6">
                      <Link href="/" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                        Home
                      </Link>
                      <Link href="/portfolio" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                        Portfolio Mixer
                      </Link>
                      <Link href="/calculators" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                        Calculators
                      </Link>
                   </div>
                   <div className="w-64 hidden md:block">
                      <SearchBar />
                   </div>
                   <ThemeToggle />
               </div>
           </div>
        </nav>

        <main className="flex-grow bg-slate-50 dark:bg-slate-950">
          {children}
        </main>

        <footer className="bg-slate-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">StochasTrack</h3>
              <p className="text-slate-400 text-sm mb-6">
                A statistical analysis tool. We use Monte Carlo simulations to visualize potential volatility and price ranges based on historical data.
              </p>
              <div className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity">
                  <span className="text-xs text-slate-500 uppercase tracking-widest">Incubated by</span>
                  <div className="relative h-8 w-24">
                     <Image 
                       src="/molave_labs_official.png" 
                       alt="Molave Labs" 
                       fill
                       className="object-contain object-left filter grayscale"
                     />
                  </div>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/about" className="hover:text-white">How it Works</Link></li>
                <li><Link href="/blog" className="hover:text-white">Investment Blog</Link></li>
                <li><Link href="/scorecard" className="hover:text-white">Fundamental Scorecard</Link></li>
                <li><Link href="/glossary" className="hover:text-white">Financial Glossary</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
                <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
                <li><span className="text-xs text-slate-600">Data provided for informational purposes only. Not investment advice.</span></li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-8 border-t border-slate-800 text-center">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} StochasTrack. Created by <span className="text-blue-400 font-semibold">Molave Labs</span>
            </p>
          </div>
        </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
