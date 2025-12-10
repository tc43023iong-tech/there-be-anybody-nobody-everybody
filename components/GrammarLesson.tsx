import React, { useState } from 'react';
import { HelpCircle, CheckCircle, XCircle, Users, User, Clock, MessageCircle, ChevronDown, ArrowRight } from 'lucide-react';

const Card: React.FC<{ title: string; subtitle: string; children: React.ReactNode; color: string }> = ({ title, subtitle, children, color }) => (
  <div className={`bg-white rounded-2xl shadow-sm border-2 ${color === 'blue' ? 'border-blue-100' : 'border-emerald-100'} overflow-hidden h-full flex flex-col`}>
    <div className={`${color === 'blue' ? 'bg-blue-50 text-blue-900' : 'bg-emerald-50 text-emerald-900'} px-5 py-4 flex items-center gap-3 border-b-2 ${color === 'blue' ? 'border-blue-100' : 'border-emerald-100'}`}>
      <div className={`p-2 rounded-xl ${color === 'blue' ? 'bg-blue-200 text-blue-700' : 'bg-emerald-200 text-emerald-700'}`}>
        {color === 'blue' ? <Clock size={28} strokeWidth={2.5} /> : <Users size={28} strokeWidth={2.5} />}
      </div>
      <div>
        <h3 className="font-black text-2xl leading-none brand-font">{title}</h3>
        <p className="text-base opacity-80 font-bold">{subtitle}</p>
      </div>
    </div>
    <div className="p-5 flex-1 flex flex-col justify-center">{children}</div>
  </div>
);

export const GrammarLesson: React.FC = () => {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const toggleReveal = (id: string) => {
    setRevealed(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-8 pb-8">
      
      {/* Introduction */}
      <div className="text-center bg-white p-8 rounded-2xl shadow-sm border border-purple-100">
        <h2 className="text-5xl font-black brand-font text-purple-900">Grammar Rules</h2>
      </div>

      {/* Part 1: There be (Past) */}
      <section>
        <div className="flex items-center gap-3 mb-4 px-2">
          <div className="bg-blue-600 text-white w-10 h-10 rounded-xl flex items-center justify-center font-black text-2xl shadow-lg transform rotate-3">1</div>
          <h3 className="text-3xl font-black text-gray-800 brand-font tracking-tight">There be (Past)</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {/* Rules & Q/A */}
          <Card title="Q & A Rules" subtitle="問答句型規則" color="blue">
            <div className="space-y-6">
                
                {/* Singular Section */}
                <div className="bg-blue-50/50 rounded-2xl p-4 border border-blue-100">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="bg-blue-100 p-1.5 rounded-lg"><User size={20} className="text-blue-600" strokeWidth={3}/></div>
                        <span className="font-black text-gray-700 text-xl">Singular (單數)</span>
                    </div>
                    
                    <div className="pl-3 border-l-4 border-blue-200 space-y-3">
                        {/* Question */}
                        <div>
                            <span className="inline-block bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded text-xs mb-1">Question</span>
                            <p className="font-bold text-xl text-gray-800 leading-snug">
                                <span className="text-blue-600 underline decoration-2 underline-offset-4">Was</span> there a theme park?
                            </p>
                        </div>
                        {/* Answer */}
                        <div>
                            <span className="inline-block bg-green-100 text-green-800 font-bold px-2 py-0.5 rounded text-xs mb-1">Answer</span>
                            <div className="font-bold text-lg text-gray-600 leading-snug space-y-1">
                                <p>✅ Yes, there <span className="text-blue-600">was</span>.</p>
                                <p>❌ No, there <span className="text-red-500">wasn't</span>.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Plural Section */}
                <div className="bg-emerald-50/50 rounded-2xl p-4 border border-emerald-100">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="bg-emerald-100 p-1.5 rounded-lg"><Users size={20} className="text-emerald-600" strokeWidth={3}/></div>
                        <span className="font-black text-gray-700 text-xl">Plural (複數)</span>
                    </div>
                    
                    <div className="pl-3 border-l-4 border-emerald-200 space-y-3">
                        {/* Question */}
                        <div>
                            <span className="inline-block bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded text-xs mb-1">Question</span>
                            <p className="font-bold text-xl text-gray-800 leading-snug">
                                <span className="text-emerald-600 underline decoration-2 underline-offset-4">Were</span> there any buses?
                            </p>
                        </div>
                        {/* Answer */}
                        <div>
                            <span className="inline-block bg-green-100 text-green-800 font-bold px-2 py-0.5 rounded text-xs mb-1">Answer</span>
                            <div className="font-bold text-lg text-gray-600 leading-snug space-y-1">
                                <p>✅ Yes, there <span className="text-emerald-600">were</span>.</p>
                                <p>❌ No, there <span className="text-red-500">weren't</span>.</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
          </Card>

          {/* Practice Examples */}
          <div className="space-y-4">
            <div className="flex items-center justify-between px-2">
                <h4 className="font-bold text-gray-500 text-lg uppercase tracking-wide">Test Yourself 自我檢測</h4>
            </div>
            
            {/* Example 1 */}
            <div 
              onClick={() => toggleReveal('ex1')}
              className="bg-white p-6 rounded-2xl shadow-sm border-2 border-gray-200 cursor-pointer hover:border-blue-400 hover:shadow-md transition-all active:scale-[0.99] relative"
            >
              <div className="flex items-start gap-4">
                 <div className="text-4xl bg-blue-50 p-2 rounded-xl">🛩️</div>
                 <div className="flex-1">
                    <p className="font-bold text-2xl text-gray-800 leading-tight">
                        _____ there an airport?
                    </p>
                    <p className="text-gray-500 text-lg font-medium mt-1">以前有一個機場嗎？</p>
                 </div>
              </div>

              <div className={`mt-4 overflow-hidden transition-all duration-300 ${revealed['ex1'] ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 space-y-2">
                   <p className="font-black text-blue-800 text-xl border-b border-blue-200 pb-2">Was there...</p>
                   <div className="text-blue-700 font-bold">
                     <p>Yes, there was.</p>
                     <p>No, there wasn't.</p>
                   </div>
                </div>
              </div>
              
              {!revealed['ex1'] && <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300"><ChevronDown size={32} /></div>}
            </div>

            {/* Example 2 */}
            <div 
              onClick={() => toggleReveal('ex2')}
              className="bg-white p-6 rounded-2xl shadow-sm border-2 border-gray-200 cursor-pointer hover:border-emerald-400 hover:shadow-md transition-all active:scale-[0.99] relative"
            >
              <div className="flex items-start gap-4">
                 <div className="text-4xl bg-emerald-50 p-2 rounded-xl">🏙️</div>
                 <div className="flex-1">
                    <p className="font-bold text-2xl text-gray-800 leading-tight">
                        _____ there any tall buildings?
                    </p>
                    <p className="text-gray-500 text-lg font-medium mt-1">以前有高樓大廈嗎？</p>
                 </div>
              </div>

              <div className={`mt-4 overflow-hidden transition-all duration-300 ${revealed['ex2'] ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 space-y-2">
                   <p className="font-black text-emerald-800 text-xl border-b border-emerald-200 pb-2">Were there...</p>
                   <div className="text-emerald-700 font-bold">
                     <p>Yes, there were.</p>
                     <p>No, there weren't.</p>
                   </div>
                </div>
              </div>

              {!revealed['ex2'] && <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300"><ChevronDown size={32} /></div>}
            </div>
          </div>
        </div>
      </section>

      {/* Part 2: anybody / nobody */}
      <section>
        <div className="flex items-center gap-3 mb-4 px-2">
          <div className="bg-emerald-600 text-white w-10 h-10 rounded-xl flex items-center justify-center font-black text-2xl shadow-lg transform -rotate-3">2</div>
          <h3 className="text-3xl font-black text-gray-800 brand-font tracking-tight">Anybody / Nobody</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
           {/* Rules */}
           <Card title="Usage Rules" subtitle="使用規則與例句" color="green">
             <div className="space-y-6">
               {/* Question Rule */}
               <div className="bg-purple-50 p-4 rounded-2xl border border-purple-100">
                 <div className="flex justify-between items-center mb-2">
                    <h5 className="font-black text-purple-900 text-xl flex items-center gap-2">
                        <HelpCircle size={24} className="text-purple-600 fill-purple-200" />
                        Question (問句)
                    </h5>
                    <span className="text-xs font-bold text-white bg-purple-400 px-2 py-1 rounded-full">用 Anybody</span>
                 </div>
                 <div className="pl-2 space-y-1">
                   <p className="text-gray-800 font-bold text-lg leading-snug">
                     Did <span className="bg-white text-purple-700 px-1 rounded border border-purple-200">anybody</span> have AC 100 years ago?
                   </p>
                   <p className="text-gray-400 text-sm font-bold">100年前有人有冷氣嗎？</p>
                 </div>
               </div>
               
               {/* Statement Rules */}
               <div className="bg-rose-50 p-4 rounded-2xl border border-rose-100">
                 <div className="flex justify-between items-center mb-2">
                    <h5 className="font-black text-rose-900 text-xl flex items-center gap-2">
                        <XCircle size={24} className="text-rose-600 fill-rose-200" />
                        Statement (陳述)
                    </h5>
                 </div>
                 
                 <div className="space-y-4">
                    {/* Negative */}
                    <div className="pl-2 border-l-4 border-rose-200">
                        <span className="text-xs font-bold text-rose-500 mb-1 block">Negative (否定) - 用 Nobody</span>
                        <p className="text-gray-800 font-bold text-lg leading-snug">
                            <span className="bg-white text-rose-600 px-1 rounded border border-rose-200">Nobody</span> had air-conditioners.
                        </p>
                    </div>

                    {/* Supplement */}
                    <div className="pl-2 border-l-4 border-green-200">
                        <span className="text-xs font-bold text-green-600 mb-1 block">Supplement (補充) - 用 Everybody</span>
                        <p className="text-gray-800 font-bold text-lg leading-snug">
                            <span className="bg-white text-green-600 px-1 rounded border border-green-200">Everybody</span> used fans.
                        </p>
                    </div>
                 </div>
               </div>
             </div>
           </Card>

           {/* Dialogue Example */}
           <div className="bg-orange-50 rounded-2xl p-6 border-2 border-orange-200 shadow-sm relative overflow-hidden flex flex-col justify-center">
             
             <div className="space-y-6">
               {/* Question */}
               <div className="flex gap-3 items-end">
                  <div className="text-5xl leading-none filter drop-shadow-sm mb-1">🐰</div>
                  <div className="bg-white px-6 py-4 rounded-3xl rounded-bl-sm shadow-sm text-gray-800 border-2 border-orange-100 flex-1 relative">
                    <p className="font-bold text-2xl leading-snug">Did <span className="text-purple-600 font-black border-b-4 border-purple-200">anybody</span> see the fox?</p>
                    <p className="text-base text-gray-400 font-bold mt-1">有人看到那隻狐狸嗎？</p>
                  </div>
               </div>

               {/* Answer Negative */}
               <div className="flex gap-3 flex-row-reverse items-end">
                  <div className="text-5xl leading-none filter drop-shadow-sm mb-1">🦁</div>
                  <div className="bg-emerald-100 px-6 py-4 rounded-3xl rounded-br-sm shadow-sm text-gray-800 border-2 border-emerald-200 text-right flex-1">
                     <p className="font-bold text-2xl leading-snug">No, <span className="text-rose-600 font-black border-b-4 border-rose-300">nobody</span> saw him.</p>
                     <p className="text-base text-emerald-700/70 font-bold mt-1">沒人看到他。</p>
                  </div>
               </div>
             </div>
           </div>
        </div>
      </section>

    </div>
  );
};