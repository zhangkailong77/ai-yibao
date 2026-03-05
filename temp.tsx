import React, { useState, useEffect, useRef } from 'react';
import {
    Search,
    Globe,
    ChevronRight,
    ChevronLeft,
    Building2,
    Calendar,
    Mail,
    Heart,
    ArrowUp,
    ArrowRight,
    Rocket,
    Target,
    Trophy,
    Medal,
    Star,
    Crown,
    Award,
    MapPin,
    FileText,
    CheckCircle2,
    AlertCircle,
    Info
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from 'motion/react';
import Markdown from 'react-markdown';

const timelineNodes = [
    { date: '2026.02', month: 2, title: '赛事启动', desc: '全球发布会，开启报名通道，公布赛制与百万奖金池。' },
    { date: '2026.04', month: 4, title: '初赛选拔', desc: '线上提交商业计划书与技术原型，专家委员会初步评审。' },
    { date: '2026.06', month: 6, title: '区域复赛', desc: '全球四大赛区线下路演，角逐进入半决赛的名额。' },
    { date: '2026.08', month: 8, title: '半决赛', desc: '顶尖项目齐聚，进行深度技术验证与商业模式考核。' },
    { date: '2026.10', month: 10, title: '导师辅导', desc: '晋级团队接受行业大咖一对一闭门指导，打磨项目。' },
    { date: '2026.12', month: 12, title: '全球总决赛', desc: '巅峰对决，颁发百万大奖，对接顶级投资机构。' },
];

const TitleDecoration = ({ className = "", flip = false }: { className?: string, flip?: boolean }) => (
    <svg
        className={`w-20 h-12 md:w-28 md:h-16 opacity-90 ${className}`}
        viewBox="100 0 140 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ transform: flip ? 'scaleX(-1)' : 'none' }}
    >
        <defs>
            <linearGradient id="pulse-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1e40af" />
                <stop offset="50%" stopColor="#3599CC" />
                <stop offset="100%" stopColor="#43A6D8" stopOpacity="0" />
            </linearGradient>
        </defs>

        {/* Background shadow line */}
        <path
            d="M 100 55 L 120 55 
         L 125 40 L 132 70 L 140 10 L 148 80 L 155 55 
         L 175 55 
         L 180 45 L 185 65 L 192 35 L 200 75 L 208 55 
         L 240 55"
            stroke="#1e3a8a"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.2"
        />

        {/* Main Pulse Line */}
        <path
            d="M 100 55 L 120 55 
         L 125 40 L 132 70 L 140 10 L 148 80 L 155 55 
         L 175 55 
         L 180 45 L 185 65 L 192 35 L 200 75 L 208 55 
         L 240 55"
            stroke="url(#pulse-grad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />

        {/* Zhuang Brocade Geometric Elements (Diamond patterns) */}
        <g opacity="0.8">
            {/* Pulse peak accents */}
            <rect x="138" y="8" width="4" height="4" fill="#fbbf24" transform="rotate(45 140 10)" />
            <rect x="190" y="33" width="3" height="3" fill="#fbbf24" transform="rotate(45 192 35)" />
        </g>

        {/* Rhythmic Dots */}
        <circle cx="120" cy="55" r="2" fill="#3599CC" />
        <circle cx="165" cy="55" r="2" fill="#3599CC" />
        <circle cx="220" cy="55" r="1.5" fill="#43A6D8" />
    </svg>
);

const ZhuangBrocadeBar = ({ className = "" }: { className?: string }) => (
    <div className={`w-48 h-6 relative overflow-hidden mt-6 rounded-sm shadow-md group ${className}`}>
        <div
            className="absolute inset-0"
            style={{
                backgroundColor: '#3599CC',
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='20' viewBox='0 0 40 20'%3E%3Crect width='40' height='20' fill='%233599CC'/%3E%3Cpath d='M20 0 L40 10 L20 20 L0 10 Z' fill='none' stroke='%23ffffff' stroke-width='1.5'/%3E%3Cpath d='M20 4 L32 10 L20 16 L8 10 Z' fill='none' stroke='%23ffffff' stroke-width='1' opacity='0.5'/%3E%3Cpath d='M20 8 L24 10 L20 12 L16 10 Z' fill='%23ffffff'/%3E%3C/svg%3E")`,
                backgroundSize: '32px 16px',
                backgroundRepeat: 'repeat'
            }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-black/10 pointer-events-none"></div>
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #fff, #fff 1px, transparent 1px, transparent 4px)' }}></div>
    </div>
);


const VerticalTimelineNode = ({ node, index, isCurrent }: { node: any; index: number; isCurrent?: boolean }) => {
    const isLeft = index % 2 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className={`flex w-full items-center justify-between ${isLeft ? 'flex-row-reverse' : 'flex-row'}`}
        >
            {/* Empty space for the other side */}
            <div className="w-5/12"></div>

            {/* Center Point */}
            <div className="w-2/12 flex justify-center relative">
                <div className={`w-6 h-6 rounded-full border-4 border-white z-10 relative transition-all duration-500 ${isCurrent ? 'bg-blue-600 scale-125 shadow-[0_0_20px_rgba(37,99,235,0.8)]' : 'bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]'}`}>
                    <div className={`absolute inset-0 rounded-full bg-blue-400 animate-ping ${isCurrent ? 'opacity-60' : 'opacity-40'}`}></div>
                </div>
            </div>

            {/* Content Card */}
            <div className={`w-5/12 flex ${isLeft ? 'justify-end' : 'justify-start'}`}>
                <motion.div
                    className="w-full max-w-md relative group"
                    animate={isCurrent ? {
                        scale: [1, 1.02, 1],
                        transition: {
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }
                    } : {}}
                >
                    {/* Big Number Background */}
                    <div className={`absolute top-1/2 -translate-y-1/2 ${isLeft ? '-right-12' : '-left-12'} text-[120px] font-black pointer-events-none transition-all duration-500 ${isCurrent ? 'text-blue-600/15 scale-110' : 'text-blue-500/5 group-hover:text-blue-500/10 group-hover:scale-110'}`}>
                        {node.month.toString().padStart(2, '0')}
                    </div>

                    <div className={`backdrop-blur-md border p-8 rounded-2xl transition-all duration-500 relative overflow-hidden ${isCurrent
                            ? 'bg-white/80 border-blue-400/50 shadow-[0_20px_50px_rgba(59,130,246,0.2)] ring-2 ring-blue-500/20'
                            : 'bg-white/60 border-white/60 shadow-xl hover:shadow-2xl hover:bg-white/80'
                        }`}>
                        {/* Current Status Badge */}
                        {isCurrent && (
                            <div className="absolute top-4 left-4 z-20">
                                <span className="flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                                </span>
                            </div>
                        )}

                        {/* Bookmark Decoration (Zhuang Brocade Style - Blue & White) */}
                        <div
                            className={`absolute top-0 right-6 z-20 w-12 h-16 shadow-lg transition-all duration-300 origin-top ${isCurrent ? 'h-20' : 'group-hover:h-18'}`}
                            style={{
                                backgroundColor: isCurrent ? '#2563eb' : '#1e40af',
                                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%231e40af'/%3E%3Cpath d='M20 0 L40 20 L20 40 L0 20 Z' fill='none' stroke='%23ffffff' stroke-width='2'/%3E%3Cpath d='M20 4 L36 20 L20 36 L4 20 Z' fill='none' stroke='%2393c5fd' stroke-width='2'/%3E%3Cpath d='M20 8 L32 20 L20 32 L8 20 Z' fill='none' stroke='%23ffffff' stroke-width='2'/%3E%3Cpath d='M20 12 L24 20 L20 28 L16 20 Z' fill='%23dbeafe'/%3E%3Cpath d='M12 20 L20 24 L28 20 L20 16 Z' fill='%23dbeafe'/%3E%3Ccircle cx='20' cy='20' r='2' fill='%231e40af'/%3E%3C/svg%3E")`,
                                backgroundSize: '24px 24px',
                                backgroundPosition: 'center top',
                                backgroundRepeat: 'repeat',
                                clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 85%, 0% 100%)'
                            }}
                        >
                            {/* Inner woven border effect */}
                            <div
                                className="absolute inset-0 border-x-2 border-white/30 mix-blend-overlay"
                                style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 85%, 0% 100%)' }}
                            ></div>
                            {/* Bottom tassel shadow */}
                            <div
                                className="absolute bottom-0 left-0 w-full h-4 bg-gradient-to-t from-black/40 to-transparent"
                                style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 85%, 0% 100%)' }}
                            ></div>
                        </div>

                        <div className="relative z-10">
                            <div className={`${isCurrent ? 'text-blue-700' : 'text-blue-600'} font-bold text-xl mb-2 drop-shadow-sm flex items-center`}>
                                {node.date}
                                {isCurrent && <span className="ml-3 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full animate-pulse">进行中</span>}
                            </div>
                            <h3 className={`text-2xl font-bold text-slate-800 drop-shadow-sm flex items-center gap-3 ${node.location ? 'mb-2' : 'mb-4'}`}>
                                {node.title}
                                {node.flag && (
                                    <img
                                        src={node.flag}
                                        alt="flag"
                                        className="h-6 w-auto rounded-sm shadow-sm border border-slate-200"
                                        referrerPolicy="no-referrer"
                                    />
                                )}
                            </h3>
                            {node.location && (
                                <div className="flex items-center text-blue-600 text-sm font-medium mb-3">
                                    <MapPin className="w-4 h-4 mr-1" />
                                    {node.location}
                                </div>
                            )}
                            <p className="text-slate-700 text-sm leading-relaxed font-medium">{node.desc}</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

const TimelineNode = ({ node, index, activeIndex }: { node: any; index: number; activeIndex: number }) => {
    const isTop = index % 2 === 0;
    const isCurrent = index === activeIndex;

    return (
        <div className={`relative flex flex-col items-center justify-center w-[400px] shrink-0 h-[600px]`}>
            {/* Center Point */}
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-4 border-white z-10 transition-all duration-500 ${isCurrent ? 'bg-blue-600 scale-125 shadow-[0_0_20px_rgba(37,99,235,0.8)]' : 'bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]'}`}>
                <div className={`absolute inset-0 rounded-full bg-blue-400 animate-ping ${isCurrent ? 'opacity-60' : 'opacity-40'}`}></div>
            </div>

            {/* Content Card */}
            <motion.div
                className={`w-full max-w-sm relative group px-8 absolute ${isTop ? 'bottom-1/2 mb-8' : 'top-1/2 mt-8'}`}
                animate={isCurrent ? {
                    scale: [1, 1.02, 1],
                    transition: {
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }
                } : {}}
            >
                {/* Big Number Background */}
                <div className={`absolute top-1/2 -translate-y-1/2 ${isTop ? '-right-4' : '-left-4'} text-[120px] font-black pointer-events-none transition-all duration-500 ${isCurrent ? 'text-blue-600/15 scale-110' : 'text-blue-500/5 group-hover:text-blue-500/10 group-hover:scale-110'}`}>
                    {node.month.toString().padStart(2, '0')}
                </div>

                <div className={`backdrop-blur-md border p-8 rounded-2xl transition-all duration-500 relative overflow-hidden ${isCurrent
                        ? 'bg-white/80 border-blue-400/50 shadow-[0_20px_50px_rgba(59,130,246,0.2)] ring-2 ring-blue-500/20'
                        : 'bg-white/60 border-white/60 shadow-xl hover:shadow-2xl hover:bg-white/80'
                    }`}>
                    {/* Current Status Badge */}
                    {isCurrent && (
                        <div className="absolute top-4 left-4 z-20">
                            <span className="flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                            </span>
                        </div>
                    )}

                    {/* Bookmark Decoration (Zhuang Brocade Style - Blue & White) */}
                    <div
                        className={`absolute top-0 right-6 z-20 w-12 h-16 shadow-lg transition-all duration-300 origin-top ${isCurrent ? 'h-20' : 'group-hover:h-18'}`}
                        style={{
                            backgroundColor: isCurrent ? '#2563eb' : '#1e40af',
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%231e40af'/%3E%3Cpath d='M20 0 L40 20 L20 40 L0 20 Z' fill='none' stroke='%23ffffff' stroke-width='2'/%3E%3Cpath d='M20 4 L36 20 L20 36 L4 20 Z' fill='none' stroke='%2393c5fd' stroke-width='2'/%3E%3Cpath d='M20 8 L32 20 L20 32 L8 20 Z' fill='none' stroke='%23ffffff' stroke-width='2'/%3E%3Cpath d='M20 12 L24 20 L20 28 L16 20 Z' fill='%23dbeafe'/%3E%3Cpath d='M12 20 L20 24 L28 20 L20 16 Z' fill='%23dbeafe'/%3E%3Ccircle cx='20' cy='20' r='2' fill='%231e40af'/%3E%3C/svg%3E")`,
                            backgroundSize: '24px 24px',
                            backgroundPosition: 'center top',
                            backgroundRepeat: 'repeat',
                            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 85%, 0% 100%)'
                        }}
                    >
                        {/* Inner woven border effect */}
                        <div
                            className="absolute inset-0 border-x-2 border-white/30 mix-blend-overlay"
                            style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 85%, 0% 100%)' }}
                        ></div>
                        {/* Bottom tassel shadow */}
                        <div
                            className="absolute bottom-0 left-0 w-full h-4 bg-gradient-to-t from-black/40 to-transparent"
                            style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 85%, 0% 100%)' }}
                        ></div>
                    </div>

                    <div className="relative z-10">
                        <div className={`${isCurrent ? 'text-blue-700' : 'text-blue-600'} font-bold text-xl mb-2 drop-shadow-sm flex items-center`}>
                            {node.date}
                            {isCurrent && <span className="ml-3 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full animate-pulse">进行中</span>}
                        </div>
                        <h3 className={`text-2xl font-bold text-slate-800 drop-shadow-sm flex items-center gap-3 ${node.location ? 'mb-2' : 'mb-4'}`}>
                            {node.title}
                            {node.flag && (
                                <img
                                    src={node.flag}
                                    alt="flag"
                                    className="h-7 w-auto rounded-sm shadow-md border border-slate-100"
                                    referrerPolicy="no-referrer"
                                />
                            )}
                        </h3>
                        {node.location && (
                            <div className="flex items-center text-blue-600 text-sm font-medium mb-3">
                                <MapPin className="w-4 h-4 mr-1" />
                                {node.location}
                            </div>
                        )}
                        <p className="text-slate-700 text-sm leading-relaxed font-medium">{node.desc}</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

const TRACKS_DATA = [
    { id: '01', title: '基于CT的肺癌检测', subtitle: '胸部CT', desc: '本赛道以胸部 CT 影像为数据基础，围绕某一明确的肺部相关疾病案例，开展疾病相关影像异常的识别与分析任务。', image: 'https://picsum.photos/seed/medical1/800/600', icon: '🫁' },
    { id: '02', title: '基于胸部X光的多种疾病智能检测', subtitle: '胸部X光', desc: '本赛道以胸部 X 光影像为数据基础，围绕胸部多种常见疾病案例，开展多目标影像异常的检测与分类任务。', image: 'https://picsum.photos/seed/medical2/800/600', icon: '🩻' },
    { id: '03', title: '基于CTA的颅内动脉瘤精准检测', subtitle: '头颈部CTA', desc: '本赛道以头颈部 CTA 影像为数据基础，围绕某一明确的颅内血管疾病案例，开展影像异常识别、定位及分析任务。', image: 'https://picsum.photos/seed/medical3/800/600', icon: '🧠' },
    { id: '04', title: '基于CT的肾癌智能检测', subtitle: '腹部CT', desc: '本赛道以腹部 CT 影像为数据基础，围绕某一明确的肾脏相关疾病案例，开展疾病相关影像异常的检测与定性分析任务。', image: 'https://picsum.photos/seed/medical4/800/600', icon: '🩸' },
    { id: '05', title: '基于MRI的脑胶质瘤识别检测', subtitle: '脑部MRI', desc: '本赛道以脑部 MRI 影像为数据基础，围绕某一明确的脑部肿瘤案例，开展结构性影像异常的识别、分割与分析任务。', image: 'https://picsum.photos/seed/medical5/800/600', icon: '🧬' },
    { id: '06', title: '基于乳腺钼靶的乳腺癌智能检测', subtitle: '乳腺钼靶', desc: '本赛道以乳腺钼靶影像为数据基础，围绕某一明确的乳腺相关疾病案例，开展影像异常识别与分类任务。', image: 'https://picsum.photos/seed/medical6/800/600', icon: '👩‍⚕️' },
    { id: '07', title: '基于MRI的前列腺病变智能检测', subtitle: '前列腺MRI', desc: '本赛道以前列腺 MRI 影像为数据基础，围绕某一明确的前列腺相关疾病案例，开展病变区域影像异常的识别与分析任务。', image: 'https://picsum.photos/seed/medical7/800/600', icon: '👨‍⚕️' },
    { id: '08', title: '基于超声的甲状腺癌智能检测', subtitle: '甲状腺超声', desc: '本赛道以甲状腺超声影像为数据基础，围绕某一明确的甲状腺相关疾病案例，开展影像特征异常的识别与诊断分析任务。', image: 'https://picsum.photos/seed/medical8/800/600', icon: '🔬' }
];

export default function App() {
    const [currentPage, setCurrentPage] = useState('home');
    const [resultsTab, setResultsTab] = useState<'preliminary' | 'final'>('preliminary');
    const [activeSection, setActiveSection] = useState('hero');
    const [hoveredTrack, setHoveredTrack] = useState<string | null>(null);

    const newsScrollRef = useRef<HTMLDivElement>(null);
    const timelineRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: timelineRef,
    });

    // Adjust translation based on the new layout (6500px SVG width, 11 nodes)
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]);
    const [activeTimelineIndex, setActiveTimelineIndex] = useState(0);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        // 11 nodes total, so index goes from 0 to 10
        const index = Math.min(10, Math.floor(latest * 11));
        setActiveTimelineIndex(index);
    });

    const [advisorScrollIndex, setAdvisorScrollIndex] = useState(0);

    const ADVISORS_DATA = [
        { name: '钟南山', title: '呼吸病学专家', desc: '中国工程院院士，著名呼吸病学专家。在SARS和新冠肺炎疫情防控中作出杰出贡献。', img: 'https://picsum.photos/seed/doctor1/400/600', heightClass: 'h-[85%]', mtClass: 'mt-auto', pattern: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.6) 10px, rgba(255,255,255,0.6) 20px)' },
        { name: '张文宏', title: '感染病学专家', desc: '国家传染病医学中心主任，复旦大学附属华山医院感染科主任。长期从事感染病与肝病专业的临床研究。', img: 'https://picsum.photos/seed/doctor2/400/600', heightClass: 'h-[90%]', mtClass: '-mt-8', pattern: 'repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(255,255,255,0.6) 10px, rgba(255,255,255,0.6) 20px)' },
        { name: '李兰娟', title: '传染病学专家', desc: '中国工程院院士，传染病诊治国家重点实验室主任。在人工肝及微生态学领域取得重大突破。', img: 'https://picsum.photos/seed/doctor3/400/600', heightClass: 'h-[85%]', mtClass: 'mt-auto', pattern: 'repeating-linear-gradient(0deg, transparent, transparent 10px, rgba(255,255,255,0.6) 10px, rgba(255,255,255,0.6) 20px)' },
        { name: '陈薇', title: '生物安全专家', desc: '中国工程院院士，军事科学院军事医学研究院生物工程研究所所长。致力于高致病性病原微生物新型疫苗和治疗药物研究。', img: 'https://picsum.photos/seed/doctor4/400/600', heightClass: 'h-[90%]', mtClass: '-mt-8', pattern: 'repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(255,255,255,0.6) 10px, rgba(255,255,255,0.6) 20px)' },
        { name: '王辰', title: '呼吸病学专家', desc: '中国工程院副院长，中国医学科学院北京协和医学院院校长。', img: 'https://picsum.photos/seed/doctor5/400/600', heightClass: 'h-[85%]', mtClass: 'mt-auto', pattern: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.6) 10px, rgba(255,255,255,0.6) 20px)' },
        { name: '高福', title: '病原微生物专家', desc: '中国科学院院士，中国疾病预防控制中心原主任。', img: 'https://picsum.photos/seed/doctor6/400/600', heightClass: 'h-[90%]', mtClass: '-mt-8', pattern: 'repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(255,255,255,0.6) 10px, rgba(255,255,255,0.6) 20px)' },
    ];

    const handleAdvisorPrev = () => {
        setAdvisorScrollIndex((prev) => Math.max(0, prev - 1));
    };

    const handleAdvisorNext = () => {
        // Show 4 cards at a time, so max index is total length - 4
        setAdvisorScrollIndex((prev) => Math.min(ADVISORS_DATA.length - 4, prev + 1));
    };

    const scrollNews = (direction: 'left' | 'right') => {
        if (newsScrollRef.current) {
            const scrollAmount = 350;
            newsScrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    useEffect(() => {
        const handleScroll = () => {
            const sections = ['hero', 'announcement', 'highlights', 'tracks', 'timeline', 'news', 'advisors', 'awards', 'organization'];
            const scrollPosition = window.scrollY + window.innerHeight / 3;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(section);
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            window.scrollTo({
                top: element.offsetTop,
                behavior: 'smooth'
            });
        }
    };

    const mainNavItems = [
        { id: 'home', label: '首页' },
        { id: 'news-page', label: '赛事动态' },
        { id: 'results-page', label: '赛果展示' },
        { id: 'guide-page', label: '报名指引' },
    ];

    const homeNavItems = [
        { id: 'hero', label: '首页' },
        { id: 'announcement', label: '赛事公告' },
        { id: 'highlights', label: '赛事亮点' },
        { id: 'tracks', label: '赛道设置' },
        { id: 'timeline', label: '执行节点' },
        { id: 'news', label: '赛事动态' },
        { id: 'advisors', label: '赛事顾问' },
        { id: 'awards', label: '奖项设置' },
        { id: 'organization', label: '组织机构' },
    ];

    const pageVariants = {
        initial: (direction: number) => ({
            x: direction > 0 ? '100%' : '-100%',
            opacity: 0,
        }),
        animate: {
            x: 0,
            opacity: 1,
            transition: {
                x: { type: 'spring' as const, stiffness: 300, damping: 30 },
                opacity: { duration: 0.5 },
            },
        },
        exit: (direction: number) => ({
            x: direction > 0 ? '-100%' : '100%',
            opacity: 0,
            transition: {
                x: { type: 'spring' as const, stiffness: 300, damping: 30 },
                opacity: { duration: 0.5 },
            },
        }),
    };

    const [direction, setDirection] = useState(0);

    const handlePageChange = (pageId: string) => {
        const pages = ['home', 'news-page', 'results-page', 'guide-page'];
        const currentIndex = pages.indexOf(currentPage);
        const nextIndex = pages.indexOf(pageId);
        setDirection(nextIndex > currentIndex ? 1 : -1);
        setCurrentPage(pageId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-[#3599CC] selection:text-white relative">
            {/* Global Glassmorphism Background */}
            <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#3599CC]/20 blur-[100px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#43A6D8]/20 blur-[120px]"></div>
                <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-sky-300/20 blur-[80px]"></div>
            </div>

            <div className="relative z-10">
                {/* Navbar - Fixed and Glassmorphism */}
                <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-[#3599CC]/80 backdrop-blur-xl shadow-lg shadow-[#3599CC]/20 transition-all duration-300 brightness-110">
                    <div className="max-w-[1600px] mx-auto px-8 h-20 flex items-center justify-between">
                        {/* Left side group: Logo + Navigation */}
                        <div className="flex items-center gap-16">
                            <div className="flex items-center gap-4 cursor-pointer" onClick={() => handlePageChange('home')}>
                                <div className="w-10 h-10 bg-[#3599CC] rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-[#3599CC]/30 brightness-110">C</div>
                                <div className="text-xl font-bold text-white tracking-wider drop-shadow-md">全国医保影像 AI 识图大赛</div>
                            </div>

                            <div className="hidden lg:flex space-x-12 text-white font-medium text-sm tracking-wide">
                                {mainNavItems.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => handlePageChange(item.id)}
                                        className={`transition-all duration-300 hover:text-white relative py-2 ${currentPage === item.id ? 'text-white font-bold' : 'text-white/80'}`}
                                    >
                                        {item.label}
                                        {currentPage === item.id && (
                                            <motion.div
                                                layoutId="nav-underline"
                                                className="absolute bottom-0 left-0 right-0 h-1 bg-white rounded-full"
                                            />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Right side group: Icons */}
                        <div className="flex items-center space-x-6 text-white">
                            <Search className="w-5 h-5 cursor-pointer hover:text-blue-300 transition" />
                            <Globe className="w-5 h-5 cursor-pointer hover:text-blue-300 transition" />
                        </div>
                    </div>
                </nav>

                <AnimatePresence mode="wait" custom={direction}>
                    {currentPage === 'home' && (
                        <motion.div
                            key="home"
                            custom={direction}
                            variants={pageVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            className="w-full"
                        >
                            {/* Floating Right Scroll Spy Menu */}
                            <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-6 bg-white/60 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-2xl">
                                {homeNavItems.map((item) => (
                                    <div
                                        key={item.id}
                                        onClick={() => scrollToSection(item.id)}
                                        className="flex items-center gap-4 cursor-pointer group"
                                    >
                                        <div className="relative flex items-center justify-center w-2">
                                            {activeSection === item.id ? (
                                                <div className="absolute w-1 h-6 bg-blue-600 rounded-full shadow-[0_0_8px_rgba(37,99,235,0.8)]"></div>
                                            ) : (
                                                <div className="absolute w-1.5 h-1.5 bg-slate-400/60 rounded-full group-hover:bg-blue-400 transition-colors"></div>
                                            )}
                                        </div>
                                        <span className={`text-sm font-medium transition-all duration-300 ${activeSection === item.id ? 'text-blue-700 font-bold drop-shadow-sm' : 'text-slate-600 group-hover:text-blue-500'}`}>
                                            {item.label}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Hero */}
                            <section id="hero" className="relative h-screen flex items-center overflow-hidden">
                                {/* 1. 背景视频 (请在此处替换为您自己的视频 URL) */}
                                <video
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="absolute inset-0 w-full h-full object-cover"
                                >
                                    <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" type="video/mp4" />
                                </video>

                                {/* 基础暗色遮罩，保证文字可读性 */}
                                <div className="absolute inset-0 bg-blue-950/40"></div>

                                {/* 2. 半透明白色层 + 模糊滤镜 (全屏覆盖) */}
                                <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>

                                {/* 3. 内阴影层 */}
                                <div
                                    className="absolute inset-0 pointer-events-none"
                                    style={{
                                        boxShadow: 'inset 0 0 120px rgba(0, 0, 0, 0.3)'
                                    }}
                                ></div>

                                <div className="relative z-10 max-w-[1600px] mx-auto px-16 w-full pt-20 flex flex-col items-center text-center">
                                    <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 leading-[1.1] tracking-tight drop-shadow-lg">
                                        <span className="text-blue-400">慧眼识图</span><span className="text-white"></span><span className="text-white">影领未来</span>
                                    </h1>
                                    <p className="text-2xl text-blue-200 mb-4 font-bold tracking-wider">全国医保影像 AI 识图大赛</p>
                                    <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto drop-shadow-md font-medium">
                                        贯彻“人工智能+”行动，释放医保数据要素价值。聚焦真实世界临床场景，培育医保 AI 技术生态，助力健康中国建设。
                                    </p>
                                    <div className="flex justify-center space-x-4 text-white">
                                        <button
                                            className="px-16 py-4 text-white text-xl font-medium tracking-[0.3em] rounded-full shadow-lg bg-[#3599CC] hover:bg-[#43A6D8] hover:shadow-[#3599CC]/50 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer relative overflow-hidden group brightness-115"
                                        >
                                            {/* 内部高亮层，用于在悬停时微调亮度 */}
                                            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300"></div>
                                            <span className="relative z-10">参赛报名</span>
                                        </button>
                                    </div>
                                </div>
                            </section>

                            {/* Announcements (Split) */}
                            <section id="announcement" className="max-w-[1600px] mx-auto -mt-32 relative z-20 px-8 scroll-mt-24">
                                <div className="flex flex-col md:flex-row shadow-2xl rounded-3xl overflow-hidden border border-white/20 backdrop-blur-xl bg-white/40">
                                    <div className="w-full md:w-1/3 bg-[#3599CC] p-16 flex flex-col justify-center border-r border-white/20 relative overflow-hidden brightness-110">
                                        {/* Content */}
                                        <div className="relative z-10">
                                            <h3 className="text-blue-100 font-bold tracking-widest mb-6 text-sm uppercase">COMPETITION ANNOUNCEMENT</h3>
                                            <h2 className="text-4xl font-bold text-white mb-6">赛事公告<br />核心要点预览</h2>
                                            <div className="w-12 h-1 bg-white/50 mb-8"></div>
                                            <p className="text-blue-50/90 leading-relaxed">
                                                了解大赛的参赛要求、核心原则与合规标准，开启您的AI识图之旅。
                                            </p>
                                        </div>
                                    </div>
                                    <div className="w-full md:w-2/3 bg-white/60 p-16 flex flex-col justify-center">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                            <div>
                                                <div className="inline-block border-b-2 border-[#3599CC]/50 pb-1 mb-4">
                                                    <h4 className="text-xl font-bold text-blue-950 flex items-center gap-2">
                                                        <div className="w-2 h-2 bg-[#3599CC] rounded-full"></div>
                                                        参赛对象
                                                    </h4>
                                                </div>
                                                <p className="text-slate-800 leading-relaxed font-medium">面向全球企业、医疗机构、科研院所、事业单位及高校学生。鼓励国内与东盟国家在校学生联合组队。</p>
                                            </div>
                                            <div>
                                                <div className="inline-block border-b-2 border-[#3599CC]/50 pb-1 mb-4">
                                                    <h4 className="text-xl font-bold text-blue-950 flex items-center gap-2">
                                                        <div className="w-2 h-2 bg-[#3599CC] rounded-full"></div>
                                                        团队要求
                                                    </h4>
                                                </div>
                                                <p className="text-slate-800 leading-relaxed font-medium">每队 2-5 人，需明确一名负责人。每人限参加一个团队，每队限报一个赛道。</p>
                                            </div>
                                            <div>
                                                <div className="inline-block border-b-2 border-[#3599CC]/50 pb-1 mb-4">
                                                    <h4 className="text-xl font-bold text-blue-950 flex items-center gap-2">
                                                        <div className="w-2 h-2 bg-[#3599CC] rounded-full"></div>
                                                        核心原则
                                                    </h4>
                                                </div>
                                                <p className="text-slate-800 leading-relaxed font-medium">坚持原创性与实用性。自主开发，严禁抄袭。具备 AI 研发能力并强化市场前景分析。</p>
                                            </div>
                                            <div>
                                                <div className="inline-block border-b-2 border-[#3599CC]/50 pb-1 mb-4">
                                                    <h4 className="text-xl font-bold text-blue-950 flex items-center gap-2">
                                                        <div className="w-2 h-2 bg-[#3599CC] rounded-full"></div>
                                                        合规要求
                                                    </h4>
                                                </div>
                                                <p className="text-slate-800 leading-relaxed font-medium">严守数据安全法律法规。数据仅限竞赛使用，成果禁止直接用于临床诊疗或医保决策。</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Highlights */}
                            <section id="highlights" className="max-w-[1600px] mx-auto py-24 px-8 relative z-20 scroll-mt-24">
                                <div className="mb-16 text-center relative">
                                    <div className="flex justify-center items-center gap-4 mb-4">
                                        <TitleDecoration className="hidden md:block" />
                                        <h2 className="font-serif text-4xl font-bold text-slate-900">赛事亮点</h2>
                                        <TitleDecoration flip className="hidden md:block" />
                                    </div>
                                    <p className="text-blue-600/80 font-medium tracking-widest uppercase text-sm">COMPETITION HIGHLIGHTS</p>
                                    <div className="w-12 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 mt-6 rounded-full mx-auto"></div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                    {/* Card 1 */}
                                    <div className="group relative h-[300px] rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                                        {/* Background Image Placeholder */}
                                        <div
                                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                            style={{ backgroundImage: 'url(https://picsum.photos/seed/highlight1/600/400)' }}
                                        ></div>
                                        {/* Glassmorphism Overlay */}
                                        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] group-hover:bg-slate-900/50 transition-colors duration-500"></div>

                                        {/* Content */}
                                        <div className="absolute inset-0 p-10 flex flex-col justify-end z-10">
                                            <h3 className="text-2xl font-bold text-white mb-4 drop-shadow-md transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">战略高度引领</h3>
                                            <p className="text-white/90 leading-relaxed font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">深入实施“人工智能+”行动，写好医学影像先进技术成果在我区转化落地“大文章”。</p>
                                        </div>
                                    </div>

                                    {/* Card 2 */}
                                    <div className="group relative h-[300px] rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                                        {/* Background Image Placeholder */}
                                        <div
                                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                            style={{ backgroundImage: 'url(https://picsum.photos/seed/highlight2/600/400)' }}
                                        ></div>
                                        {/* Glassmorphism Overlay */}
                                        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] group-hover:bg-slate-900/50 transition-colors duration-500"></div>

                                        {/* Content */}
                                        <div className="absolute inset-0 p-10 flex flex-col justify-end z-10">
                                            <h3 className="text-2xl font-bold text-white mb-4 drop-shadow-md transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">场景导向鲜明</h3>
                                            <p className="text-white/90 leading-relaxed font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">建立全区统一的检查结果互认机制，推动形成国家标准的高质量医学影像数据集。</p>
                                        </div>
                                    </div>

                                    {/* Card 3 */}
                                    <div className="group relative h-[300px] rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                                        {/* Background Image Placeholder */}
                                        <div
                                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                            style={{ backgroundImage: 'url(https://picsum.photos/seed/highlight3/600/400)' }}
                                        ></div>
                                        {/* Glassmorphism Overlay */}
                                        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] group-hover:bg-slate-900/50 transition-colors duration-500"></div>

                                        {/* Content */}
                                        <div className="absolute inset-0 p-10 flex flex-col justify-end z-10">
                                            <h3 className="text-2xl font-bold text-white mb-4 drop-shadow-md transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">生态化培育赋能</h3>
                                            <p className="text-white/90 leading-relaxed font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">构建全链条产业生态，赋能健康广西与东盟合作，促进产、学、研、用深度融合。</p>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Tracks */}
                            <section id="tracks" className="relative py-24 bg-slate-50 overflow-hidden scroll-mt-24">
                                {/* 背景装饰图层 */}
                                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20 translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

                                <div className="max-w-[1600px] mx-auto px-8 relative z-10">
                                    {/* 标题区域 */}
                                    <div className="mb-16 text-center">
                                        <div className="flex justify-center items-center gap-4 mb-4">
                                            <TitleDecoration className="hidden md:block" />
                                            <h2 className="font-serif text-4xl font-bold text-slate-900">
                                                赛道设置
                                            </h2>
                                            <TitleDecoration flip className="hidden md:block" />
                                        </div>
                                        <p className="text-blue-600/80 font-medium tracking-widest uppercase text-sm">COMPETITION TRACKS</p>
                                        <div className="w-12 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 mt-6 rounded-full mx-auto"></div>
                                    </div>

                                    {/* 核心布局：左5右7 */}
                                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                                        {/* ==================== 左侧：动态图片区域 ==================== */}
                                        <div className="lg:col-span-5 h-[700px] relative overflow-hidden bg-white shadow-2xl rounded-3xl">

                                            {/* 默认显示：背景视频循环播放 */}
                                            <div
                                                className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${hoveredTrack !== null ? '-translate-x-full opacity-0' : 'translate-x-0 opacity-100'
                                                    }`}
                                            >
                                                <video
                                                    autoPlay
                                                    loop
                                                    muted
                                                    playsInline
                                                    poster={TRACKS_DATA[0].image}
                                                    className="w-full h-full object-cover"
                                                >
                                                    <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" type="video/mp4" />
                                                    {/* 提供降级：如果视频加载失败显示赛道01图片 */}
                                                    <img
                                                        src={TRACKS_DATA[0].image}
                                                        alt={TRACKS_DATA[0].title}
                                                        className="w-full h-full object-cover"
                                                        referrerPolicy="no-referrer"
                                                    />
                                                </video>

                                                {/* 视频上的文字信息层 */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/10 to-transparent"></div>
                                                <div className="absolute bottom-8 left-8 right-8 text-white">
                                                    <div className="space-y-2">
                                                        <h3 className="text-3xl font-bold text-white tracking-widest">慧眼识图 · 影领未来</h3>
                                                        <div className="text-cyan-400/80 text-xs font-mono tracking-[0.2em] uppercase">
                                                            Medical Imaging Intelligence
                                                        </div>
                                                        <p className="text-white/50 text-base font-light pt-2 flex items-center gap-2">
                                                            悬停右侧探索专项赛道 <span className="text-cyan-400 animate-bounce">→</span>
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* 悬浮时显示：对应赛道图片 - 从右侧滑入 */}
                                            {TRACKS_DATA.map((track) => (
                                                <div
                                                    key={`preview-${track.id}`}
                                                    className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${hoveredTrack === track.id
                                                            ? 'translate-x-0 opacity-100'
                                                            : 'translate-x-full opacity-0'
                                                        }`}
                                                >
                                                    <img
                                                        src={track.image}
                                                        alt={track.title}
                                                        className="w-full h-full object-cover"
                                                        referrerPolicy="no-referrer"
                                                    />
                                                    {/* 图片上的文字信息层 */}
                                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
                                                    <div className="absolute bottom-8 left-8 right-8 text-white">
                                                        <div className="flex items-center gap-4 mb-3">
                                                            <span className="text-7xl font-black text-white/20">{track.id}</span>
                                                            <div>
                                                                <h3 className="text-3xl font-bold text-white leading-tight">{track.title}</h3>
                                                                <div className="text-cyan-400 text-lg font-mono mt-1">专题赛道 {track.id}</div>
                                                            </div>
                                                        </div>
                                                        <p className="text-white/80 text-base leading-relaxed line-clamp-3">
                                                            {track.desc}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* ==================== 右侧：八大专题赛道 ==================== */}
                                        <div className="lg:col-span-7 h-[700px] flex flex-col gap-3 p-3 bg-white shadow-[12px_12px_0px_0px_#e2e8f0] rounded-3xl overflow-hidden border border-slate-100">
                                            {TRACKS_DATA.map((track) => (
                                                <div
                                                    key={track.id}
                                                    onMouseEnter={() => setHoveredTrack(track.id)}
                                                    onMouseLeave={() => setHoveredTrack(null)}
                                                    className={`flex-1 group relative overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] bg-white border-b border-slate-100 last:border-0 cursor-pointer ${hoveredTrack === track.id ? 'flex-[6]' : 'flex-1'
                                                        } ${hoveredTrack !== null && hoveredTrack !== track.id ? 'opacity-40' : 'opacity-100'}`}
                                                >
                                                    {/* 【背景图片层】 */}
                                                    <div className="absolute inset-0 z-0 transition-all duration-700">
                                                        <img
                                                            src={track.image}
                                                            alt={track.title}
                                                            className="w-full h-full object-cover object-center opacity-10 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                                                            referrerPolicy="no-referrer"
                                                        />
                                                        <div className="absolute inset-0 transition-all duration-700 
                                bg-white/95 
                                group-hover:bg-gradient-to-r 
                                group-hover:from-white 
                                group-hover:via-white/60 
                                group-hover:to-transparent"
                                                        ></div>
                                                    </div>

                                                    {/* 内容层 (z-10 确保在图片上方) */}
                                                    <div className="absolute inset-0 flex items-center px-10 z-10">
                                                        {/* 常驻显示内容 */}
                                                        <div className="flex items-center gap-8 min-w-[300px] shrink-0">
                                                            <span className="text-blue-600 font-mono text-2xl font-black tracking-tighter w-12 group-hover:scale-110 transition-transform">
                                                                {track.id}
                                                            </span>
                                                            <div className="flex flex-col">
                                                                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-1 group-hover:text-blue-400 transition-colors">赛道 {track.id}</span>
                                                                <h3 className="text-slate-900 font-bold text-xl group-hover:text-blue-600 transition-colors">
                                                                    {track.title}
                                                                </h3>
                                                            </div>
                                                        </div>

                                                        {/* 展开显示的详情 */}
                                                        <div className={`ml-10 transition-all duration-500 flex flex-1 items-center justify-between gap-12 pr-6 ${hoveredTrack === track.id ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12 pointer-events-none'
                                                            }`}>
                                                            <p className="text-slate-600 text-base font-medium leading-relaxed max-w-md line-clamp-2 drop-shadow-sm">
                                                                {track.desc}
                                                            </p>
                                                            <button className="shrink-0 px-6 py-3 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-blue-600 transition-all flex items-center gap-2 shadow-[6px_6px_0px_0px_#e2e8f0] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
                                                                查看赛题 <ChevronRight size={18} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Execution Nodes (Scanning Slider) */}
                            <section id="timeline" ref={timelineRef} className="relative h-[400vh] bg-slate-50/50 scroll-mt-24">
                                <div className="sticky top-24 h-[calc(100vh-6rem)] flex flex-col items-center justify-center overflow-hidden">
                                    {/* Title */}
                                    <div className="absolute top-12 left-0 w-full text-center z-10">
                                        <div className="flex justify-center items-center gap-4 mb-4">
                                            <TitleDecoration className="hidden md:block" />
                                            <h2 className="font-serif text-4xl font-bold text-slate-900">执行节点</h2>
                                            <TitleDecoration flip className="hidden md:block" />
                                        </div>
                                        <p className="text-blue-600/80 font-medium tracking-widest uppercase text-sm">TIMELINE</p>
                                        <div className="w-12 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 mt-6 rounded-full mx-auto"></div>
                                    </div>

                                    {/* Moving Track */}
                                    <motion.div
                                        style={{ x }}
                                        className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center mt-20"
                                    >
                                        {/* Sine Wave SVG */}
                                        <svg className="absolute top-1/2 -translate-y-1/2 left-[15vw] w-[6500px] h-[300px] overflow-visible pointer-events-none z-0" viewBox="0 0 6500 300" preserveAspectRatio="none">
                                            <path
                                                d="M 0 150 Q 250 50, 500 150 T 1000 150 T 1500 150 T 2000 150 T 2500 150 T 3000 150 T 3500 150 T 4000 150 T 4500 150 T 5000 150 T 5500 150 T 6000 150"
                                                fill="none"
                                                stroke="url(#wave-gradient)"
                                                strokeWidth="2"
                                                strokeDasharray="8 8"
                                            />
                                            <path
                                                d="M 0 150 Q 250 50, 500 150 T 1000 150 T 1500 150 T 2000 150 T 2500 150 T 3000 150 T 3500 150 T 4000 150 T 4500 150 T 5000 150 T 5500 150 T 6000 150"
                                                fill="none"
                                                stroke="url(#flow-gradient)"
                                                strokeWidth="4"
                                                strokeDasharray="15 85"
                                                pathLength="100"
                                                className="animate-flow-wave"
                                                strokeLinecap="round"
                                            />
                                            <defs>
                                                <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                    <stop offset="0%" stopColor="rgba(53, 153, 204, 0)" />
                                                    <stop offset="10%" stopColor="rgba(53, 153, 204, 0.4)" />
                                                    <stop offset="90%" stopColor="rgba(53, 153, 204, 0.4)" />
                                                    <stop offset="100%" stopColor="rgba(53, 153, 204, 0)" />
                                                </linearGradient>
                                                <linearGradient id="flow-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                    <stop offset="0%" stopColor="rgba(67, 166, 216, 0)" />
                                                    <stop offset="50%" stopColor="rgba(67, 166, 216, 1)" />
                                                    <stop offset="100%" stopColor="rgba(67, 166, 216, 0)" />
                                                </linearGradient>
                                            </defs>
                                        </svg>

                                        {/* Padding left */}
                                        <div className="w-[15vw] shrink-0"></div>

                                        {[
                                            { date: '3月上旬', month: 3, title: '专家研讨会', location: '广西 · 南宁', desc: '组织专家分组研讨，完善8大赛道评审规则与标准体系。' },
                                            { date: '3月中下旬', month: 3, title: '新闻发布会', location: '广西 · 南宁', desc: '正式发布大赛主题、赛道设置、组织架构及报名入口。' },
                                            { date: '4月上旬', month: 4, title: '大赛宣讲会（北京站）', location: '北京', desc: '围绕“政策规则解读、参赛动员、专家答疑”三大模块开展线下+直播宣讲。' },
                                            { date: '4月下旬', month: 4, title: '大赛宣讲会（上海站）', location: '上海', desc: '围绕“政策规则解读、参赛动员、专家答疑”三大模块开展线下+直播宣讲。' },
                                            { date: '5月上旬', month: 5, title: '大赛宣讲会（深圳站）', location: '深圳', desc: '围绕“政策规则解读、参赛动员、专家答疑”三大模块开展线下+直播宣讲。' },
                                            { date: '5月下旬', month: 5, title: '大赛宣讲会（成都站）', location: '成都', desc: '围绕“政策规则解读、参赛动员、专家答疑”三大模块开展线下+直播宣讲。' },
                                            { date: '6月上旬', month: 6, title: '大赛宣讲会（马来西亚站）', location: '马来西亚 · 吉隆坡', flag: 'https://flagcdn.com/w80/my.png', desc: '围绕“政策规则解读、参赛动员、专家答疑”三大模块开展线下+直播宣讲。' },
                                            { date: '6月下旬', month: 6, title: '大赛宣讲会（越南站）', location: '越南 · 河内', flag: 'https://flagcdn.com/w80/vn.png', desc: '围绕“政策规则解读、参赛动员、专家答疑”三大模块开展线下+直播宣讲。' },
                                            { date: '8月1日－9月30日', month: 8, title: '初赛', location: '线上评测 + 线下评审', desc: '自动化评分与专家评审结合，各赛道优选前5名进入决赛。' },
                                            { date: '10月中旬', month: 10, title: '决赛', location: '广西 · 南宁', desc: '线下集中答辩与演示，多维度综合评估临床价值与创新性。' },
                                            { date: '决赛后2天', month: 11, title: '颁奖仪式', location: '广西 · 南宁', desc: '展示大赛成果，表彰先进队伍，推动优秀技术转化应用。' }
                                        ].map((node, i) => (
                                            <TimelineNode key={i} node={node} index={i} activeIndex={activeTimelineIndex} />
                                        ))}

                                        {/* Padding right */}
                                        <div className="w-[30vw] shrink-0"></div>
                                    </motion.div>
                                </div>
                            </section>

                            {/* News */}
                            <section id="news" className="max-w-[1600px] mx-auto flex flex-col md:flex-row bg-white/50 backdrop-blur-xl border-y border-white/50 shadow-sm scroll-mt-24 relative z-20">
                                <div className="w-full md:w-1/4 p-16 flex flex-col justify-center border-r border-white/30">
                                    <h2 className="font-serif text-4xl font-bold text-slate-900 mb-4">赛事动态</h2>
                                    <p className="text-blue-600/80 font-medium tracking-widest uppercase text-sm">LATEST NEWS</p>
                                    <ZhuangBrocadeBar />
                                    <div className="mt-12 flex items-center justify-between text-blue-900 border-t border-blue-900/20 pt-6">
                                        <span className="font-medium cursor-pointer hover:text-blue-600 transition">了解更多</span>
                                        <div className="flex space-x-2">
                                            <ChevronLeft onClick={() => scrollNews('left')} className="w-5 h-5 cursor-pointer hover:text-blue-600 transition" />
                                            <ChevronRight onClick={() => scrollNews('right')} className="w-5 h-5 cursor-pointer hover:text-blue-600 transition" />
                                        </div>
                                    </div>
                                </div>
                                <div ref={newsScrollRef} className="w-full md:w-3/4 flex overflow-x-auto scrollbar-hide snap-x snap-mandatory">
                                    {[
                                        { date: '2026.03', day: '15', title: '赛事预热：全国医保影像AI识图大赛即将拉开帷幕', category: '赛事新闻' },
                                        { date: '2026.03', day: '10', title: '专家观点：如何通过AI赋能医保数据要素转化？', category: '专家视点' },
                                        { date: '2026.03', day: '05', title: '宣讲前瞻：首站北京，解析医学影像AI前沿技术标准', category: '官方公告' },
                                        { date: '2026.02', day: '28', title: '大赛报名通道正式开启，百万奖金等你来战', category: '赛事新闻' },
                                        { date: '2026.02', day: '20', title: '40位顶尖专家齐聚南宁，共研评审标准', category: '赛事新闻' },
                                    ].map((item, i) => (
                                        <div key={i} className="min-w-[350px] flex-1 border-r border-white/30 flex flex-col group cursor-pointer bg-white/20 hover:bg-white/60 transition duration-300 snap-start">
                                            <div className="p-12 flex-grow">
                                                <div className="flex flex-col mb-8">
                                                    <span className="text-sm font-bold text-blue-600">{item.date}</span>
                                                    <span className="text-5xl font-light text-blue-950">{item.day}</span>
                                                </div>
                                                <h4 className="text-xl font-bold text-blue-950 mb-4 group-hover:text-blue-600 transition">{item.title}</h4>
                                                <p className="text-sm text-blue-800/60">{item.category}</p>
                                            </div>
                                            <div className="h-56 overflow-hidden">
                                                <img src={`https://picsum.photos/seed/news${i + 10}/500/400`} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" referrerPolicy="no-referrer" alt="News" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Advisors Section */}
                            <section id="advisors" className="w-full mt-20 scroll-mt-24">
                                <div className="bg-blue-50/80 backdrop-blur-xl border-y border-blue-100 overflow-hidden shadow-sm relative w-full">
                                    <div className="flex flex-col lg:flex-row h-auto lg:h-[500px] max-w-[1600px] mx-auto">
                                        {/* Left Content */}
                                        <div className="w-full lg:w-1/4 p-16 flex flex-col justify-center border-r border-blue-100 relative z-10">
                                            <h2 className="font-serif text-4xl font-bold text-slate-900 mb-4">赛事顾问</h2>
                                            <p className="text-blue-600/80 font-medium tracking-widest uppercase text-sm">EXPERT ADVISORS</p>
                                            <ZhuangBrocadeBar />

                                            <div className="mt-12 flex items-center justify-between text-blue-900 border-t border-blue-900/20 pt-6">
                                                <span className="font-medium cursor-pointer hover:text-blue-600 transition">了解更多</span>
                                                <div className="flex space-x-2">
                                                    <button
                                                        onClick={handleAdvisorPrev}
                                                        disabled={advisorScrollIndex === 0}
                                                        className="p-1 rounded-full hover:bg-blue-100 disabled:opacity-30 disabled:hover:bg-transparent transition"
                                                    >
                                                        <ChevronLeft className="w-5 h-5" />
                                                    </button>
                                                    <button
                                                        onClick={handleAdvisorNext}
                                                        disabled={advisorScrollIndex >= ADVISORS_DATA.length - 4}
                                                        className="p-1 rounded-full hover:bg-blue-100 disabled:opacity-30 disabled:hover:bg-transparent transition"
                                                    >
                                                        <ChevronRight className="w-5 h-5" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Right Cards */}
                                        <div className="w-full lg:w-3/4 flex relative overflow-hidden bg-transparent">

                                            <motion.div
                                                className="flex w-full h-full relative z-10 p-6 gap-6 items-center"
                                                animate={{ x: `calc(-${advisorScrollIndex * 25}% - ${advisorScrollIndex * 1.5}rem)` }}
                                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                            >
                                                {ADVISORS_DATA.map((advisor, i) => (
                                                    <div key={i} className={`min-w-[calc(25%-1.125rem)] relative group cursor-pointer transform -skew-x-6 overflow-hidden border-2 border-white/60 hover:border-blue-400 transition-colors duration-300 bg-white/40 shadow-lg ${advisor.heightClass} ${advisor.mtClass}`}>

                                                        {/* Individual Slanted lines background pattern */}
                                                        <div className="absolute inset-0 opacity-50" style={{ backgroundImage: advisor.pattern }}></div>

                                                        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-transparent to-transparent z-10"></div>

                                                        {/* Inner content needs to be un-skewed */}
                                                        <div className="w-[130%] h-full transform skew-x-6 -ml-[15%] relative">
                                                            <img src={advisor.img} alt={advisor.name} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" referrerPolicy="no-referrer" />
                                                        </div>

                                                        {/* Slide-up Description Overlay */}
                                                        <div className="absolute bottom-0 left-0 w-[130%] h-1/2 bg-blue-900/80 backdrop-blur-sm transform skew-x-6 -ml-[15%] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-20 flex items-center justify-center p-6">
                                                            <div className="w-[70%] text-white/90 text-sm leading-relaxed text-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                                                {advisor.desc}
                                                            </div>
                                                        </div>

                                                        {/* Name and Title (Moves up on hover) */}
                                                        <div className="absolute bottom-6 left-6 z-30 transform skew-x-6 group-hover:-translate-y-[calc(50vh-100%)] transition-transform duration-500 ease-out">
                                                            <h4 className="text-white font-bold text-2xl mb-1 drop-shadow-md">{advisor.name}</h4>
                                                            <p className="text-blue-200 text-sm font-medium tracking-wider uppercase drop-shadow-md">{advisor.title}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </motion.div>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Awards Section */}
                            <section id="awards" className="relative py-24 bg-slate-50 overflow-hidden scroll-mt-24">
                                {/* Background decorative elements */}
                                <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
                                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-300/20 rounded-full blur-3xl translate-y-1/4 translate-x-1/4 pointer-events-none"></div>

                                <div className="max-w-[1600px] mx-auto px-8 relative z-10">
                                    {/* Header */}
                                    <div className="mb-16 text-center relative">
                                        <div className="flex justify-center items-center gap-4 mb-4">
                                            <TitleDecoration className="hidden md:block" />
                                            <h2 className="font-serif text-4xl font-bold text-slate-900">奖项设置</h2>
                                            <TitleDecoration flip className="hidden md:block" />
                                        </div>
                                        <p className="text-blue-600/80 font-medium tracking-widest uppercase text-sm">AWARDS</p>
                                        <div className="w-12 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 mt-6 rounded-full mx-auto"></div>
                                    </div>

                                    {/* Cards Grid */}
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                        {/* Card 1: 综合排名奖 */}
                                        <div className="group relative bg-white/20 backdrop-blur-md border border-white/30 p-10 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                                            <div className="flex flex-col items-center text-center mb-6">
                                                <div className="inline-block border-b-2 border-blue-500 pb-2">
                                                    <h3 className="text-2xl font-bold text-slate-800">综合排名奖</h3>
                                                    <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">Comprehensive Ranking</p>
                                                </div>
                                            </div>
                                            <p className="text-slate-600 text-sm mb-8 leading-relaxed text-center">综合排名奖用于表彰在决赛阶段整体表现最为突出的参赛团队。</p>
                                            <div className="space-y-4">
                                                {/* 冠军 */}
                                                <div className="bg-gradient-to-r from-amber-50 to-transparent p-4 rounded-xl border border-amber-100/50">
                                                    <div className="flex justify-between items-center mb-1">
                                                        <span className="font-bold text-amber-700 flex items-center gap-2"><Crown className="w-4 h-4" /> 冠军团队</span>
                                                        <span className="font-bold text-amber-600">8名</span>
                                                    </div>
                                                    <p className="text-xs text-amber-900/60">每个赛道产生1名冠军团队</p>
                                                </div>
                                                {/* 亚军 */}
                                                <div className="bg-gradient-to-r from-slate-100 to-transparent p-4 rounded-xl border border-slate-200/50">
                                                    <div className="flex justify-between items-center mb-1">
                                                        <span className="font-bold text-slate-700 flex items-center gap-2"><Medal className="w-4 h-4" /> 亚军团队</span>
                                                        <span className="font-bold text-slate-600">8名</span>
                                                    </div>
                                                    <p className="text-xs text-slate-500">每个赛道产生1名亚军团队</p>
                                                </div>
                                                {/* 季军 */}
                                                <div className="bg-gradient-to-r from-orange-50 to-transparent p-4 rounded-xl border border-orange-200/50">
                                                    <div className="flex justify-between items-center mb-1">
                                                        <span className="font-bold text-orange-800 flex items-center gap-2"><Medal className="w-4 h-4" /> 季军团队</span>
                                                        <span className="font-bold text-orange-700">8名</span>
                                                    </div>
                                                    <p className="text-xs text-orange-900/60">每个赛道产生1名季军团队</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Card 2: 单项奖 */}
                                        <div className="group relative bg-white/20 backdrop-blur-md border border-white/30 p-10 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                                            <div className="flex flex-col items-center text-center mb-6">
                                                <div className="inline-block border-b-2 border-blue-500 pb-2">
                                                    <h3 className="text-2xl font-bold text-slate-800">单项奖</h3>
                                                    <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">Individual Award</p>
                                                </div>
                                            </div>
                                            <p className="text-slate-600 text-sm mb-8 leading-relaxed text-center">用于表彰决赛阶段中在特定维度表现突出的参赛团队。</p>
                                            <div className="space-y-3">
                                                {['最佳技术创新奖', '最具临床价值奖', '最佳可解释性奖', '基层应用潜力奖', '最佳东盟应用潜力奖'].map((award, idx) => (
                                                    <div key={idx} className="flex justify-between items-center p-3 bg-white/40 rounded-lg border border-white/60 hover:bg-white/80 transition-colors">
                                                        <span className="text-slate-700 font-medium text-sm flex items-center gap-2">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                                                            {award}
                                                        </span>
                                                        <span className="text-blue-600 font-bold text-sm">1名</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Card 3: 定向价值奖 */}
                                        <div className="group relative bg-white/20 backdrop-blur-md border border-white/30 p-10 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                                            <div className="flex flex-col items-center text-center mb-6">
                                                <div className="inline-block border-b-2 border-blue-500 pb-2">
                                                    <h3 className="text-2xl font-bold text-slate-800">定向价值奖</h3>
                                                    <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">Directional Value</p>
                                                </div>
                                            </div>
                                            <p className="text-slate-600 text-sm mb-8 leading-relaxed text-center">用于奖励成果体现国家需求导向价值的团队。</p>
                                            <div className="space-y-4">
                                                <div className="p-5 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 rounded-xl border border-indigo-100/50 relative overflow-hidden group-hover:border-indigo-200 transition-colors">
                                                    <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-400/10 rounded-full blur-xl -mr-4 -mt-4"></div>
                                                    <h4 className="font-bold text-indigo-900 mb-1">医保智能审核应用</h4>
                                                    <p className="text-indigo-600 text-sm font-medium">潜力奖</p>
                                                </div>
                                                <div className="p-5 bg-gradient-to-br from-purple-50/50 to-pink-50/50 rounded-xl border border-purple-100/50 relative overflow-hidden group-hover:border-purple-200 transition-colors">
                                                    <div className="absolute top-0 right-0 w-16 h-16 bg-purple-400/10 rounded-full blur-xl -mr-4 -mt-4"></div>
                                                    <h4 className="font-bold text-purple-900 mb-1">基层影像辅助诊断</h4>
                                                    <p className="text-purple-600 text-sm font-medium">示范奖</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Footer Note */}
                                    <div className="mt-12 bg-white/40 backdrop-blur-md border border-white/60 rounded-2xl p-6 text-center shadow-sm">
                                        <p className="text-slate-700 font-medium">
                                            <span className="text-blue-600 mr-2">✦</span>
                                            除以上奖项外，大赛还设置<span className="font-bold text-slate-900 mx-1">一等奖、二等奖、三等奖</span>若干名。
                                            <span className="text-blue-600 ml-2">✦</span>
                                        </p>
                                    </div>
                                </div>
                            </section>

                            {/* Footer */}
                            <footer id="organization" className="bg-white/70 backdrop-blur-3xl border-t border-white/50 py-16 relative overflow-hidden text-slate-900 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
                                {/* Subtle background glow */}
                                <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl -translate-y-1/2 pointer-events-none"></div>
                                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl translate-y-1/2 pointer-events-none"></div>

                                <div className="max-w-[1600px] mx-auto px-16 relative z-10">
                                    <div className="flex flex-col md:flex-row justify-between items-start mb-16">
                                        <div className="mb-8 md:mb-0 md:w-1/3">
                                            <div className="flex flex-col gap-2 mb-8">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg shadow-blue-600/30">C</div>
                                                    <div className="text-xl font-bold text-slate-900 tracking-wider">全国医保影像 AI 识图大赛</div>
                                                </div>
                                                <div className="text-xs text-blue-600 font-bold tracking-widest uppercase ml-12">
                                                    National Medical Insurance Image AI Recognition Competition
                                                </div>
                                            </div>

                                            <div className="mt-8">
                                                <h4 className="text-slate-900 font-bold mb-4 text-sm tracking-widest uppercase flex items-center gap-2">
                                                    <span className="w-1.5 h-4 bg-blue-600 rounded-full"></span>
                                                    交流群 (QQ)
                                                </h4>
                                                <div className="grid grid-cols-2 gap-4 text-slate-600 text-sm">
                                                    {[
                                                        { id: 1, num: '123456789' },
                                                        { id: 2, num: '234567890' },
                                                        { id: 3, num: '345678901' },
                                                        { id: 4, num: '456789012' },
                                                        { id: 5, num: '567890123' },
                                                        { id: 6, num: '678901234' },
                                                        { id: 7, num: '789012345' },
                                                        { id: 8, num: '890123456' },
                                                    ].map((group) => (
                                                        <div key={group.id} className="relative group cursor-pointer inline-flex items-center gap-2 hover:text-blue-600 transition-colors font-medium">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500/30 group-hover:bg-blue-600"></span>
                                                            群 {group.id}: {group.num}

                                                            {/* QR Code Tooltip */}
                                                            <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block z-50">
                                                                <div className="bg-white p-3 rounded-2xl shadow-2xl border border-slate-100">
                                                                    <img
                                                                        src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${group.num}`}
                                                                        alt={`QQ Group ${group.id} QR Code`}
                                                                        className="w-24 h-24 rounded-lg"
                                                                    />
                                                                    <div className="text-center text-[10px] text-slate-500 mt-2 font-bold">扫码加入群 {group.id}</div>
                                                                </div>
                                                                {/* Triangle pointer */}
                                                                <div className="absolute -bottom-1.5 left-4 w-3 h-3 bg-white border-b border-r border-slate-100 transform rotate-45"></div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="mt-8 text-slate-500 text-sm border-t border-slate-200 pt-6">
                                                <p className="mb-2 flex items-center gap-2 font-medium">
                                                    <span className="w-5 h-5 flex items-center justify-center rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold border border-blue-100">✉</span>
                                                    邮箱：contact@competition2026.com
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex flex-col md:flex-row gap-16 md:w-2/3 justify-end">
                                            <div className="max-w-xs">
                                                <h4 className="text-slate-900 font-bold mb-6 text-lg flex items-center gap-2">
                                                    <span className="w-1.5 h-6 bg-blue-600 rounded-full"></span>
                                                    组织机构
                                                </h4>
                                                <div className="space-y-6 text-sm">
                                                    <div>
                                                        <span className="text-blue-600 font-bold block mb-2 text-xs uppercase tracking-wider">主办单位</span>
                                                        <ul className="space-y-1 text-slate-700 font-medium">
                                                            <li>国家医疗保障局</li>
                                                            <li>广西壮族自治区人民政府</li>
                                                        </ul>
                                                    </div>
                                                    <div>
                                                        <span className="text-blue-600 font-bold block mb-2 text-xs uppercase tracking-wider">承办单位</span>
                                                        <ul className="space-y-1 text-slate-700 font-medium">
                                                            <li>国家医疗保障局大数据中心</li>
                                                            <li>中国—东盟国家人工智能应用合作中心</li>
                                                            <li className="leading-relaxed">广西壮族自治区医疗保障局、科技厅、卫生健康委、大数据发展局</li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <h4 className="text-slate-900 font-bold mb-6 text-lg flex items-center gap-2">
                                                    <span className="w-1.5 h-6 bg-blue-600 rounded-full"></span>
                                                    快捷链接
                                                </h4>
                                                <ul className="space-y-3 text-slate-700 text-sm font-medium">
                                                    <li><button onClick={() => scrollToSection('announcement')} className="hover:text-blue-600 transition cursor-pointer">赛事公告</button></li>
                                                    <li><button onClick={() => scrollToSection('timeline')} className="hover:text-blue-600 transition cursor-pointer">执行节点</button></li>
                                                    <li><button onClick={() => scrollToSection('tracks')} className="hover:text-blue-600 transition cursor-pointer">赛道设置</button></li>
                                                    <li><a href="#" className="hover:text-blue-600 transition">赛事报名</a></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 text-xs font-medium">
                                        <p>Copyright © 2026 全国医保影像 AI 识图大赛. All rights reserved.</p>
                                        <button
                                            onClick={() => scrollToSection('hero')}
                                            className="w-10 h-10 border border-slate-200 rounded-xl flex items-center justify-center hover:bg-white hover:shadow-lg hover:border-blue-200 transition mt-4 md:mt-0 cursor-pointer group"
                                        >
                                            <ArrowUp className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition" />
                                        </button>
                                    </div>
                                </div>
                            </footer>
                        </motion.div>
                    )}

                    {currentPage === 'news-page' && (
                        <motion.div
                            key="news-page"
                            custom={direction}
                            variants={pageVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            className="pt-32 pb-20 px-8 max-w-[1400px] mx-auto min-h-screen"
                        >
                            <div className="mb-16">
                                <h1 className="text-5xl font-bold text-slate-900 mb-4">赛事动态</h1>
                                <p className="text-blue-600 font-medium tracking-widest uppercase">Tournament Updates</p>
                                <div className="w-20 h-1.5 bg-blue-600 rounded-full mt-6"></div>
                            </div>

                            <div className="grid grid-cols-1 gap-8">
                                {[
                                    { date: '2026-02-27', title: '全国医保影像AI识图大赛专家研讨会成功举办', desc: '近日，2026 全国医保影像 AI 识图大赛专家研讨会圆满落幕。本次会议紧扣“数据要素赋能智慧医保”核心，汇聚医保领域专家、医学影像学者及 AI 技术研发团队，共探影像 AI 在医保基金监管、跨域数据共享等场景的创新应用。', img: 'https://picsum.photos/seed/news1/800/400' },
                                    { date: '2026-02-20', title: '大赛报名通道正式开启，百万奖金等你来战', desc: '由广西壮族自治区医疗保障局主办的“全国医保影像 AI 识图大赛”正式启动报名。大赛旨在挖掘 AI 技术在医保领域的应用潜力，设置八大核心赛道，总奖金池高达百万。', img: 'https://picsum.photos/seed/news2/800/400' },
                                    { date: '2026-02-15', title: '官方解读：赛事规则与评分标准深度剖析', desc: '为了让参赛团队更好地理解赛事规则，组委会发布了详细的评分标准解读。本次大赛将采用自动化评分与专家评审相结合的方式，重点考察模型的准确性、稳定性和临床适用性。', img: 'https://picsum.photos/seed/news3/800/400' },
                                ].map((news, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 flex flex-col md:flex-row group cursor-pointer"
                                    >
                                        <div className="md:w-1/3 h-64 md:h-auto overflow-hidden">
                                            <img src={news.img} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" referrerPolicy="no-referrer" />
                                        </div>
                                        <div className="md:w-2/3 p-10 flex flex-col justify-center">
                                            <div className="text-blue-600 font-bold mb-4">{news.date}</div>
                                            <h2 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition">{news.title}</h2>
                                            <p className="text-slate-600 leading-relaxed mb-6">{news.desc}</p>
                                            <div className="flex items-center text-blue-600 font-bold">
                                                阅读全文 <ArrowRight className="ml-2 w-4 h-4" />
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {currentPage === 'results-page' && (
                        <motion.div
                            key="results-page"
                            custom={direction}
                            variants={pageVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            className="pt-32 pb-20 px-8 max-w-[1400px] mx-auto min-h-screen"
                        >
                            <div className="mb-12">
                                <h1 className="text-5xl font-bold text-slate-900 mb-4">赛果展示</h1>
                                <p className="text-blue-600 font-medium tracking-widest uppercase">Competition Results</p>
                                <div className="w-20 h-1.5 bg-blue-600 rounded-full mt-6"></div>
                            </div>

                            <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
                                {/* Tabs */}
                                <div className="flex border-b border-slate-100">
                                    <button
                                        onClick={() => setResultsTab('preliminary')}
                                        className={`flex-1 py-8 text-2xl font-bold transition-all relative ${resultsTab === 'preliminary' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
                                    >
                                        初赛结果
                                        {resultsTab === 'preliminary' && (
                                            <motion.div layoutId="results-tab-bar" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-blue-600 rounded-full" />
                                        )}
                                    </button>
                                    <button
                                        onClick={() => setResultsTab('final')}
                                        className={`flex-1 py-8 text-2xl font-bold transition-all relative ${resultsTab === 'final' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
                                    >
                                        决赛结果
                                        {resultsTab === 'final' && (
                                            <motion.div layoutId="results-tab-bar" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-blue-600 rounded-full" />
                                        )}
                                    </button>
                                </div>

                                <div className="p-12">
                                    <AnimatePresence mode="wait">
                                        {resultsTab === 'preliminary' ? (
                                            <motion.div
                                                key="preliminary-content"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <p className="text-slate-600 text-lg mb-12">
                                                    大赛组委会将对初赛评选出的参赛项目名单进行为期5个自然日的公示，初赛名单如下：
                                                </p>

                                                <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-12 gap-y-16">
                                                    {TRACKS_DATA.map((track, idx) => (
                                                        <div key={track.id} className="space-y-6">
                                                            <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                                                                <span className="text-blue-600">赛道{idx + 1}：</span>
                                                                {track.title}
                                                            </h3>
                                                            <div className="overflow-hidden rounded-xl border border-slate-100 shadow-sm">
                                                                <table className="w-full text-left border-collapse">
                                                                    <thead>
                                                                        <tr className="bg-blue-50/50">
                                                                            <th className="px-6 py-4 text-sm font-bold text-slate-600 border-b border-slate-100">序号</th>
                                                                            <th className="px-6 py-4 text-sm font-bold text-slate-600 border-b border-slate-100">国家</th>
                                                                            <th className="px-6 py-4 text-sm font-bold text-slate-600 border-b border-slate-100">团队编号</th>
                                                                            <th className="px-6 py-4 text-sm font-bold text-slate-600 border-b border-slate-100">团队名称</th>
                                                                        </tr>
                                                                    </thead>
                                                                    <tbody className="divide-y divide-slate-50">
                                                                        {[
                                                                            { rank: 'A05', country: '中国', teamId: 'CT-0002', teamName: '医保智影先锋队' },
                                                                            { rank: 'A02', country: '越南', teamId: 'CT-0016', teamName: '医保智影先锋队' },
                                                                            { rank: 'A09', country: '中国', teamId: 'CT-0008', teamName: '医保智影先锋队' },
                                                                        ].map((row, i) => (
                                                                            <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                                                                                <td className="px-6 py-4 text-sm text-slate-600">{row.rank}</td>
                                                                                <td className="px-6 py-4 text-sm text-slate-600">{row.country}</td>
                                                                                <td className="px-6 py-4 text-sm text-slate-600 font-mono">{row.teamId}</td>
                                                                                <td className="px-6 py-4 text-sm text-slate-900 font-medium">{row.teamName}</td>
                                                                            </tr>
                                                                        ))}
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                key="final-content"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                transition={{ duration: 0.3 }}
                                                className="py-20 text-center"
                                            >
                                                <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                                    <Trophy className="w-10 h-10 text-blue-600" />
                                                </div>
                                                <h3 className="text-2xl font-bold text-slate-900 mb-4">决赛结果尚未公布</h3>
                                                <p className="text-slate-500 max-w-md mx-auto">
                                                    决赛将于 2026 年 10 月举行，届时将在此公布最终获奖名单。请持续关注赛事动态。
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {currentPage === 'guide-page' && (
                        <motion.div
                            key="guide-page"
                            custom={direction}
                            variants={pageVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            className="pt-32 pb-20 px-8 max-w-[1400px] mx-auto min-h-screen"
                        >
                            <div className="mb-16">
                                <h1 className="text-5xl font-bold text-slate-900 mb-4">报名指引</h1>
                                <p className="text-blue-600 font-medium tracking-widest uppercase">Registration Guide</p>
                                <div className="w-20 h-1.5 bg-blue-600 rounded-full mt-6"></div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                <div className="lg:col-span-2 space-y-8">
                                    <div className="bg-white rounded-3xl p-10 shadow-xl border border-slate-100">
                                        <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center">
                                            <FileText className="mr-3 text-blue-600" /> 报名流程
                                        </h2>
                                        <div className="space-y-12">
                                            {[
                                                { step: '01', title: '在线注册', desc: '访问大赛官网，点击“参赛报名”按钮，使用手机号或邮箱完成账号注册。' },
                                                { step: '02', title: '完善信息', desc: '登录后进入个人中心，填写参赛团队基本信息，包括团队名称、所属机构、联系方式等。' },
                                                { step: '03', title: '选择赛道', desc: '在赛道列表中选择您感兴趣的一个或多个赛道，点击“立即报名”。' },
                                                { step: '04', title: '提交审核', desc: '确认信息无误后提交报名申请。组委会将在3个工作日内完成审核。' },
                                            ].map((item, i) => (
                                                <div key={i} className="flex gap-6">
                                                    <div className="text-4xl font-black text-blue-100">{item.step}</div>
                                                    <div>
                                                        <h4 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h4>
                                                        <p className="text-slate-600">{item.desc}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="bg-white rounded-3xl p-10 shadow-xl border border-slate-100">
                                        <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center">
                                            <CheckCircle2 className="mr-3 text-blue-600" /> 参赛要求
                                        </h2>
                                        <div className="space-y-8">
                                            <div>
                                                <h3 className="text-lg font-bold text-blue-600 mb-3">（一）参赛对象</h3>
                                                <p className="text-slate-700 leading-relaxed">
                                                    本次大赛以团队为主体申请参赛。团队成员可来自于国内外注册企业；国内外医疗机构、科研院所、事业单位等；国内外各类高校学生。鼓励国内与东盟国家在校学生联合组队参赛。
                                                </p>
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-bold text-blue-600 mb-3">（二）参赛条件</h3>
                                                <ul className="space-y-4">
                                                    <li className="flex items-start gap-3 text-slate-700">
                                                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></div>
                                                        <span><strong>原创性：</strong>参赛作品应自主开发，禁止抄袭，违反取消参赛资格。</span>
                                                    </li>
                                                    <li className="flex items-start gap-3 text-slate-700">
                                                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></div>
                                                        <span><strong>实用性：</strong>具备医学影像 AI 相关研发能力，强化对目标市场现状及前景分析。</span>
                                                    </li>
                                                    <li className="flex items-start gap-3 text-slate-700">
                                                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></div>
                                                        <span><strong>合规性：</strong>严格遵守《个保法》《数安法》等法律法规。数据仅限竞赛使用，成果禁止直接用于临床诊疗或医保支付决策。</span>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-bold text-blue-600 mb-3">（三）团队规则</h3>
                                                <ul className="space-y-2 text-slate-700">
                                                    <li>• 每支团队成员不少于 2 人，原则上不多于 5 人。</li>
                                                    <li>• 需明确一名负责人，负责报名、联络及成果提交。</li>
                                                    <li>• 同一人只能参加一个团队，同一团队仅可参加一个赛道。</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-8">
                                    <div className="bg-blue-600 rounded-3xl p-10 text-white shadow-xl shadow-blue-600/30">
                                        <h3 className="text-2xl font-bold mb-6">立即报名</h3>
                                        <p className="text-blue-100 mb-8 leading-relaxed">
                                            准备好展示您的 AI 实力了吗？点击下方按钮开始您的参赛之旅。
                                        </p>
                                        <button className="w-full py-4 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition shadow-lg">
                                            前往报名系统
                                        </button>
                                    </div>

                                    <div className="bg-white rounded-3xl p-10 shadow-xl border border-slate-100">
                                        <h3 className="text-xl font-bold text-slate-900 mb-6">常见问题</h3>
                                        <div className="space-y-6">
                                            {[
                                                { q: '可以同时参加多个赛道吗？', a: '可以，但每个赛道需独立提交报名申请。' },
                                                { q: '报名截止日期是什么时候？', a: '报名截止日期为 2026 年 7 月 31 日。' },
                                            ].map((faq, i) => (
                                                <div key={i}>
                                                    <div className="font-bold text-slate-900 mb-2 flex items-center">
                                                        <AlertCircle className="w-4 h-4 mr-2 text-blue-600" /> {faq.q}
                                                    </div>
                                                    <p className="text-sm text-slate-600">{faq.a}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
