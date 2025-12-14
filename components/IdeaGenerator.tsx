import React, { useState } from 'react';
import { generateBusinessIdea } from '../services/geminiService';
import { IdeaRequest, BusinessIdea } from '../types';
import { Loader2, ArrowRight, Lightbulb, DollarSign, Megaphone } from 'lucide-react';

const IdeaGenerator: React.FC = () => {
  const [formData, setFormData] = useState<IdeaRequest>({
    artForm: 'Digital Art',
    passion: 'Environmental Protection',
    targetAudience: 'Gen Z Gamers'
  });
  const [result, setResult] = useState<BusinessIdea | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!process.env.API_KEY) {
        alert("请提供 API Key 以使用 AI 功能。");
        return;
    }
    setLoading(true);
    try {
      const idea = await generateBusinessIdea(formData);
      setResult(idea);
    } catch (e) {
      console.error(e);
      alert("生成创意时发生错误。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white border border-gray-200 shadow-sm">
      <div className="grid md:grid-cols-12 min-h-[500px]">
        {/* Left: Input Section */}
        <div className="md:col-span-5 p-8 md:p-12 border-b md:border-b-0 md:border-r border-gray-200 bg-gray-50">
          <h3 className="text-xl font-serif font-bold text-gray-900 mb-6">参数设置</h3>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">艺术形式</label>
              <select 
                className="w-full bg-white border border-gray-300 p-3 text-gray-900 focus:border-black focus:ring-0 outline-none transition-colors"
                value={formData.artForm}
                onChange={(e) => setFormData({...formData, artForm: e.target.value})}
              >
                <option value="Digital Art">数字艺术 / 3D设计</option>
                <option value="Traditional Painting">纯艺术 / 油画</option>
                <option value="Music Production">音乐制作 / 声音设计</option>
                <option value="Fashion Design">服装设计 / 纺织</option>
                <option value="Photography">摄影 / 影像艺术</option>
                <option value="Handcrafts">陶瓷 / 雕塑手作</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">核心兴趣 / 理念</label>
              <input 
                type="text" 
                className="w-full bg-white border border-gray-300 p-3 text-gray-900 focus:border-black focus:ring-0 outline-none transition-colors"
                placeholder="例如：可持续发展、城市文化..."
                value={formData.passion}
                onChange={(e) => setFormData({...formData, passion: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">目标受众</label>
              <input 
                type="text" 
                className="w-full bg-white border border-gray-300 p-3 text-gray-900 focus:border-black focus:ring-0 outline-none transition-colors"
                placeholder="例如：Z世代、收藏家..."
                value={formData.targetAudience}
                onChange={(e) => setFormData({...formData, targetAudience: e.target.value})}
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full mt-4 py-4 bg-black text-white font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" /> : '生成商业提案'}
            </button>
          </div>
        </div>

        {/* Right: Output Section */}
        <div className="md:col-span-7 p-8 md:p-12 bg-white flex flex-col justify-center">
          {result ? (
            <div className="animate-fade-in-up space-y-8">
              <div className="border-b border-gray-100 pb-6">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">项目概念</span>
                <h3 className="text-4xl font-serif text-gray-900 mt-2">{result.conceptName}</h3>
              </div>

              <div className="grid gap-8">
                <div>
                  <div className="flex items-center mb-2">
                    <Lightbulb className="w-4 h-4 text-gray-400 mr-2" />
                    <h4 className="font-bold text-gray-900 uppercase text-xs tracking-wider">价值主张</h4>
                  </div>
                  <p className="text-gray-600 font-light leading-relaxed border-l-2 border-gray-200 pl-4">
                    {result.valueProposition}
                  </p>
                </div>

                <div>
                  <div className="flex items-center mb-2">
                    <DollarSign className="w-4 h-4 text-gray-400 mr-2" />
                    <h4 className="font-bold text-gray-900 uppercase text-xs tracking-wider">商业营收模式</h4>
                  </div>
                  <p className="text-gray-600 font-light leading-relaxed border-l-2 border-gray-200 pl-4">
                    {result.revenueModel}
                  </p>
                </div>

                <div>
                  <div className="flex items-center mb-2">
                    <Megaphone className="w-4 h-4 text-gray-400 mr-2" />
                    <h4 className="font-bold text-gray-900 uppercase text-xs tracking-wider">营销亮点</h4>
                  </div>
                  <p className="text-gray-600 font-light leading-relaxed border-l-2 border-gray-200 pl-4">
                    {result.marketingHook}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-400">
              <div className="w-16 h-16 border-2 border-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                 <ArrowRight className="w-6 h-6 text-gray-200" />
              </div>
              <p className="font-serif text-lg italic">等待输入以启动 AI 顾问会话...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IdeaGenerator;