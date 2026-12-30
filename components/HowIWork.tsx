import React from 'react';
import { Repeat, ShieldCheck, Undo2 } from 'lucide-react';
import { PRINCIPLES } from '../constants';

const iconMap: Record<string, React.ElementType> = { Repeat, ShieldCheck, Undo2 };

const HowIWork: React.FC = () => {
  return (
    <section id="how-i-work" className="py-20 bg-slate-950 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Useful software, with the brakes on</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            At home I build small things with AI, mostly in the evenings, and share simple ways to save time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRINCIPLES.map((item) => {
            const Icon = iconMap[item.iconName];
            return (
              <div key={item.id} className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="mb-4 inline-flex p-3 rounded-lg" style={{ backgroundColor: item.color }}>
                  <Icon size={24} color="#0b1a30" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowIWork;
