import React, { useState, useEffect, useRef } from 'react';
import { Settings, Check, X } from 'lucide-react';

interface VteLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  textSize?: 'sm' | 'md' | 'lg';
}

// Default beautiful cyberpunk/electronic logo placeholder
const DEFAULT_LOGO_URL = "https://i.postimg.cc/c4LN8kzf/1782101793161-2074044646378298811-8414016855830935991-60b1850aa694fe5116807d78b8431d70.jpg";

const formatImgUrl = (url: string): string => {
  if (!url) return '';
  const trimmed = url.trim();
  
  // If already a direct i.postimg.cc link, return as-is
  if (trimmed.includes('i.postimg.cc/')) {
    return trimmed;
  }
  
  // Convert any non-direct postimg.cc, postimages.org or postimg.org link to direct link
  if (trimmed.includes('postimg.cc/') || trimmed.includes('postimages.org/') || trimmed.includes('postimg.org/')) {
    const parts = trimmed.split('/');
    const hostIndex = parts.findIndex(p => p.includes('postimg.cc') || p.includes('postimages.org') || p.includes('postimg.org'));
    if (hostIndex !== -1 && parts[hostIndex + 1]) {
      const code = parts[hostIndex + 1];
      if (/^[A-Za-z0-9]+$/.test(code)) {
        return `https://i.postimg.cc/${code}/image.jpg`;
      }
    }
  }
  return trimmed;
};

const VteLogo: React.FC<VteLogoProps> = ({ 
  className = '', 
  size = 42, 
  showText = false,
  textSize = 'md'
}) => {
  const [logoUrl, setLogoUrl] = useState(() => {
    const saved = localStorage.getItem('vte_logo_url');
    return saved ? formatImgUrl(saved) : DEFAULT_LOGO_URL;
  });
  
  const [showEditPopup, setShowEditPopup] = useState(false);
  const [tempUrl, setTempUrl] = useState(logoUrl);
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Sync logo across all instances (Header, Footer, etc.)
    const handleStorageChange = () => {
      const current = localStorage.getItem('vte_logo_url') || DEFAULT_LOGO_URL;
      setLogoUrl(formatImgUrl(current));
      setTempUrl(formatImgUrl(current));
    };
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('vte_logo_updated', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('vte_logo_updated', handleStorageChange);
    };
  }, []);

  // Handle click outside to close popup
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        setShowEditPopup(false);
      }
    };
    if (showEditPopup) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showEditPopup]);

  const handleSaveLogo = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = formatImgUrl(tempUrl.trim()) || DEFAULT_LOGO_URL;
    localStorage.setItem('vte_logo_url', formatted);
    setLogoUrl(formatted);
    setTempUrl(formatted);
    setShowEditPopup(false);
    
    // Dispatch custom event to notify other components instantly
    window.dispatchEvent(new Event('vte_logo_updated'));
  };

  const handleResetLogo = () => {
    localStorage.removeItem('vte_logo_url');
    setLogoUrl(DEFAULT_LOGO_URL);
    setTempUrl(DEFAULT_LOGO_URL);
    setShowEditPopup(false);
    window.dispatchEvent(new Event('vte_logo_updated'));
  };

  return (
    <div className={`flex items-center gap-3 relative group ${className}`} id="vte-brand-logo-container">
      {/* Logo Wrapper */}
      <div className="relative">
        <img 
          src={logoUrl} 
          alt="Điện tử VTE Logo"
          width={size}
          height={size}
          style={{ width: size, height: size }}
          className="object-contain rounded-xl border border-cyber/20 hover:border-cyber/50 shadow-[0_0_15px_rgba(0,204,255,0.1)] hover:shadow-[0_0_20px_rgba(0,204,255,0.25)] transition-all duration-300 bg-slate-950/80 p-0.5"
          onError={(e) => {
            e.currentTarget.src = DEFAULT_LOGO_URL;
          }}
        />
        
        {/* Subtle hover edit trigger hidden as requested */}
        {/* 
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setShowEditPopup(!showEditPopup);
          }}
          className="absolute -bottom-1 -right-1 bg-slate-950 border border-cyber/40 p-1 rounded-md text-cyber hover:text-white opacity-0 group-hover:opacity-100 hover:bg-cyber hover:border-transparent transition-all shadow-md cursor-pointer"
          title="Nhúng link ảnh logo mới"
        >
          <Settings size={10} />
        </button>
        */}
      </div>

      {showText && (
        <div className="flex flex-col text-left">
          <span className={`font-bold font-display tracking-wider text-white uppercase leading-none ${
            textSize === 'sm' ? 'text-base' : textSize === 'lg' ? 'text-2xl' : 'text-xl'
          }`}>
            Điện tử <span className="text-cyber">VTE</span>
          </span>
          <span className="text-[9px] font-mono tracking-widest text-cyber uppercase mt-1">
            Bạn nghĩ - VTE làm
          </span>
        </div>
      )}

      {/* Inline Image Link Embedded Popup - Disabled as requested */}
      {/* 
      {showEditPopup && (
        <div 
          ref={popupRef}
          onClick={(e) => e.stopPropagation()}
          className="absolute left-0 top-full mt-3 w-72 bg-slate-950 border border-cyber/30 rounded-2xl p-4 shadow-[0_10px_35px_rgba(0,0,0,0.8)] z-50 animate-fade-in-up"
        >
          ...
        </div>
      )}
      */}
    </div>
  );
};

export default VteLogo;
