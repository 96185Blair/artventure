import React from 'react';
import { ArrowLeft, Gavel, DollarSign, Users, Clock } from 'lucide-react';

interface AuctionPageProps {
  onBack: () => void;
}

const AuctionPage: React.FC<AuctionPageProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-[#111111] text-white selection:bg-white selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center bg-[#111111]/90 backdrop-blur-sm border-b border-white/10">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/70 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          返回主页
        </button>
        <div className="text-white/50 text-xs font-serif italic">大拍卖家 • 2025 年度晚宴</div>
      </nav>

      <div className="container mx-auto px-6 md:px-12 pt-32 pb-24">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-6">
          <span className="text-[#C5A059] text-xs font-bold uppercase tracking-[0.2em]">年度慈善晚宴</span>
          <h1 className="text-6xl md:text-8xl font-serif text-white">大拍卖家</h1>
          <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed">
            一场高风险与高品位的较量。无论手握法槌还是竞价牌，请入局体验精英名利场。
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-16 border-t border-white/10 pt-16">
          
          {/* Left: The Lot */}
          <div className="lg:col-span-5">
            <div className="sticky top-32">
              <div className="border border-white/20 p-2 bg-[#1a1a1a]">
                <img 
                  src="https://images.unsplash.com/photo-1561214115-f2f134cc4912?q=80&w=2009&auto=format&fit=crop" 
                  alt="Auction Lot" 
                  className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              
              <div className="mt-8 flex justify-between items-end border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-2xl font-serif italic">拍品 8825: "创世纪"</h3>
                  <p className="text-sm text-gray-500 uppercase tracking-widest mt-1">创作者：Alex Chen (17岁)</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">当前出价</p>
                  <p className="text-3xl font-serif text-[#C5A059]">$12,500</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-8">
                 <div className="text-center">
                   <span className="block text-2xl font-serif text-white">128</span>
                   <span className="text-xs text-gray-600 uppercase tracking-widest">竞拍者</span>
                 </div>
                 <div className="text-center border-l border-white/10">
                   <span className="block text-2xl font-serif text-white">45</span>
                   <span className="text-xs text-gray-600 uppercase tracking-widest">已成交</span>
                 </div>
                 <div className="text-center border-l border-white/10">
                   <span className="block text-2xl font-serif text-white">$1.2M</span>
                   <span className="text-xs text-gray-600 uppercase tracking-widest">筹款总额</span>
                 </div>
              </div>
            </div>
          </div>

          {/* Right: Interaction */}
          <div className="lg:col-span-7 space-y-12">
            <div>
              <h2 className="text-3xl font-serif mb-6 text-white">选择你的角色</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="group cursor-pointer border border-white/10 p-8 hover:border-[#C5A059] transition-colors bg-[#1a1a1a]">
                  <Gavel className="w-8 h-8 text-[#C5A059] mb-4" />
                  <h3 className="text-xl font-bold uppercase tracking-wider mb-2">拍卖师</h3>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">
                    掌控全场，把握节奏。你的声音决定价值的高度。
                  </p>
                </div>
                <div className="group cursor-pointer border border-white/10 p-8 hover:border-[#C5A059] transition-colors bg-[#1a1a1a]">
                  <DollarSign className="w-8 h-8 text-[#C5A059] mb-4" />
                  <h3 className="text-xl font-bold uppercase tracking-wider mb-2">收藏家</h3>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">
                    发掘潜力，运筹资本。在落槌前建立你的传世收藏。
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#1a1a1a] border border-white/10 p-8 md:p-12">
              <h3 className="text-2xl font-serif mb-8 text-white">预约入场券</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs text-gray-500 uppercase tracking-widest">全名</label>
                    <input type="text" className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-[#C5A059] outline-none transition-colors rounded-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-gray-500 uppercase tracking-widest">电子邮箱</label>
                    <input type="email" className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-[#C5A059] outline-none transition-colors rounded-none" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase tracking-widest">参与身份</label>
                  <select className="w-full bg-[#111] border-b border-white/20 py-3 text-white focus:border-[#C5A059] outline-none transition-colors rounded-none">
                    <option>竞拍者 (收藏家)</option>
                    <option>拍卖师</option>
                    <option>观察员</option>
                  </select>
                </div>

                <button className="w-full py-4 bg-[#C5A059] text-black font-bold uppercase tracking-widest hover:bg-white transition-colors mt-4">
                  确认预约
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuctionPage;