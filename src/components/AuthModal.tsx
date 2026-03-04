import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Lock, Phone, Mail, ArrowRight } from 'lucide-react';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
    const [activeTab, setActiveTab] = useState<'account' | 'phone' | 'email'>('account');

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
                    />

                    {/* Modal Container */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-4xl bg-white rounded-[32px] overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[500px]"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 z-50 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition-colors"
                        >
                            <X size={20} />
                        </button>

                        {/* Left Side: Branding/Illustration */}
                        <div className="md:w-[45%] relative overflow-hidden p-12 flex flex-col justify-between">
                            {/* Background Image */}
                            <img
                                src="https://picsum.photos/seed/medical-ai/800/1200"
                                alt="AI Illustration"
                                className="absolute inset-0 w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                            />
                            {/* Overlay for readability */}
                            <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px]"></div>

                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-10 h-10 bg-[#3599CC] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-[#3599CC]/20">C</div>
                                    <div className="text-xl font-bold text-slate-800 tracking-tight">全国医保影像AI识图大赛</div>
                                </div>
                                <h2 className="text-3xl font-bold text-slate-900 leading-tight mb-4">
                                    慧眼识图<br />影领未来
                                </h2>
                            </div>

                            <div className="relative z-10 mt-auto">
                                {/* Optional: Add a subtle badge or small element here if needed, 
                    but the main image now covers the background */}
                            </div>
                        </div>

                        {/* Right Side: Form */}
                        <div className="md:w-[55%] p-12 flex flex-col justify-center">
                            <div className="max-w-sm mx-auto w-full">
                                <h3 className="text-3xl font-bold text-slate-900 mb-2 text-center">欢迎来到赛事服务平台</h3>
                                <p className="text-slate-400 text-center mb-10">请选择登录方式进入系统</p>

                                {/* Tabs */}
                                <div className="flex border-b border-slate-100 mb-8">
                                    {[
                                        { id: 'account', label: '账号登录' },
                                        { id: 'phone', label: '手机号登录' },
                                        { id: 'email', label: '邮箱登录' },
                                    ].map((tab) => (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id as any)}
                                            className={`flex-1 pb-4 text-sm font-bold transition-all relative ${activeTab === tab.id ? 'text-[#3599CC]' : 'text-slate-400 hover:text-slate-600'
                                                }`}
                                        >
                                            {tab.label}
                                            {activeTab === tab.id && (
                                                <motion.div
                                                    layoutId="modal-tab-underline"
                                                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#3599CC]"
                                                />
                                            )}
                                        </button>
                                    ))}
                                </div>

                                {/* Form Content */}
                                <div className="space-y-5">
                                    {activeTab === 'account' && (
                                        <>
                                            <div className="relative">
                                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                                <input
                                                    type="text"
                                                    placeholder="请输入用户名（小写字母或数字）"
                                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#3599CC]/20 focus:border-[#3599CC] transition-all text-slate-900 placeholder:text-slate-400"
                                                />
                                            </div>
                                            <div className="relative">
                                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                                <input
                                                    type="password"
                                                    placeholder="请输入登录密码"
                                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#3599CC]/20 focus:border-[#3599CC] transition-all text-slate-900 placeholder:text-slate-400"
                                                />
                                            </div>
                                        </>
                                    )}

                                    {activeTab === 'phone' && (
                                        <>
                                            <div className="relative">
                                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                                <input
                                                    type="text"
                                                    placeholder="请输入手机号码"
                                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#3599CC]/20 focus:border-[#3599CC] transition-all text-slate-900 placeholder:text-slate-400"
                                                />
                                            </div>
                                            <div className="flex gap-3">
                                                <input
                                                    type="text"
                                                    placeholder="验证码"
                                                    className="flex-1 px-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#3599CC]/20 focus:border-[#3599CC] transition-all text-slate-900 placeholder:text-slate-400"
                                                />
                                                <button className="px-6 py-4 bg-slate-100 text-[#3599CC] font-bold rounded-2xl hover:bg-slate-200 transition-colors whitespace-nowrap">
                                                    获取验证码
                                                </button>
                                            </div>
                                        </>
                                    )}

                                    {activeTab === 'email' && (
                                        <>
                                            <div className="relative">
                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                                <input
                                                    type="email"
                                                    placeholder="请输入电子邮箱"
                                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#3599CC]/20 focus:border-[#3599CC] transition-all text-slate-900 placeholder:text-slate-400"
                                                />
                                            </div>
                                            <div className="relative">
                                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                                <input
                                                    type="password"
                                                    placeholder="请输入登录密码"
                                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#3599CC]/20 focus:border-[#3599CC] transition-all text-slate-900 placeholder:text-slate-400"
                                                />
                                            </div>
                                        </>
                                    )}

                                    <div className="flex items-center justify-between text-sm pt-2">
                                        <label className="flex items-center gap-2 text-slate-500 cursor-pointer">
                                            <input type="checkbox" className="rounded border-slate-200 text-[#3599CC] focus:ring-[#3599CC]" />
                                            记住我
                                        </label>
                                        <div className="flex items-center gap-4">
                                            <button className="text-slate-400 hover:text-slate-600 transition">忘记密码？</button>
                                            <button className="text-[#3599CC] font-bold hover:text-[#43A6D8] transition">去注册</button>
                                        </div>
                                    </div>

                                    <button className="w-full py-5 bg-[#3599CC] text-white font-bold text-lg rounded-2xl shadow-lg shadow-[#3599CC]/20 hover:bg-[#43A6D8] hover:shadow-[#3599CC]/40 transition-all duration-300 mt-6 flex items-center justify-center gap-2">
                                        登录 <ArrowRight size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
