import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Activity } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '首页', href: '#' },
    { name: '赛事公告', href: '#announcement' },
    { name: '赛事亮点', href: '#highlights' },
    { name: '赛道设置', href: '#tracks' },
    { name: '执行节点', href: '#timeline' },
    { name: '赛事动态', href: '#news' },
    { name: '赛事顾问', href: '#advisors' },
    { name: '奖项设置', href: '#awards' },
    { name: '组织机构', href: '#organization' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/70 backdrop-blur-lg border-b border-white/20 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg">
              <Activity size={24} />
            </div>
            <span className={`text-xl font-bold tracking-tight ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
              全国医保影像AI识图大赛
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-blue-500 ${
                    isScrolled ? 'text-slate-600' : 'text-slate-200'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className={`text-sm font-medium transition-colors hover:text-blue-500 ${
              isScrolled ? 'text-slate-600' : 'text-slate-200'
            }`}>
              操作手册
            </button>
            <button className={`text-sm font-medium transition-colors hover:text-blue-500 ${
              isScrolled ? 'text-slate-600' : 'text-slate-200'
            }`}>
              登录
            </button>
            <button className="rounded-full bg-blue-600 px-6 py-2 text-sm font-medium text-white shadow-lg shadow-blue-500/30 transition-all hover:bg-blue-700 hover:shadow-blue-500/50">
              报名系统
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 ${isScrolled ? 'text-slate-900' : 'text-white'}`}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200"
        >
          <div className="space-y-1 px-4 pb-3 pt-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block rounded-md px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600"
              >
                {link.name}
              </a>
            ))}
            <div className="mt-4 flex flex-col gap-2 border-t border-slate-200 pt-4">
              <button className="w-full rounded-md px-3 py-2 text-left text-base font-medium text-slate-700 hover:bg-slate-50">
                登录
              </button>
              <button className="w-full rounded-md bg-blue-600 px-3 py-2 text-center text-base font-medium text-white hover:bg-blue-700">
                报名系统
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
