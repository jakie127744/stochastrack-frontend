export default function GlossaryPage() {
    const terms = [
        { term: "Beta", def: "A measure of a stock's volatility in relation to the overall market. A beta > 1.0 suggests the stock is more volatile than the market." },
        { term: "Dividend Yield", def: "A financial ratio that shows how much a company pays out in dividends each year relative to its stock price." },
        { term: "Earnings Per Share (EPS)", def: "The portion of a company's profit allocated to each share of common stock. A key indicator of profitability." },
        { term: "EBITDA", def: "Earnings Before Interest, Taxes, Depreciation, and Amortization. A measure of a company's overall financial performance." },
        { term: "Market Cap", def: "The total market value of a company's outstanding shares of stock. Calculated by multiplying the stock price by the total number of shares." },
        { term: "Monte Carlo Simulation", def: "A mathematical technique that predicts possible outcomes of an uncertain event (like stock price) by running thousands of random trials." },
        { term: "P/E Ratio", def: "The ratio for valuing a company that measures its current share price relative to its per-share earnings." },
        { term: "Short Selling", def: "The sale of a security that is not owned by the seller, or that the seller has borrowed, motivated by the belief that the price will decline." },
        { term: "Value at Risk (VaR)", def: "A statistic that quantifies the extent of possible financial losses within a firm, portfolio, or position over a specific time frame." },
        { term: "Volatility", def: "A statistical measure of the dispersion of returns for a given security or market index. Higher volatility often means higher risk." },
        { term: "Yield", def: "The income return on an investment, such as the interest or dividends received from holding a particular security." },
    ];

    return (
      <div className="max-w-3xl mx-auto p-8 space-y-8">
        <div className="text-center space-y-4">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Financial Glossary</h1>
            <p className="text-slate-500 dark:text-slate-400">Common terms used in our analysis.</p>
        </div>
        
        <div className="grid gap-6">
            {terms.map((item) => (
                <div key={item.term} className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
                    <h3 className="text-lg font-bold text-indigo-600 dark:text-indigo-400 mb-2">{item.term}</h3>
                    <p className="text-slate-600 dark:text-slate-300">{item.def}</p>
                </div>
            ))}
        </div>
      </div>
    );
  }
