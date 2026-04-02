import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/content';

export default function Header() {
  const { t, i18n } = useTranslation();
  const { language, changeLanguage } = useLanguage();

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          {siteConfig.siteName[language]}
        </Link>
        
        <nav className="nav">
          <Link to="/" className="nav-link">{t('nav.home')}</Link>
          <Link to="/heroes" className="nav-link">{t('nav.heroes')}</Link>
          <Link to="/letters" className="nav-link">{t('nav.letters')}</Link>
          <Link to="/events" className="nav-link">{t('nav.events')}</Link>
          <Link to="/monuments" className="nav-link">{t('nav.monuments')}</Link>
          <Link to="/admin" className="nav-link">{t('nav.admin')}</Link>
        </nav>
        
        <div className="lang-switch">
          {siteConfig.languages.map((lang) => (
            <button
              key={lang.code}
              className={`lang-btn ${language === lang.code ? 'active' : ''}`}
              onClick={() => changeLanguage(lang.code)}
            >
              {lang.code.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
