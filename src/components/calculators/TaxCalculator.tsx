import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ArrowLeft, Calculator } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';
import { t } from '@/utils/translations';
import type { TaxCalculation } from '@/types';

interface TaxCalculatorProps {
  onBack: () => void;
}

export const TaxCalculator: React.FC<TaxCalculatorProps> = ({ onBack }) => {
  const { language } = useUser();
  const [income, setIncome] = useState('');
  const [deductions, setDeductions] = useState('');
  const [regime, setRegime] = useState<'old' | 'new'>('new');
  const [result, setResult] = useState<TaxCalculation | null>(null);

  const calculateTax = () => {
    const annualIncome = parseFloat(income) || 0;
    const totalDeductions = parseFloat(deductions) || 0;
    
    let taxableIncome: number;
    let tax: number;

    if (regime === 'new') {
      // New regime - no deductions except standard deduction of 50,000
      taxableIncome = Math.max(0, annualIncome - 50000);
      
      // New regime slabs (2023-24)
      if (taxableIncome <= 300000) {
        tax = 0;
      } else if (taxableIncome <= 600000) {
        tax = (taxableIncome - 300000) * 0.05;
      } else if (taxableIncome <= 900000) {
        tax = 15000 + (taxableIncome - 600000) * 0.10;
      } else if (taxableIncome <= 1200000) {
        tax = 45000 + (taxableIncome - 900000) * 0.15;
      } else if (taxableIncome <= 1500000) {
        tax = 90000 + (taxableIncome - 1200000) * 0.20;
      } else {
        tax = 150000 + (taxableIncome - 1500000) * 0.30;
      }
    } else {
      // Old regime with deductions
      taxableIncome = Math.max(0, annualIncome - totalDeductions);
      
      // Old regime slabs
      if (taxableIncome <= 250000) {
        tax = 0;
      } else if (taxableIncome <= 500000) {
        tax = (taxableIncome - 250000) * 0.05;
      } else if (taxableIncome <= 1000000) {
        tax = 12500 + (taxableIncome - 500000) * 0.20;
      } else {
        tax = 112500 + (taxableIncome - 1000000) * 0.30;
      }
    }

    // Add 4% cess
    tax = tax * 1.04;

    setResult({
      income: annualIncome,
      deductions: regime === 'new' ? 50000 : totalDeductions,
      taxableIncome,
      tax: Math.round(tax),
      regime,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="outline" size="icon" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{t('taxCalculator', language)}</h1>
            <p className="text-muted-foreground">Calculate your income tax for FY 2023-24</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="w-5 h-5" />
                Tax Calculator
              </CardTitle>
              <CardDescription>
                Enter your income and deductions to calculate tax
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="income">{t('income', language)} (₹)</Label>
                <Input
                  id="income"
                  type="number"
                  placeholder="1000000"
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                />
              </div>

              <div>
                <Label className="text-sm font-medium">{t('taxRegime', language)}</Label>
                <RadioGroup value={regime} onValueChange={(value) => setRegime(value as 'old' | 'new')}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="new" id="new" />
                    <Label htmlFor="new">{t('newRegime', language)}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="old" id="old" />
                    <Label htmlFor="old">{t('oldRegime', language)}</Label>
                  </div>
                </RadioGroup>
              </div>

              {regime === 'old' && (
                <div>
                  <Label htmlFor="deductions">{t('deductions', language)} (₹)</Label>
                  <Input
                    id="deductions"
                    type="number"
                    placeholder="150000"
                    value={deductions}
                    onChange={(e) => setDeductions(e.target.value)}
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Include 80C, 80D, HRA, etc.
                  </p>
                </div>
              )}

              <Button onClick={calculateTax} className="w-full">
                {t('calculate', language)}
              </Button>
            </CardContent>
          </Card>

          {/* Results */}
          {result && (
            <Card>
              <CardHeader>
                <CardTitle>Tax Calculation Result</CardTitle>
                <CardDescription>
                  {regime === 'new' ? t('newRegime', language) : t('oldRegime', language)}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Annual Income</span>
                    <span className="font-medium">₹{result.income.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Deductions</span>
                    <span className="font-medium">₹{result.deductions.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between border-t pt-3">
                    <span className="text-muted-foreground">{t('taxableIncome', language)}</span>
                    <span className="font-medium">₹{result.taxableIncome.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between border-t pt-3">
                    <span className="font-semibold">{t('totalTax', language)}</span>
                    <span className="font-bold text-lg text-primary">₹{result.tax.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2">Tax Breakdown:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Income Tax: ₹{Math.round(result.tax / 1.04).toLocaleString('en-IN')}</li>
                    <li>• Health & Education Cess (4%): ₹{Math.round(result.tax - result.tax / 1.04).toLocaleString('en-IN')}</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};