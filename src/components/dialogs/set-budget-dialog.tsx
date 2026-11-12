import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Target, TrendingUp, AlertTriangle, Check } from 'lucide-react';
import { useToast } from '../ui/notification-system';

interface SetBudgetDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onBudgetUpdate?: (budgets: Record<string, number>) => void;
}

const budgetCategories = [
  { id: 'food', name: 'Food & Dining', icon: '🍕', currentSpend: 850, suggested: 800 },
  { id: 'transport', name: 'Transportation', icon: '🚗', currentSpend: 420, suggested: 400 },
  { id: 'shopping', name: 'Shopping', icon: '🛍️', currentSpend: 680, suggested: 500 },
  { id: 'bills', name: 'Bills & Utilities', icon: '⚡', currentSpend: 1200, suggested: 1200 },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬', currentSpend: 290, suggested: 300 },
  { id: 'health', name: 'Health & Fitness', icon: '💊', currentSpend: 150, suggested: 200 },
  { id: 'travel', name: 'Travel', icon: '✈️', currentSpend: 0, suggested: 300 },
  { id: 'savings', name: 'Savings Goal', icon: '💰', currentSpend: 0, suggested: 1000 },
];

export function SetBudgetDialog({ open, onOpenChange, onBudgetUpdate }: SetBudgetDialogProps) {
  const [budgetPeriod, setBudgetPeriod] = useState('monthly');
  const [budgets, setBudgets] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleBudgetChange = (categoryId: string, amount: string) => {
    setBudgets(prev => ({ ...prev, [categoryId]: amount }));
  };

  const getTotalBudget = () => {
    return Object.values(budgets).reduce((total, amount) => {
      return total + (parseFloat(amount) || 0);
    }, 0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const activeBudgets = Object.entries(budgets).filter(([_, amount]) => amount && parseFloat(amount) > 0);
    
    if (activeBudgets.length === 0) {
      toast.error('Budget Required', 'Please set at least one budget category');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success('Budget Set Successfully', `Budget configured for ${activeBudgets.length} categories!`);
    
    // Reset form
    setBudgets({});
    setBudgetPeriod('monthly');
    setIsLoading(false);
    onOpenChange(false);
    
    // Update budget if onBudgetUpdate is provided
    if (onBudgetUpdate) {
      const updatedBudgets = activeBudgets.reduce((acc, [id, amount]) => {
        acc[id] = parseFloat(amount);
        return acc;
      }, {} as Record<string, number>);
      onBudgetUpdate(updatedBudgets);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Set Budget Goals
          </DialogTitle>
          <DialogDescription>
            Create spending limits to help you stay on track with your financial goals.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-6 py-4">
            <div className="grid gap-2">
              <Label htmlFor="budget-period">Budget Period</Label>
              <Select value={budgetPeriod} onValueChange={setBudgetPeriod}>
                <SelectTrigger>
                  <SelectValue placeholder="Select period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-4">
              <div className="flex items-center justify-between">
                <Label>Budget Categories</Label>
                {getTotalBudget() > 0 && (
                  <Badge variant="secondary">
                    Total: ${getTotalBudget().toLocaleString()}
                  </Badge>
                )}
              </div>
              
              <div className="grid gap-3">
                {budgetCategories.map((category) => {
                  const budgetAmount = budgets[category.id] || '';
                  const currentBudget = parseFloat(budgetAmount) || 0;
                  const isOverSuggested = currentBudget > category.suggested;
                  
                  return (
                    <Card key={category.id} className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{category.icon}</span>
                          <div>
                            <h4 className="font-medium">{category.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              Current: ${category.currentSpend} • Suggested: ${category.suggested}
                            </p>
                          </div>
                        </div>
                        {isOverSuggested && currentBudget > 0 && (
                          <AlertTriangle className="w-4 h-4 text-orange-500" />
                        )}
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          step="0.01"
                          placeholder={`$${category.suggested}`}
                          value={budgetAmount}
                          onChange={(e) => handleBudgetChange(category.id, e.target.value)}
                          className="flex-1"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => handleBudgetChange(category.id, category.suggested.toString())}
                        >
                          Use Suggested
                        </Button>
                      </div>
                      
                      {currentBudget > 0 && (
                        <div className="mt-2 text-xs text-muted-foreground">
                          {currentBudget > category.currentSpend ? (
                            <span className="text-green-600 flex items-center gap-1">
                              <TrendingUp className="w-3 h-3" />
                              ${(currentBudget - category.currentSpend).toFixed(2)} above current spending
                            </span>
                          ) : (
                            <span className="text-orange-600 flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" />
                              ${(category.currentSpend - currentBudget).toFixed(2)} over budget
                            </span>
                          )}
                        </div>
                      )}
                    </Card>
                  );
                })}
              </div>
            </div>

            {getTotalBudget() > 0 && (
              <Card className="bg-primary/5 border-primary/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Budget Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Budget:</span>
                    <span className="font-semibold">${getTotalBudget().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Current Spending:</span>
                    <span className="font-semibold">
                      ${budgetCategories.reduce((sum, cat) => sum + cat.currentSpend, 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span>Difference:</span>
                    <span className={`font-semibold ${
                      getTotalBudget() > budgetCategories.reduce((sum, cat) => sum + cat.currentSpend, 0)
                        ? 'text-green-600' 
                        : 'text-red-600'
                    }`}>
                      ${(getTotalBudget() - budgetCategories.reduce((sum, cat) => sum + cat.currentSpend, 0)).toLocaleString()}
                    </span>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>Setting Budget...</>
              ) : (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Set Budget
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}