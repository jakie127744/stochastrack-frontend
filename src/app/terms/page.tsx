export default function TermsPage() {
    return (
      <div className="max-w-3xl mx-auto p-8 space-y-8 text-slate-600 dark:text-slate-300">
        <div className="border-b border-slate-200 dark:border-slate-700 pb-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Terms of Service</h1>
            <p className="text-sm text-slate-500">Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">1. Introduction</h2>
            <p>
                By accessing this website, we assume you accept these terms and conditions. Do not continue to use StochasTrack 
                if you do not agree to take all of the terms and conditions stated on this page.
            </p>
        </section>

        <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">2. License</h2>
            <p>
                Unless otherwise stated, StochasTrack and/or its licensors own the intellectual property rights for all material on StochasTrack. 
                All intellectual property rights are reserved. You may access this from StochasTrack for your own personal use subjected to restrictions set in these terms and conditions.
            </p>
            <p>You must not:</p>
            <ul className="list-disc pl-6 space-y-1">
                <li>Republish material from StochasTrack</li>
                <li>Sell, rent, or sub-license material from StochasTrack</li>
                <li>Reproduce, duplicate, or copy material from StochasTrack</li>
                <li>Redistribute content from StochasTrack</li>
            </ul>
        </section>

        <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">3. Not Financial Advice</h2>
            <p>
                The content provided on StochasTrack, including Monte Carlo simulations and financial metrics, is for informational and educational purposes only. 
                It does not constitute financial, investment, or legal advice. You assume full responsibility for any investment decisions you make.
            </p>
        </section>

        <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">4. Disclaimer of Warranties</h2>
            <p>
                This website is provided "as is," with all faults, and StochasTrack expresses no representations or warranties, of any kind 
                related to this website or the materials contained on this website. 
            </p>
        </section>

        <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">5. Limitation of Liability</h2>
            <p>
                In no event shall StochasTrack, nor any of its officers, directors, and employees, be held liable for anything arising out of or in any way 
                connected with your use of this website.
            </p>
        </section>
      </div>
    );
  }
