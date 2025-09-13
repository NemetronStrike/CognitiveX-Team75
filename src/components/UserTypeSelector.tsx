import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { GraduationCap, Briefcase } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';
import { t } from '@/utils/translations';
import type { User } from '@/types';

interface UserTypeSelectorProps {
  onNext: () => void;
  onBack: () => void;
}

export const UserTypeSelector: React.FC<UserTypeSelectorProps> = ({ onNext, onBack }) => {
  const { language, setUser } = useUser();
  const [selectedType, setSelectedType] = useState<'student' | 'working' | null>(null);
  const [name, setName] = useState('');

  const handleContinue = () => {
    if (selectedType && name.trim()) {
      const newUser: User = {
        id: Date.now().toString(),
        name: name.trim(),
        type: selectedType,
        language,
        preferences: {
          riskTolerance: selectedType === 'student' ? 'low' : 'medium',
          investmentGoals: [],
        },
      };
      setUser(newUser);
      onNext();
    }
  };

  const userTypes = [
    {
      type: 'student' as const,
      title: t('student', language),
      description: 'Perfect for learning about personal finance',
      icon: GraduationCap,
    },
    {
      type: 'working' as const,
      title: t('working', language),
      description: 'Ideal for managing your career finances',
      icon: Briefcase,
    },
  ];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">{t('selectUserType', language)}</CardTitle>
          <CardDescription>
            Tell us about yourself to get personalized advice
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label htmlFor="name" className="text-sm font-medium">
              {t('name', language)}
            </Label>
            <Input
              id="name"
              placeholder={t('enterName', language)}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1"
            />
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium">User Type</Label>
            {userTypes.map((userType) => {
              const IconComponent = userType.icon;
              return (
                <Button
                  key={userType.type}
                  variant={selectedType === userType.type ? 'default' : 'outline'}
                  className="w-full justify-start h-16 text-left"
                  onClick={() => setSelectedType(userType.type)}
                >
                  <IconComponent className="w-6 h-6 mr-3" />
                  <div>
                    <div className="font-semibold">{userType.title}</div>
                    <div className="text-sm opacity-70">{userType.description}</div>
                  </div>
                </Button>
              );
            })}
          </div>

          <div className="flex gap-3 pt-4">
            <Button variant="outline" onClick={onBack} className="flex-1">
              {t('back', language)}
            </Button>
            <Button 
              onClick={handleContinue} 
              disabled={!selectedType || !name.trim()}
              className="flex-1"
            >
              {t('continue', language)}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};