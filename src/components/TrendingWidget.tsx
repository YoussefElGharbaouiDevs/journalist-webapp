import React from 'react';
import { TrendingUp, Clock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { mockArticles } from '../data/mockData';

const TrendingWidget: React.FC = () => {
  const { language, t } = useLanguage();
  const trendingArticles = mockArticles.filter(article => article.trending).slice(0, 5);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <div className="flex items-center space-x-2 rtl:space-x-reverse mb-6">
        <TrendingUp className="h-6 w-6 text-orange-500" />
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{t('trending')}</h3>
      </div>

      <div className="space-y-4">
        {trendingArticles.map((article, index) => (
          <div key={article.id} className="flex items-start space-x-3 rtl:space-x-reverse p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors duration-200">
            <span className="flex-shrink-0 w-8 h-8 bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400 rounded-full flex items-center justify-center text-sm font-bold">
              {index + 1}
            </span>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-gray-900 dark:text-white line-clamp-2 mb-1">
                {article.title[language]}
              </h4>
              <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 space-x-2 rtl:space-x-reverse">
                <span className="capitalize">{t(article.category)}</span>
                <span>•</span>
                <div className="flex items-center space-x-1 rtl:space-x-reverse">
                  <Clock className="h-3 w-3" />
                  <span>{article.readTime} {t('minutes')}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingWidget;