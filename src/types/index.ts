export interface User {
  id: string;
  name: string;
  type: 'student' | 'working';
  language: 'en' | 'hi' | 'te';
  preferences: {
    riskTolerance: 'low' | 'medium' | 'high';
    investmentGoals: string[];
  };
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  language: 'en' | 'hi' | 'te';
}

export interface TaxCalculation {
  income: number;
  deductions: number;
  taxableIncome: number;
  tax: number;
  regime: 'old' | 'new';
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  monthlyContribution: number;
  timeline: number; // in months
}

export interface BudgetCategory {
  id: string;
  name: string;
  allocated: number;
  spent: number;
  percentage: number;
}

export interface InvestmentRecommendation {
  type: 'SIP' | 'FD' | 'PPF' | 'Stocks' | 'Bonds';
  amount: number;
  expectedReturn: number;
  riskLevel: 'low' | 'medium' | 'high';
  timeline: string;
  description: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  url: string;
  publishedAt: Date;
  category: 'market' | 'economy' | 'policy' | 'company';
}