import React, { useEffect, useRef } from 'react';
import { ArrowRight, Sparkles, Cpu, Settings, Activity } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Hero: React.FC = () => {
  const { language, t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Futuristic Canvas Network Simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles: { x: number; y: number; vx: number; vy: number; radius: number }[] = [];
    const particleCount = Math.min(60, Math.floor((width * height) / 15000));

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.5 + 1,
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw grid lines
      ctx.strokeStyle = 'rgba(0, 204, 255, 0.03)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw particle network
      ctx.fillStyle = 'rgba(0, 204, 255, 0.4)';
      particles.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Check distances and draw lines
        for (let j = index + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 120) {
            ctx.strokeStyle = `rgba(0, 204, 255, ${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      // Animated glowing circuit tracks
      ctx.strokeStyle = 'rgba(0, 204, 255, 0.1)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(width * 0.1, height * 0.2);
      ctx.lineTo(width * 0.15, height * 0.25);
      ctx.lineTo(width * 0.25, height * 0.25);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(width * 0.25, height * 0.25, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#00CCFF';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(width * 0.9, height * 0.8);
      ctx.lineTo(width * 0.85, height * 0.75);
      ctx.lineTo(width * 0.75, height * 0.75);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(width * 0.75, height * 0.75, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#00CCFF';
      ctx.fill();

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const openChat = (e: React.MouseEvent) => {
    e.preventDefault();
    const bubble = document.getElementById('sofia-assistant-bubble');
    if (bubble) {
      bubble.click();
    }
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-darkbg pt-20">
      {/* Dynamic Interactive Tech Background */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-80" />

      {/* Futuristic Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10 animate-pulse [animation-delay:2s]"></div>

      <div className="container mx-auto px-6 relative z-10 py-16 text-center xl:text-left">
        <div className="grid xl:grid-cols-12 gap-12 items-center">
          
          <div className="xl:col-span-7 flex flex-col items-center xl:items-start text-center xl:text-left">
            {/* Core Values Tagline */}
            <div className="inline-flex flex-wrap justify-center xl:justify-start gap-2.5 mb-6">
              {(language === 'vi' ? ['CHỈNH CHU', 'MINH BẠCH', 'NHIỆT HUYẾT'] : ['METICULOUS', 'TRANSPARENT', 'PASSIONATE']).map((val, idx) => (
                <span 
                  key={idx} 
                  className="px-3.5 py-1 text-[10px] sm:text-xs font-bold font-mono tracking-wider text-cyber bg-cyber/10 border border-cyber/30 rounded-md shadow-[0_0_15px_rgba(0,204,255,0.1)]"
                >
                  ● {val}
                </span>
              ))}
            </div>

            {/* Slogan Container */}
            <div className="inline-block px-4 py-2 bg-slate-950/80 border-l-4 border-cyber rounded-r-lg mb-6 shadow-xl">
              <span className="text-sm font-bold font-display tracking-wide text-white">
                Slogan: <span className="text-cyber">"{language === 'vi' ? 'BẠN DÁM NGHĨ – CHÚNG TÔI DÁM LÀM!' : 'YOU DARE TO DREAM - WE DARE TO BUILD!'}"</span>
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6.5xl font-bold text-white font-display leading-tight mb-6">
              {language === 'vi' ? (
                <>
                  Điện tử VTE – <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber via-blue-400 to-white drop-shadow-[0_2px_10px_rgba(0,204,255,0.3)]">
                    Hiện Thực Hóa Mọi Ý Tưởng Công Nghệ
                  </span>
                </>
              ) : (
                <>
                  VTE Electronics – <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber via-blue-400 to-white drop-shadow-[0_2px_10px_rgba(0,204,255,0.3)]">
                    Turning Every Tech Idea Into Reality
                  </span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-gray-300 mb-8 leading-relaxed max-w-2xl font-sans">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a 
                href="#contact" 
                className="px-8 py-4 bg-cyber text-slate-950 font-extrabold rounded-xl shadow-[0_0_20px_rgba(0,204,255,0.4)] hover:bg-white hover:shadow-[0_0_25px_rgba(255,255,255,0.5)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                {language === 'vi' ? 'Tư vấn KHKT ngay' : 'Get STEM Consultation Now'} <ArrowRight size={18} />
              </a>
              <button 
                onClick={openChat}
                className="px-8 py-4 bg-slate-900 border border-cyber/50 text-white font-bold rounded-xl hover:bg-slate-800 hover:border-cyber transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <Sparkles size={18} className="text-cyber animate-spin [animation-duration:3s]" /> 
                <span>{t('hero.chatBtn')}</span>
              </button>
            </div>

            <div className="mt-6 flex items-center gap-2.5 text-xs text-gray-400 bg-slate-950/40 border border-slate-900 px-4 py-2 rounded-full backdrop-blur-sm shadow-md">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber"></span>
              </span>
              <span>{t('hero.hotText')} </span>
              <a href="#idea-generator" className="text-cyber hover:text-white transition-colors font-bold flex items-center gap-1 group">
                {t('hero.hotLink')} <Sparkles size={12} className="inline group-hover:rotate-12 transition-transform" />
              </a>
            </div>
          </div>

          {/* Futuristic Visual Sandbox Representation */}
          <div className="xl:col-span-5 relative hidden xl:block">
            <div className="relative w-full aspect-square max-w-[450px] mx-auto bg-slate-950/40 border border-cyber/20 rounded-2xl shadow-[0_0_50px_rgba(0,204,255,0.05)] overflow-hidden group">
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-80 group-hover:scale-105 transition-transform duration-700 pointer-events-none" 
                style={{ backgroundImage: 'url("https://i.postimg.cc/zBZKvcJZ/Gemini-Generated-Image-tqvmkotqvmkotqvm.png")' }}
              />
              
              {/* Decorative corners */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyber/50"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyber/50"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyber/50"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyber/50"></div>
            </div>
          </div>

        </div>
      </div>

      {/* Elegant Cyber Grid bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber/30 to-transparent"></div>
    </section>
  );
};

export default Hero;