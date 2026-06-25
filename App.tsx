import React, { useState, useEffect } from 'react';
import { HashRouter as Router } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Stats from './components/Stats';
import Services from './components/Services';
import TrustGallery from './components/TrustGallery';
import Blog from './components/Blog';
import IdeaGenerator from './components/IdeaGenerator';
import UploadProject from './components/UploadProject';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AiAssistant from './components/AiAssistant';
import { TelegramConfigModal } from './components/TelegramConfigModal';

const AppContent: React.FC = () => {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState<'home' | 'solutions' | 'library' | 'contact'>('home');
  const [telegramModalOpen, setTelegramModalOpen] = useState(false);
  const [prefilledContactContent, setPrefilledContactContent] = useState('');

  useEffect(() => {
    const handleOpenTelegram = () => {
      setTelegramModalOpen(true);
    };
    
    const handleKeyDown = (e: KeyboardEvent) => {
      // Open modal on Ctrl + Alt + T or Ctrl + Shift + T
      if (e.ctrlKey && (e.altKey || e.shiftKey) && e.key.toLowerCase() === 't') {
        e.preventDefault();
        setTelegramModalOpen(true);
      }
    };

    window.addEventListener('open_telegram_config', handleOpenTelegram);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('open_telegram_config', handleOpenTelegram);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (!hash || hash === '#home' || hash === '#') {
        setActiveSection('home');
      } else if (hash === '#idea-generator') {
        setActiveSection('home');
        setTimeout(() => {
          const el = document.getElementById('idea-generator');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
        return; // Skip normal top scroll so it can scroll to element
      } else if (['#smart-school', '#ai-solutions', '#iot-environment', '#stem-khkt'].includes(hash)) {
        setActiveSection('solutions');
      } else if (hash === '#trust-gallery' || hash === '#learning-resources') {
        setActiveSection('library');
      } else if (hash === '#contact') {
        setActiveSection('contact');
      }
      
      // Auto scroll to top on section switch
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('load', handleHashChange);
    
    // Call once initially
    handleHashChange();

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('load', handleHashChange);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#05070c] font-sans text-gray-200 selection:bg-cyber selection:text-slate-950 flex flex-col justify-between">
      <Header />
      
      <main className="flex-grow">
        {activeSection === 'home' && (
          <div className="animate-fade-in transition-all duration-500">
            <Hero />
            <About />
            <Stats />
            <IdeaGenerator onSelectIdea={setPrefilledContactContent} />
            <div className="bg-slate-950/20 py-12 border-t border-b border-slate-900/50">
              <div className="container mx-auto px-6 text-center">
                <p className="text-gray-400 text-xs font-mono uppercase tracking-wider mb-4">
                  {t('nav.home') === 'Home' ? 'WANT TO SEE MORE?' : 'BẠN MUỐN XEM THÊM?'}
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a href="#smart-school" className="px-5 py-2.5 bg-slate-900/80 border border-cyber/30 rounded-xl text-xs font-bold text-cyber hover:bg-cyber hover:text-slate-950 hover:shadow-[0_0_15px_rgba(0,204,255,0.2)] transition-all">
                    {t('nav.aiSolutions') === 'AI Solutions' ? 'Technology Solutions' : 'Giải pháp công nghệ'}
                  </a>
                  <a href="#trust-gallery" className="px-5 py-2.5 bg-slate-900/80 border border-cyber/30 rounded-xl text-xs font-bold text-cyber hover:bg-cyber hover:text-slate-950 hover:shadow-[0_0_15px_rgba(0,204,255,0.2)] transition-all">
                    {t('nav.library') === 'Resources' ? 'Resources & Materials' : 'Kho tài liệu & Học liệu'}
                  </a>
                  <a href="#contact" className="px-5 py-2.5 bg-slate-900/80 border border-cyber/30 rounded-xl text-xs font-bold text-cyber hover:bg-cyber hover:text-slate-950 hover:shadow-[0_0_15px_rgba(0,204,255,0.2)] transition-all">
                    {t('nav.contact') === 'Contact Us' ? 'Contact VTE' : 'Liên hệ VTE'}
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'solutions' && (
          <div className="animate-fade-in transition-all duration-500 pt-12">
            <Services onSelectService={setPrefilledContactContent} />
          </div>
        )}

        {activeSection === 'library' && (
          <div className="animate-fade-in transition-all duration-500 pt-12">
            <TrustGallery />
            <div className="border-t border-slate-900/60">
              <Blog />
            </div>
          </div>
        )}

        {activeSection === 'contact' && (
          <div className="animate-fade-in transition-all duration-500 pt-12">
            <Contact prefilledContent={prefilledContactContent} setPrefilledContent={setPrefilledContactContent} />
            <div className="bg-gradient-to-b from-[#05070c] via-slate-950 to-[#05070c] border-t border-slate-900/60">
              <UploadProject />
            </div>
          </div>
        )}
      </main>

      <Footer />
      
      {/* Floating AI Assistant Sofia */}
      <AiAssistant />

      {/* Telegram Configuration Modal */}
      <TelegramConfigModal isOpen={telegramModalOpen} onClose={() => setTelegramModalOpen(false)} />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <Router>
        <AppContent />
      </Router>
    </LanguageProvider>
  );
};

export default App;