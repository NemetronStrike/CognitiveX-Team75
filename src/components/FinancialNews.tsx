import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Newspaper, ExternalLink, TrendingUp, Building2, Gavel } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';
import { t } from '@/utils/translations';
import type { NewsItem } from '@/types';

interface FinancialNewsProps {
  onBack: () => void;
}

export const FinancialNews: React.FC<FinancialNewsProps> = ({ onBack }) => {
  const { language } = useUser();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'market' | 'economy' | 'policy' | 'company'>('all');
  const [news, setNews] = useState<NewsItem[]>([]);

  // Mock financial news data
  useEffect(() => {
    const mockNews: NewsItem[] = [
      {
        id: '1',
        title: 'Sensex Hits New All-Time High of 75,000 Points',
        summary: 'Indian stock markets continue their bullish run with banking and IT sectors leading the charge.',
        url: '#',
        publishedAt: new Date('2024-01-15'),
        category: 'market'
      },
      {
        id: '2', 
        title: 'RBI Maintains Repo Rate at 6.5% in Latest Policy Meet',
        summary: 'Reserve Bank keeps policy rates unchanged, focuses on inflation management and growth sustainability.',
        url: '#',
        publishedAt: new Date('2024-01-14'),
        category: 'policy'
      },
      {
        id: '3',
        title: 'Budget 2024: New Tax Regime Gets Major Overhaul',
        summary: 'Finance Minister announces significant changes to income tax slabs and deduction limits.',
        url: '#',
        publishedAt: new Date('2024-01-13'),
        category: 'policy'
      },
      {
        id: '4',
        title: 'Tata Group Plans ₹1 Lakh Crore Investment in Renewable Energy',
        summary: 'Conglomerate announces massive green energy push as part of net-zero commitment by 2045.',
        url: '#',
        publishedAt: new Date('2024-01-12'),
        category: 'company'
      },
      {
        id: '5',
        title: 'India GDP Growth Projected at 7.2% for FY25',
        summary: 'Economic Survey highlights strong domestic consumption and investment-led growth momentum.',
        url: '#',
        publishedAt: new Date('2024-01-11'),
        category: 'economy'
      },
      {
        id: '6',
        title: 'Cryptocurrency Regulations: New Framework Announced',
        summary: 'Government releases comprehensive guidelines for digital asset trading and taxation.',
        url: '#',
        publishedAt: new Date('2024-01-10'),
        category: 'policy'
      },
      {
        id: '7',
        title: 'SBI Reports Record Quarterly Profits of ₹15,000 Crores',
        summary: 'State Bank of India posts highest-ever quarterly earnings driven by credit growth and NII expansion.',
        url: '#',
        publishedAt: new Date('2024-01-09'),
        category: 'company'
      },
      {
        id: '8',
        title: 'Gold Prices Surge to ₹65,000 Per 10 Grams',
        summary: 'Precious metal hits new highs amid global uncertainty and strong domestic demand.',
        url: '#',
        publishedAt: new Date('2024-01-08'),
        category: 'market'
      }
    ];
    setNews(mockNews);
  }, []);

  const categories = [
    { value: 'all' as const, label: 'All News', icon: Newspaper },
    { value: 'market' as const, label: 'Markets', icon: TrendingUp },
    { value: 'economy' as const, label: 'Economy', icon: Building2 },
    { value: 'policy' as const, label: 'Policy', icon: Gavel },
    { value: 'company' as const, label: 'Companies', icon: Building2 }
  ];

  const filteredNews = selectedCategory === 'all' 
    ? news 
    : news.filter(item => item.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'market': return 'bg-blue-100 text-blue-800';
      case 'economy': return 'bg-green-100 text-green-800';
      case 'policy': return 'bg-purple-100 text-purple-800';
      case 'company': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="outline" size="icon" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{t('financialNews', language)}</h1>
            <p className="text-muted-foreground">Stay updated with latest financial developments</p>
          </div>
        </div>

        {/* Category Filter */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>News Categories</CardTitle>
            <CardDescription>Filter news by category</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <Button
                    key={category.value}
                    variant={selectedCategory === category.value ? 'default' : 'outline'}
                    onClick={() => setSelectedCategory(category.value)}
                    className="gap-2"
                  >
                    <IconComponent className="w-4 h-4" />
                    {category.label}
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* News List */}
        <div className="space-y-4">
          {filteredNews.map((item) => (
            <Card key={item.id} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={getCategoryColor(item.category)}>
                        {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {item.publishedAt.toLocaleDateString()}
                      </span>
                    </div>
                    <CardTitle className="text-lg leading-tight">{item.title}</CardTitle>
                  </div>
                  <ExternalLink className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.summary}
                </p>
                <Button variant="ghost" className="mt-3 p-0 h-auto text-primary">
                  Read Full Article →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Market Summary Card */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Today's Market Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-muted-foreground">Sensex</p>
                <p className="text-lg font-semibold text-green-600">75,124</p>
                <p className="text-xs text-green-600">+1.2%</p>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-muted-foreground">Nifty</p>
                <p className="text-lg font-semibold text-green-600">22,893</p>
                <p className="text-xs text-green-600">+1.1%</p>
              </div>
              <div className="text-center p-3 bg-yellow-50 rounded-lg">
                <p className="text-sm text-muted-foreground">USD/INR</p>
                <p className="text-lg font-semibold text-yellow-600">83.12</p>
                <p className="text-xs text-yellow-600">-0.1%</p>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-muted-foreground">Gold</p>
                <p className="text-lg font-semibold text-green-600">₹65,240</p>
                <p className="text-xs text-green-600">+0.8%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};