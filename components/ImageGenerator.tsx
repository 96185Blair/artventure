
import React, { useState } from 'react';
import { generateImage } from '../services/geminiService';
import { Loader2, Image as ImageIcon, Download, Sparkles } from 'lucide-react';

const ImageGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!process.env.API_KEY) {
      alert("请提供 API Key 以使用 AI 功能。");
      return;
    }
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const imageUrl = await generateImage(prompt, size);
      setGeneratedImage(imageUrl);
    } catch (e) {
      console.error(e);
      setError("图片生成失败，请稍后重试。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white border border-gray-200 shadow-sm">
      <div className="grid md:grid-cols-12 min-h-[500px]">
        {/* Left: Input Section */}
        <div className="md:col-span-4 p-8 border-b md:border-b-0 md:border-r border-gray-200 bg-gray-50 flex flex-col">
          <h3 className="text-xl font-serif font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-academy-gold" />
            AI 艺术工坊
          </h3>
          
          <div className="space-y-6 flex-grow">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">创作描述 (Prompt)</label>
              <textarea 
                className="w-full h-32 bg-white border border-gray-300 p-3 text-gray-900 focus:border-black focus:ring-0 outline-none transition-colors resize-none text-sm"
                placeholder="描述你想创作的艺术作品... (例如：一幅描绘未来城市的油画，赛博朋克风格)"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">画布精度</label>
              <div className="grid grid-cols-3 gap-2">
                {(['1K', '2K', '4K'] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`py-2 text-sm font-bold border ${
                      size === s 
                        ? 'bg-black text-white border-black' 
                        : 'bg-white text-gray-600 border-gray-300 hover:border-gray-400'
                    } transition-colors`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6">
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="w-full py-4 bg-academy-red text-white font-bold uppercase tracking-widest hover:bg-red-900 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" /> : '开始创作'}
            </button>
            <p className="text-[10px] text-gray-400 mt-2 text-center">
              使用 gemini-3-pro-image-preview 模型生成
            </p>
          </div>
        </div>

        {/* Right: Output Section */}
        <div className="md:col-span-8 p-8 md:p-12 bg-[#111] flex flex-col justify-center items-center relative overflow-hidden">
          {generatedImage ? (
            <div className="relative w-full h-full flex items-center justify-center group animate-fade-in-up">
              <img 
                src={generatedImage} 
                alt="Generated Art" 
                className="max-w-full max-h-[450px] object-contain shadow-2xl border border-white/10"
              />
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <a 
                  href={generatedImage} 
                  download={`artventure-${Date.now()}.png`}
                  className="bg-white text-black p-3 rounded-full shadow-lg flex items-center gap-2 text-xs font-bold uppercase tracking-wider hover:bg-gray-200"
                >
                  <Download className="w-4 h-4" /> 下载原作
                </a>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-600">
              {loading ? (
                <div className="flex flex-col items-center gap-4">
                  <Loader2 className="w-10 h-10 animate-spin text-academy-gold" />
                  <p className="font-serif italic text-gray-400">AI 正在挥洒笔墨...</p>
                </div>
              ) : error ? (
                <div className="text-red-500 max-w-xs mx-auto">
                  <p className="font-bold mb-2">出错了</p>
                  <p className="text-sm">{error}</p>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                   <div className="w-20 h-20 border-2 border-dashed border-gray-700 rounded-full flex items-center justify-center mb-6">
                      <ImageIcon className="w-8 h-8 text-gray-700" />
                   </div>
                   <p className="font-serif text-xl italic text-gray-500">等待艺术灵感</p>
                   <p className="text-xs text-gray-700 uppercase tracking-widest mt-2">在左侧输入描述以生成图像</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageGenerator;
