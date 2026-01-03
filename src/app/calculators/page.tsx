'use client';

import { useState } from 'react';
import { AdSlot } from '@/components/AdSlot';
import { 
  TrendingUp, Building, Landmark, Percent, PieChart, 
  CreditCard, Home, Briefcase, Calculator, DollarSign, Wallet 
} from 'lucide-react';
import { CompoundInterest } from '@/components/calculators/CompoundInterest';
import { MortgageCalculator } from '@/components/calculators/MortgageCalculator';
import { IncomeTaxEstimator } from '@/components/calculators/IncomeTaxEstimator';
import { RentVsBuyCalculator } from '@/components/calculators/RentVsBuyCalculator';
import { ExtraPaymentCalculator } from '@/components/calculators/ExtraPaymentCalculator';
import { RetirementPlanner } from '@/components/calculators/RetirementPlanner';
import { InflationCalculator } from '@/components/calculators/InflationCalculator';
import { DebtPayoffCalculator } from '@/components/calculators/DebtPayoffCalculator';
import { CreditCardPayoffCalculator } from '@/components/calculators/CreditCardPayoffCalculator';
import { LoanAmortizationCalculator } from '@/components/calculators/LoanAmortizationCalculator';
import { InvestmentReturnCalculator } from '@/components/calculators/InvestmentReturnCalculator';
import { DividendIncomeCalculator } from '@/components/calculators/DividendIncomeCalculator';
import { PortfolioAllocationCalculator } from '@/components/calculators/PortfolioAllocationCalculator';
import { RebalancingCalculator } from '@/components/calculators/RebalancingCalculator';
import { TakeHomePayCalculator } from '@/components/calculators/TakeHomePayCalculator';
import { BudgetPlanner } from '@/components/calculators/BudgetPlanner';
import { NetWorthCalculator } from '@/components/calculators/NetWorthCalculator';
import { SafeWithdrawalCalculator } from '@/components/calculators/SafeWithdrawalCalculator';
import { BreakEvenCalculator } from '@/components/calculators/BreakEvenCalculator';
import { OpportunityCostCalculator } from '@/components/calculators/OpportunityCostCalculator';

// Placeholder components for future implementation
const PlaceholderCalc = ({ name }: { name: string }) => (
  <div className="text-center py-20 bg-slate-50 dark:bg-slate-800 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700">
     <Calculator className="mx-auto h-12 w-12 text-slate-400 mb-4" />
     <h3 className="text-lg font-medium text-slate-900 dark:text-white">Coming Soon: {name}</h3>
     <p className="text-slate-500 mt-2">This calculator is currently being built.</p>
  </div>
);

type CalculatorTab = {
  id: string;
  label: string;
  icon: any;
  component: React.ReactNode;
};

type CalculatorGroup = {
  title: string;
  items: CalculatorTab[];
};

export default function CalculatorsPage() {
  const [activeTab, setActiveTab] = useState('compound');

  const CALCULATOR_GROUPS: CalculatorGroup[] = [
     {
        title: "Core Personal Finance",
        items: [
           { id: 'compound', label: 'Compound Interest', icon: TrendingUp, component: <CompoundInterest /> },
           { id: 'retirement', label: 'Retirement Planner', icon: Briefcase, component: <RetirementPlanner /> },
           { id: 'inflation', label: 'Inflation', icon: Percent, component: <InflationCalculator /> },
        ]
     },
     {
        title: "Debt & Credit",
        items: [
           { id: 'debt-payoff', label: 'Debt Payoff (Snowball)', icon: CreditCard, component: <DebtPayoffCalculator /> },
           { id: 'credit-card', label: 'Credit Card Interest', icon: CreditCard, component: <CreditCardPayoffCalculator /> },
           { id: 'loan', label: 'Loan Amortization', icon: DollarSign, component: <LoanAmortizationCalculator /> },
        ]
     },
     {
        title: "Real Estate",
        items: [
           { id: 'mortgage', label: 'Mortgage Calculator', icon: Home, component: <MortgageCalculator /> },
           { id: 'rent-vs-buy', label: 'Rent vs Buy', icon: Building, component: <RentVsBuyCalculator /> },
           { id: 'extra-payment', label: 'Extra Payment', icon: DollarSign, component: <ExtraPaymentCalculator /> },
        ]
     },
     {
        title: "Investing",
        items: [
           { id: 'investment-return', label: 'Investment Return', icon: TrendingUp, component: <InvestmentReturnCalculator /> },
           { id: 'dividend', label: 'Dividend Income', icon: PieChart, component: <DividendIncomeCalculator /> },
           { id: 'allocation', label: 'Portfolio Allocation', icon: PieChart, component: <PortfolioAllocationCalculator /> },
           { id: 'rebalancing', label: 'Rebalancing', icon: PieChart, component: <RebalancingCalculator /> },
        ]
     },
     {
        title: "Tax & Cash Flow",
        items: [
           { id: 'tax', label: 'Income Tax Estimator', icon: Landmark, component: <IncomeTaxEstimator /> },
           { id: 'take-home', label: 'Take-Home Pay', icon: Wallet, component: <TakeHomePayCalculator /> },
           { id: 'budget', label: 'Budget / Cash Flow', icon: Calculator, component: <BudgetPlanner /> },
        ]
     },
     {
        title: "Advanced / FIRE",
        items: [
           { id: 'net-worth', label: 'Net Worth', icon: TrendingUp, component: <NetWorthCalculator /> },
           { id: 'safe-withdrawal', label: 'Safe Withdrawal Rate', icon: Briefcase, component: <SafeWithdrawalCalculator /> },
           { id: 'break-even', label: 'Break-Even Analysis', icon: Calculator, component: <BreakEvenCalculator /> },
           { id: 'opportunity', label: 'Opportunity Cost', icon: TrendingUp, component: <OpportunityCostCalculator /> },
        ]
     }
  ];

  // Helper to find active component
  const getActiveComponent = () => {
    for (const group of CALCULATOR_GROUPS) {
       const found = group.items.find(i => i.id === activeTab);
       if (found) return found.component;
    }
    return <CompoundInterest />;
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center lg:text-left">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white sm:text-5xl">
            Financial Calculators
          </h1>
          <p className="max-w-xl mt-5 text-xl text-slate-500 dark:text-slate-400">
             The ultimate suite of tools for your financial journey.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Navigation */}
          <div className="w-full lg:w-64 flex-shrink-0 space-y-6">
             <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-4 sticky top-24 max-h-[calc(100vh-100px)] overflow-y-auto">
                {CALCULATOR_GROUPS.map((group, idx) => (
                   <div key={idx} className="mb-6 last:mb-0">
                      <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-2">
                         {group.title}
                      </h3>
                      <div className="space-y-1">
                         {group.items.map((item) => (
                            <button
                              key={item.id}
                              onClick={() => setActiveTab(item.id)}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                                 activeTab === item.id 
                                 ? 'bg-blue-600 text-white shadow-md' 
                                 : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                              }`}
                            >
                               <item.icon className="h-4 w-4 flex-shrink-0" />
                               <span className="truncate">{item.label}</span>
                            </button>
                         ))}
                      </div>
                   </div>
                ))}
             </div>

             <div className="hidden lg:block sticky top-[calc(100vh-250px)]">
                <AdSlot variant="rectangle" />
             </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
             {getActiveComponent()}
          </div>
        </div>

        {/* SEO / Bottom Content */}
        <div className="mt-16 border-t border-slate-200 dark:border-slate-800 pt-12">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Financial Calculator Guide</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-600 dark:text-slate-400">
               <div>
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">The Rule of 72</h3>
                  <p className="mb-4">
                     A quick way to estimate how long it takes to double your money. Divide 72 by your annual interest rate. For example, at 7% return, money doubles in roughly 10 years (72 / 7 ≈ 10.2).
                  </p>
               </div>
               <div>
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">Inflation Impact</h3>
                  <p className="mb-4">
                     Remember that $1 million in 30 years won't buy as much as it does today. Historically, inflation averages about 3%. To maintain purchasing power, aim for returns above this benchmark.
                  </p>
               </div>
            </div>
        </div>
      </div>
    </div>
  );
}
