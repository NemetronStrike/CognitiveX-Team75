import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Calculator, 
  PiggyBank, 
  TrendingUp, 
  Newspaper, 
  Target, 
  MessageCircle,
  Settings,
  ChevronRight
} from 'lucide-react';
import { useUser } from '@/contexts/UserContext';
import { t } from '@/utils/translations';
import { TaxCalculator } from './calculators/TaxCalculator';
import { SavingsCalculator } from './calculators/SavingsCalculator';
import { InvestmentAdvice } from './InvestmentAdvice';
import { FinancialNews } from './FinancialNews';
import { BudgetPlanner } from './BudgetPlanner';
import { ChatInterface } from './ChatInterface';

type ActiveView = 'dashboard' | 'tax-calculator' | 'savings-calculator' | 'investment-advice' | 'financial-news' | 'budget-planner' | 'chat';

export const Dashboard: React.FC = () => {
  const { user, language, setUser } = useUser();
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');

  if (!user) return null;

  const features = [
    {
      id: 'tax-calculator' as const,
      title: t('taxCalculator', language),
      description: 'Calculate your income tax with both regimes',
      icon: Calculator,
      color: 'bg-blue-500/10 text-blue-600',
    },
    {
      id: 'savings-calculator' as const,
      title: t('savingsCalculator', language),
      description: 'Plan and track your savings goals',
      icon: PiggyBank,
      color: 'bg-green-500/10 text-green-600',
    },
    {
      id: 'investment-advice' as const,
      title: t('investmentAdvice', language),
      description: 'Get personalized investment recommendations',
      icon: TrendingUp,
      color: 'bg-purple-500/10 text-purple-600',
    },
    {
      id: 'financial-news' as const,
      title: t('financialNews', language),
      description: 'Stay updated with latest financial news',
      icon: Newspaper,
      color: 'bg-orange-500/10 text-orange-600',
    },
    {
      id: 'budget-planner' as const,
      title: t('budgetPlanner', language),
      description: 'Create and manage your monthly budget',
      icon: Target,
      color: 'bg-red-500/10 text-red-600',
    },
    {
      id: 'chat' as const,
      title: t('chatBot', language),
      description: 'Ask questions about personal finance',
      icon: MessageCircle,
      color: 'bg-indigo-500/10 text-indigo-600',
    },
  ];

  const renderActiveView = () => {
    switch (activeView) {
      case 'tax-calculator':
        return <TaxCalculator onBack={() => setActiveView('dashboard')} />;
      case 'savings-calculator':
        return <SavingsCalculator onBack={() => setActiveView('dashboard')} />;
      case 'investment-advice':
        return <InvestmentAdvice onBack={() => setActiveView('dashboard')} />;
      case 'financial-news':
        return <FinancialNews onBack={() => setActiveView('dashboard')} />;
      case 'budget-planner':
        return <BudgetPlanner onBack={() => setActiveView('dashboard')} />;
      case 'chat':
        return <ChatInterface onBack={() => setActiveView('dashboard')} />;
      default:
        return null;
    }
  };

  if (activeView !== 'dashboard') {
    return renderActiveView();
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                {t('welcome', language)}, {user.name}!
              </h1>
              <p className="text-muted-foreground mt-1">
                {t('appName', language)} - Your Personal Finance Assistant
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setUser(null)}
            >
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <Card 
                key={feature.id}
                className="cursor-pointer transition-all hover:shadow-md hover:-translate-y-1"
                onClick={() => setActiveView(feature.id)}
              >
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-3`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Button variant="ghost" className="w-full justify-between p-0 h-auto">
                    <span className="text-primary font-medium">Get Started</span>
                    <ChevronRight className="w-4 h-4 text-primary" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};