
import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface Slide {
  id: number;
  image: string;
  link: string;
  title: string;
  description: string;
  category: string;
}

interface CarouselProps {
  onNavigate?: (page: string) => void;
}

const slides: Slide[] = [
  {
    id: 0,
    // 书法风格拍卖槌图片
    image: "https://cdn.midjourney.com/63072ecc-a33e-468c-8567-d49ca2a70c2b/0_1.png", 
    link: "internal:auction", 
    title: "大拍卖家",
    description: "在年度模拟慈善晚宴中，体验艺术市场战略的巅峰博弈。",
    category: "年度盛典"
  },
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop",
    link: "internal:summer-camp",
    title: "2025 夏季创业营",
    description: "为期三周的上海特训，专为有抱负的艺术企业家打造。",
    category: "核心课程"
  },
  {
    id: 2,
    // 更新：使用新图片 (0_3.png)
    image: "https://cdn.midjourney.com/11698810-7edf-4c12-a1ef-b39562f7c837/0_3.png",
    link: "internal:ai-lab", 
    title: "AI 艺术智汇",
    description: "将古典技法与生成式人工智能相融合，探索边界。",
    category: "技术创新"
  }
];

const Carousel: React.FC<CarouselProps> = ({ onNavigate }) => {
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (!isHovered) {
      timer = setInterval(() => {
        handleNext();
      }, 6000);
    }
    return () => clearInterval(timer);
  }, [isHovered, current]);

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleLinkClick = (e: React.MouseEvent, link: string) => {
    if (link.startsWith('internal:') && onNavigate) {
      e.preventDefault();
      const pageId = link.split(':')[1];
      onNavigate(pageId);
    }
  };

  return (
    <div 
      className="relative w-full h-[600px] bg-gray-100 overflow-hidden group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {slides.map((slide, index) => (
        <a 
          key={slide.id}
          href={slide.link}
          onClick={(e) => handleLinkClick(e, slide.link)}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          {/* Image Container */}
          <div className={`absolute inset-0 ${slide.id === 2 ? 'bg-[#0a0a0a]' : ''}`}>
             {/* Special handling for AI Art slide (id 2) to use object-contain without empty black bars looking bad */}
             {slide.id === 2 && (
               <div className="absolute inset-0 overflow-hidden">
                 {/* Blurred background to fill space */}
                 <img 
                   src={slide.image} 
                   alt=""
                   referrerPolicy="no-referrer"
                   className="w-full h-full object-cover blur-3xl opacity-40 scale-125" 
                 />
               </div>
             )}
             
             {/* Main Image */}
             <img 
               src={slide.image} 
               alt={slide.title}
               referrerPolicy="no-referrer"
               className={`relative w-full h-full ${
                 slide.id === 2 
                   ? 'object-contain object-right md:object-right z-10' 
                   : 'object-cover'
               }`}
             />
             <div className={`absolute inset-0 z-20 ${slide.id === 2 ? 'bg-gradient-to-r from-black/80 via-transparent to-transparent' : 'bg-black/30'}`}></div>
          </div>

          {/* Content Box - Editorial Style */}
          <div className="absolute bottom-0 left-0 w-full md:w-1/2 lg:w-1/3 bg-white p-12 h-auto md:h-full flex flex-col justify-center items-start border-r border-gray-200 z-30">
             <div className="space-y-6 animate-fade-in-up">
                <span className="text-xs font-bold tracking-widest uppercase text-gray-500 border-b border-gray-300 pb-2">
                  {slide.category}
                </span>
                <h2 className="text-4xl md:text-5xl font-serif text-gray-900 leading-tight">
                  {slide.title}
                </h2>
                <p className="text-gray-600 font-light text-lg text-justify">
                  {slide.description}
                </p>
                <div className="inline-flex items-center text-sm font-bold uppercase tracking-wider text-black border-b-2 border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors">
                  立即探索 <ArrowRight className="w-4 h-4 ml-2" />
                </div>
             </div>
          </div>
        </a>
      ))}

      {/* Minimal Navigation */}
      <div className="absolute bottom-0 right-0 z-40 flex">
        <button 
          onClick={(e) => { e.preventDefault(); handlePrev(); }}
          className="bg-white hover:bg-gray-100 text-black p-6 border-t border-l border-gray-200 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={(e) => { e.preventDefault(); handleNext(); }}
          className="bg-black hover:bg-gray-800 text-white p-6 border-t border-black transition-colors"
        >
          <ArrowRight className="w-6 h-6" />
        </button>
      </div>

      {/* Progress Line */}
      <div className="absolute bottom-0 left-0 right-0 md:left-1/2 lg:left-1/3 z-40 flex h-1 bg-gray-800/20">
        {slides.map((_, index) => (
          <div 
            key={index}
            className={`h-full transition-all duration-[6000ms] ease-linear ${index === current ? 'bg-white w-full' : 'bg-transparent w-0'}`}
            style={{ width: index === current ? '100%' : '0%' }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
