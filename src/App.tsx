import React, { useState, useEffect, useRef } from 'react';
import { Search, Globe, ChevronRight, ChevronLeft, Building2, Calendar, Mail, Heart, ArrowUp, ArrowRight, Rocket, Target, Trophy, Medal, Star, Crown, Award } from 'lucide-react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'motion/react';

const timelineNodes = [
  { date: '2026.02', month: 2, title: '赛事启动', desc: '全球发布会，开启报名通道，公布赛制与百万奖金池。' },
  { date: '2026.04', month: 4, title: '初赛选拔', desc: '线上提交商业计划书与技术原型，专家委员会初步评审。' },
  { date: '2026.06', month: 6, title: '区域复赛', desc: '全球四大赛区线下路演，角逐进入半决赛的名额。' },
  { date: '2026.08', month: 8, title: '半决赛', desc: '顶尖项目齐聚，进行深度技术验证与商业模式考核。' },
  { date: '2026.10', month: 10, title: '导师辅导', desc: '晋级团队接受行业大咖一对一闭门指导，打磨项目。' },
  { date: '2026.12', month: 12, title: '全球总决赛', desc: '巅峰对决，颁发百万大奖，对接顶级投资机构。' },
];

const TimelineNode = ({ node, index, activeIndex }: { node: any, index: number, activeIndex: number }) => {
  const isActive = index === activeIndex;
  const isPeak = index % 2 === 0;
  const [count, setCount] = useState(node.month);

  useEffect(() => {
    if (isActive) {
      let start = 0;
      const end = node.month;
      const duration = 1000;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(ease * end));
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };
      requestAnimationFrame(animate);
    } else {
      setCount(node.month);
    }
  }, [isActive, node.month]);

  return (
    <div className={`w-[400px] shrink-0 flex flex-col items-center justify-center relative transition-transform duration-700 ${isPeak ? '-translate-y-[80px]' : 'translate-y-[80px]'}`}>
      {/* Big Number Background */}
      <div className={`absolute ${isPeak ? 'bottom-full mb-10' : 'top-full mt-10'} text-[150px] font-black transition-all duration-700 pointer-events-none ${isActive ? `text-blue-500/10 scale-110 ${isPeak ? '-translate-y-4' : 'translate-y-4'}` : 'text-blue-500/5 scale-100 translate-y-0'}`}>
        {count.toString().padStart(2, '0')}
      </div>

      {/* Content Card (Always visible) */}
      <div className={`absolute ${isPeak ? 'bottom-full mb-6' : 'top-full mt-6'} w-80 transition-all duration-700 ease-out z-20 ${isActive ? 'scale-105 opacity-100' : 'scale-100 opacity-60 hover:opacity-100'}`}>
        <div className={`bg-white/20 backdrop-blur-md border p-8 rounded-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] relative overflow-hidden transition-colors duration-500 ${isActive ? 'border-white/60 bg-white/30' : 'border-white/30'}`}>
          {/* Ripple background */}
          {isActive && (
            <div className="absolute inset-0 bg-blue-400/10 animate-ping" style={{ animationDuration: '3s' }}></div>
          )}
          <div className="relative z-10">
            <div className="text-blue-600 font-bold text-xl mb-2 drop-shadow-sm">{node.date}</div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4 drop-shadow-sm">{node.title}</h3>
            <p className="text-slate-700 text-sm leading-relaxed font-medium">{node.desc}</p>
          </div>
        </div>
      </div>

      {/* Node Point */}
      <div className={`w-4 h-4 rounded-full border-[3px] transition-all duration-500 z-10 relative ${isActive ? 'bg-blue-500 border-blue-200 scale-[2] shadow-[0_0_20px_rgba(59,130,246,0.6)]' : 'bg-white border-blue-300'}`}>
        {isActive && (
          <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-50"></div>
        )}
      </div>
    </div>
  );
};

const TRACKS_DATA = [
  { id: '01', title: '基于CT的肺癌检测', subtitle: '胸部CT', desc: '本赛道以胸部 CT 影像为数据基础，围绕某一明确的肺部相关疾病案例，开展疾病相关影像异常的识别与分析任务。', image: '/设计/基于CT的肺癌检测/Gemini_Generated_Image_bgp30obgp30obgp3.png', icon: '🫁' },
  { id: '02', title: '基于胸部X光的多种疾病智能检测', subtitle: '胸部X光', desc: '本赛道以胸部 X 光影像为数据基础，围绕胸部多种常见疾病案例，开展多目标影像异常的检测与分类任务。', image: '/设计/基于胸部X光的多种疾病智能检测/Gemini_Generated_Image_fabluyfabluyfabl.png', icon: '🩻' },
  { id: '03', title: '基于CTA的颅内动脉瘤精准检测', subtitle: '头颈部CTA', desc: '本赛道以头颈部 CTA 影像为数据基础，围绕某一明确的颅内血管疾病案例，开展影像异常识别、定位及分析任务。', image: '/设计/基于CTA的颅内动脉瘤精准检测/Gemini_Generated_Image_bepojrbepojrbepo (1).png', icon: '🧠' },
  { id: '04', title: '基于CT的肾癌智能检测', subtitle: '腹部CT', desc: '本赛道以腹部 CT 影像为数据基础，围绕某一明确的肾脏相关疾病案例，开展疾病相关影像异常的检测与定性分析任务。', image: '/设计/基于CT的肾癌智能检测/Gemini_Generated_Image_ballc7ballc7ball.png', icon: '🩸' },
  { id: '05', title: '基于MRI的脑胶质瘤识别检测', subtitle: '脑部MRI', desc: '本赛道以脑部 MRI 影像为数据基础，围绕某一明确的脑部肿瘤案例，开展结构性影像异常的识别、分割与分析任务。', image: '/设计/基于MRI的脑胶质瘤识别检测/Gemini_Generated_Image_x44xb6x44xb6x44x.png', icon: '🧬' },
  { id: '06', title: '基于乳腺钼靶的乳腺癌智能检测', subtitle: '乳腺钼靶', desc: '本赛道以乳腺钼靶影像为数据基础，围绕某一明确的乳腺相关疾病案例，开展影像异常识别与分类任务。', image: '/设计/基于乳腺钼靶的乳腺癌智能检测/白色线框版.png', icon: '👩‍⚕️' },
  { id: '07', title: '基于MRI的前列腺病变智能检测', subtitle: '前列腺MRI', desc: '本赛道以前列腺 MRI 影像为数据基础，围绕某一明确的前列腺相关疾病案例，开展病变区域影像异常的识别与分析任务。', image: '/设计/基于MRI的前列腺病变智能检测/Gemini_Generated_Image_okw3ekokw3ekokw3.png', icon: '👨‍⚕️' },
  { id: '08', title: '基于超声的甲状腺癌智能检测', subtitle: '甲状腺超声', desc: '本赛道以甲状腺超声影像为数据基础，围绕某一明确的甲状腺相关疾病案例，开展影像特征异常的识别与诊断分析任务。', image: '/设计/基于超声的甲状腺癌智能检测/Gemini_Generated_Image_ce7v37ce7v37ce7v.png', icon: '🔬' }
];

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [hoveredTrack, setHoveredTrack] = useState<string | null>(null);

  const targetRef = useRef<HTMLDivElement>(null);
  const newsScrollRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(scrollYProgress, (latest) => `calc(${latest} * (80vw - 2400px))`);

  const [activeTimelineIndex, setActiveTimelineIndex] = useState(0);
  const [advisorScrollIndex, setAdvisorScrollIndex] = useState(0);

  const ADVISORS_DATA = [
    { name: '专家1', title: '呼吸病学专家', desc: '中国工程院院士，著名呼吸病学专家。在SARS和新冠肺炎疫情防控中作出杰出贡献。', img: '/专家1.png', heightClass: 'h-[85%]', mtClass: 'mt-auto', pattern: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.6) 10px, rgba(255,255,255,0.6) 20px)' },
    { name: '专家2', title: '感染病学专家', desc: '国家传染病医学中心主任，复旦大学附属华山医院感染科主任。长期从事感染病与肝病专业的临床研究。', img: '/专家2.png', heightClass: 'h-[90%]', mtClass: '-mt-8', pattern: 'repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(255,255,255,0.6) 10px, rgba(255,255,255,0.6) 20px)' },
    { name: '专家3', title: '传染病学专家', desc: '中国工程院院士，传染病诊治国家重点实验室主任。在人工肝及微生态学领域取得重大突破。', img: '/专家3.png', heightClass: 'h-[85%]', mtClass: 'mt-auto', pattern: 'repeating-linear-gradient(0deg, transparent, transparent 10px, rgba(255,255,255,0.6) 10px, rgba(255,255,255,0.6) 20px)' },
    { name: '专家4', title: '生物安全专家', desc: '中国工程院院士，军事科学院军事医学研究院生物工程研究所所长。致力于高致病性病原微生物新型疫苗和治疗药物研究。', img: '/专家4.png', heightClass: 'h-[90%]', mtClass: '-mt-8', pattern: 'repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(255,255,255,0.6) 10px, rgba(255,255,255,0.6) 20px)' },
    { name: '专家5', title: '呼吸病学专家', desc: '中国工程院副院长，中国医学科学院北京协和医学院院校长。', img: '/专家5.png', heightClass: 'h-[85%]', mtClass: 'mt-auto', pattern: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.6) 10px, rgba(255,255,255,0.6) 20px)' },
    { name: '专家6', title: '病原微生物专家', desc: '中国科学院院士，中国疾病预防控制中心原主任。', img: '/专家5.png', heightClass: 'h-[90%]', mtClass: '-mt-8', pattern: 'repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(255,255,255,0.6) 10px, rgba(255,255,255,0.6) 20px)' },
  ];

  const handleAdvisorPrev = () => {
    setAdvisorScrollIndex((prev) => Math.max(0, prev - 1));
  };

  const handleAdvisorNext = () => {
    // Show 4 cards at a time, so max index is total length - 4
    setAdvisorScrollIndex((prev) => Math.min(ADVISORS_DATA.length - 4, prev + 1));
  };

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setActiveTimelineIndex(Math.round(latest * 5));
  });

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

  const navItems = [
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

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-500 selection:text-white relative">
      {/* Global Glassmorphism Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-300/20 blur-[60px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-400/20 blur-[60px]"></div>
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-sky-300/20 blur-[60px]"></div>
      </div>

      <div className="relative z-10">
        {/* Navbar - Fixed and Glassmorphism */}
        <nav className="fixed top-0 w-full z-50 border-b border-white/20 bg-slate-900/30 backdrop-blur-sm shadow-sm transition-all duration-300">
          <div className="max-w-[1600px] mx-auto px-8 h-20 flex items-center justify-between">
            <div className="flex items-center gap-4 cursor-pointer" onClick={() => scrollToSection('hero')}>
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
                <img
                  src="/logo.png"
                  alt="全国医保影像AI识图大赛"
                  className="h-25 w-auto"
                />
                <span className="text-2xl font-bold text-white tracking-wider">
                  全国医保影像AI识图大赛
                </span>
              </div>
            </div>
            <div className="hidden lg:flex space-x-12 text-white/90 font-medium text-sm tracking-wide">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`transition hover:text-blue-300 ${activeSection === item.id ? 'text-blue-400 font-bold' : ''}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="flex items-center space-x-6 text-white">
              <Search className="w-5 h-5 cursor-pointer hover:text-blue-300 transition" />
              <Globe className="w-5 h-5 cursor-pointer hover:text-blue-300 transition" />
            </div>
          </div>
        </nav>

        {/* Floating Right Scroll Spy Menu */}
        <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-6 bg-white/60 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-2xl">
          {navItems.map((item) => (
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
            <source src="/home2.mp4" type="video/mp4" />
          </video>
          {/* <img
            src="/home.png"
            alt="Home"
            className="absolute inset-0 w-full h-full object-cover"
          /> */}
          {/* 基础暗色遮罩，保证文字可读性 */}
          <div className="absolute inset-0 bg-blue-950/20"></div>

          {/* 2. 半透明白色层 + 模糊滤镜 (全屏覆盖) */}
          <div className="absolute inset-0 bg-white/10 backdrop-blur-[5px]"></div>

          {/* 3. 内阴影层 */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              boxShadow: 'inset 0 0 120px rgba(0, 0, 0, 0.2)'
            }}
          ></div>

          <div className="relative z-10 max-w-[1600px] mx-auto px-16 w-full pt-20">
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-0 leading-[1.1] tracking-tight drop-shadow-lg">
              <span className="text-blue-400">慧眼识图</span><span className="text-white"></span><span className="text-white">影领未来</span>
            </h1>
            <div className="mb-30">
              <p className="text-2xl md:text-3xl font-bold text-white mb-3 tracking-widest uppercase drop-shadow-md">
                Medical Imaging Intelligence
              </p>

              {/* 下划线 */}
              <div className="w-132 h-0.5 bg-white/40 rounded-full"></div>
            </div>
            <p className="text-4xl text-blue-200 mb-4 font-bold tracking-wider">全国医保影像AI识图大赛</p>
            <p className="text-xl text-white/90 mb-12 max-w-2xl drop-shadow-md font-medium">
              贯彻“人工智能+”行动，释放医保数据要素价值。聚焦真实世界临床场景，培育医保 AI 技术生态，助力健康中国建设。
            </p>
            <div className="flex space-x-4 text-white">
              <button className="px-16 py-4 bg-gradient-to-r from-[#2F76FF] to-[#45B1FF] hover:from-[#1E65FF] hover:to-[#34A0FF] text-white text-xl font-medium tracking-[0.3em] rounded-full shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
                参赛报名
              </button>
            </div>
          </div>
        </section>

        {/* Announcements (Split) */}
        <section id="announcement" className="max-w-[1600px] mx-auto -mt-32 relative z-20 px-8 scroll-mt-24">
          <div className="flex flex-col md:flex-row shadow-2xl rounded-3xl overflow-hidden border border-white/20 backdrop-blur-xl bg-white/40">
            <div className="w-full md:w-1/3 bg-gradient-to-br from-[#2F76FF]/80 to-[#45B1FF]/80 p-16 flex flex-col justify-center border-r border-white/20">
              <h3 className="text-blue-100 font-bold tracking-widest mb-6 text-sm uppercase">COMPETITION ANNOUNCEMENT</h3>
              <h2 className="text-4xl font-bold text-white mb-6">赛事公告<br />核心要点预览</h2>
              <div className="w-12 h-1 bg-white/50 mb-8"></div>
              <p className="text-blue-50/90 leading-relaxed">
                了解大赛的参赛要求、核心原则与合规标准，开启您的AI识图之旅。
              </p>
            </div>
            <div className="w-full md:w-2/3 bg-white/60 p-16 flex flex-col justify-center">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <div className="inline-block border-b-2 border-[#2F76FF]/50 pb-1 mb-4">
                    <h4 className="text-xl font-bold text-blue-950 flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#2F76FF] rounded-full"></div>
                      参赛对象
                    </h4>
                  </div>
                  <p className="text-slate-800 leading-relaxed font-medium">本次大赛以团队为主体申请参赛。团队成员可来自于国内外注册企业；国内外医疗机构、科研院所、事业单位等；国内外各类高校学生。鼓励国内与东盟国家在校学生联合组队参赛。</p>
                </div>
                <div>
                  <div className="inline-block border-b-2 border-[#2F76FF]/50 pb-1 mb-4">
                    <h4 className="text-xl font-bold text-blue-950 flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#2F76FF] rounded-full"></div>
                      团队要求
                    </h4>
                  </div>
                  <p className="text-slate-800 leading-relaxed font-medium">同一团队成员可来自于不同机构，同一人只能参加一个团队，同一机构可授权多人参加多个团队，同一参赛团队仅可参加一个赛道，相关限制和要求将在竞赛公告中明确。</p>
                </div>
                {/* <div>
                  <div className="inline-block border-b-2 border-[#2F76FF]/50 pb-1 mb-4">
                    <h4 className="text-xl font-bold text-blue-950 flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#2F76FF] rounded-full"></div>
                      核心原则
                    </h4>
                  </div>
                  <p className="text-slate-800 leading-relaxed font-medium">真实世界数据、万级规模训练集、封闭能力验证。</p>
                </div>
                <div>
                  <div className="inline-block border-b-2 border-[#2F76FF]/50 pb-1 mb-4">
                    <h4 className="text-xl font-bold text-blue-950 flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#2F76FF] rounded-full"></div>
                      合规要求
                    </h4>
                  </div>
                  <p className="text-slate-800 leading-relaxed font-medium">严守《数据安全法》，成果限技术验证，非临床决策依据。</p>
                </div> */}
              </div>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section id="highlights" className="max-w-[1600px] mx-auto py-24 px-8 relative z-20 scroll-mt-24">
          <div className="mb-16 text-center">
            <h2 className="font-serif text-4xl font-bold text-slate-900 mb-4">赛事亮点</h2>
            <p className="text-blue-600/80 font-medium tracking-widest uppercase text-sm">COMPETITION HIGHLIGHTS</p>
            <div className="w-12 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 mt-6 rounded-full mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group relative h-[300px] rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
              {/* Background Image Placeholder */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: 'url(/highlight1.jpg)' }}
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
                style={{ backgroundImage: 'url(/highlight2.png)' }}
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
                style={{ backgroundImage: 'url(/highlight3.png)' }}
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
        <section id="tracks" className="relative py-20 bg-slate-50 overflow-hidden scroll-mt-24">
          {/* 背景装饰图层 */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20 translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

          <div className="max-w-[1600px] mx-auto px-8 relative z-10">
            {/* 标题区域 */}
            <div className="mb-16 text-center">
              <h2 className="font-serif text-4xl font-bold text-slate-900 mb-4">
                赛道设置
              </h2>
              <p className="text-blue-600/80 font-medium tracking-widest uppercase text-sm">COMPETITION TRACKS</p>
              <div className="w-12 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 mt-6 rounded-full mx-auto"></div>
            </div>

            {/* 核心布局：左5右7 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

              {/* ==================== 左侧：动态图片区域（保持原有样式不变） ==================== */}
              <div className="lg:col-span-5 h-[700px] relative overflow-hidden bg-white shadow-xl rounded-xl">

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
                    <source src="/home2.mp4" type="video/mp4" />
                    {/* 提供降级：如果视频加载失败显示赛道01图片 */}
                    <img
                      src={TRACKS_DATA[0].image}
                      alt={TRACKS_DATA[0].title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </video>

                  {/* 视频上的文字信息层（可选，保留或删除） */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/10 to-transparent"></div>
                  <div className="absolute bottom-8 left-8 right-8 text-white">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-white tracking-widest">慧眼识图 · 影领未来</h3>
                      <div className="text-cyan-400/80 text-xs font-mono tracking-[0.2em] uppercase">
                        Medical Imaging Intelligence
                      </div>
                      <p className="text-white/50 text-sm font-light pt-2 flex items-center gap-2">
                        悬停右侧探索专项赛道 <span className="text-cyan-400">→</span>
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
                        <span className="text-5xl font-black text-white/20">{track.id}</span>
                        <div>
                          <h3 className="text-3xl font-bold text-white">{track.title}</h3>
                          <div className="text-cyan-400 text-sm font-mono mt-1">专题赛道 {track.id}</div>
                        </div>
                      </div>
                      <p className="text-white/80 text-sm leading-relaxed line-clamp-3">
                        {track.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* ==================== 右侧：八大专题赛道（添加悬浮事件） ==================== */}
              <div className="lg:col-span-7 h-[700px] flex flex-col gap-2 p-2 bg-white shadow-[10px_10px_0px_0px_#e2e8f0] rounded-xl overflow-hidden border border-slate-100">
                {TRACKS_DATA.map((track) => (
                  <div
                    key={track.id}
                    onMouseEnter={() => setHoveredTrack(track.id)}
                    onMouseLeave={() => setHoveredTrack(null)}
                    className={`flex-1 hover:flex-[6] group relative overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] bg-white border-b border-slate-100 last:border-0 cursor-pointer ${hoveredTrack === track.id ? 'flex-[6]' : ''
                      } ${hoveredTrack !== null && hoveredTrack !== track.id ? 'opacity-40' : 'opacity-100'}`}
                  >
                    {/* 【背景图片层】 */}
                    <div className="absolute inset-0 z-0 transition-all duration-700">
                      <img
                        src={track.image}
                        alt={track.title}
                        className="w-full h-full object-cover object-center opacity-20 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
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
                    <div className="absolute inset-0 flex items-center px-8 z-10">
                      {/* 常驻显示内容 */}
                      <div className="flex items-center gap-6 min-w-[260px] shrink-0">
                        <span className="text-blue-600 font-mono text-xl font-black tracking-tighter w-8 group-hover:scale-110 transition-transform">
                          {track.id}
                        </span>
                        <h3 className="text-slate-900 font-bold text-lg group-hover:text-blue-600 transition-colors">
                          {track.title}
                        </h3>
                      </div>

                      {/* 展开显示的详情 */}
                      <div className="ml-10 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-12 group-hover:translate-x-0 flex flex-1 items-center justify-between gap-8 pr-4">
                        <p className="text-slate-600 text-sm font-medium leading-relaxed max-w-md line-clamp-2 drop-shadow-sm">
                          {track.desc}
                        </p>
                        <button className="shrink-0 px-5 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2 shadow-[4px_4px_0px_0px_#e2e8f0] hover:shadow-none">
                          查看赛题 <ChevronRight size={14} />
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
        <section id="timeline" ref={targetRef} className="relative h-[300vh] bg-slate-50/50 scroll-mt-24">
          <div className="sticky top-24 h-[calc(100vh-6rem)] flex flex-col items-center justify-center overflow-hidden">

            {/* Title */}
            <div className="absolute top-12 left-0 w-full text-center z-10">
              <h2 className="font-serif text-4xl font-bold text-slate-900 mb-4">执行节点</h2>
              <p className="text-blue-600/80 font-medium tracking-widest uppercase text-sm">TIMELINE</p>
              <div className="w-12 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 mt-6 rounded-full mx-auto"></div>
            </div>

            {/* Moving Track */}
            <motion.div
              style={{ x }}
              className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center mt-12"
            >
              {/* Sine Wave SVG */}
              <svg className="absolute top-1/2 -translate-y-1/2 left-[10vw] w-[2400px] h-[300px] overflow-visible pointer-events-none z-0" viewBox="0 0 2400 300" preserveAspectRatio="none">
                <path
                  d="M 0 150 Q 100 70, 200 70 T 400 150 T 600 230 T 800 150 T 1000 70 T 1200 150 T 1400 230 T 1600 150 T 1800 70 T 2000 150 T 2200 230 T 2400 150"
                  fill="none"
                  stroke="url(#wave-gradient)"
                  strokeWidth="2"
                  strokeDasharray="8 8"
                />
                <path
                  d="M 0 150 Q 100 70, 200 70 T 400 150 T 600 230 T 800 150 T 1000 70 T 1200 150 T 1400 230 T 1600 150 T 1800 70 T 2000 150 T 2200 230 T 2400 150"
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
                    <stop offset="0%" stopColor="rgba(96, 165, 250, 0)" />
                    <stop offset="10%" stopColor="rgba(96, 165, 250, 0.5)" />
                    <stop offset="90%" stopColor="rgba(96, 165, 250, 0.5)" />
                    <stop offset="100%" stopColor="rgba(96, 165, 250, 0)" />
                  </linearGradient>
                  <linearGradient id="flow-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(34, 211, 238, 0)" />
                    <stop offset="50%" stopColor="rgba(34, 211, 238, 1)" />
                    <stop offset="100%" stopColor="rgba(34, 211, 238, 0)" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Padding left */}
              <div className="w-[10vw] shrink-0"></div>

              {[
                { date: '2月下旬', month: 2, title: '专家研讨', desc: '40位顶尖专家共研评审标准（广西南宁）' },
                { date: '3月中下旬', month: 3, title: '新闻发布', desc: '赛事正式启动，报名通道同步开启' },
                { date: '3月-5月', month: 4, title: '全球宣讲', desc: '走进京沪深蓉及东盟国家，线上线下同步答疑' },
                { date: '8月-9月', month: 8, title: '初赛阶段', desc: '自动化性能评分 + 专家合规复审' },
                { date: '10月中旬', month: 10, title: '决赛巅峰', desc: '线下集中答辩，全方位展示方案价值' },
                { date: '决赛后2天', month: 11, title: '颁奖盛典', desc: '成果发布，表彰先进，推动产业转化' }
              ].map((node, i) => (
                <TimelineNode key={i} node={node} index={i} activeIndex={activeTimelineIndex} />
              ))}

              {/* Padding right */}
              <div className="w-[10vw] shrink-0"></div>
            </motion.div>
          </div>
        </section>

        {/* News */}
        <section id="news" className="max-w-[1600px] mx-auto flex flex-col md:flex-row bg-white/50 backdrop-blur-xl border-y border-white/50 shadow-sm scroll-mt-24 relative z-20">
          <div className="w-full md:w-1/4 p-16 flex flex-col justify-center border-r border-white/30">
            <h2 className="font-serif text-4xl font-bold text-slate-900 mb-4">赛事动态</h2>
            <p className="text-blue-600/80 font-medium tracking-widest uppercase text-sm">LATEST NEWS</p>
            <div className="w-12 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 mt-6 rounded-full"></div>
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
              { date: '2026.03', day: '15', title: '赛事预热：全国医保影像AI识图大赛即将拉开帷幕', category: '赛事新闻', img: '/news1.png' },
              { date: '2026.03', day: '10', title: '专家观点：如何通过AI赋能医保数据要素转化？', category: '专家视点', img: '/news2.png' },
              { date: '2026.03', day: '05', title: '宣讲前瞻：首站北京，解析医学影像AI前沿技术标准', category: '官方公告', img: '/news3.png' },
              { date: '2026.02', day: '28', title: '大赛报名通道正式开启，百万奖金等你来战', category: '赛事新闻', img: '/news4.png' },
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
                  <img src={item.img} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" alt={item.title} />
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
                <div className="w-12 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 mt-6 rounded-full"></div>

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
            <div className="mb-16 text-center">
              <h2 className="font-serif text-4xl font-bold text-slate-900 mb-4">奖项设置</h2>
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
        <footer id="organization" className="bg-slate-950 text-white py-16 border-t border-white/10 relative overflow-hidden">
          <div className="max-w-[1600px] mx-auto px-16 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-start mb-16">
              <div className="mb-8 md:mb-0 md:w-1/3">
                <div className="flex flex-col gap-2 mb-8">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-4 cursor-pointer" onClick={() => scrollToSection('hero')}>
                      <img
                        src="/logo.png"
                        alt="全国医保影像AI识图大赛"
                        className="h-20 w-auto"
                      />
                      <span className="text-2xl font-bold text-white tracking-wider">
                        全国医保影像AI识图大赛
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <h4 className="text-white font-bold mb-4 text-sm tracking-widest uppercase">交流群 (QQ)</h4>
                  <div className="grid grid-cols-2 gap-4 text-slate-400 text-sm">
                    {[
                      { id: 1, num: '1079047118', img: '/qr11.png' },
                      { id: 2, num: '685243361', img: '/qr22.png' },
                      { id: 3, num: '1076855558', img: '/qr33.png' },
                      { id: 4, num: '1077488884', img: '/qr44.png' },
                      { id: 5, num: '1015965562', img: '/qr55.png' },
                      { id: 6, num: '1076824434', img: '/qr66.png' },
                      { id: 7, num: '1077599970', img: '/qr77.png' },
                      { id: 8, num: '1079271341', img: '/qr88.png' },
                    ].map((group) => (
                      <div key={group.id} className="relative group cursor-pointer inline-flex items-center gap-2 hover:text-blue-400 transition-colors">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50 group-hover:bg-blue-400"></span>
                        赛道 {group.id}: {group.num}

                        {/* QR Code Tooltip */}
                        <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block z-50">
                          <div className="bg-white p-2 rounded-lg shadow-xl border border-slate-200">
                            <img
                              src={group.img}
                              alt={`QQ Group ${group.id} QR Code`}
                              className="w-36"
                            />
                            <div className="text-center text-xs text-slate-600 mt-1 font-medium">扫码加入群 {group.id}</div>
                          </div>
                          {/* Triangle pointer */}
                          <div className="absolute -bottom-2 left-4 w-4 h-4 bg-white border-b border-r border-slate-200 transform rotate-45"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 text-slate-400 text-sm border-t border-white/10 pt-6">
                  <p className="mb-2 flex items-center gap-2">
                    <span className="w-4 h-4 flex items-center justify-center rounded-full bg-white/10 text-[10px]">✉</span>
                    邮箱：contact@competition2026.com
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-16 md:w-2/3 justify-end">
                <div className="max-w-xs">
                  <h4 className="text-white font-bold mb-6 text-lg">组织机构</h4>
                  <div className="space-y-6 text-sm">
                    <div>
                      <span className="text-blue-400 font-medium block mb-2">主办单位</span>
                      <ul className="space-y-1 text-slate-300">
                        <li>国家医疗保障局</li>
                        <li>广西壮族自治区人民政府</li>
                      </ul>
                    </div>
                    <div>
                      <span className="text-blue-400 font-medium block mb-2">承办单位</span>
                      <ul className="space-y-1 text-slate-300">
                        <li>国家医疗保障局大数据中心</li>
                        <li>中国—东盟国家人工智能应用合作中心</li>
                        <li>广西壮族自治区医疗保障局</li>
                        <li>广西壮族自治区科技厅</li>
                        <li>广西壮族自治区卫生健康委员会</li>
                        <li className="leading-relaxed">广西壮族自治区大数据发展局</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-white font-bold mb-6 text-lg">快捷链接</h4>
                  <ul className="space-y-3 text-slate-300 text-sm">
                    <li><button onClick={() => scrollToSection('announcement')} className="hover:text-blue-400 transition cursor-pointer">赛事公告</button></li>
                    <li><button onClick={() => scrollToSection('timeline')} className="hover:text-blue-400 transition cursor-pointer">执行节点</button></li>
                    <li><button onClick={() => scrollToSection('tracks')} className="hover:text-blue-400 transition cursor-pointer">赛道设置</button></li>
                    <li><a href="#" className="hover:text-blue-400 transition">赛事报名</a></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
              <p>Copyright © 2026 全国医保影像 AI 识图大赛. All rights reserved.</p>
              <button
                onClick={() => scrollToSection('hero')}
                className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white/10 transition mt-4 md:mt-0 cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
