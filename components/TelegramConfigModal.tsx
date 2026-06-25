import React, { useState, useEffect } from 'react';
import { X, Settings, RefreshCw, Check, AlertCircle, ExternalLink, Send, Key } from 'lucide-react';
import { getTelegramConfig, saveTelegramConfig, fetchTelegramUpdates, sendTelegramMessage, TelegramUpdate } from '../services/telegramService';

interface TelegramConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TelegramConfigModal: React.FC<TelegramConfigModalProps> = ({ isOpen, onClose }) => {
  const [botToken, setBotToken] = useState('');
  const [chatId, setChatId] = useState('');
  const [loading, setLoading] = useState(false);
  const [updates, setUpdates] = useState<TelegramUpdate[]>([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [testSending, setTestSending] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const config = getTelegramConfig();
      setBotToken(config.botToken);
      setChatId(config.chatId);
      setError('');
      setSuccess('');
      setUpdates([]);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!botToken.trim()) {
      setError('Vui lòng nhập Bot Token');
      return;
    }
    if (!chatId.trim()) {
      setError('Vui lòng nhập Chat ID hoặc bấm nút Quét Lấy Chat ID');
      return;
    }
    saveTelegramConfig(botToken, chatId);
    setSuccess('Cấu hình Telegram đã được lưu thành công!');
    setError('');
    
    // Dispatch event to notify form components of changes
    window.dispatchEvent(new Event('telegram_config_updated'));
    
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  const handleAutoGetChatId = async () => {
    if (!botToken.trim()) {
      setError('Vui lòng điền Bot Token trước khi quét Chat ID');
      return;
    }
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const fetchedUpdates = await fetchTelegramUpdates(botToken);
      setUpdates(fetchedUpdates);
      if (fetchedUpdates.length === 0) {
        setError('Không tìm thấy tương tác nào gần đây. Hãy gửi một tin nhắn bất kỳ hoặc bấm nút "START" (bắt đầu) với bot của bạn trên ứng dụng Telegram, sau đó nhấn "Quét Lấy Chat ID" một lần nữa.');
      } else {
        const latest = fetchedUpdates[0];
        setChatId(latest.chatId);
        setSuccess(`Đã tự động lấy Chat ID của: ${latest.firstName} (${latest.username ? '@' + latest.username : 'Không có username'})`);
      }
    } catch (err: any) {
      console.error(err);
      setError(`Lỗi: ${err.message || 'Không thể kết nối API Telegram. Vui lòng kiểm tra lại Bot Token.'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleTestMessage = async () => {
    if (!botToken.trim() || !chatId.trim()) {
      setError('Vui lòng nhập đầy đủ Bot Token và Chat ID trước khi gửi tin nhắn thử nghiệm.');
      return;
    }
    setTestSending(true);
    setError('');
    setSuccess('');
    try {
      saveTelegramConfig(botToken, chatId);
      const ok = await sendTelegramMessage(
        `🔔 <b>[ĐIỆN TỬ VTE] TEST KẾT NỐI</b>\n\n` +
        `• Trạng thái: Kết nối Telegram thành công!\n` +
        `• Thời gian cấu hình: ${new Date().toLocaleString('vi-VN')}\n` +
        `• Người cấu hình: <i>Hệ thống quản trị VTE</i>\n\n` +
        `<i>Bot của bạn đã sẵn sàng nhận thông báo từ form "Gửi ý tưởng" và "Gửi phác thảo dự án" từ website Điện tử VTE.</i>`
      );
      if (ok) {
        setSuccess('Đã gửi tin nhắn thử nghiệm thành công! Hãy kiểm tra ứng dụng Telegram của bạn.');
      } else {
        setError('Gửi thử thất bại. Vui lòng kiểm tra cấu hình của bot.');
      }
    } catch (err: any) {
      setError(`Lỗi gửi thử: ${err.message || 'Không rõ nguyên nhân'}`);
    } finally {
      setTestSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-slate-950 border border-cyber/30 rounded-2xl shadow-[0_0_50px_rgba(0,204,255,0.15)] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-900 bg-slate-900/50">
          <div className="flex items-center gap-2">
            <div className="bg-cyber/15 p-2 rounded-lg text-cyber">
              <Settings size={18} className="animate-spin [animation-duration:8s]" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white tracking-wider uppercase font-display">Cấu hình API Telegram</h3>
              <p className="text-[10px] text-gray-500 font-mono">Tích hợp gửi Liên hệ & Phác thảo dự án</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white p-1 hover:bg-slate-900 rounded-lg transition-all cursor-pointer">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 overflow-y-auto max-h-[70vh] text-left">
          
          {/* Instructions */}
          <div className="p-3.5 bg-cyber/5 rounded-xl border border-cyber/15 space-y-2 text-xs text-gray-400">
            <p className="font-bold text-white flex items-center gap-1.5">
              <Send size={14} className="text-cyber" /> Các bước tích hợp và lấy Chat ID tự động:
            </p>
            <ol className="list-decimal list-inside space-y-1.5 pl-1 text-[11px] leading-relaxed">
              <li>Mở Telegram, tìm kiếm bot <a href="https://t.me/BotFather" target="_blank" rel="noopener noreferrer" className="text-cyber hover:underline inline-flex items-center gap-0.5 font-bold">@BotFather <ExternalLink size={10} /></a> và gửi lệnh <code className="bg-slate-900 px-1 py-0.5 rounded text-white font-mono">/newbot</code> để tạo bot. Sau đó sao chép <b>Bot Token</b>.</li>
              <li>Truy cập vào link bot bạn vừa tạo (ví dụ: <code className="text-cyber">t.me/TenBotCuaBan_bot</code>) và bấm nút <b>START</b> (Bắt đầu) hoặc nhắn tin bất kỳ cho bot.</li>
              <li>Dán Bot Token vào ô bên dưới, nhấn nút <b>Quét Lấy Chat ID</b> để hệ thống tự động tìm ID của bạn.</li>
            </ol>
          </div>

          {/* Form inputs */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1">
                <Key size={13} className="text-cyber" /> Telegram Bot Token
              </label>
              <input
                type="text"
                value={botToken}
                onChange={(e) => setBotToken(e.target.value)}
                placeholder="Ví dụ: 123456789:ABCdefGhIJKlmNoPQRsTUVwxyZ"
                className="w-full text-xs sm:text-sm px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:border-cyber/50 text-gray-200 outline-none transition-all placeholder:text-gray-600 font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center justify-between">
                <span>Telegram Chat ID (ID Người nhận)</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={chatId}
                  onChange={(e) => setChatId(e.target.value)}
                  placeholder="Ví dụ: 987654321"
                  className="flex-1 text-xs sm:text-sm px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:border-cyber/50 text-gray-200 outline-none transition-all placeholder:text-gray-600 font-mono"
                />
                <button
                  type="button"
                  onClick={handleAutoGetChatId}
                  disabled={loading}
                  className="px-4 bg-cyber/10 hover:bg-cyber text-cyber hover:text-slate-950 border border-cyber/20 hover:border-transparent rounded-xl transition-all font-bold text-xs flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-40"
                >
                  {loading ? <RefreshCw className="animate-spin" size={14} /> : <RefreshCw size={14} />}
                  <span>Quét Lấy Chat ID</span>
                </button>
              </div>
            </div>
          </div>

          {/* Scanned Accounts Dropdown if there are multiple updates */}
          {updates.length > 0 && (
            <div className="space-y-1.5 p-3.5 bg-slate-900/60 rounded-xl border border-slate-800">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Lịch sử tương tác gần đây của Bot:</p>
              <div className="max-h-24 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin">
                {updates.map((up, i) => (
                  <div key={i} className="flex justify-between items-center text-[11px] bg-slate-950 p-2 rounded-lg border border-slate-900">
                    <div className="overflow-hidden mr-2">
                      <span className="font-bold text-white">{up.firstName}</span>{' '}
                      <span className="text-gray-500">(@{up.username || 'Không có'})</span>
                      <p className="text-[10px] text-gray-400 truncate mt-0.5">"{up.text}"</p>
                    </div>
                    <button
                      onClick={() => {
                        setChatId(up.chatId);
                        setSuccess(`Đã chọn Chat ID của: ${up.firstName}`);
                      }}
                      className="px-2.5 py-1 bg-cyber/20 hover:bg-cyber text-cyber hover:text-slate-950 rounded-md text-[10px] font-bold transition-all whitespace-nowrap cursor-pointer"
                    >
                      Chọn ID này
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Success & Error alerts */}
          {error && (
            <div className="p-3.5 bg-red-950/20 border border-red-500/20 text-red-400 rounded-xl text-xs flex items-start gap-2 animate-fade-in">
              <AlertCircle size={16} className="shrink-0 mt-0.5 text-red-500" />
              <span className="leading-relaxed">{error}</span>
            </div>
          )}

          {success && (
            <div className="p-3.5 bg-green-950/20 border border-green-500/20 text-green-400 rounded-xl text-xs flex items-start gap-2 animate-fade-in">
              <Check size={16} className="shrink-0 mt-0.5 text-green-500" />
              <span className="leading-relaxed">{success}</span>
            </div>
          )}

        </div>

        {/* Footer actions */}
        <div className="p-5 border-t border-slate-900 bg-slate-900/30 flex flex-col sm:flex-row gap-3 justify-end">
          <button
            type="button"
            onClick={handleTestMessage}
            disabled={testSending || !botToken || !chatId}
            className="px-5 py-2.5 bg-slate-900 border border-slate-800 text-gray-300 hover:text-white hover:border-cyber/30 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-40"
          >
            {testSending ? <RefreshCw className="animate-spin" size={14} /> : <Send size={14} />}
            <span>Gửi Tin Nhắn Test</span>
          </button>
          
          <button
            type="button"
            onClick={handleSave}
            className="px-6 py-2.5 bg-cyber hover:bg-white text-slate-950 rounded-xl text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-[0_0_15px_rgba(0,204,255,0.15)] cursor-pointer"
          >
            <Check size={14} />
            <span>Lưu Cấu Hình</span>
          </button>
        </div>
      </div>
    </div>
  );
};
