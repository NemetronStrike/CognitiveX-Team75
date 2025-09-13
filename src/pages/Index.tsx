import { useState } from 'react';
import { useUser } from '@/contexts/UserContext';
import { LanguageSelector } from '@/components/LanguageSelector';
import { UserTypeSelector } from '@/components/UserTypeSelector';
import { Dashboard } from '@/components/Dashboard';

type OnboardingStep = 'language' | 'userType' | 'dashboard';

const Index = () => {
  const { user } = useUser();
  const [step, setStep] = useState<OnboardingStep>(user ? 'dashboard' : 'language');

  const renderStep = () => {
    switch (step) {
      case 'language':
        return <LanguageSelector onNext={() => setStep('userType')} />;
      case 'userType':
        return (
          <UserTypeSelector
            onNext={() => setStep('dashboard')}
            onBack={() => setStep('language')}
          />
        );
      case 'dashboard':
        return <Dashboard />;
      default:
        return <LanguageSelector onNext={() => setStep('userType')} />;
    }
  };

  return renderStep();
};

export default Index;
