import React from 'react';
import { ArrowLeft, ArrowRight, Clock, User, Share2, Facebook, Twitter, Linkedin, MessageCircle } from 'lucide-react';
import { Article, mockArticles } from '../data/mockData';
import { useLanguage } from '../contexts/LanguageContext';
import ArticleCard from './ArticleCard';

interface ArticlePageProps {
  article: Article;
  onBack: () => void;
}

const ArticlePage: React.FC<ArticlePageProps> = ({ article, onBack }) => {
  const { language, t, isRTL } = useLanguage();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'fr' ? 'fr-FR' : 'ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const relatedArticles = mockArticles
    .filter(a => a.id !== article.id && a.category === article.category)
    .slice(0, 3);

  const socialButtons = [
    { icon: Facebook, name: 'Facebook', color: 'text-blue-600', hoverColor: 'hover:bg-blue-50 dark:hover:bg-blue-900/20' },
    { icon: Twitter, name: 'Twitter', color: 'text-sky-500', hoverColor: 'hover:bg-sky-50 dark:hover:bg-sky-900/20' },
    { icon: Linkedin, name: 'LinkedIn', color: 'text-blue-700', hoverColor: 'hover:bg-blue-50 dark:hover:bg-blue-900/20' },
    { icon: MessageCircle, name: 'WhatsApp', color: 'text-green-600', hoverColor: 'hover:bg-green-50 dark:hover:bg-green-900/20' }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center space-x-2 rtl:space-x-reverse text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mb-6 transition-colors duration-200"
      >
        {isRTL ? <ArrowRight className="h-5 w-5" /> : <ArrowLeft className="h-5 w-5" />}
        <span>{language === 'fr' ? 'Retour' : 'العودة'}</span>
      </button>

      <article className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
        {/* Hero Image */}
        <div className="relative">
          <img
            src={article.imageUrl}
            alt={article.title[language]}
            className="w-full h-64 sm:h-96 object-cover"
          />
          <div className="absolute bottom-4 left-4 rtl:left-auto rtl:right-4">
            <span className="bg-black bg-opacity-75 text-white px-4 py-2 rounded-full text-sm capitalize">
              {t(article.category)}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          {/* Article Header */}
          <div className="mb-6">
            <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
              {article.title[language]}
            </h1>
            
            <div className="flex flex-wrap items-center text-sm text-gray-500 dark:text-gray-400 space-x-6 rtl:space-x-reverse mb-4">
              <div className="flex items-center space-x-1 rtl:space-x-reverse">
                <User className="h-4 w-4" />
                <span>{t('by')} {article.author}</span>
              </div>
              <div className="flex items-center space-x-1 rtl:space-x-reverse">
                <Clock className="h-4 w-4" />
                <span>{article.readTime} {t('minutes')}</span>
              </div>
              <span>{t('publishedOn')} {formatDate(article.publishedAt)}</span>
            </div>

            {/* Social Sharing */}
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('shareOn')}:</span>
              {socialButtons.map(({ icon: Icon, name, color, hoverColor }) => (
                <button
                  key={name}
                  className={`p-2 rounded-full ${color} ${hoverColor} transition-all duration-200`}
                  title={`${t('shareOn')} ${name}`}
                >
                  <Icon className="h-5 w-5" />
                </button>
              ))}
            </div>
          </div>

          {/* Article Content */}
          <div className="prose prose-lg dark:prose-invert max-w-none mb-8">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              {article.content[language]}
            </p>
          </div>

          {/* Tags */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <div className="flex flex-wrap gap-2">
              <span className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm">
                #{t(article.category)}
              </span>
              <span className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm">
                #news
              </span>
              <span className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm">
                #{language === 'fr' ? 'actualités' : 'أخبار'}
              </span>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            {t('relatedArticles')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedArticles.map(relatedArticle => (
              <ArticleCard
                key={relatedArticle.id}
                article={relatedArticle}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ArticlePage;