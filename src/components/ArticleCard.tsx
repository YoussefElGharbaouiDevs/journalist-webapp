import React from 'react';
import { Clock, User, Share2 } from 'lucide-react';
import { Article } from '../data/mockData';
import { useLanguage } from '../contexts/LanguageContext';

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
  onClick?: () => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, featured = false, onClick }) => {
  const { language, t } = useLanguage();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'fr' ? 'fr-FR' : 'ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <article 
      className={`bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group ${
        featured ? 'md:flex md:space-x-6 rtl:space-x-reverse' : ''
      }`}
      onClick={onClick}
    >
      <div className={`relative overflow-hidden ${
        featured ? 'md:w-1/2' : 'w-full'
      }`}>
        <img
          src={article.imageUrl}
          alt={article.title[language]}
          className={`w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
            featured ? 'h-64 md:h-full rounded-t-lg md:rounded-l-lg md:rounded-tr-none' : 'h-48 rounded-t-lg'
          }`}
        />
        {article.trending && (
          <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4">
            <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              {t('trending')}
            </span>
          </div>
        )}
        <div className="absolute top-4 right-4 rtl:right-auto rtl:left-4">
          <span className="bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm capitalize">
            {t(article.category)}
          </span>
        </div>
      </div>

      <div className={`p-6 ${featured ? 'md:w-1/2 flex flex-col justify-center' : ''}`}>
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3 space-x-4 rtl:space-x-reverse">
          <div className="flex items-center space-x-1 rtl:space-x-reverse">
            <User className="h-4 w-4" />
            <span>{article.author}</span>
          </div>
          <div className="flex items-center space-x-1 rtl:space-x-reverse">
            <Clock className="h-4 w-4" />
            <span>{article.readTime} {t('minutes')}</span>
          </div>
        </div>

        <h2 className={`font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 ${
          featured ? 'text-2xl' : 'text-xl'
        }`}>
          {article.title[language]}
        </h2>

        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
          {article.excerpt[language]}
        </p>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {t('publishedOn')} {formatDate(article.publishedAt)}
          </span>
          <button className="flex items-center space-x-1 rtl:space-x-reverse text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-200">
            <Share2 className="h-4 w-4" />
            <span className="text-sm font-medium">{t('shareOn')}</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ArticleCard;