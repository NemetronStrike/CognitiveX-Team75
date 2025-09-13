import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, PiggyBank, Target } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';
import { t } from '@/utils/translations';

interface SavingsCalculatorProps {
  onBack: () => void;
}

export const SavingsCalculator: React.FC<SavingsCalculatorProps> = ({ onBack }) => {
  const { language } = useUser();
  const [goalName, setGoalName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [currentAmount, setCurrentAmount] = useState('');
  const [monthlyContribution, setMonthlyContribution] = useState('');
  const [timeline, setTimeline] = useState('');
  const [results, setResults] = useState<{
    monthsToGoal: number;
    totalContributions: number;
    progressPercentage: number;
  } | null>(null);

  const calculateSavings = () => {
    const target = parseFloat(targetAmount) || 0;
    const current = parseFloat(currentAmount) || 0;
    const monthly = parseFloat(monthlyContribution) || 0;
    const timelineMonths = parseFloat(timeline) || 0;

    const remaining = target - current;
    
    let monthsToGoal = 0;
    if (monthly > 0) {
      monthsToGoal = Math.ceil(remaining / monthly);
    }

    const totalContributions = timelineMonths * monthly;
    const finalAmount = current + totalContributions;
    const progressPercentage = Math.min((finalAmount / target) * 100, 100);

    setResults({
      monthsToGoal,
      totalContributions,
      progressPercentage,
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
            <h1 className="text-2xl font-bold">{t('savingsCalculator', language)}</h1>
            <p className="text-muted-foreground">Plan and track your savings goals</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PiggyBank className="w-5 h-5" />
                Savings Goal Calculator
              </CardTitle>
              <CardDescription>
                Set your savings goal and track your progress
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="goalName">{t('savingsGoal', language)} Name</Label>
                <Input
                  id="goalName"
                  placeholder="Emergency Fund, Vacation, etc."
                  value={goalName}
                  onChange={(e) => setGoalName(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="targetAmount">{t('targetAmount', language)} (₹)</Label>
                  <Input
                    id="targetAmount"
                    type="number"
                    placeholder="100000"
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="currentAmount">{t('currentAmount', language)} (₹)</Label>
                  <Input
                    id="currentAmount"
                    type="number"
                    placeholder="20000"
                    value={currentAmount}
                    onChange={(e) => setCurrentAmount(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="monthlyContribution">{t('monthlyContribution', language)} (₹)</Label>
                  <Input
                    id="monthlyContribution"
                    type="number"
                    placeholder="5000"
                    value={monthlyContribution}
                    onChange={(e) => setMonthlyContribution(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="timeline">{t('timeline', language)}</Label>
                  <Input
                    id="timeline"
                    type="number"
                    placeholder="12"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                  />
                </div>
              </div>

              <Button onClick={calculateSavings} className="w-full">
                {t('calculate', language)}
              </Button>
            </CardContent>
          </Card>

          {/* Results */}
          {results && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Your Savings Plan
                </CardTitle>
                <CardDescription>
                  {goalName || 'Your Savings Goal'}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {results.progressPercentage.toFixed(1)}%
                  </div>
                  <Progress value={results.progressPercentage} className="w-full h-3" />
                  <p className="text-sm text-muted-foreground mt-2">
                    Progress towards your goal
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span className="text-muted-foreground">Target Amount</span>
                    <span className="font-semibold">₹{parseFloat(targetAmount || '0').toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span className="text-muted-foreground">Current Amount</span>
                    <span className="font-semibold">₹{parseFloat(currentAmount || '0').toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-success/10 rounded-lg">
                    <span className="text-muted-foreground">Monthly Savings</span>
                    <span className="font-semibold text-success">₹{parseFloat(monthlyContribution || '0').toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-primary/10 rounded-lg">
                    <span className="text-muted-foreground">Total Contributions</span>
                    <span className="font-semibold text-primary">₹{results.totalContributions.toLocaleString('en-IN')}</span>
                  </div>

                  {results.monthsToGoal > 0 && (
                    <div className="flex justify-between items-center p-3 bg-info/10 rounded-lg">
                      <span className="text-muted-foreground">Time to Goal</span>
                      <span className="font-semibold text-info">
                        {results.monthsToGoal} months ({Math.round(results.monthsToGoal / 12 * 10) / 10} years)
                      </span>
                    </div>
                  )}
                </div>

                <div className="bg-card border rounded-lg p-4">
                  <h4 className="font-medium mb-2">💡 Savings Tips:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Automate your savings with SIPs</li>
                    <li>• Consider high-yield savings accounts</li>
                    <li>• Review and adjust monthly contributions</li>
                    <li>• Track your progress regularly</li>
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