import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ArrowLeft, Send, MessageCircle, Bot, User } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';
import { t } from '@/utils/translations';
import type { ChatMessage } from '@/types';

interface ChatInterfaceProps {
  onBack: () => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ onBack }) => {
  const { user, language } = useUser();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'bot',
      content: `Hello ${user?.name}! I'm CoinWise Bot, your personal finance assistant. I can help you with investment advice, tax planning, budgeting, and answer any financial questions you have. How can I help you today?`,
      timestamp: new Date(),
      language: language
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const generateBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // Simple keyword-based responses
    if (message.includes('tax') || message.includes('income tax')) {
      return `Great question about taxes! As a ${user?.type}, here are some key tax tips:

${user?.type === 'student' 
  ? '• No tax if income is below ₹2.5 lakhs\n• Claim deduction for tuition fees under 80C\n• Part-time income from internships is taxable'
  : '• Use the new tax regime if you don\'t have many deductions\n• Maximize 80C deductions (₹1.5 lakhs)\n• Consider tax-saving mutual funds (ELSS)'
}

Would you like me to help you calculate your taxes using our Tax Calculator?`;
    }

    if (message.includes('invest') || message.includes('investment')) {
      return `Excellent! Investment is key to building wealth. Based on your profile as a ${user?.type}, here's what I recommend:

${user?.type === 'student'
  ? '• Start with small SIP amounts (₹500-1000)\n• Focus on equity mutual funds for long-term growth\n• Build emergency fund first (3-6 months expenses)\n• Learn about different investment options'
  : '• Increase SIP amounts (₹5000-10000)\n• Diversify across large-cap, mid-cap funds\n• Consider ELSS for tax savings\n• Plan for retirement with PPF/NPS'
}

Check out our Investment Advice section for personalized recommendations!`;
    }

    if (message.includes('budget') || message.includes('expense')) {
      return `Smart thinking! Budgeting is the foundation of financial health. Here's the 50/30/20 rule:

• 50% - Needs (rent, food, utilities)
• 30% - Wants (entertainment, shopping)  
• 20% - Savings & investments

${user?.type === 'student' 
  ? 'As a student, focus on tracking small expenses - they add up quickly!'
  : 'As a working professional, automate your savings first, then budget the rest.'
}

Try our Budget Planner to create your personalized budget!`;
    }

    if (message.includes('save') || message.includes('saving')) {
      return `Saving money is crucial! Here are some tips for ${user?.type}s:

${user?.type === 'student'
  ? '• Use student discounts everywhere\n• Cook meals instead of ordering out\n• Share textbooks and resources\n• Look for free entertainment options\n• Start a small emergency fund'
  : '• Automate transfers to savings account\n• Use the pay-yourself-first principle\n• Compare prices before big purchases\n• Cancel unused subscriptions\n• Negotiate better rates for services'
}

Use our Savings Calculator to set and track your savings goals!`;
    }

    if (message.includes('emergency fund')) {
      return `Emergency funds are essential! Here's what you need to know:

Target Amount: ${user?.type === 'student' ? '3-6 months of expenses' : '6-12 months of expenses'}
Where to keep it: High-yield savings account or liquid funds
Don't invest it: Emergency funds should be easily accessible

${user?.type === 'student' 
  ? 'Start small - even ₹1000/month can build a good emergency fund!'
  : 'Aim for ₹5-10 lakhs depending on your lifestyle and family size.'
}

Remember: This money is only for real emergencies, not for wants!`;
    }

    if (message.includes('loan') || message.includes('debt')) {
      return `Managing debt is important for financial health. Here's my advice:

• List all debts with interest rates
• Pay minimums on all, extra on highest interest debt
• Consider debt consolidation if beneficial
• Avoid taking new debt while paying off existing

${user?.type === 'student' 
  ? 'Be careful with education loans - understand repayment terms and explore scholarships!'
  : 'Prioritize high-interest debt like credit cards. Consider prepaying home loans if you have surplus funds.'
}

Need help creating a debt repayment plan? I can guide you through it!`;
    }

    if (message.includes('mutual fund') || message.includes('sip')) {
      return `Mutual funds are great for wealth building! Here's what you should know:

SIP Benefits:
• Rupee cost averaging
• Disciplined investing
• No need to time the market
• Start with as little as ₹500

${user?.type === 'student'
  ? 'Recommended funds:\n• Large-cap funds (safe)\n• Index funds (low cost)\n• Start with ₹1000 SIP'
  : 'Recommended allocation:\n• 60% Large-cap funds\n• 30% Mid-cap funds\n• 10% Small-cap funds'
}

Always invest for the long term (5+ years) for best results!`;
    }

    // Default response
    return `That's an interesting question! As your financial assistant, I can help you with:

• Tax planning and calculations
• Investment advice and SIP recommendations  
• Budget planning and expense tracking
• Savings goal setting
• Emergency fund planning
• Debt management strategies
• Financial news and market updates

Could you be more specific about what financial topic you'd like help with? I'm here to provide personalized advice based on your profile as a ${user?.type}.`;
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
      language: language
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5000/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: inputMessage }),
      });
      const data = await response.json();
      const botResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: data.response || 'Sorry, I could not generate a response.',
        timestamp: new Date(),
        language: language
      };
      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      const botResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: 'Error connecting to backend.',
        timestamp: new Date(),
        language: language
      };
      setMessages(prev => [...prev, botResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" onClick={onBack}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold">{t('chatBot', language)}</h1>
                <p className="text-sm text-muted-foreground">Personal Finance Assistant</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 container mx-auto px-4 py-4">
        <Card className="h-[calc(100vh-200px)] flex flex-col">
          <CardHeader className="flex-shrink-0">
            <CardTitle className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              CoinWise Financial Assistant
            </CardTitle>
            <CardDescription>
              Ask me anything about personal finance, investments, taxes, or budgeting
            </CardDescription>
          </CardHeader>
          
          <CardContent className="flex-1 flex flex-col p-0">
            <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex gap-3 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.type === 'user' 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {message.type === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                      </div>
                      <div className={`rounded-lg p-3 ${
                        message.type === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      }`}>
                        <div className="whitespace-pre-wrap text-sm leading-relaxed">
                          {message.content}
                        </div>
                        <div className="text-xs opacity-70 mt-2">
                          {message.timestamp.toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-3 justify-start">
                    <div className="flex gap-3 max-w-[80%]">
                      <div className="w-8 h-8 bg-muted text-muted-foreground rounded-full flex items-center justify-center">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="bg-muted rounded-lg p-3">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-bounce" />
                          <div className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                          <div className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
            
            {/* Input Area */}
            <div className="border-t border-border p-4">
              <div className="flex gap-2">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={t('askQuestion', language)}
                  className="flex-1"
                  disabled={isLoading}
                />
                <Button 
                  onClick={handleSendMessage} 
                  disabled={!inputMessage.trim() || isLoading}
                  size="icon"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};