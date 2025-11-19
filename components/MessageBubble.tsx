import React from 'react';
import { Message, MessageRole, NeuroResponse } from '../types';
import { Shield, Brain, PenTool, User, Heart, Zap, Microscope, Copy, Check } from 'lucide-react';

interface MessageBubbleProps {
  message: Message;
}

const CopyButton: React.FC<{ text: string }> = ({ text }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button 
      onClick={handleCopy}
      className="text-neuro-500 hover:text-neuro-700 transition-colors p-1"
      title="Copiar frase"
    >
      {copied ? <Check size={14} /> : <Copy size={14} />}
    </button>
  );
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === MessageRole.USER;

  if (isUser) {
    return (
      <div className="flex justify-end mb-6">
        <div className="max-w-[85%] md:max-w-[70%] bg-slate-800 text-white rounded-2xl rounded-tr-none px-5 py-3 shadow-md flex gap-3 items-start">
          <p className="leading-relaxed">{message.content as string}</p>
          <div className="bg-slate-700 p-2 rounded-full shrink-0 mt-0.5">
            <User size={16} className="text-slate-200" />
          </div>
        </div>
      </div>
    );
  }

  // Type assertion for Assistant message content which is structured
  const data = message.content as NeuroResponse;

  return (
    <div className="flex justify-start mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="max-w-[100%] md:max-w-[85%] bg-white border border-slate-100 rounded-2xl rounded-tl-none shadow-lg overflow-hidden">
        {/* Header Strip */}
        <div className="h-1.5 bg-gradient-to-r from-neuro-400 to-neuro-600 w-full"></div>
        
        <div className="p-5 md:p-6 space-y-6">
          
          {/* Section 1: Somatic Validation */}
          <div className="flex gap-4">
            <div className="shrink-0 mt-1">
              <div className="bg-indigo-100 text-indigo-600 p-2 rounded-xl">
                <Shield size={24} />
              </div>
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-indigo-900 text-sm tracking-wide uppercase">Validación Somática</h4>
              <p className="text-slate-700 leading-relaxed text-base md:text-lg">
                {data.validation}
              </p>
            </div>
          </div>

          <div className="w-full h-px bg-slate-100"></div>

          {/* Section 2: Neurobiological Translation */}
          <div className="flex gap-4">
            <div className="shrink-0 mt-1">
              <div className="bg-teal-100 text-teal-600 p-2 rounded-xl">
                <Brain size={24} />
              </div>
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-teal-900 text-sm tracking-wide uppercase">Traducción Neurobiológica</h4>
              <p className="text-slate-700 leading-relaxed text-base">
                {data.translation}
              </p>
            </div>
          </div>

          <div className="w-full h-px bg-slate-100"></div>

          {/* Section 3: Rewrite Options */}
          <div className="flex gap-4">
            <div className="shrink-0 mt-1">
              <div className="bg-rose-100 text-rose-600 p-2 rounded-xl">
                <PenTool size={24} />
              </div>
            </div>
            <div className="space-y-3 w-full">
              <h4 className="font-bold text-rose-900 text-sm tracking-wide uppercase">Opciones de Reescritura</h4>
              
              <div className="grid grid-cols-1 gap-3 mt-2">
                {data.options.map((opt, idx) => {
                  let Icon = Heart;
                  let bgClass = "bg-pink-50 border-pink-200 text-pink-900";
                  let iconColor = "text-pink-500";

                  if (opt.type === 'resource') {
                    Icon = Zap;
                    bgClass = "bg-amber-50 border-amber-200 text-amber-900";
                    iconColor = "text-amber-500";
                  } else if (opt.type === 'scientific') {
                    Icon = Microscope;
                    bgClass = "bg-sky-50 border-sky-200 text-sky-900";
                    iconColor = "text-sky-500";
                  }

                  return (
                    <div key={idx} className={`relative group p-4 rounded-xl border ${bgClass} transition-all hover:shadow-md hover:-translate-y-0.5`}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Icon size={16} className={iconColor} />
                          <span className="text-xs font-bold uppercase opacity-70">{opt.label}</span>
                        </div>
                        <CopyButton text={opt.text} />
                      </div>
                      <p className="font-medium text-lg leading-snug italic">"{opt.text}"</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};