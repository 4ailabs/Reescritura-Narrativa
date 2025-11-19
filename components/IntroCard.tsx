import React from 'react';
import { Sparkles } from 'lucide-react';

export const IntroCard: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-6 text-center space-y-6 max-w-2xl mx-auto">
      <div className="bg-neuro-100 p-4 rounded-full animate-pulse">
        <Sparkles size={48} className="text-neuro-600" />
      </div>
      
      <div className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 tracking-tight">
          Hola, soy <span className="text-neuro-600">Neuro-Ally</span>
        </h1>
        <h2 className="text-lg md:text-xl text-slate-500 font-medium">
          Tu Asistente de Inteligencia Energética
        </h2>
      </div>

      <p className="text-slate-600 leading-relaxed max-w-lg">
        Estoy aquí para ayudarte a aplicar la neuroplasticidad y reescribir tus narrativas internas. 
        Mi enfoque se basa en la validación somática, despatologización y la biología de tu sistema nervioso.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full text-left mt-8">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-neuro-300 transition-colors">
          <h3 className="font-semibold text-slate-900 mb-1">¿Qué está pasando?</h3>
          <p className="text-sm text-slate-500">Cuéntame una situación que te genere estrés o confusión.</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-neuro-300 transition-colors">
          <h3 className="font-semibold text-slate-900 mb-1">¿Cómo reaccionaste?</h3>
          <p className="text-sm text-slate-500">Explícame cómo respondió tu cuerpo o qué pensaste.</p>
        </div>
      </div>
      
      <p className="text-xs text-slate-400 mt-8">
        Basado en la Teoría Polivagal y Neurociencia del Trauma.
      </p>
    </div>
  );
};