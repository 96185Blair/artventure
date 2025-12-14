
import React, { useState } from 'react';
import { ArrowLeft, Lightbulb, PenTool, Zap, Globe, GraduationCap, CheckCircle2, Calendar, Clock, Star } from 'lucide-react';

interface CurriculumPageProps {
  onBack: () => void;
}

// 课程数据接口
interface Course {
  id: string;
  level: string;
  price: string;
  title: string;
  description: string;
  date: string;
  duration: string;
  image: string;
  isMasterclass?: boolean;
}

// 模拟课程数据
const courseData: Record<string, Course[]> = {
  beginner: [
    {
      id: 'b1',
      level: '初级',
      price: '$1,200',
      title: '艺术商业导论',
      description: '探索艺术世界与商业运作的交汇点，建立对画廊、拍卖行及博览会的基础认知框架。',
      date: '2025年5月10日',
      duration: '4周',
      image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2071&auto=format&fit=crop'
    },
    {
      id: 'b2',
      level: '初级',
      price: '$1,200',
      title: '美学与感知力',
      description: '通过经典艺术史案例，培养敏锐的视觉感知力，学会像艺术家一样观察世界。',
      date: '2025年5月15日',
      duration: '4周',
      image: 'https://images.unsplash.com/photo-1518998053901-5348d3969105?q=80&w=1974&auto=format&fit=crop'
    }
  ],
  intermediate: [
    {
      id: 'i1',
      level: '中级',
      price: '$1,800',
      title: '艺术家品牌塑造',
      description: '学习如何运用 Storytelling 和数字营销工具，打造具有辨识度和影响力的个人艺术品牌。',
      date: '2025年6月01日',
      duration: '5周',
      image: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: 'i2',
      level: '中级',
      price: '$1,800',
      title: '策展思维与实践',
      description: '从概念构思到空间落地，掌握策划一场引人入胜的艺术展览的核心流程。',
      date: '2025年6月20日',
      duration: '5周',
      image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?q=80&w=2066&auto=format&fit=crop'
    }
  ],
  advanced: [
    {
      id: 'a1',
      level: '高级',
      price: '$2,800',
      title: '艺术市场：经济与实践',
      description: '深入分析全球艺术市场结构、拍卖动态、估值逻辑和画廊管理策略。',
      date: '2024年10月15日',
      duration: '6周',
      image: 'https://images.unsplash.com/photo-1554907984-15263bfd63bd?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: 'a2',
      level: '高级',
      price: '$2,800',
      title: '艺术金融与投资',
      description: '探讨艺术品作为资产类别的特性，解析艺术基金、家族信托与艺术质押融资。',
      date: '2025年8月01日',
      duration: '6周',
      image: 'https://images.unsplash.com/photo-1611974765270-ca12586343bb?q=80&w=2070&auto=format&fit=crop'
    }
  ],
  professional: [
    {
      id: 'p1',
      level: '专业研修',
      price: '$3,500',
      title: '艺术法与知识产权',
      description: '专为从业者设计，涵盖版权保护、合同谈判、归属权争议及跨境交易合规。',
      date: '2025年9月10日',
      duration: '3周密集',
      image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2012&auto=format&fit=crop'
    },
    {
      id: 'p2',
      level: '专业研修',
      price: '$3,500',
      title: '数字艺术与 Web3',
      description: '全面解析 NFT、元宇宙画廊构建及生成式 AI 在艺术创作中的商业伦理与应用。',
      date: '2025年9月15日',
      duration: '3周密集',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2032&auto=format&fit=crop'
    }
  ],
  masterclass: [
    {
      id: 'm1',
      level: '大师特邀',
      price: '仅限邀请',
      title: '与大师同行：徐冰工作室探访',
      description: '走进当代艺术大师的创作现场，进行面对面的深度对话与作品评析。',
      date: '2025年秋季 (待定)',
      duration: '2天',
      image: 'https://images.unsplash.com/photo-1515405295579-ba7b45403062?q=80&w=2080&auto=format&fit=crop',
      isMasterclass: true
    },
    {
      id: 'm2',
      level: '大师特邀',
      price: '$5,000',
      title: '拍卖风云：佳士得首席拍卖师亲授',
      description: '揭秘顶级拍卖行的幕后运作，学习拍卖心理学与现场控场艺术。',
      date: '2025年11月',
      duration: '3天工作坊',
      image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1971&auto=format&fit=crop',
      isMasterclass: true
    }
  ]
};

const CourseCard: React.FC<{ course: Course }> = ({ course }) => (
  <div className="group bg-white border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full">
    {/* Image Area */}
    <div className="relative h-64 overflow-hidden">
      <img 
        src={course.image} 
        alt={course.title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {course.isMasterclass && (
        <div className="absolute top-4 right-4 bg-black text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
          <Star className="w-3 h-3 fill-white" /> 特邀
        </div>
      )}
    </div>

    {/* Content Area */}
    <div className="p-8 flex flex-col flex-grow">
      <div className="flex justify-between items-baseline mb-4">
        <span className={`text-xs font-bold uppercase tracking-widest ${course.isMasterclass ? 'text-academy-gold' : 'text-gray-400'}`}>
          {course.level}
        </span>
        <span className="font-serif italic text-xl text-gray-900">{course.price}</span>
      </div>

      <h3 className="text-2xl font-serif text-gray-900 mb-4 leading-tight group-hover:text-academy-red transition-colors">
        {course.title}
      </h3>
      
      <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow font-light">
        {course.description}
      </p>

      {/* Footer */}
      <div className="pt-6 border-t border-gray-100 flex items-center justify-between mt-auto">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Calendar className="w-3 h-3" /> {course.date}
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Clock className="w-3 h-3" /> {course.duration}
          </div>
        </div>
        <button className="text-sm font-bold uppercase tracking-wider text-black hover:text-academy-red transition-colors">
          立即报名
        </button>
      </div>
    </div>
  </div>
);

const CurriculumPage: React.FC<CurriculumPageProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<keyof typeof courseData>('advanced');

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-academy-red selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 bg-white/95 backdrop-blur-sm border-b border-gray-100 flex justify-between items-center transition-all">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          返回主页
        </button>
        <div className="text-xs font-bold uppercase tracking-widest text-gray-900">学术课程体系</div>
      </nav>

      {/* Hero Header */}
      <header className="pt-32 pb-12 px-6 md:px-12 container mx-auto">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-academy-gold/30 rounded-full text-[10px] font-bold uppercase tracking-widest text-academy-gold mb-6">
            Core Curriculum 2025
          </div>
          <h1 className="text-5xl md:text-7xl font-serif text-gray-900 mb-8 leading-tight">
            艺术思维与<br/><span className="italic text-gray-500">商业洞察</span>
          </h1>
          <p className="text-xl text-gray-600 font-light leading-relaxed max-w-2xl mx-auto">
            不仅教商业如何利用艺术，更教艺术如何驾驭商业。这是一套将感性创造力转化为理性决策力的完整体系。
          </p>
        </div>
      </header>

      {/* COURSE CATALOG SECTION */}
      <section className="container mx-auto px-6 md:px-12 pb-24 border-b border-gray-100">
         <div className="text-center mb-12 animate-fade-in-up delay-100">
           <h2 className="text-3xl font-serif mb-8">2025 课程目录</h2>
           
           {/* Course Level Tabs */}
           <div className="flex flex-wrap justify-center gap-4">
             {[
               { key: 'beginner', label: '初级课程' },
               { key: 'intermediate', label: '中级课程' },
               { key: 'advanced', label: '高级课程' },
               { key: 'professional', label: '专业研修' },
               { key: 'masterclass', label: '大师特邀' },
             ].map((tab) => (
               <button
                 key={tab.key}
                 onClick={() => setActiveTab(tab.key as keyof typeof courseData)}
                 className={`px-6 py-2 text-xs font-bold uppercase tracking-widest rounded-full transition-all ${
                   activeTab === tab.key 
                     ? 'bg-black text-white' 
                     : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                 }`}
               >
                 {tab.label}
               </button>
             ))}
           </div>
         </div>

         {/* Course Grid */}
         <div className="grid md:grid-cols-2 gap-8 animate-fade-in-up delay-200 min-h-[500px]">
            {courseData[activeTab].map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
         </div>
      </section>

      {/* Main Content - Academic Framework */}
      <div className="container mx-auto px-6 md:px-12 pb-24 pt-24">
        
        <div className="text-center mb-16">
           <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">体系架构</span>
           <h2 className="text-3xl font-serif mt-2">学术模块详情</h2>
        </div>

        {/* Module 1 */}
        <div className="grid md:grid-cols-12 gap-12 mb-24 border-t border-gray-100 pt-16">
          <div className="md:col-span-4">
            <div className="sticky top-32">
              <span className="text-6xl font-serif text-gray-100 absolute -top-10 -left-6 -z-10">01</span>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gray-50 rounded-full"><Lightbulb className="w-5 h-5 text-academy-gold" /></div>
                <h2 className="text-2xl font-serif font-bold">灵感之源</h2>
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Artistic Mindset & Business Acumen</p>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                核心目标：培养将艺术感知力转化为商业洞察的能力，理解艺术在商业中的战略价值。
              </p>
              <img src="https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=2070&auto=format&fit=crop" alt="Inspiration" className="w-full h-48 object-cover grayscale opacity-80" />
            </div>
          </div>
          <div className="md:col-span-8 space-y-8">
            <div className="bg-gray-50 p-8 hover:bg-white hover:shadow-lg transition-all border border-gray-100">
              <h3 className="text-lg font-bold mb-3">1.1 艺术的语言与商业的沟通</h3>
              <p className="text-gray-600 text-sm mb-4">学习艺术史经典，分析色彩、构图、叙事如何表达思想。</p>
              <div className="border-l-2 border-academy-red pl-4">
                <p className="text-xs text-gray-500 italic">独特视角：探讨“美学”如何转化为“说服力”，应用于品牌形象与营销传播。</p>
              </div>
            </div>
            <div className="bg-gray-50 p-8 hover:bg-white hover:shadow-lg transition-all border border-gray-100">
              <h3 className="text-lg font-bold mb-3">1.2 设计思维：从艺术到创新</h3>
              <p className="text-gray-600 text-sm mb-4">深入学习设计思维五步法（Empathize, Define, Ideate, Prototype, Test）。</p>
              <div className="border-l-2 border-academy-red pl-4">
                <p className="text-xs text-gray-500 italic">独特视角：引入艺术家发散性思维，培养从“无”到“有”的创造力。</p>
              </div>
            </div>
            <div className="bg-gray-50 p-8 hover:bg-white hover:shadow-lg transition-all border border-gray-100">
              <h3 className="text-lg font-bold mb-3">1.3 商业美学与品牌哲学</h3>
              <p className="text-gray-600 text-sm mb-4">分析 Apple, Tesla, Hermès 等品牌如何构建美学认同。</p>
              <div className="border-l-2 border-academy-red pl-4">
                <p className="text-xs text-gray-500 italic">独特视角：探讨“艺术性”如何成为品牌的“护城河”。</p>
              </div>
            </div>
          </div>
        </div>

        {/* Module 2 */}
        <div className="grid md:grid-cols-12 gap-12 mb-24 border-t border-gray-100 pt-16">
          <div className="md:col-span-4">
            <div className="sticky top-32">
              <span className="text-6xl font-serif text-gray-100 absolute -top-10 -left-6 -z-10">02</span>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gray-50 rounded-full"><PenTool className="w-5 h-5 text-academy-gold" /></div>
                <h2 className="text-2xl font-serif font-bold">匠心之术</h2>
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Commercialization & Market Strategy</p>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                核心目标：掌握将艺术作品、创意项目转化为可盈利产品和服务的方法，并进行有效的市场推广。
              </p>
            </div>
          </div>
          <div className="md:col-span-8 space-y-8">
            <div className="bg-gray-50 p-8 hover:bg-white hover:shadow-lg transition-all border border-gray-100">
              <h3 className="text-lg font-bold mb-3">2.1 创意知识产权（IP）管理</h3>
              <p className="text-gray-600 text-sm mb-4">学习著作权、商标、专利基础，及数字时代的IP交易模式。</p>
              <div className="border-l-2 border-academy-red pl-4">
                <p className="text-xs text-gray-500 italic">独特视角：将创意视为有形资产，学习跨界授权与衍生品开发。</p>
              </div>
            </div>
            <div className="bg-gray-50 p-8 hover:bg-white hover:shadow-lg transition-all border border-gray-100">
              <h3 className="text-lg font-bold mb-3">2.2 市场定位与策略定价</h3>
              <p className="text-gray-600 text-sm mb-4">分析画廊、拍卖行机制，学习价值评估。</p>
              <div className="border-l-2 border-academy-red pl-4">
                <p className="text-xs text-gray-500 italic">独特视角：理解稀缺性、品牌效应和情感价值对定价的影响。</p>
              </div>
            </div>
            <div className="bg-gray-50 p-8 hover:bg-white hover:shadow-lg transition-all border border-gray-100">
              <h3 className="text-lg font-bold mb-3">2.3 品牌叙事与数字营销</h3>
              <p className="text-gray-600 text-sm mb-4">利用 Storytelling 构建品牌形象，玩转社交媒体与KOL合作。</p>
              <div className="border-l-2 border-academy-red pl-4">
                <p className="text-xs text-gray-500 italic">独特视角：“艺术化营销”，将创作过程融入营销，创造情感共鸣。</p>
              </div>
            </div>
          </div>
        </div>

        {/* Module 3 */}
        <div className="grid md:grid-cols-12 gap-12 mb-24 border-t border-gray-100 pt-16">
          <div className="md:col-span-4">
            <div className="sticky top-32">
              <span className="text-6xl font-serif text-gray-100 absolute -top-10 -left-6 -z-10">03</span>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gray-50 rounded-full"><Zap className="w-5 h-5 text-academy-gold" /></div>
                <h2 className="text-2xl font-serif font-bold">赋能之场</h2>
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Experience Economy & Practice</p>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                核心目标：学习如何设计和管理以艺术为核心的沉浸式体验，并将创意项目付诸实践。
              </p>
            </div>
          </div>
          <div className="md:col-span-8 space-y-8">
            <div className="bg-gray-50 p-8 hover:bg-white hover:shadow-lg transition-all border border-gray-100">
              <h3 className="text-lg font-bold mb-3">3.1 沉浸式体验设计</h3>
              <p className="text-gray-600 text-sm mb-4">分析艺术展览、文化节庆案例，学习设计理念与运营。</p>
              <div className="border-l-2 border-academy-red pl-4">
                <p className="text-xs text-gray-500 italic">独特视角：以策展人思维设计快闪店、互动装置等多感官体验。</p>
              </div>
            </div>
            <div className="bg-gray-50 p-8 hover:bg-white hover:shadow-lg transition-all border border-gray-100">
              <h3 className="text-lg font-bold mb-3">3.2 创意项目管理与融资</h3>
              <p className="text-gray-600 text-sm mb-4">掌握预算管理、团队协作、撰写商业计划书。</p>
              <div className="border-l-2 border-academy-red pl-4">
                <p className="text-xs text-gray-500 italic">独特视角：针对艺术项目特点，寻求艺术基金、天使投资或众筹。</p>
              </div>
            </div>
            <div className="bg-gray-50 p-8 hover:bg-white hover:shadow-lg transition-all border border-gray-100">
              <h3 className="text-lg font-bold mb-3">3.3 艺术创业与社群经济</h3>
              <p className="text-gray-600 text-sm mb-4">探讨工作室、独立品牌运营，构建忠实社群。</p>
              <div className="border-l-2 border-academy-red pl-4">
                <p className="text-xs text-gray-500 italic">独特视角：实现从“创作者”到“创业者”的转变。</p>
              </div>
            </div>
          </div>
        </div>

        {/* Module 4 */}
        <div className="grid md:grid-cols-12 gap-12 mb-24 border-t border-gray-100 pt-16">
          <div className="md:col-span-4">
            <div className="sticky top-32">
              <span className="text-6xl font-serif text-gray-100 absolute -top-10 -left-6 -z-10">04</span>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gray-50 rounded-full"><Globe className="w-5 h-5 text-academy-gold" /></div>
                <h2 className="text-2xl font-serif font-bold">未来之境</h2>
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Global Vision & Social Impact</p>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                核心目标：拓展全球视野，理解艺术与商业在不同文化背景下的融合，并关注其社会责任。
              </p>
            </div>
          </div>
          <div className="md:col-span-8 space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
               <div className="bg-white p-6 border border-gray-100 shadow-sm">
                 <h4 className="font-bold mb-2">4.1 跨文化艺术商业</h4>
                 <p className="text-xs text-gray-500">分析全球市场特点，培养跨文化沟通能力。</p>
               </div>
               <div className="bg-white p-6 border border-gray-100 shadow-sm">
                 <h4 className="font-bold mb-2">4.2 影响力投资</h4>
                 <p className="text-xs text-gray-500">利用商业模式支持艺术公益，实现双赢。</p>
               </div>
               <div className="bg-white p-6 border border-gray-100 shadow-sm md:col-span-2">
                 <h4 className="font-bold mb-2">4.3 趋势展望</h4>
                 <p className="text-xs text-gray-500">探讨 AI 艺术、NFT、元宇宙等前沿技术对商业边界的重塑。</p>
               </div>
            </div>
          </div>
        </div>

        {/* Graduation Project */}
        <div className="bg-[#111] text-white p-12 md:p-20 rounded-none relative overflow-hidden mb-24">
          <div className="absolute top-0 right-0 w-64 h-64 bg-academy-gold opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <div className="inline-flex justify-center items-center w-16 h-16 rounded-full bg-white/10 mb-8 border border-white/20">
               <GraduationCap className="w-8 h-8 text-academy-gold" />
            </div>
            <h2 className="text-3xl md:text-5xl font-serif mb-6">毕业项目：我的创意商业孵化</h2>
            <p className="text-gray-400 font-light text-lg mb-8">
              学生组队或独立完成一个融合艺术与商业的创新项目（如品牌联名、沉浸式活动、IP衍生品），并进行完整的商业计划书撰写和路演展示。
            </p>
            <button className="bg-academy-gold text-black px-8 py-4 font-bold uppercase tracking-widest hover:bg-white transition-colors">
              查看往期优秀案例
            </button>
          </div>
        </div>

        {/* USP Footer */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center border-t border-gray-100 pt-16">
          <div className="space-y-2">
            <CheckCircle2 className="w-6 h-6 mx-auto text-gray-300" />
            <h4 className="font-bold uppercase tracking-wider text-sm">双向赋能</h4>
            <p className="text-xs text-gray-500">艺术驾驭商业</p>
          </div>
          <div className="space-y-2">
            <CheckCircle2 className="w-6 h-6 mx-auto text-gray-300" />
            <h4 className="font-bold uppercase tracking-wider text-sm">实践导向</h4>
            <p className="text-xs text-gray-500">真实商业孵化</p>
          </div>
          <div className="space-y-2">
            <CheckCircle2 className="w-6 h-6 mx-auto text-gray-300" />
            <h4 className="font-bold uppercase tracking-wider text-sm">前瞻思维</h4>
            <p className="text-xs text-gray-500">紧跟科技趋势</p>
          </div>
          <div className="space-y-2">
            <CheckCircle2 className="w-6 h-6 mx-auto text-gray-300" />
            <h4 className="font-bold uppercase tracking-wider text-sm">理性与感性</h4>
            <p className="text-xs text-gray-500">复合型人才</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurriculumPage;
