import React, { useState } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import HomePage from './components/HomePage';
import ArticlePage from './components/ArticlePage';
import Footer from './components/Footer';
import { mockArticles } from './data/mockData';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'article'>('home');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('home');

  const handleArticleClick = (articleId: string) => {
    setSelectedArticleId(articleId);
    setCurrentView('article');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedArticleId(null);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentView('home');
    setSelectedArticleId(null);
  };
  const selectedArticle = selectedArticleId 
    ? mockArticles.find(article => article.id === selectedArticleId)
    : null;

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
          <Header 
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
          
          <main className="min-h-screen">
            {currentView === 'home' && (
              <HomePage 
                onArticleClick={handleArticleClick}
                selectedCategory={selectedCategory}
              />
            )}
            
            {currentView === 'article' && selectedArticle && (
              <ArticlePage
                article={selectedArticle}
                onBack={handleBackToHome}
              />
            )}
          </main>
          
          <Footer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;