import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export default function BlogIndex() {
  const posts = [
    {
      slug: "how-stochastrack-helps",
      title: "Your Complete Financial Command Center: How StochasTrack Works",
      excerpt: "Discover how Monte Carlo simulations, portfolio optimization, and 20+ calculators work together to give you complete financial clarity—all for free.",
      date: "January 3, 2026",
      readTime: "10 min read"
    },
    {
      slug: "portfolio-mixer-guide",
      title: "Portfolio Mixer: Build Your Perfect Investment Strategy",
      excerpt: "Learn how to use professional asset allocation strategies and Monte Carlo simulations to design a portfolio that matches your risk tolerance and goals.",
      date: "January 3, 2026",
      readTime: "7 min read"
    },
    {
      slug: "financial-calculators-guide",
      title: "Master Your Money: The Ultimate Financial Calculator Suite",
      excerpt: "From compound interest to FIRE math, from debt payoff to portfolio rebalancing—explore all 20 calculators and learn how they transform financial planning.",
      date: "January 3, 2026",
      readTime: "8 min read"
    },
    {
      slug: "monte-carlo-explained",
      title: "Understanding Monte Carlo Simulations",
      excerpt: "Dive into the history, mechanics, and industry applications of the statistical method that powers StochasTrack.",
      date: "January 3, 2025",
      readTime: "5 min read"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Investment Insights</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">Deep dives into financial modeling, probability, and market analysis.</p>
      </div>

      <div className="grid gap-6">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`}>
            <div className="group bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-all cursor-pointer">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                            <span>{post.date}</span>
                            <span>•</span>
                            <span>{post.readTime}</span>
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            {post.title}
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 max-w-2xl">
                            {post.excerpt}
                        </p>
                    </div>
                    <div className="flex-shrink-0">
                        <div className="h-12 w-12 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/30 transition-colors">
                            <ArrowRight className="h-5 w-5 text-slate-600 dark:text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
                        </div>
                    </div>
                </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
