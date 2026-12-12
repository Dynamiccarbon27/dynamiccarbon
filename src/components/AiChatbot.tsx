'use client';

import React, { useState } from 'react';

interface Message {
  sender: 'ai' | 'user';
  text: string;
  sourceDoc?: string;
}

export const AiChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: 'Welcome to Dynamic Carbons! 👋 I am your AI Sales Assistant. How can I help you find the right activated carbon or filter media today?'
    }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    const userText = input.trim();
    setInput('');

    setMessages(prev => [...prev, { sender: 'user', text: userText }]);

    setTimeout(() => {
      let aiText = 'Thank you for your enquiry. Our Coconut Shell GAC (600-1100 mg/g Iodine) and Coal-based carbon are manufactured per ASTM standards. Would you like a formal technical quotation?';
      let doc = 'Activated_Carbon_TDS.pdf';

      if (userText.toLowerCase().includes('iodine')) {
        aiText = 'Iodine value measures microporosity (0-20 Å pore diameter). Our coconut carbons achieve 600 - 1100 mg/g per ASTM D4607, ensuring high adsorption for low-molecular-weight organics.';
        doc = 'ASTM_D4607_Standard.pdf';
      } else if (userText.toLowerCase().includes('etp') || userText.toLowerCase().includes('waste')) {
        aiText = 'For industrial effluent plants (ETP), our bituminous coal carbon (850-950 Iodine) offers mesopores ideal for removing dyes, BOD, and heavy organics.';
        doc = 'ETP_Coal_Carbon_Specs.pdf';
      }

      setMessages(prev => [
        ...prev,
        {
          sender: 'ai',
          text: aiText,
          sourceDoc: doc
        }
      ]);
    }, 500);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-brand-navy hover:bg-slate-900 border border-brand-cyan text-brand-cyan px-5 py-3 rounded-full font-bold text-xs flex items-center gap-2.5 shadow-2xl transition-transform hover:scale-105"
        >
          <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
          ✦ Dynamic AI Assistant
        </button>
      </div>

      {/* Floating Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 z-50 w-96 max-w-[calc(100vw-32px)] h-[520px] max-h-[80vh] bg-white border border-brand-borderLight rounded-xl shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-brand-navy text-white p-4 flex justify-between items-center border-b border-slate-800">
            <div>
              <h4 className="font-extrabold text-sm text-brand-cyan uppercase tracking-wider">DYNAMIC CARBONS AI</h4>
              <p className="text-[10px] text-slate-300">Application &amp; Product Assistant</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white font-bold">✕</button>
          </div>

          {/* Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50 text-xs">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] p-3 rounded-lg leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-brand-blue text-white ml-auto font-medium'
                    : 'bg-white border border-slate-200 text-slate-800 shadow-sm'
                }`}
              >
                {msg.text}
                {msg.sourceDoc && (
                  <div className="mt-2 pt-1.5 border-t border-slate-100 text-[10px] text-brand-blue font-bold">
                    📄 Source: {msg.sourceDoc}
                  </div>
                )}
              </div>
            ))}
            <div className="p-2 text-[10px] text-slate-400 bg-slate-100 rounded text-center">
              ⚠️ AI GUIDANCE: Recommendations based on approved technical datasheets. Final technical sizing verified by chemical engineering team.
            </div>
          </div>

          {/* Footer Input */}
          <div className="p-3 bg-white border-t border-slate-200 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Ask about Iodine mg/g, ETP, TDS..."
              className="flex-1 border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:border-brand-blue"
            />
            <button
              onClick={handleSend}
              className="bg-brand-blue text-white px-4 py-2 rounded text-xs font-bold uppercase tracking-wider hover:bg-brand-blueHover"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};
