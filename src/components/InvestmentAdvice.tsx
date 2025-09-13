import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, TrendingUp, Target, DollarSign, Shield } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';
import { t } from '@/utils/translations';
import type { InvestmentRecommendation } from '@/types';

interface InvestmentAdviceProps {
  onBack: () => void;
}

export const InvestmentAdvice: React.FC<InvestmentAdviceProps> = ({ onBack }) => {
  const { user, language } = useUser();
  const [selectedRisk, setSelectedRisk] = useState<'low' | 'medium' | 'high'>(
    user?.preferences.riskTolerance || 'medium'
  );

  const getLearnMoreLink = (type: string, riskLevel: string) => {
    if (type === 'SIP') {
      switch (riskLevel) {
        case 'low':
          return 'https://groww.in/mutual-funds/top/best-low-risk-mutual-funds';
        case 'medium':
          return 'https://www.angelone.in/mutual-funds/category/moderate-risk-funds';
        case 'high':
          return 'https://www.angelone.in/mutual-funds/category/high-risk-funds';
        default:
          return 'https://groww.in/mutual-funds';
      }
    }
    if (type === 'PPF') return 'https://groww.in/ppf';
    if (type === 'FD') return 'https://groww.in/fixed-deposits';
    if (type === 'Stocks') return 'https://groww.in/stocks';
    return '#';
  };

  const recommendations: InvestmentRecommendation[] = [
    {
      type: 'SIP',
      amount: user?.type === 'student' ? 1000 : 5000,
      expectedReturn: selectedRisk === 'low' ? 8 : selectedRisk === 'medium' ? 12 : 15,
      riskLevel: selectedRisk,
      timeline: user?.type === 'student' ? '5+ years' : '10+ years',
      description: selectedRisk === 'low' 
        ? 'Invest in large-cap mutual funds through SIP for steady growth'
        : selectedRisk === 'medium'
        ? 'Diversified equity funds with balanced risk-return profile'
        : 'Small & mid-cap funds for aggressive growth potential'
    },
    {
      type: 'PPF',
      amount: user?.type === 'student' ? 500 : 12500,
      expectedReturn: 7.1,
      riskLevel: 'low',
      timeline: '15 years',
      description: 'Tax-free returns with 15-year lock-in period. Great for long-term wealth creation'
    },
    {
      type: 'FD',
      amount: user?.type === 'student' ? 2000 : 10000,
      expectedReturn: 6.5,
      riskLevel: 'low',
      timeline: '1-3 years',
      description: 'Safe investment option for emergency fund and short-term goals'
    }
  ];

  if (selectedRisk === 'high') {
    recommendations.push({
      type: 'Stocks',
      amount: user?.type === 'student' ? 2000 : 15000,
      expectedReturn: 18,
      riskLevel: 'high',
      timeline: '5+ years',
      description: 'Direct equity investment in fundamentally strong companies'
    });
  }

  const riskOptions = [
    { value: 'low' as const, label: t('lowRisk', language), color: 'bg-green-100 text-green-800' },
    { value: 'medium' as const, label: t('mediumRisk', language), color: 'bg-yellow-100 text-yellow-800' },
    { value: 'high' as const, label: t('highRisk', language), color: 'bg-red-100 text-red-800' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="outline" size="icon" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{t('investmentAdvice', language)}</h1>
            <p className="text-muted-foreground">Personalized investment recommendations for {user?.name}</p>
          </div>
        </div>

        {/* Risk Tolerance Selection */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              Risk Tolerance
            </CardTitle>
            <CardDescription>
              Select your risk appetite to get tailored recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              {riskOptions.map((option) => (
                <Button
                  key={option.value}
                  variant={selectedRisk === option.value ? 'default' : 'outline'}
                  onClick={() => setSelectedRisk(option.value)}
                  className="flex-1"
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Investment Recommendations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recommendations.map((rec, index) => (
            <Card key={index} className="relative">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {rec.type === 'SIP' && <TrendingUp className="w-5 h-5 text-primary" />}
                      {rec.type === 'PPF' && <Shield className="w-5 h-5 text-success" />}
                      {rec.type === 'FD' && <Shield className="w-5 h-5 text-muted-foreground" />}
                      {rec.type === 'Stocks' && <DollarSign className="w-5 h-5 text-red-500" />}
                      {rec.type}
                    </CardTitle>
                    <CardDescription className="mt-2">
                      {rec.description}
                    </CardDescription>
                  </div>
                  <Badge 
                    variant={rec.riskLevel === 'low' ? 'secondary' : rec.riskLevel === 'medium' ? 'outline' : 'destructive'}
                  >
                    {rec.riskLevel} risk
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Recommended Amount</p>
                    <p className="text-lg font-semibold">₹{rec.amount.toLocaleString('en-IN')}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Expected Return</p>
                    <p className="text-lg font-semibold text-success">{rec.expectedReturn}% p.a.</p>
                  </div>
                </div>
                
                <div>
                  <p className="text-sm text-muted-foreground">Investment Timeline</p>
                  <p className="font-medium">{rec.timeline}</p>
                </div>

                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="text-sm font-medium mb-1">Projected Value (5 years):</p>
                  <p className="text-lg font-bold text-primary">
                    ₹{Math.round(rec.amount * 12 * 5 * (1 + rec.expectedReturn / 100)).toLocaleString('en-IN')}
                  </p>
                </div>

                <Button 
                  className="w-full" 
                  variant="outline"
                  onClick={() => window.open(getLearnMoreLink(rec.type, rec.riskLevel), '_blank')}
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Investment Tips */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>💡 Investment Tips for {user?.type === 'student' ? 'Students' : 'Working Professionals'}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Key Principles:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Start investing early for compound growth</li>
                  <li>• Diversify across asset classes</li>
                  <li>• Stay invested for long-term goals</li>
                  <li>• Review and rebalance periodically</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">For {user?.type === 'student' ? 'Students' : 'Professionals'}:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {user?.type === 'student' ? (
                    <>
                      <li>• Start with small SIP amounts</li>
                      <li>• Focus on equity for long-term growth</li>
                      <li>• Build emergency fund first</li>
                      <li>• Learn about financial markets</li>
                    </>
                  ) : (
                    <>
                      <li>• Maximize employer PF contributions</li>
                      <li>• Use tax-saving investments (80C)</li>
                      <li>• Plan for retirement early</li>
                      <li>• Consider health insurance</li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};