import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { mockArticles } from '../data/mockData';
import ArticleCard from './ArticleCard';
import TrendingWidget from './TrendingWidget';
import Newsletter from './Newsletter';

interface HomePageProps {
  onArticleClick: (articleId: string) => void;
  selectedCategory: string;
}

const HomePage: React.FC<HomePageProps> = ({ onArticleClick, selectedCategory }) => {
  const { t, language } = useLanguage();
  
  // Filter articles based on selected category
  const filteredArticles = selectedCategory === 'home' 
    ? mockArticles 
    : mockArticles.filter(article => article.category === selectedCategory);
  
  const featuredArticle = filteredArticles[0];
  const latestArticles = filteredArticles.slice(1);
  
  // Get category title for display
  const getCategoryTitle = () => {
    if (selectedCategory === 'home') {
      return t('latest');
    }
    return t(selectedCategory);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Featured Article - only show if there are articles */}
          {featuredArticle && (
            <section className="mb-10">
              <ArticleCard
                article={featuredArticle}
                featured={true}
                onClick={() => onArticleClick(featuredArticle.id)}
              />
            </section>
          )}

          {/* Articles List */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {getCategoryTitle()}
              </h2>
              <div className="h-px bg-gradient-to-r from-blue-600 to-transparent flex-1 ml-4 rtl:ml-0 rtl:mr-4"></div>
            </div>
            
            {latestArticles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {latestArticles.map(article => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    onClick={() => onArticleClick(article.id)}
                  />
                ))}
              </div>
            ) : filteredArticles.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400 text-lg">
                  {language === 'fr' 
                    ? 'Aucun article trouvé dans cette catégorie.' 
                    : 'لا توجد مقالات في هذا التصنيف.'
                  }
                </p>
              </div>
            ) : null}
          </section>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-8">
          <TrendingWidget />
          <Newsletter />
          
          {/* Quick Categories */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              {language === 'fr' ? 'Catégories' : 'التصنيفات'}
            </h3>
            <div className="space-y-2">
              {['politics', 'economy', 'sports', 'health', 'science'].map(category => (
                <button
                  key={category}
                  className="block w-full text-left rtl:text-right p-2 text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 rounded transition-colors duration-200"
                >
                  {t(category)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;