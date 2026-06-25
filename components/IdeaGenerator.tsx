import React, { useState } from 'react';
import { Sparkles, Loader2, ArrowRightCircle, Cpu, Award, Radio, Bot, Layers, Laptop } from 'lucide-react';
import { LoadingState, ProjectIdea } from '../types';
import { generateProjectIdeas } from '../services/geminiService';
import { useLanguage } from '../context/LanguageContext';

interface IdeaGeneratorProps {
  onSelectIdea?: (val: string) => void;
}

const IdeaGenerator: React.FC<IdeaGeneratorProps> = ({ onSelectIdea }) => {
  const { language } = useLanguage();
  const [interest, setInterest] = useState('');
  const [selectedFields, setSelectedFields] = useState<string[]>(['iot']);
  const [selectedLevel, setSelectedLevel] = useState('province');
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);
  const [ideas, setIdeas] = useState<ProjectIdea[]>([]);

  const fields = [
    { id: 'iot', name: language === 'vi' ? 'IoT & Môi trường' : 'IoT & Environment', icon: <Radio size={14} />, queryName: 'IoT & Môi trường' },
    { id: 'ai', name: language === 'vi' ? 'AI & Thị giác máy tính' : 'AI & Computer Vision', icon: <Bot size={14} />, queryName: 'AI & Thị giác máy tính' },
    { id: 'automation', name: language === 'vi' ? 'Tự động hóa & Smart School' : 'Automation & Smart School', icon: <Cpu size={14} />, queryName: 'Tự động hóa & Smart School' },
    { id: 'stem', name: language === 'vi' ? 'STEM & Robotics' : 'STEM & Robotics', icon: <Layers size={14} />, queryName: 'STEM & Robotics' },
    { id: 'app', name: language === 'vi' ? 'Ứng dụng Di động / Web' : 'Mobile / Web App', icon: <Laptop size={14} />, queryName: 'Ứng dụng Di động / Web' },
  ];

  const levels = [
    { id: 'school', name: language === 'vi' ? 'Cấp Trường / Quận / Huyện' : 'School / District Level', icon: <Award size={14} />, color: 'text-green-400 border-green-500/20 bg-green-500/5', queryName: 'Cấp Trường / Quận / Huyện' },
    { id: 'province', name: language === 'vi' ? 'Cấp Tỉnh / Thành phố' : 'Provincial / City Level', icon: <Award size={14} />, color: 'text-cyber border-cyber/20 bg-cyber/5', queryName: 'Cấp Tỉnh / Thành phố' },
    { id: 'national', name: language === 'vi' ? 'Cấp Quốc gia / Quốc tế' : 'National / International Level', icon: <Award size={14} />, color: 'text-amber-400 border-amber-500/20 bg-amber-500/5', queryName: 'Cấp Quốc gia / Quốc tế' },
  ];

  const toggleField = (id: string) => {
    setSelectedFields(prev => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev; // Keep at least one selected
        return prev.filter(f => f !== id);
      }
      return [...prev, id];
    });
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(LoadingState.LOADING);
    setIdeas([]);
    
    try {
      const activeFields = fields.filter(f => selectedFields.includes(f.id));
      const fieldNames = activeFields.map(f => f.queryName);
      
      const levelItem = levels.find(l => l.id === selectedLevel);
      const levelName = levelItem ? levelItem.queryName : 'Cấp Tỉnh / Thành phố';

      const result = await generateProjectIdeas(interest, fieldNames, levelName, language);
      setIdeas(result);
      setStatus(LoadingState.SUCCESS);
    } catch (error) {
      console.error(error);
      setStatus(LoadingState.ERROR);
    }
  };

  return (
    <section id="idea-generator" className="py-24 bg-darkbg relative overflow-hidden border-b border-slate-900">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-cyber/5 via-transparent to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyber/10 text-cyber border border-cyber/20 rounded-md text-xs font-bold font-mono uppercase mb-4">
            <Sparkles size={12} className="animate-spin [animation-duration:4s]" />
            <span>{language === 'vi' ? 'AI Powered Gợi Ý Đề Tài' : 'AI-Powered Project Suggestions'}</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white font-display tracking-tight mb-4">
            {language === 'vi' ? 'Khơi Nguồn Ý Tưởng KHKT Với AI' : 'Spark STEM Ideas with AI'}
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            {language === 'vi' 
              ? 'Chọn lĩnh vực công nghệ, cấp độ cuộc thi mục tiêu và nhập từ khóa. Trợ lý AI thông minh của VTE sẽ tức tốc sàng lọc bộ lọc này để đề xuất 3 dự án khả thi hoàn chỉnh.'
              : 'Select a technology field, target competition level, and enter keywords. VTE\'s smart AI assistant will instantly filter and suggest 3 highly feasible complete projects.'}
          </p>
        </div>

        <div className="bg-slate-950/80 rounded-3xl border border-cyber/15 shadow-2xl p-6 md:p-10">
          <form onSubmit={handleGenerate} className="space-y-8">
            
            {/* Filter controls */}
            <div className="space-y-6 text-left">
              {/* Lĩnh vực công nghệ */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                    <Cpu size={14} className="text-cyber animate-pulse" />
                    {language === 'vi' ? 'Lĩnh vực Công nghệ ứng dụng (Có thể chọn nhiều mục)' : 'Applied Technology Fields (Can select multiple)'}
                  </label>
                  <a 
                    href="https://docs.google.com/spreadsheets/d/12gr3uKp7c1SUArChJKyFxiUeJagWoL_8L6jmbCDItGE/edit?usp=drivesdk" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] text-cyber/80 hover:text-cyber font-medium underline cursor-pointer"
                  >
                    📊 {language === 'vi' ? 'Dữ liệu huấn luyện AI' : 'AI Training Reference Sheet'}
                  </a>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
                  {fields.map((f) => {
                    const isSelected = selectedFields.includes(f.id);
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => toggleField(f.id)}
                        className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-center h-12 relative overflow-hidden ${
                          isSelected
                            ? 'bg-cyber/15 text-cyber border-cyber shadow-[0_0_15px_rgba(0,204,255,0.2)]'
                            : 'bg-slate-900/60 text-gray-400 border-slate-800/80 hover:text-gray-200 hover:border-slate-700 hover:bg-slate-900'
                        }`}
                      >
                        {f.icon}
                        <span className="truncate">{f.name}</span>
                        {isSelected && (
                          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-cyber"></span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Giải thưởng mục tiêu */}
              <div className="space-y-3">
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                  <Award size={14} className="text-amber-400" />
                  {language === 'vi' ? 'Cấp độ cuộc thi / Giải thưởng mục tiêu' : 'Competition Level / Target Awards'}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {levels.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setSelectedLevel(l.id)}
                      className={`p-3.5 rounded-xl text-xs font-bold border transition-all duration-300 flex items-center justify-between cursor-pointer text-left h-12 ${
                        selectedLevel === l.id
                          ? 'bg-amber-400/10 text-amber-400 border-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.15)]'
                          : 'bg-slate-900/60 text-gray-400 border-slate-800/80 hover:text-gray-200 hover:border-slate-700 hover:bg-slate-900'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        {l.icon}
                        <span>{l.name}</span>
                      </div>
                      {selectedLevel === l.id && (
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,1)]"></span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Keyword input & submit button */}
            <div className="pt-4 border-t border-slate-900/60 flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                placeholder={language === 'vi' 
                  ? "Nhập thêm chủ đề cụ thể mong muốn (ví dụ: rác thải, y tế, cảnh báo lũ, nông nghiệp... - không bắt buộc)"
                  : "Enter a specific desired topic (e.g., waste, medical, flood warning, agriculture... - optional)"}
                className="flex-1 p-4 rounded-xl bg-slate-900 border border-slate-800 text-gray-200 outline-none focus:border-cyber/50 transition-all text-xs sm:text-sm placeholder:text-gray-600"
                disabled={status === LoadingState.LOADING}
              />
              <button
                type="submit"
                disabled={status === LoadingState.LOADING}
                className="bg-cyber hover:bg-white text-slate-950 font-extrabold py-4 px-8 rounded-xl transition-all shadow-[0_0_20px_rgba(0,204,255,0.25)] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer text-xs sm:text-sm uppercase tracking-wide"
              >
                {status === LoadingState.LOADING ? (
                  <>
                    <Loader2 className="animate-spin" size={16} /> 
                    {language === 'vi' ? 'Đang chạy bộ lọc AI...' : 'Running AI filter...'}
                  </>
                ) : (
                  <>
                    <Sparkles size={16} /> 
                    {language === 'vi' ? 'Phân Tích & Gợi Ý' : 'Analyze & Suggest'}
                  </>
                )}
              </button>
            </div>
          </form>

          {status === LoadingState.ERROR && (
            <div className="text-center mt-8 p-6 bg-red-950/20 border border-red-500/20 text-red-400 rounded-xl text-xs sm:text-sm">
              {language === 'vi' 
                ? 'Hiện tại cổng AI đang quá tải. Hãy để lại thông tin ở mục Liên hệ để kỹ sư VTE trực tiếp tư vấn định hướng đề tài miễn phí cho bạn nhé!'
                : 'AI gateway is currently overloaded. Please leave your contact details in the Contact section for our VTE engineers to directly consult for free!'}
            </div>
          )}

          {status === LoadingState.SUCCESS && ideas.length > 0 && (
            <div className="mt-12 grid md:grid-cols-3 gap-6 animate-fade-in">
              {ideas.map((idea, idx) => (
                <div key={idx} className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 hover:border-cyber/30 transition-all duration-300 flex flex-col h-full text-left relative group">
                  <div className="flex justify-between items-start mb-4">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider border
                      ${idea.difficulty === 'Dễ' || idea.difficulty === 'Easy' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 
                        idea.difficulty === 'Trung bình' || idea.difficulty === 'Medium' ? 'bg-cyber/10 text-cyber border-cyber/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
                      {language === 'vi' ? 'Mức độ' : 'Difficulty'}: {idea.difficulty}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-2 font-display tracking-tight leading-tight group-hover:text-cyber transition-colors">{idea.title}</h3>
                  <p className="text-gray-300 text-xs sm:text-sm mb-4 flex-grow leading-relaxed">{idea.description}</p>
                  
                  <div className="mt-4 pt-4 border-t border-slate-800/60">
                    <h4 className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                      <Cpu size={12} className="text-cyber" /> {language === 'vi' ? 'Phần cứng gợi ý:' : 'Suggested Hardware:'}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {idea.technologies.map((tech, i) => (
                        <span key={i} className="text-[10px] bg-slate-950 text-gray-400 border border-slate-900 px-2 py-0.5 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a 
                    href="#contact" 
                    onClick={() => {
                      if (onSelectIdea) {
                        const levelItem = levels.find(l => l.id === selectedLevel);
                        const levelLabel = levelItem 
                          ? (language === 'vi' ? levelItem.name : levelItem.name) 
                          : '';
                        
                        const text = language === 'vi'
                          ? `Tôi cần tư vấn làm mạch cho ý tưởng KHKT: "${idea.title}"\n\n• Mô tả ý tưởng: ${idea.description}\n• Định hướng cấp độ: ${levelLabel}\n• Phần cứng gợi ý: ${idea.technologies.join(', ')}\n\n(Mong kỹ sư VTE liên hệ tư vấn giải pháp tối ưu, linh kiện và hỗ trợ thiết kế mạch)`
                          : `I need consulting to build a circuit for this STEM idea: "${idea.title}"\n\n• Description: ${idea.description}\n• Target level: ${levelLabel}\n• Suggested hardware: ${idea.technologies.join(', ')}\n\n(Please contact me to consult on the optimal design, components, and circuitry)`;
                        onSelectIdea(text);
                      }
                    }}
                    className="mt-6 flex items-center justify-center gap-1.5 w-full py-2 bg-cyber/10 border border-cyber/20 text-cyber font-bold text-xs rounded-xl hover:bg-cyber hover:text-slate-950 transition-all uppercase tracking-wider"
                  >
                    <span>{language === 'vi' ? 'Tư vấn làm mạch này' : 'Consult to build this'}</span>
                    <ArrowRightCircle size={14} />
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default IdeaGenerator;
