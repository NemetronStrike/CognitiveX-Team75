import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, Target, Plus, Trash2 } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';
import { t } from '@/utils/translations';
import type { BudgetCategory } from '@/types';

interface BudgetPlannerProps {
  onBack: () => void;
}

export const BudgetPlanner: React.FC<BudgetPlannerProps> = ({ onBack }) => {
  const { user, language } = useUser();
  const [income, setIncome] = useState('');
  const [categories, setCategories] = useState<BudgetCategory[]>([
    { id: '1', name: 'Housing', allocated: 0, spent: 0, percentage: 30 },
    { id: '2', name: 'Food & Dining', allocated: 0, spent: 0, percentage: 15 },
    { id: '3', name: 'Transportation', allocated: 0, spent: 0, percentage: 15 },
    { id: '4', name: 'Utilities', allocated: 0, spent: 0, percentage: 10 },
    { id: '5', name: 'Entertainment', allocated: 0, spent: 0, percentage: 10 },
    { id: '6', name: 'Savings', allocated: 0, spent: 0, percentage: 20 },
  ]);

  const calculateBudget = () => {
    const monthlyIncome = parseFloat(income) || 0;
    const updatedCategories = categories.map(cat => ({
      ...cat,
      allocated: Math.round((monthlyIncome * cat.percentage) / 100)
    }));
    setCategories(updatedCategories);
  };

  const updateCategorySpent = (id: string, spent: number) => {
    setCategories(prev => prev.map(cat => 
      cat.id === id ? { ...cat, spent } : cat
    ));
  };

  const updateCategoryPercentage = (id: string, percentage: number) => {
    const totalOtherPercentage = categories
      .filter(cat => cat.id !== id)
      .reduce((sum, cat) => sum + cat.percentage, 0);
    
    if (totalOtherPercentage + percentage <= 100) {
      setCategories(prev => prev.map(cat => 
        cat.id === id ? { ...cat, percentage } : cat
      ));
    }
  };

  const addCategory = () => {
    const newCategory: BudgetCategory = {
      id: Date.now().toString(),
      name: 'New Category',
      allocated: 0,
      spent: 0,
      percentage: 5
    };
    setCategories(prev => [...prev, newCategory]);
  };

  const removeCategory = (id: string) => {
    setCategories(prev => prev.filter(cat => cat.id !== id));
  };

  const totalAllocated = categories.reduce((sum, cat) => sum + cat.allocated, 0);
  const totalSpent = categories.reduce((sum, cat) => sum + cat.spent, 0);
  const totalPercentage = categories.reduce((sum, cat) => sum + cat.percentage, 0);

  const getProgressColor = (spent: number, allocated: number) => {
    const percentage = allocated > 0 ? (spent / allocated) * 100 : 0;
    if (percentage > 100) return 'bg-red-500';
    if (percentage > 80) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="outline" size="icon" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{t('budgetPlanner', language)}</h1>
            <p className="text-muted-foreground">Plan and track your monthly expenses</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Budget Setup */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Budget Setup
                </CardTitle>
                <CardDescription>
                  Set your monthly income and budget allocation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="income">Monthly Income (₹)</Label>
                  <Input
                    id="income"
                    type="number"
                    placeholder="50000"
                    value={income}
                    onChange={(e) => setIncome(e.target.value)}
                  />
                </div>

                <Button onClick={calculateBudget} className="w-full">
                  Calculate Budget
                </Button>

                {/* Budget Summary */}
                {totalAllocated > 0 && (
                  <div className="space-y-3 pt-4 border-t">
                    <h4 className="font-medium">Budget Summary</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Total Income</span>
                        <span className="font-medium">₹{parseFloat(income || '0').toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Total Allocated</span>
                        <span className="font-medium">₹{totalAllocated.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Total Spent</span>
                        <span className="font-medium">₹{totalSpent.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-sm font-semibold">
                        <span>Remaining</span>
                        <span className={totalSpent > totalAllocated ? 'text-red-600' : 'text-green-600'}>
                          ₹{(totalAllocated - totalSpent).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Budget allocation: {totalPercentage}%
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Budget Categories */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Budget Categories</CardTitle>
                    <CardDescription>
                      Track spending across different categories
                    </CardDescription>
                  </div>
                  <Button onClick={addCategory} size="sm" className="gap-2">
                    <Plus className="w-4 h-4" />
                    Add Category
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categories.map((category) => (
                    <div key={category.id} className="border rounded-lg p-4">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                        <div>
                          <Label>Category Name</Label>
                          <Input
                            value={category.name}
                            onChange={(e) => {
                              setCategories(prev => prev.map(cat =>
                                cat.id === category.id ? { ...cat, name: e.target.value } : cat
                              ));
                            }}
                          />
                        </div>

                        <div>
                          <Label>Percentage (%)</Label>
                          <Input
                            type="number"
                            min="0"
                            max="100"
                            value={category.percentage}
                            onChange={(e) => updateCategoryPercentage(category.id, parseFloat(e.target.value) || 0)}
                          />
                        </div>

                        <div>
                          <Label>Spent (₹)</Label>
                          <Input
                            type="number"
                            min="0"
                            value={category.spent}
                            onChange={(e) => updateCategorySpent(category.id, parseFloat(e.target.value) || 0)}
                          />
                        </div>

                        <div className="flex justify-end">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeCategory(category.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      {category.allocated > 0 && (
                        <div className="mt-4">
                          <div className="flex justify-between text-sm mb-2">
                            <span>₹{category.spent.toLocaleString('en-IN')} of ₹{category.allocated.toLocaleString('en-IN')}</span>
                            <span className={category.spent > category.allocated ? 'text-red-600' : 'text-muted-foreground'}>
                              {category.allocated > 0 ? Math.round((category.spent / category.allocated) * 100) : 0}%
                            </span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div
                              className={`h-2 rounded-full transition-all ${getProgressColor(category.spent, category.allocated)}`}
                              style={{ width: `${Math.min((category.spent / category.allocated) * 100, 100)}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Budget Tips */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>💡 Budget Tips for {user?.type === 'student' ? 'Students' : 'Professionals'}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">The 50/30/20 Rule:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• 50% - Needs (housing, food, utilities)</li>
                      <li>• 30% - Wants (entertainment, shopping)</li>
                      <li>• 20% - Savings & debt repayment</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Budgeting Best Practices:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Track every expense</li>
                      <li>• Review budget monthly</li>
                      <li>• Build an emergency fund</li>
                      <li>• Automate your savings</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};