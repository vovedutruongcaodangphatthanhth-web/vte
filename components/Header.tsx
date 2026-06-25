import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, MessageSquare } from 'lucide-react';
import VteLogo from './VteLogo';
import { useLanguage } from '../context/LanguageContext';

const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentHash, setCurrentHash] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('load', handleHashChange);
    handleHashChange();
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('load', handleHashChange);
    };
  }, []);

  const navLinks = [
    { name: t('nav.home'), href: '#home' },
    { name: t('nav.smartSchool'), href: '#smart-school' },
    { name: t('nav.aiSolutions'), href: '#ai-solutions' },
    { name: t('nav.iot'), href: '#iot-environment' },
    { name: t('nav.stem'), href: '#stem-khkt' },
    { name: t('nav.library'), href: '#trust-gallery' },
    { name: t('nav.aiAssistant'), href: '#', isAi: true },
    { name: t('nav.contact'), href: '#contact' },
  ];

  const isLinkActive = (linkHref: string) => {
    if (linkHref === '#home') {
      return !currentHash || currentHash === '#' || currentHash === '#home';
    }
    return currentHash === linkHref;
  };

  const handleLinkClick = (e: React.MouseEvent, link: typeof navLinks[0]) => {
    if (link.isAi) {
      e.preventDefault();
      setMobileMenuOpen(false);
      // Trigger the AI Assistant popup bubble
      const bubble = document.getElementById('sofia-assistant-bubble');
      if (bubble) {
        bubble.click();
      }
    } else {
      setMobileMenuOpen(false);
      
      const targetAnchor = link.href.substring(1); // e.g. "smart-school"
      if (['smart-school', 'ai-solutions', 'iot-environment', 'stem-khkt'].includes(targetAnchor)) {
        // Dispatch custom event to switch tabs in Services component
        window.dispatchEvent(new CustomEvent('vte_change_service_tab', { detail: targetAnchor }));
      }
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-slate-950/90 backdrop-blur-md border-b border-cyber/20 shadow-[0_4px_30px_rgba(0,204,255,0.05)] py-3' 
          : 'bg-[#05070c]/80 backdrop-blur-sm border-b border-slate-900/40 py-4'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="hover:opacity-95 transition-all duration-300 transform hover:scale-[1.01]">
          <VteLogo size={42} showText={true} />
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-6">
          <nav className="flex items-center lg:space-x-2 xl:space-x-4">
            {navLinks.map((link) => {
              const active = !link.isAi && isLinkActive(link.href);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`text-[10px] xl:text-xs uppercase font-semibold tracking-wider transition-all duration-300 relative py-1 group ${
                    link.isAi 
                      ? 'bg-slate-900 text-cyber border border-cyber/40 px-3.5 py-2 rounded-full hover:bg-cyber hover:text-slate-950 shadow-[0_0_15px_rgba(0,204,255,0.15)] hover:shadow-[0_0_20px_rgba(0,204,255,0.4)] flex items-center gap-1.5' 
                      : active
                        ? 'text-cyber drop-shadow-[0_0_6px_rgba(0,204,255,0.4)]'
                        : 'text-gray-300 hover:text-cyber'
                  }`}
                >
                  {link.isAi && <Sparkles size={13} />}
                  {link.name}
                  {!link.isAi && (
                    <span className={`absolute bottom-0 left-0 h-[2px] bg-cyber transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}></span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Language Switcher */}
          <div className="flex items-center gap-1 bg-slate-900/80 border border-slate-800 rounded-full p-1 shadow-inner shrink-0">
            <button 
              onClick={() => setLanguage('vi')}
              className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-wider transition-all duration-300 cursor-pointer ${
                language === 'vi' 
                  ? 'bg-cyber text-slate-950 shadow-[0_0_10px_rgba(0,204,255,0.4)]' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              VN
            </button>
            <button 
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-wider transition-all duration-300 cursor-pointer ${
                language === 'en' 
                  ? 'bg-cyber text-slate-950 shadow-[0_0_10px_rgba(0,204,255,0.4)]' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Medium and small screens AI Button */}
        <div className="flex lg:hidden items-center gap-2 sm:gap-4">
          {/* Mobile Language Switcher */}
          <div className="flex items-center gap-0.5 bg-slate-900 border border-slate-800/80 rounded-full p-0.5 shadow-inner">
            <button 
              onClick={() => setLanguage('vi')}
              className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold tracking-wider transition-all cursor-pointer ${
                language === 'vi' 
                  ? 'bg-cyber text-slate-950 shadow-[0_0_8px_rgba(0,204,255,0.3)]' 
                  : 'text-gray-500 hover:text-white'
              }`}
            >
              VN
            </button>
            <button 
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold tracking-wider transition-all cursor-pointer ${
                language === 'en' 
                  ? 'bg-cyber text-slate-950 shadow-[0_0_8px_rgba(0,204,255,0.3)]' 
                  : 'text-gray-500 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <button
            onClick={() => {
              const bubble = document.getElementById('sofia-assistant-bubble');
              if (bubble) bubble.click();
            }}
            className="text-xs bg-slate-900 text-cyber border border-cyber/40 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full flex items-center gap-1.5 hover:bg-cyber hover:text-slate-950 transition-all shadow-[0_0_15px_rgba(0,204,255,0.1)] font-semibold"
          >
            <Sparkles size={12} />
            <span>Sofia AI</span>
          </button>

          {/* Mobile Menu Button */}
          <button 
            className="text-gray-300 hover:text-cyber transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/95 backdrop-blur-lg absolute top-full left-0 right-0 shadow-2xl border-b border-cyber/20 py-6 px-6 flex flex-col space-y-4">
          {navLinks.map((link) => {
            const active = !link.isAi && isLinkActive(link.href);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className={`text-sm font-semibold tracking-wider block py-2 uppercase transition-all duration-200 ${
                  link.isAi 
                    ? 'text-cyber border-t border-b border-cyber/20 py-3 flex items-center gap-2 font-bold' 
                    : active
                      ? 'text-cyber border-b border-cyber/30 pb-2 pl-2 border-l-2'
                      : 'text-gray-300 hover:text-cyber transition-colors border-b border-slate-900 pb-2'
                }`}
              >
                {link.isAi && <Sparkles size={14} />}
                {link.name}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
};

export default Header;