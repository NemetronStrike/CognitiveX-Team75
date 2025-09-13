import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';
import { t } from '@/utils/translations';

const languages = [
  { code: 'en' as const, name: 'English', flag: '🇺🇸' },
  { code: 'hi' as const, name: 'हिंदी', flag: '🇮🇳' },
  { code: 'te' as const, name: 'తెలుగు', flag: '🇮🇳' },
];

interface LanguageSelectorProps {
  onNext: () => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ onNext }) => {
  const { language, setLanguage } = useUser();
  const [selected, setSelected] = useState<'en' | 'hi' | 'te'>(language);

  const handleContinue = () => {
    setLanguage(selected);
    onNext();
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
            <Globe className="w-8 h-8 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold">{t('selectLanguage', selected)}</CardTitle>
          <CardDescription>
            Choose your preferred language for CoinWise Bot
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3">
            {languages.map((lang) => (
              <Button
                key={lang.code}
                variant={selected === lang.code ? 'default' : 'outline'}
                className="w-full justify-start h-14 text-left"
                onClick={() => setSelected(lang.code)}
              >
                <span className="text-2xl mr-3">{lang.flag}</span>
                <span className="text-lg">{lang.name}</span>
              </Button>
            ))}
          </div>
          <Button 
            onClick={handleContinue} 
            className="w-full mt-6"
            size="lg"
          >
            {t('continue', selected)}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};