import React, { useState, useRef, useEffect } from 'react';
import { Send, RefreshCcw, Info, BrainCircuit } from 'lucide-react';
import { ChatState, Message, MessageRole, NeuroResponse } from './types';
import { sendMessageToNeuroAlly } from './services/geminiService';
import { MessageBubble } from './components/MessageBubble';
import { IntroCard } from './components/IntroCard';

const App: React.FC = () => {
  const [chatState, setChatState] = useState<ChatState>({
    messages: [],
    isLoading: false,
    error: null,
  });
  
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatState.messages, chatState.isLoading]);

  // Auto-resize textarea
  useEffect(() => {
    if (textAreaRef.current) {
      textAreaRef.current.style.height = 'auto';
      textAreaRef.current.style.height = textAreaRef.current.scrollHeight + 'px';
    }
  }, [inputValue]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || chatState.isLoading) return;

    const newUserMessage: Message = {
      id: Date.now().toString(),
      role: MessageRole.USER,
      content: inputValue.trim(),
      timestamp: new Date(),
    };

    setChatState((prev) => ({
      ...prev,
      messages: [...prev.messages, newUserMessage],
      isLoading: true,
      error: null,
    }));
    setInputValue('');
    
    // Reset textarea height
    if (textAreaRef.current) {
      textAreaRef.current.style.height = 'auto';
    }

    try {
      const responseData: NeuroResponse = await sendMessageToNeuroAlly(newUserMessage.content as string);
      
      const newAssistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: MessageRole.ASSISTANT,
        content: responseData,
        timestamp: new Date(),
      };

      setChatState((prev) => ({
        ...prev,
        messages: [...prev.messages, newAssistantMessage],
        isLoading: false,
      }));
    } catch (error) {
      setChatState((prev) => ({
        ...prev,
        isLoading: false,
        error: "Lo siento, mi conexión neuronal ha fallado momentáneamente. Por favor, intenta de nuevo.",
      }));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleClearChat = () => {
    if (window.confirm("¿Quieres borrar el historial y empezar una nueva sesión?")) {
      setChatState({
        messages: [],
        isLoading: false,
        error: null,
      });
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 text-slate-900 overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 p-4 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-2 md:gap-3">
          <div className="bg-neuro-500 p-2 rounded-lg">
             <BrainCircuit className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">Neuro-Ally</h1>
            <p className="text-xs text-neuro-600 font-semibold uppercase tracking-wider">Seminario de Inteligencia Energética</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={handleClearChat}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
            title="Reiniciar sesión"
          >
            <RefreshCcw size={20} />
          </button>
          <div className="hidden md:flex items-center gap-1 text-xs text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
             <Info size={14} />
             <span>Validación • Biología • Agencia</span>
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-6 relative scroll-smooth">
        <div className="max-w-3xl mx-auto min-h-full">
          {chatState.messages.length === 0 ? (
            <IntroCard />
          ) : (
            <>
              {chatState.messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} />
              ))}
              
              {chatState.isLoading && (
                <div className="flex justify-start mb-8">
                  <div className="bg-white border border-neuro-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-neuro-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                      <div className="w-2 h-2 bg-neuro-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-2 h-2 bg-neuro-400 rounded-full animate-bounce"></div>
                    </div>
                    <span className="text-sm text-slate-500 font-medium">Analizando patrones neurobiológicos...</span>
                  </div>
                </div>
              )}

              {chatState.error && (
                <div className="flex justify-center my-4">
                  <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-medium border border-red-100">
                    {chatState.error}
                  </div>
                </div>
              )}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Area */}
      <footer className="bg-white border-t border-slate-200 p-4">
        <div className="max-w-3xl mx-auto">
          <div className="relative flex items-end gap-2 bg-slate-50 border border-slate-200 rounded-2xl p-2 shadow-inner focus-within:ring-2 focus-within:ring-neuro-400 focus-within:border-transparent transition-all">
            <textarea
              ref={textAreaRef}
              rows={1}
              className="flex-1 bg-transparent border-none focus:ring-0 resize-none max-h-32 py-3 px-2 text-slate-800 placeholder:text-slate-400"
              placeholder="Escribe aquí cómo te sientes o qué situación te preocupa..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={chatState.isLoading}
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || chatState.isLoading}
              className={`p-3 rounded-xl mb-0.5 transition-all duration-200 flex items-center justify-center
                ${!inputValue.trim() || chatState.isLoading 
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                  : 'bg-neuro-600 text-white hover:bg-neuro-700 shadow-md hover:shadow-lg active:scale-95'
                }`}
            >
              <Send size={20} />
            </button>
          </div>
          <p className="text-center text-slate-400 text-[10px] mt-3">
            Neuro-Ally utiliza IA para ofrecer perspectivas educativas. No sustituye el consejo médico o terapéutico profesional.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;