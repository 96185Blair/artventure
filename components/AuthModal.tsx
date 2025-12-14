
import React, { useState, FormEvent } from 'react';
import { X, ArrowRight, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (email: string) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus(null);
    setLoading(true);

    // 模拟网络请求延迟，增加真实感
    await new Promise(resolve => setTimeout(resolve, 1000));

    try {
      if (!isLogin) {
        // --- 注册逻辑 ---
        if (!email || !password) {
          throw new Error('请填写所有必填项。');
        }
        
        // 模拟检查用户是否存在
        const existingUser = localStorage.getItem(`user_${email}`);
        if (existingUser) {
          throw new Error('该邮箱已被注册，请直接登录。');
        }

        // 保存注册信息到 LocalStorage (模拟后台数据库)
        const userData = { email, password, joinedAt: new Date().toISOString() };
        localStorage.setItem(`user_${email}`, JSON.stringify(userData));
        
        // 自动登录
        localStorage.setItem('current_user', email);

        setStatus({ type: 'success', message: '注册成功！正在跳转...' });
        
        // 1.5秒后自动登录并关闭
        setTimeout(() => {
          onLoginSuccess(email);
          onClose();
          setStatus(null);
          setPassword('');
          setLoading(false);
        }, 1500);
        return; 
        
      } else {
        // --- 登录逻辑 ---
        const storedData = localStorage.getItem(`user_${email}`);
        
        if (!storedData) {
           throw new Error('用户不存在，请先注册。');
        }

        const user = JSON.parse(storedData);
        if (user.password !== password) {
           throw new Error('密码错误，请重试。');
        }

        // 设置会话状态
        localStorage.setItem('current_user', email);

        setStatus({ type: 'success', message: '登录成功！欢迎回来。' });
        
        // 登录成功后关闭弹窗
        setTimeout(() => {
          onLoginSuccess(email);
          onClose();
          // 重置状态以便下次打开
          setStatus(null);
          setLoading(false);
        }, 1000);
        return;
      }
    } catch (err: any) {
      setStatus({ type: 'error', message: err.message || '发生未知错误' });
      setLoading(false);
    }
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    setStatus(null);
    setEmail('');
    setPassword('');
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative w-full max-w-md bg-white shadow-2xl animate-fade-in-up overflow-hidden">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 z-10 text-gray-400 hover:text-black transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2">
              {isLogin ? '欢迎回来' : '加入学院'}
            </h2>
            <p className="text-sm text-gray-500">
              {isLogin ? '请输入您的凭据以访问门户。' : '创建账户开启您的艺术商业之旅。'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
             {/* 状态提示栏 */}
             {status && (
               <div className={`p-3 text-xs flex items-center gap-2 border ${status.type === 'error' ? 'bg-red-50 border-red-100 text-red-600' : 'bg-green-50 border-green-100 text-green-600'}`}>
                 {status.type === 'error' ? <AlertCircle className="w-4 h-4 flex-shrink-0"/> : <CheckCircle className="w-4 h-4 flex-shrink-0"/>}
                 <span>{status.message}</span>
               </div>
             )}

             <div className="space-y-2">
               <label className="text-xs font-bold uppercase tracking-wider text-gray-500">电子邮箱</label>
               <input 
                 type="email" 
                 required
                 value={email}
                 onChange={(e) => setEmail(e.target.value)}
                 className="w-full border-b border-gray-300 py-2 text-gray-900 focus:border-black outline-none transition-colors placeholder:text-gray-300" 
                 placeholder="name@example.com" 
               />
             </div>
             
             <div className="space-y-2">
               <label className="text-xs font-bold uppercase tracking-wider text-gray-500">密码</label>
               <input 
                 type="password" 
                 required
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
                 className="w-full border-b border-gray-300 py-2 text-gray-900 focus:border-black outline-none transition-colors placeholder:text-gray-300" 
                 placeholder="••••••••" 
               />
             </div>

             <button 
               type="submit"
               disabled={loading}
               className="w-full py-4 bg-black text-white font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors flex justify-center items-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
             >
               {loading ? (
                 <Loader2 className="w-4 h-4 animate-spin" />
               ) : (
                 <>
                   {isLogin ? '登录' : '注册'}
                   {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                 </>
               )}
             </button>
          </form>

          <div className="mt-8 text-center pt-6 border-t border-gray-100">
            <button 
              type="button"
              onClick={switchMode}
              disabled={loading}
              className="text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-black transition-colors disabled:opacity-50"
            >
              {isLogin ? "还没有账号？立即申请" : "已经是会员？立即登录"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
