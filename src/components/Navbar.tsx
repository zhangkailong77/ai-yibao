import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Activity, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.announcement'), href: '#announcement' },
    { name: t('nav.highlights'), href: '#highlights' },
    { name: t('nav.tracks'), href: '#tracks' },
    { name: t('nav.timeline'), href: '#timeline' },
    { name: t('nav.news'), href: '#news' },
    { name: t('nav.advisors'), href: '#advisors' },
    { name: t('nav.awards'), href: '#awards' },
    { name: t('nav.organization'), href: '#organization' },
  ];

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'zh' ? 'en' : 'zh');
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled
        ? 'bg-white/70 backdrop-blur-lg border-b border-white/20 shadow-sm'
        : 'bg-transparent'
        }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg">
              <Activity size={24} />
            </div>
            <span className={`text-xl font-bold tracking-tight ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
              {t('nav.home')}
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-blue-500 ${isScrolled ? 'text-slate-600' : 'text-slate-200'
                    }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className={`text-sm font-medium transition-colors hover:text-blue-500 ${isScrolled ? 'text-slate-600' : 'text-slate-200'
              }`}>
              {t('nav.manual')}
            </button>
            <button className={`text-sm font-medium transition-colors hover:text-blue-500 ${isScrolled ? 'text-slate-600' : 'text-slate-200'
              }`}>
              {t('nav.login')}
            </button>
            <button className="rounded-full bg-blue-600 px-6 py-2 text-sm font-medium text-white shadow-lg shadow-blue-500/30 transition-all hover:bg-blue-700 hover:shadow-blue-500/50">
              {t('nav.registration')}
            </button>
            <div className={`flex items-center gap-1 cursor-pointer hover:text-blue-500 transition ${isScrolled ? 'text-slate-600' : 'text-slate-200'
              }`} onClick={toggleLanguage}>
              <Globe size={18} />
              <span className="text-xs font-bold">{i18n.language === 'zh' ? 'EN' : '中'}</span>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 ${isScrolled ? 'text-slate-900' : 'text-white'}`}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200"
        >
          <div className="space-y-1 px-4 pb-3 pt-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block rounded-md px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600"
              >
                {link.name}
              </a>
            ))}
            <div className="mt-4 flex flex-col gap-2 border-t border-slate-200 pt-4">
              <button className="w-full rounded-md px-3 py-2 text-left text-base font-medium text-slate-700 hover:bg-slate-50">
                {t('nav.login')}
              </button>
              <button className="w-full rounded-md bg-blue-600 px-3 py-2 text-center text-base font-medium text-white hover:bg-blue-700">
                {t('nav.registration')}
              </button>
              <button
                onClick={toggleLanguage}
                className="w-full rounded-md px-3 py-2 text-left text-base font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
              >
                <Globe size={18} />
                {i18n.language === 'zh' ? 'Switch to English' : '切换至中文'}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
