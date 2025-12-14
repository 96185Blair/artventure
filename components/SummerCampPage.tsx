import React from 'react';
import { ArrowLeft, Calendar, MapPin, Users } from 'lucide-react';

interface SummerCampPageProps {
  onBack: () => void;
}

const SummerCampPage: React.FC<SummerCampPageProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-black selection:text-white">
      {/* Nav */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 bg-white/90 backdrop-blur-sm border-b border-gray-100">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          返回主页
        </button>
      </nav>

      {/* Header */}
      <header className="pt-32 pb-16 px-6 md:px-12 container mx-auto text-center">
        <span className="inline-block py-1 px-3 border border-black rounded-full text-xs font-bold uppercase tracking-widest mb-6">
          2025 夏季特训
        </span>
        <h1 className="text-5xl md:text-7xl font-serif text-gray-900 mb-8">
          商业的 <span className="italic text-gray-500">艺术</span>
        </h1>
        <p className="max-w-xl mx-auto text-lg text-gray-600 font-light leading-relaxed">
          为期三周的驻留计划，坐标上海 M50 艺术区。
          重新定义创意创业的未来。
        </p>

        <div className="flex justify-center gap-8 mt-12 text-xs font-bold uppercase tracking-widest text-gray-500">
          <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /> 7月15日 - 8月05日</div>
          <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> 中国 · 上海</div>
          <div className="flex items-center gap-2"><Users className="w-4 h-4" /> 限招 30 人</div>
        </div>
      </header>

      {/* Hero Image */}
      <div className="w-full h-[60vh] overflow-hidden">
        <img 
           src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2071&auto=format&fit=crop" 
           alt="Studio Space" 
           className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-[2s]"
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 md:px-12 py-24">
        <div className="grid md:grid-cols-12 gap-16">
          <div className="md:col-span-4">
             <h3 className="text-2xl font-serif mb-8">课程大纲</h3>
             <div className="space-y-8 border-l border-gray-200 pl-6">
               <div>
                 <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">第一周</span>
                 <h4 className="text-lg font-bold mt-1">构思与市场契合</h4>
                 <p className="text-sm text-gray-500 mt-2">设计思维工作坊与竞品分析。</p>
               </div>
               <div>
                 <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">第二周</span>
                 <h4 className="text-lg font-bold mt-1">原型与评判</h4>
                 <p className="text-sm text-gray-500 mt-2">工作室产出与严格的同行评审。</p>
               </div>
               <div>
                 <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">第三周</span>
                 <h4 className="text-lg font-bold mt-1">策展与路演</h4>
                 <p className="text-sm text-gray-500 mt-2">面向画廊主与投资人的终极展示。</p>
               </div>
             </div>
          </div>

          <div className="md:col-span-8 bg-gray-50 p-12 border border-gray-100">
             <h3 className="text-2xl font-serif mb-8">申请报名</h3>
             <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">姓名</label>
                    <input type="text" className="w-full bg-white border border-gray-300 p-3 focus:border-black outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">邮箱</label>
                    <input type="email" className="w-full bg-white border border-gray-300 p-3 focus:border-black outline-none transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">作品集链接 (选填)</label>
                  <input type="url" className="w-full bg-white border border-gray-300 p-3 focus:border-black outline-none transition-colors" />
                </div>
                <button className="px-8 py-4 bg-black text-white font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors">
                  提交申请
                </button>
             </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummerCampPage;