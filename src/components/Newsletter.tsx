import React, { useState } from 'react';
import { Mail, Check } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Newsletter: React.FC = () => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 rounded-lg shadow-md p-6 text-white">
      <div className="flex items-center space-x-2 rtl:space-x-reverse mb-4">
        <Mail className="h-6 w-6" />
        <h3 className="text-xl font-bold">{t('newsletter')}</h3>
      </div>

      {subscribed ? (
        <div className="flex items-center space-x-2 rtl:space-x-reverse text-green-100">
          <Check className="h-5 w-5" />
          <span>Merci pour votre abonnement ! / شكراً لاشتراكك!</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('emailPlaceholder')}
              className="w-full px-4 py-2 border border-blue-500 rounded-lg focus:ring-2 focus:ring-blue-300 focus:border-transparent bg-white/10 backdrop-blur-sm placeholder-blue-100 text-white"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-white text-blue-600 py-2 px-4 rounded-lg font-medium hover:bg-blue-50 transition-colors duration-200"
          >
            {t('subscribe')}
          </button>
        </form>
      )}
    </div>
  );
};

export default Newsletter;