import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { language, t } = useLanguage();

  const socialLinks = [
    { icon: Facebook, name: 'Facebook', color: 'hover:text-blue-600' },
    { icon: Twitter, name: 'Twitter', color: 'hover:text-sky-500' },
    { icon: Linkedin, name: 'LinkedIn', color: 'hover:text-blue-700' },
    { icon: Instagram, name: 'Instagram', color: 'hover:text-pink-600' }
  ];

  const footerLinks = {
    fr: {
      about: 'À propos',
      contact: 'Contact',
      privacy: 'Confidentialité',
      terms: 'Conditions',
      careers: 'Carrières',
      advertise: 'Publicité'
    },
    ar: {
      about: 'حول الموقع',
      contact: 'اتصل بنا',
      privacy: 'الخصوصية',
      terms: 'الشروط',
      careers: 'الوظائف',
      advertise: 'الإعلانات'
    }
  };

  return (
    <footer className="bg-gray-900 dark:bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-blue-400">
              {language === 'fr' ? 'ActualitésPress' : 'أخبار برس'}
            </h3>
            <p className="text-gray-400 leading-relaxed">
              {language === 'fr' 
                ? 'Votre source fiable d\'informations et d\'actualités en temps réel.'
                : 'مصدرك الموثوق للأخبار والمعلومات في الوقت الفعلي.'
              }
            </p>
            <div className="flex space-x-4 rtl:space-x-reverse">
              {socialLinks.map(({ icon: Icon, name, color }) => (
                <button
                  key={name}
                  className={`text-gray-400 ${color} transition-colors duration-200`}
                  aria-label={name}
                >
                  <Icon className="h-6 w-6" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">
              {language === 'fr' ? 'Liens rapides' : 'روابط سريعة'}
            </h4>
            <nav className="space-y-2">
              {Object.entries(footerLinks[language]).map(([key, value]) => (
                <button
                  key={key}
                  className="block text-gray-400 hover:text-white transition-colors duration-200"
                >
                  {value}
                </button>
              ))}
            </nav>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">
              {language === 'fr' ? 'Catégories' : 'التصنيفات'}
            </h4>
            <nav className="space-y-2">
              {['politics', 'economy', 'sports', 'health', 'science'].map(category => (
                <button
                  key={category}
                  className="block text-gray-400 hover:text-white transition-colors duration-200"
                >
                  {t(category)}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">
              {language === 'fr' ? 'Contact' : 'اتصل بنا'}
            </h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 rtl:space-x-reverse text-gray-400">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <span>contact@actualitespress.com</span>
              </div>
              <div className="flex items-center space-x-3 rtl:space-x-reverse text-gray-400">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span>+33 1 23 45 67 89</span>
              </div>
              <div className="flex items-start space-x-3 rtl:space-x-reverse text-gray-400">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-1" />
                <span>
                  {language === 'fr' 
                    ? '123 Avenue des Champs-Élysées\nParis, France'
                    : '123 شارع الشانزليزيه\nباريس، فرنسا'
                  }
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 {language === 'fr' ? 'ActualitésPress' : 'أخبار برس'}. 
            {language === 'fr' ? ' Tous droits réservés.' : ' جميع الحقوق محفوظة.'}
          </p>
          <p className="text-gray-400 text-sm mt-4 sm:mt-0">
            {language === 'fr' ? 'Fait avec ❤️ pour les journalistes' : 'صُنع بـ ❤️ للصحفيين'}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;