
import React, { useState, useEffect } from 'react';
import { ChevronRight, Menu, X, User, ArrowRight, LogOut, LayoutDashboard, Brain, Palette } from 'lucide-react';
import IdeaGenerator from './components/IdeaGenerator';
import ImageGenerator from './components/ImageGenerator';
import CurriculumCard from './components/CurriculumCard';
// Removed ImpactChart import
import Carousel from './components/Carousel';
import AuctionPage from './components/AuctionPage';
import SummerCampPage from './components/SummerCampPage';
import AuthModal from './components/AuthModal';
import ProfilePage from './components/ProfilePage';
import AILabPage from './components/AILabPage';
import CurriculumPage from './components/CurriculumPage';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'home' | 'auction' | 'summer-camp' | 'profile' | 'ai-lab' | 'curriculum-full'>('home');
  const [heroButtonHovered, setHeroButtonHovered] = useState(false);
  
  // AI Lab Tab State (for Home View section)
  const [aiLabTab, setAiLabTab] = useState<'business' | 'art'>('business');
  
  // User Authentication State
  const [user, setUser] = useState<string | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Check for logged-in user
    const savedUser = localStorage.getItem('current_user');
    if (savedUser) {
      setUser(savedUser);
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (page: string) => {
    window.scrollTo(0, 0);
    setCurrentView(page as any);
  };

  const handleLoginSuccess = (email: string) => {
    setUser(email);
  };

  // 处理用户信息更新（例如修改邮箱后，需要同步更新 App 状态）
  const handleUserUpdate = (newEmail: string) => {
    setUser(newEmail);
  };

  const handleLogout = () => {
    localStorage.removeItem('current_user');
    setUser(null);
    setUserMenuOpen(false);
    setCurrentView('home');
  };

  if (currentView === 'auction') {
    return <AuctionPage onBack={() => setCurrentView('home')} />;
  }

  if (currentView === 'summer-camp') {
    return <SummerCampPage onBack={() => setCurrentView('home')} />;
  }

  if (currentView === 'ai-lab') {
    return <AILabPage onBack={() => setCurrentView('home')} />;
  }

  if (currentView === 'curriculum-full') {
    return <CurriculumPage onBack={() => setCurrentView('home')} />;
  }

  if (currentView === 'profile' && user) {
    return (
      <ProfilePage 
        userEmail={user} 
        onBack={() => setCurrentView('home')} 
        onLogout={handleLogout}
        onUserUpdate={handleUserUpdate}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-gray-900 selection:text-white">
      
      <AuthModal 
        isOpen={authModalOpen} 
        onClose={() => setAuthModalOpen(false)} 
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 border-b ${scrolled ? 'bg-white/95 backdrop-blur-sm border-gray-200 py-3' : 'bg-white border-transparent py-6'}`}>
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center cursor-pointer group" onClick={() => window.scrollTo(0, 0)}>
            <span className="text-2xl md:text-3xl font-serif text-gray-900 uppercase tracking-normal group-hover:text-gray-600 transition-colors">
              ARTVENTURE
            </span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-widest uppercase text-gray-500">
            <a href="#vision" className="hover:text-black transition-colors">学院愿景</a>
            <button onClick={() => handleNavigate('auction')} className="hover:text-academy-red transition-colors">
              大拍卖家
            </button>
            <a href="#curriculum" className="hover:text-black transition-colors">学术课程</a>
            <a href="#experience" className="hover:text-black transition-colors">学习体验</a>
            <button onClick={() => handleNavigate('ai-lab')} className="hover:text-black transition-colors">
              创新实验室
            </button>
            
            <div className="h-4 w-px bg-gray-300 mx-2"></div>
            
            <button className="text-black hover:text-gray-600 transition-colors">
              申请入学
            </button>
            
            {/* User Icon & Dropdown */}
            <div className="relative">
              <button 
                onClick={() => user ? setUserMenuOpen(!userMenuOpen) : setAuthModalOpen(true)}
                className={`p-2 rounded-full transition-colors flex items-center gap-2 ${user ? 'bg-gray-100 hover:bg-gray-200 text-black' : 'hover:bg-gray-100 text-gray-900'}`}
                aria-label="User Login"
              >
                <User className="w-5 h-5" />
                {user && <span className="normal-case tracking-normal font-sans text-xs max-w-[100px] truncate hidden lg:block">{user.split('@')[0]}</span>}
              </button>

              {/* Dropdown Menu */}
              {user && userMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 shadow-xl py-2 animate-fade-in-up">
                  <button 
                    onClick={() => {
                      handleNavigate('profile');
                      setUserMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center gap-2 transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4 text-gray-400" />
                    个人中心
                  </button>
                  <button 
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 hover:bg-red-50 text-red-900 flex items-center gap-2 transition-colors border-t border-gray-100"
                  >
                    <LogOut className="w-4 h-4" />
                    退出登录
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={() => {
                if (user) {
                  handleNavigate('profile');
                } else {
                  setAuthModalOpen(true);
                }
              }}
              className={`${user ? 'text-black bg-gray-100 rounded-full p-1' : ''}`}
            >
              <User className="w-5 h-5 text-gray-900" />
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden animate-fade-in-up">
          <div className="flex flex-col gap-8 text-2xl font-serif font-bold text-gray-900">
             <a href="#vision" onClick={() => setMobileMenuOpen(false)}>学院愿景</a>
             <button onClick={() => { handleNavigate('auction'); setMobileMenuOpen(false); }} className="text-left text-academy-red">大拍卖家</button>
             <button onClick={() => { handleNavigate('summer-camp'); setMobileMenuOpen(false); }} className="text-left">夏季创业营</button>
             <button onClick={() => { handleNavigate('curriculum-full'); setMobileMenuOpen(false); }} className="text-left">学术课程</button>
             <button onClick={() => { handleNavigate('ai-lab'); setMobileMenuOpen(false); }} className="text-left">创新实验室</button>
             {user ? (
               <div className="border-t border-gray-100 pt-8 mt-4">
                 <button onClick={() => { handleNavigate('profile'); setMobileMenuOpen(false); }} className="text-left flex items-center gap-2 mb-6">
                   <User className="w-6 h-6" /> 个人中心
                 </button>
                 <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="text-left flex items-center gap-2 text-red-900 text-lg">
                   <LogOut className="w-5 h-5" /> 退出登录
                 </button>
               </div>
             ) : (
               <button onClick={() => { setAuthModalOpen(true); setMobileMenuOpen(false); }} className="text-left mt-4 text-gray-500">
                 登录 / 注册
               </button>
             )}
          </div>
        </div>
      )}

      {/* Hero Section - Immersive Overlay Style */}
      <header className="relative w-full h-[90vh] min-h-[600px] flex items-end overflow-hidden pt-24 bg-black">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
           <img 
             src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=2070&auto=format&fit=crop" 
             alt="Student in Gallery" 
             className={`w-full h-full object-cover transition-all duration-[1.5s] ease-in-out ${
               heroButtonHovered 
                 ? 'grayscale-0 brightness-100 scale-105' 
                 : 'grayscale brightness-[0.7] scale-100'
             }`} 
           />
           {/* Gradient Overlay for Text Visibility */}
           <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-1000 ${heroButtonHovered ? 'opacity-80' : 'opacity-100'}`}></div>
        </div>

        {/* Content Overlay */}
        <div className="container mx-auto px-6 md:px-12 relative z-10 pb-16 md:pb-24 w-full flex flex-col md:flex-row justify-between items-end gap-10">
          
          {/* Text Left */}
          <div className="space-y-6 text-white max-w-2xl animate-fade-in-up pointer-events-none">
            <span className="inline-block py-1 border-b border-white text-xs font-bold uppercase tracking-widest text-white/90">
              2025年 招生开启
            </span>
            <h1 className="text-6xl md:text-8xl font-serif font-medium leading-[1.1] text-white">
              当艺术 <br/>
              <span className="italic text-gray-400">遇见</span> 商业。
            </h1>
            <p className="text-lg text-gray-300 font-light leading-relaxed font-sans text-justify border-l border-white/30 pl-6">
              专为13-18岁创意青年打造的顶级创业学院。 我们致力于培养下一代文化领袖与艺术市场颠覆者，让才华兑现价值。
            </p>
          </div>

          {/* Button Right Bottom */}
          <div className="flex-shrink-0 animate-fade-in-up delay-200 w-full md:w-auto flex justify-end">
             <button 
               onMouseEnter={() => setHeroButtonHovered(true)}
               onMouseLeave={() => setHeroButtonHovered(false)}
               onClick={() => handleNavigate('curriculum-full')}
               className="group flex items-center gap-4 bg-white text-black px-8 py-5 text-sm font-bold uppercase tracking-wider hover:bg-academy-red hover:text-white transition-all duration-300 shadow-xl cursor-pointer"
             >
                <span>探索课程</span>
                <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center group-hover:bg-white group-hover:text-academy-red transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
             </button>
          </div>

        </div>
      </header>

      {/* Carousel Section - Full Width */}
      <section className="py-0 border-t border-gray-100">
        <Carousel onNavigate={handleNavigate} />
      </section>

      {/* Vision Section */}
      <section id="vision" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
               <h2 className="text-4xl md:text-5xl font-serif mb-8 text-gray-900">学院愿景</h2>
               <div className="w-16 h-1 bg-academy-red mb-8"></div>
               <p className="text-gray-600 leading-relaxed mb-6 font-light text-lg text-justify">
                 我们正在重新定义艺术教育。通过将严谨的商业智慧与无限的创作自由相结合，
                 艺创未来学院不仅是一所学校，更是未来文化架构师的孵化器。
               </p>
               <p className="text-gray-600 leading-relaxed font-light text-lg text-justify">
                 我们的使命是赋能年轻艺术家，使其能够自信、从容且负责任地驾驭复杂的全球艺术市场。
               </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-4xl font-serif text-gray-200 mb-4 block">01</span>
                <h3 className="text-lg font-bold uppercase tracking-wide mb-2">创作</h3>
                <p className="text-sm text-gray-500">掌握媒介与形式的精髓。</p>
              </div>
              <div className="bg-white p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow translate-y-8">
                <span className="text-4xl font-serif text-gray-200 mb-4 block">02</span>
                <h3 className="text-lg font-bold uppercase tracking-wide mb-2">战略</h3>
                <p className="text-sm text-gray-500">构建艺术商业模型。</p>
              </div>
              <div className="bg-white p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-4xl font-serif text-gray-200 mb-4 block">03</span>
                <h3 className="text-lg font-bold uppercase tracking-wide mb-2">启动</h3>
                <p className="text-sm text-gray-500">真实的实战演练。</p>
              </div>
              <div className="bg-white p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow translate-y-8">
                <span className="text-4xl font-serif text-gray-200 mb-4 block">04</span>
                <h3 className="text-lg font-bold uppercase tracking-wide mb-2">引领</h3>
                <p className="text-sm text-gray-500">塑造文化对话。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section id="curriculum" className="py-24 bg-white border-y border-gray-100">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 block">学术框架</span>
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">艺术商业双核课程</h2>
            <p className="text-gray-500 font-light text-lg">平衡艺术完整性与商业可行性的独创教学法。</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 border border-gray-200">
            <CurriculumCard 
              title="艺术精进" 
              subtitle="工作室实践"
              description="在传统与数字媒介中磨练技艺，探索个人艺术语言。"
              icon="palette"
              delay="delay-0"
              hasBorderRight
            />
            <CurriculumCard 
              title="品牌叙事" 
              subtitle="市场策略"
              description="打造引人入胜的品牌故事，与藏家建立深层情感共鸣。"
              icon="trending-up"
              delay="delay-100"
              hasBorderRight
            />
            <CurriculumCard 
              title="商业变现" 
              subtitle="财务模型"
              description="NFT、IP授权、画廊代理与众筹——多元化的收入渠道。"
              icon="users"
              delay="delay-200"
              hasBorderRight
            />
            <CurriculumCard 
              title="法律框架" 
              subtitle="IP与合同"
              description="在全球市场中保护知识产权，掌握合同谈判的艺术。"
              icon="shield"
              delay="delay-300"
            />
          </div>
        </div>
      </section>

      {/* AI Lab Section - Still kept on homepage as a teaser or quick access */}
      <section id="ai-lab" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6 md:px-12">
          <div className="mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-2">创新实验室</h2>
              <p className="text-gray-500 max-w-md">人工智能——创意商业规划与艺术创作的战略合作伙伴。</p>
            </div>
            
            {/* Tab Switcher */}
            <div className="flex bg-gray-200 p-1 rounded-lg">
              <button
                onClick={() => setAiLabTab('business')}
                className={`flex items-center gap-2 px-6 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-all ${
                  aiLabTab === 'business' 
                    ? 'bg-white text-black shadow-sm' 
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <Brain className="w-4 h-4" />
                商业创意
              </button>
              <button
                onClick={() => setAiLabTab('art')}
                className={`flex items-center gap-2 px-6 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-all ${
                  aiLabTab === 'art' 
                    ? 'bg-white text-black shadow-sm' 
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <Palette className="w-4 h-4" />
                艺术生成
              </button>
            </div>
          </div>
          
          <div className="animate-fade-in-up">
            {aiLabTab === 'business' ? <IdeaGenerator /> : <ImageGenerator />}
          </div>
        </div>
      </section>

      {/* Impact Section / Measuring Success */}
      <section id="experience" className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-serif text-gray-900 mb-6">衡量成功</h2>
              <p className="text-gray-600 mb-6 text-lg font-light leading-relaxed text-justify">
                在当前这个瞬息万变、充满无限可能的时代浪潮中，我们正经历一场深刻的价值重塑。传统的、以物质积累或固定成就为标尺的成功定义已逐渐淡出视野，取而代之的是对人类更高维度的考量。
              </p>
              <p className="text-gray-600 mb-8 text-lg font-light leading-relaxed text-justify">
                我们正逐步超越那些固守传统、仅以物质积累或僵化地位来界定的旧有范式。取而代之的是，一种更具生命力、更富远见的成功定义正在蓬勃兴起，它根植于无垠的创造力——那份敢于打破常规的灵感火花，那份催生革新与艺术的澎湃激情——富有远见的领导力——那份能够凝聚人心、激发潜能、引领变革的深邃智慧与人文关怀以及对自己个人精力的掌控。真正的成就，如今闪耀着创新精神与深远影响的光芒。
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 pt-8 border-t border-gray-100">
                <div>
                  <h4 className="font-bold text-gray-900 uppercase tracking-wide">全真沉浸体验</h4>
                  <p className="text-sm text-gray-500 mt-1">每位学生在毕业前都将完成一个商业闭环项目。</p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 uppercase tracking-wide">艺术传承</h4>
                  <p className="text-sm text-gray-500 mt-1">直通策展人、画廊主与科技创始人的顶级人脉。</p>
                </div>
              </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start mb-16">
             <div className="max-w-xs mb-10 md:mb-0">
                <span className="text-2xl font-serif font-bold tracking-tight mb-6 block">
                  ArtVenture<span className="text-gray-500">.</span>
                </span>
                <p className="text-gray-400 text-sm leading-relaxed">
                  创意与商业的交汇点。
                  致力于培养下一代艺术企业家。
                </p>
             </div>
             
             <div className="grid grid-cols-2 md:grid-cols-3 gap-12 text-sm">
               <div className="flex flex-col gap-4">
                 <h5 className="font-bold uppercase tracking-widest text-gray-500">学院</h5>
                 <a href="#" className="hover:text-gray-300 transition-colors">关于我们</a>
                 <a href="#" className="hover:text-gray-300 transition-colors">师资力量</a>
                 <a href="#" className="hover:text-gray-300 transition-colors">招贤纳士</a>
               </div>
               <div className="flex flex-col gap-4">
                 <h5 className="font-bold uppercase tracking-widest text-gray-500">项目</h5>
                 <a href="#" className="hover:text-gray-300 transition-colors">课程体系</a>
                 <a href="#" className="hover:text-gray-300 transition-colors">夏季特训</a>
                 <a href="#" className="hover:text-gray-300 transition-colors">在线课程</a>
               </div>
               <div className="flex flex-col gap-4">
                 <h5 className="font-bold uppercase tracking-widest text-gray-500">连接</h5>
                 <a href="#" className="hover:text-gray-300 transition-colors">招生咨询</a>
                 <a href="#" className="hover:text-gray-300 transition-colors">校友会</a>
                 <a href="#" className="hover:text-gray-300 transition-colors">媒体中心</a>
               </div>
             </div>
          </div>
          
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
            <p>&copy; 2025 ArtVenture Academy. 保留所有权利。</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-gray-300">隐私政策</a>
              <a href="#" className="hover:text-gray-300">服务条款</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
