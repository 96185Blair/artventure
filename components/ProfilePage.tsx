
import React, { useState, useEffect } from 'react';
import { ArrowLeft, User, BookOpen, Clock, Settings, LogOut, CheckCircle, Save, X } from 'lucide-react';

interface ProfilePageProps {
  userEmail: string;
  onBack: () => void;
  onLogout: () => void;
  onUserUpdate: (newEmail: string) => void;
}

interface UserProfile {
  username: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  avatarUrl?: string;
  joinedAt?: string;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ userEmail, onBack, onLogout, onUserUpdate }) => {
  const [view, setView] = useState<'dashboard' | 'edit'>('dashboard');
  const [formData, setFormData] = useState<UserProfile>({
    username: '',
    email: userEmail,
    phone: '',
    dob: '',
    gender: 'unspecified'
  });
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Load user data on mount
  useEffect(() => {
    const storedData = localStorage.getItem(`user_${userEmail}`);
    if (storedData) {
      try {
        const parsed = JSON.parse(storedData);
        setFormData({
          username: parsed.username || '',
          email: parsed.email || userEmail,
          phone: parsed.phone || '',
          dob: parsed.dob || '',
          gender: parsed.gender || 'unspecified',
          avatarUrl: parsed.avatarUrl,
          joinedAt: parsed.joinedAt
        });
      } catch (e) {
        console.error("Failed to load user data", e);
      }
    }
  }, [userEmail]);

  // Date Logic Helper
  const parseDob = (dateStr: string) => {
    const d = new Date(dateStr);
    if (!dateStr || isNaN(d.getTime())) {
      // Default to 2000-01-01 if invalid or empty
      return { year: 2000, month: 1, day: 1 };
    }
    return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() };
  };

  const { year, month, day } = parseDob(formData.dob);

  const updateDob = (field: 'year' | 'month' | 'day', val: number) => {
    let newYear = year;
    let newMonth = month;
    let newDay = day;

    if (field === 'year') newYear = val;
    if (field === 'month') newMonth = val;
    if (field === 'day') newDay = val;

    // Validate Day against Month/Year (e.g., Feb 30 -> Feb 28/29)
    const daysInNewMonth = new Date(newYear, newMonth, 0).getDate();
    if (newDay > daysInNewMonth) newDay = daysInNewMonth;

    const newDob = `${newYear}-${String(newMonth).padStart(2, '0')}-${String(newDay).padStart(2, '0')}`;
    setFormData({ ...formData, dob: newDob });
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({length: 100}, (_, i) => currentYear - i); // Last 100 years
  const months = Array.from({length: 12}, (_, i) => i + 1);
  const daysInCurrentMonth = new Date(year, month, 0).getDate();
  const days = Array.from({length: daysInCurrentMonth}, (_, i) => i + 1);


  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    const oldEmailKey = `user_${userEmail}`;
    const newEmailKey = `user_${formData.email}`;

    try {
      // Check if email is being changed
      if (formData.email !== userEmail) {
        // Check if new email is taken
        if (localStorage.getItem(newEmailKey)) {
          throw new Error("该邮箱已被其他账户使用。");
        }

        // Migrate data
        // 1. Get current data (including password hidden in local storage)
        const currentDataRaw = localStorage.getItem(oldEmailKey);
        const currentData = currentDataRaw ? JSON.parse(currentDataRaw) : {};

        // 2. Merge with new form data
        const newData = { ...currentData, ...formData };
        
        // 3. Save to new key
        localStorage.setItem(newEmailKey, JSON.stringify(newData));

        // 4. Remove old key
        localStorage.removeItem(oldEmailKey);

        // 5. Update session pointer
        localStorage.setItem('current_user', formData.email);

        // 6. Notify Parent
        onUserUpdate(formData.email);
      } else {
        // Normal update (same email)
        const currentDataRaw = localStorage.getItem(oldEmailKey);
        const currentData = currentDataRaw ? JSON.parse(currentDataRaw) : {};
        const newData = { ...currentData, ...formData };
        localStorage.setItem(oldEmailKey, JSON.stringify(newData));
      }

      setStatus({ type: 'success', message: '个人资料已更新。' });
      
      // Delay switch back
      setTimeout(() => {
        setStatus(null);
        setView('dashboard');
      }, 1000);

    } catch (err: any) {
      setStatus({ type: 'error', message: err.message || '更新失败。' });
    }
  };

  const activeUserEmail = formData.email || userEmail;
  const displayName = formData.username || activeUserEmail.split('@')[0];

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-black selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 bg-white border-b border-gray-100 flex justify-between items-center">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          返回主页
        </button>
        <div className="text-xs font-bold uppercase tracking-widest text-gray-400">会员中心</div>
      </nav>

      <div className="container mx-auto px-6 md:px-12 pt-32 pb-24">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-16 border-b border-gray-100 pb-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center border border-gray-200 overflow-hidden">
             {formData.avatarUrl ? (
               <img src={formData.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
             ) : (
               <User className="w-10 h-10 text-gray-400" />
             )}
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-serif text-gray-900 mb-2">欢迎回来, {displayName}</h1>
            <p className="text-gray-500 font-serif italic text-lg">{activeUserEmail}</p>
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-gray-50 border border-gray-200 text-xs font-bold uppercase tracking-widest text-gray-600">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              活跃会员
            </div>
          </div>
          <div className="md:ml-auto">
             <button 
               onClick={onLogout}
               className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-900 hover:bg-red-50 px-4 py-2 transition-colors border border-transparent hover:border-red-100"
             >
               <LogOut className="w-4 h-4" />
               退出登录
             </button>
          </div>
        </div>

        {view === 'dashboard' ? (
          /* DASHBOARD VIEW */
          <div className="grid md:grid-cols-3 gap-12 animate-fade-in-up">
            {/* Main Content */}
            <div className="md:col-span-2 space-y-12">
              
              {/* Active Applications */}
              <section>
                <h3 className="text-xl font-serif mb-6 flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gray-400" />
                  我的申请
                </h3>
                <div className="bg-gray-50 border border-gray-100 p-8 text-center">
                   <p className="text-gray-500 text-sm mb-4">暂无进行中的课程申请</p>
                   <button onClick={onBack} className="text-xs font-bold uppercase tracking-widest text-black border-b border-black pb-1 hover:text-gray-600 hover:border-gray-600">
                     浏览课程目录
                   </button>
                </div>
              </section>

              {/* My Courses */}
              <section>
                <h3 className="text-xl font-serif mb-6 flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-gray-400" />
                  我的课程
                </h3>
                <div className="bg-white border border-gray-200 p-8 transition-shadow hover:shadow-md cursor-pointer group">
                   <div className="flex justify-between items-start mb-4">
                     <span className="text-xs font-bold uppercase tracking-widest text-academy-gold">入门课程</span>
                     <span className="text-xs text-gray-400">进度: 0%</span>
                   </div>
                   <h4 className="text-2xl font-serif mb-2 group-hover:text-gray-600 transition-colors">艺术商业概论</h4>
                   <p className="text-gray-500 text-sm font-light mb-6">了解全球艺术市场的基本运作机制与核心参与者。</p>
                   <div className="w-full bg-gray-100 h-1">
                     <div className="bg-black h-1 w-0"></div>
                   </div>
                   <div className="mt-4 text-right">
                     <span className="text-xs font-bold uppercase tracking-widest text-gray-400 group-hover:text-black transition-colors">开始学习 &rarr;</span>
                   </div>
                </div>
              </section>
            </div>

            {/* Sidebar Settings */}
            <div className="space-y-8">
              <section>
                <h3 className="text-xl font-serif mb-6 flex items-center gap-3">
                  <Settings className="w-5 h-5 text-gray-400" />
                  账户设置
                </h3>
                <ul className="space-y-4 text-sm text-gray-600">
                  <li 
                    onClick={() => setView('edit')}
                    className="p-4 border border-gray-100 hover:bg-gray-50 cursor-pointer flex justify-between items-center transition-colors"
                  >
                    <span>个人资料</span>
                    <span className="text-gray-300">&rsaquo;</span>
                  </li>
                  <li className="p-4 border border-gray-100 hover:bg-gray-50 cursor-pointer flex justify-between items-center transition-colors">
                    <span>通知首选项</span>
                    <span className="text-gray-300">&rsaquo;</span>
                  </li>
                  <li className="p-4 border border-gray-100 hover:bg-gray-50 cursor-pointer flex justify-between items-center transition-colors">
                    <span>隐私与安全</span>
                    <span className="text-gray-300">&rsaquo;</span>
                  </li>
                </ul>
              </section>
            </div>
          </div>
        ) : (
          /* EDIT PROFILE VIEW */
          <div className="max-w-2xl mx-auto animate-fade-in-up">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-serif text-gray-900">编辑个人资料</h2>
              <button 
                 onClick={() => setView('dashboard')}
                 className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-8">
               {/* Status Message */}
               {status && (
                 <div className={`p-4 flex items-center gap-3 border ${status.type === 'success' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-red-50 border-red-200 text-red-700'}`}>
                   {status.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <X className="w-5 h-5" />}
                   <span className="text-sm font-medium">{status.message}</span>
                 </div>
               )}

               <div className="grid md:grid-cols-2 gap-8">
                 <div className="space-y-2">
                   <label className="text-xs font-bold uppercase tracking-widest text-gray-500">用户名</label>
                   <input 
                     type="text" 
                     value={formData.username}
                     onChange={(e) => setFormData({...formData, username: e.target.value})}
                     className="w-full border-b border-gray-300 py-2 focus:border-black outline-none transition-colors"
                     placeholder="您的显示名称"
                   />
                 </div>

                 <div className="space-y-2">
                   <label className="text-xs font-bold uppercase tracking-widest text-gray-500">电子邮箱</label>
                   <input 
                     type="email" 
                     required
                     value={formData.email}
                     onChange={(e) => setFormData({...formData, email: e.target.value})}
                     className="w-full border-b border-gray-300 py-2 focus:border-black outline-none transition-colors"
                   />
                   <p className="text-[10px] text-gray-400 mt-1">更改邮箱将需要您使用新邮箱重新登录。</p>
                 </div>

                 <div className="space-y-2">
                   <label className="text-xs font-bold uppercase tracking-widest text-gray-500">手机号码</label>
                   <input 
                     type="tel" 
                     value={formData.phone}
                     onChange={(e) => setFormData({...formData, phone: e.target.value})}
                     className="w-full border-b border-gray-300 py-2 focus:border-black outline-none transition-colors"
                     placeholder="+86 ..."
                   />
                 </div>

                 {/* New Intelligent Date Selection */}
                 <div className="space-y-2">
                   <label className="text-xs font-bold uppercase tracking-widest text-gray-500">出生日期</label>
                   <div className="grid grid-cols-3 gap-2">
                     <div className="relative">
                        <select 
                          value={year}
                          onChange={(e) => updateDob('year', parseInt(e.target.value))}
                          className="w-full border-b border-gray-300 py-2 focus:border-black outline-none transition-colors bg-transparent appearance-none"
                        >
                          {years.map(y => <option key={y} value={y}>{y}年</option>)}
                        </select>
                     </div>
                     <div className="relative">
                        <select 
                          value={month}
                          onChange={(e) => updateDob('month', parseInt(e.target.value))}
                          className="w-full border-b border-gray-300 py-2 focus:border-black outline-none transition-colors bg-transparent appearance-none"
                        >
                          {months.map(m => <option key={m} value={m}>{m}月</option>)}
                        </select>
                     </div>
                     <div className="relative">
                        <select 
                          value={day}
                          onChange={(e) => updateDob('day', parseInt(e.target.value))}
                          className="w-full border-b border-gray-300 py-2 focus:border-black outline-none transition-colors bg-transparent appearance-none"
                        >
                          {days.map(d => <option key={d} value={d}>{d}日</option>)}
                        </select>
                     </div>
                   </div>
                 </div>

                 <div className="space-y-2">
                   <label className="text-xs font-bold uppercase tracking-widest text-gray-500">性别</label>
                   <select 
                     value={formData.gender}
                     onChange={(e) => setFormData({...formData, gender: e.target.value})}
                     className="w-full border-b border-gray-300 py-2 focus:border-black outline-none transition-colors bg-transparent"
                   >
                     <option value="unspecified">保密 / 未指定</option>
                     <option value="male">男</option>
                     <option value="female">女</option>
                     <option value="other">其他</option>
                   </select>
                 </div>
               </div>

               <div className="flex gap-4 pt-4 border-t border-gray-100">
                  <button 
                    type="submit"
                    className="flex items-center gap-2 px-8 py-3 bg-black text-white text-sm font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    保存更改
                  </button>
                  <button 
                    type="button"
                    onClick={() => setView('dashboard')}
                    className="px-8 py-3 bg-white border border-gray-200 text-gray-600 text-sm font-bold uppercase tracking-widest hover:bg-gray-50 transition-colors"
                  >
                    取消
                  </button>
               </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
