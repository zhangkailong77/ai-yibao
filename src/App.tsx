import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import TrueFocus from './components/TrueFocus';
import ShinyText from './components/ShinyText';
import AuthModal from './components/AuthModal';
import TitleDecoration from './components/TitleDecoration';
import Tracks from './components/Tracks';
import {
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
  Info,
  ChevronDown,
  User,
  Search
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from 'motion/react';
import Markdown from 'react-markdown';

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

const ZhuangBrocadeBookmark = ({ className = "" }: { className?: string }) => (
  <div
    className={`w-12 h-16 shadow-lg transition-all duration-300 origin-top group-hover:h-18 ${className}`}
    style={{
      backgroundColor: '#3599CC',
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%233599CC'/%3E%3Cpath d='M20 0 L40 20 L20 40 L0 20 Z' fill='none' stroke='%23ffffff' stroke-width='2'/%3E%3Cpath d='M20 4 L36 20 L20 36 L4 20 Z' fill='none' stroke='%233599CC' stroke-width='2' opacity='0.45'/%3E%3Cpath d='M20 8 L32 20 L20 32 L8 20 Z' fill='none' stroke='%23ffffff' stroke-width='2'/%3E%3Cpath d='M20 12 L24 20 L20 28 L16 20 Z' fill='%23ffffff' opacity='0.7'/%3E%3Cpath d='M12 20 L20 24 L28 20 L20 16 Z' fill='%23ffffff' opacity='0.7'/%3E%3Ccircle cx='20' cy='20' r='2' fill='%233599CC'/%3E%3C/svg%3E")`,
      backgroundSize: '24px 24px',
      backgroundPosition: 'center top',
      backgroundRepeat: 'repeat',
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 85%, 0% 100%)'
    }}
  >
    <div
      className="absolute inset-0 border-x-2 border-white/30 mix-blend-overlay"
      style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 85%, 0% 100%)' }}
    ></div>
    <div
      className="absolute bottom-0 left-0 w-full h-4 bg-gradient-to-t from-black/40 to-transparent"
      style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 85%, 0% 100%)' }}
    ></div>
  </div>
);


const TimelineNode = ({ node, index, activeIndex }: { node: any, index: number, activeIndex: number, key?: any }) => {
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
    <div className={`w-[500px] shrink-0 flex flex-col items-center justify-center relative transition-transform duration-700 ${isPeak ? '-translate-y-[80px]' : 'translate-y-[80px]'}`}>
      {/* Big Number Background */}
      <div className={`absolute ${isPeak ? 'bottom-full mb-10' : 'top-full mt-10'} text-[150px] font-black transition-all duration-700 pointer-events-none ${isActive ? `text-[#3599CC]/10 scale-110 ${isPeak ? '-translate-y-4' : 'translate-y-4'}` : 'text-[#3599CC]/5 scale-100 translate-y-0'}`}>
        {count.toString().padStart(2, '0')}
      </div>

      {/* Content Card (Always visible) */}
      <div className={`absolute ${isPeak ? 'bottom-full mb-6' : 'top-full mt-6'} w-[450px] transition-all duration-700 ease-out z-20 ${isActive ? 'scale-105 opacity-100' : 'scale-100 opacity-60 hover:opacity-100'}`}>
        <div className={`bg-white/20 backdrop-blur-md border p-8 rounded-2xl shadow-[0_8px_32px_0_rgba(53,153,204,0.18)] relative overflow-hidden transition-colors duration-500 ${isActive ? 'border-white/60 bg-white/30' : 'border-white/30'}`}>
          {/* Bookmark Decoration (Zhuang Brocade Style - Blue & White) */}
          <ZhuangBrocadeBookmark className="absolute top-0 right-6 z-20" />

          {/* Ripple background */}
          {isActive && (
            <div className="absolute inset-0 bg-[#3599CC]/10 animate-ping" style={{ animationDuration: '3s' }}></div>
          )}
          <div className="relative z-10">
            {/* Date */}
            <div className={`font-bold text-xl mb-2 drop-shadow-sm text-[#3599CC]`}>
              {node.date}
            </div>

            {/* Title with Flag */}
            <h3 className={`text-2xl font-bold text-slate-800 drop-shadow-sm flex items-center gap-3 whitespace-nowrap ${node.location ? 'mb-2' : 'mb-4'}`}>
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

            {/* Location with Icon */}
            {node.location && (
              <div className="flex items-center text-[#3599CC] text-sm font-medium mb-3">
                <MapPin className="w-4 h-4 mr-1" />
                {node.location}
              </div>
            )}

            {/* Description */}
            <p className="text-slate-700 text-sm leading-relaxed font-medium">
              {node.desc}
            </p>
          </div>
        </div>
      </div>

      {/* Node Point */}
      <div className={`w-4 h-4 rounded-full border-[3px] transition-all duration-500 z-10 relative ${isActive ? 'bg-[#3599CC] border-[#3599CC]/40 scale-[2] shadow-[0_0_20px_rgba(53,153,204,0.6)]' : 'bg-white border-[#3599CC]/55'}`}>
        {isActive && (
          <div className="absolute inset-0 rounded-full bg-[#3599CC] animate-ping opacity-50"></div>
        )}
      </div>
    </div>
  );
};


const getTracksData = (t: any) => [
  { id: '01', title: t('tracks.track01.title'), subtitle: t('tracks.track01.subtitle'), desc: t('tracks.track01.desc'), image: '/设计/基于CT的肺癌检测1-2.png', icon: 'A' },
  { id: '02', title: t('tracks.track02.title'), subtitle: t('tracks.track02.subtitle'), desc: t('tracks.track02.desc'), image: '/设计/基于胸部X光的多种疾病智能检测2-2.png', icon: 'B' },
  { id: '03', title: t('tracks.track03.title'), subtitle: t('tracks.track03.subtitle'), desc: t('tracks.track03.desc'), image: '/设计/基于CTA的颅内动脉瘤精准检测3-2.png', icon: 'C' },
  { id: '04', title: t('tracks.track04.title'), subtitle: t('tracks.track04.subtitle'), desc: t('tracks.track04.desc'), image: '/设计/基于CT的肾癌智能检测4-2.jpg', icon: 'D' },
  { id: '05', title: t('tracks.track05.title'), subtitle: t('tracks.track05.subtitle'), desc: t('tracks.track05.desc'), image: '/设计/基于MRI的脑胶质瘤识别检测5-2.png', icon: 'E' },
  { id: '06', title: t('tracks.track06.title'), subtitle: t('tracks.track06.subtitle'), desc: t('tracks.track06.desc'), image: '/设计/基于乳腺钼靶的乳腺癌智能检测6-2.png', icon: 'F' },
  { id: '07', title: t('tracks.track07.title'), subtitle: t('tracks.track07.subtitle'), desc: t('tracks.track07.desc'), image: '/设计/基于MRI的前列腺病变智能检测7-2.png', icon: 'G' },
  { id: '08', title: t('tracks.track08.title'), subtitle: t('tracks.track08.subtitle'), desc: t('tracks.track08.desc'), image: '/设计/基于超声的甲状腺癌智能检测8-2.png', icon: 'H' }
];

export default function App() {
  const { t, i18n } = useTranslation();
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const [currentPage, setCurrentPage] = useState('home');
  const [resultsTab, setResultsTab] = useState<'preliminary' | 'final'>('preliminary');
  const [activeSection, setActiveSection] = useState('hero');
  const [hoveredTrack, setHoveredTrack] = useState<string | null>(null);
  const [activeNewsCategory, setActiveNewsCategory] = useState('news');
  const [featuredNewsIndex, setFeaturedNewsIndex] = useState(0);
  const [showTopIsland, setShowTopIsland] = useState(true);
  const [isPointerNearTop, setIsPointerNearTop] = useState(false);
  const [showScrollSpyMenu, setShowScrollSpyMenu] = useState(false);
  const [showAnnouncementSection, setShowAnnouncementSection] = useState(false);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [isAnnouncementOverflow, setIsAnnouncementOverflow] = useState(false);
  const announcementPreviewRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(timelineProgress, [0, 1], ["0%", "-55%"]);
  const [activeTimelineIndex, setActiveTimelineIndex] = useState(0);

  useMotionValueEvent(timelineProgress, "change", (latest) => {
    const sectionCount = 6; // Change to match your actual node count
    const index = Math.min(Math.floor(latest * sectionCount), sectionCount - 1);
    setActiveTimelineIndex(index);
  });

  const [advisorScrollIndex, setAdvisorScrollIndex] = useState(0);

  const ADVISORS_DATA = [
    { name: t('advisors.expert1.name'), title: t('advisors.advisor1'), desc: t('advisors.expert1.desc'), img: '/专家1.png', heightClass: 'h-[85%]', mtClass: 'mt-auto', pattern: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.6) 10px, rgba(255,255,255,0.6) 20px)' },
    { name: t('advisors.expert2.name'), title: t('advisors.advisor2'), desc: t('advisors.expert2.desc'), img: '/专家2.png', heightClass: 'h-[90%]', mtClass: '-mt-8', pattern: 'repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(255,255,255,0.6) 10px, rgba(255,255,255,0.6) 20px)' },
    { name: t('advisors.expert3.name'), title: t('advisors.advisor3'), desc: t('advisors.expert3.desc'), img: '/专家3.png', heightClass: 'h-[85%]', mtClass: 'mt-auto', pattern: 'repeating-linear-gradient(0deg, transparent, transparent 10px, rgba(255,255,255,0.6) 10px, rgba(255,255,255,0.6) 20px)' },
    { name: t('advisors.expert4.name'), title: t('advisors.advisor4'), desc: t('advisors.expert4.desc'), img: '/专家4.png', heightClass: 'h-[90%]', mtClass: '-mt-8', pattern: 'repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(255,255,255,0.6) 10px, rgba(255,255,255,0.6) 20px)' },
    { name: t('advisors.expert5.name'), title: t('advisors.advisor1'), desc: t('advisors.expert5.desc'), img: '/专家5.png', heightClass: 'h-[85%]', mtClass: 'mt-auto', pattern: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.6) 10px, rgba(255,255,255,0.6) 20px)' },
    { name: t('advisors.expert6.name'), title: t('advisors.advisor2'), desc: t('advisors.expert6.desc'), img: '/专家5.png', heightClass: 'h-[90%]', mtClass: '-mt-8', pattern: 'repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(255,255,255,0.6) 10px, rgba(255,255,255,0.6) 20px)' },
  ];

  const handleAdvisorPrev = () => {
    setAdvisorScrollIndex((prev) => Math.max(0, prev - 1));
  };

  const handleAdvisorNext = () => {
    // Show 4 cards at a time, so max index is total length - 4
    setAdvisorScrollIndex((prev) => Math.min(ADVISORS_DATA.length - 4, prev + 1));
  };
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setIsPointerNearTop(event.clientY <= 72);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const sections = ['hero', 'announcement', 'highlights', 'tracks', 'timeline', 'news', 'advisors', 'awards', 'organization'];
      const scrollPosition = currentScrollY + window.innerHeight / 3;
      setShowTopIsland(currentScrollY < 80 || isPointerNearTop);
      setShowScrollSpyMenu(currentScrollY > 180);
      setShowAnnouncementSection(currentScrollY > 120);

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

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isPointerNearTop]);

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
    { id: 'home', label: t('nav.index') },
    { id: 'news-page', label: t('nav.news') },
    { id: 'results-page', label: t('nav.results') },
    { id: 'guide-page', label: t('nav.guide') },
  ];

  const homeNavItems = [
    { id: 'hero', label: t('nav.index') },
    { id: 'announcement', label: '大赛公告' },
    { id: 'news', label: t('nav.news') },
    { id: 'highlights', label: t('nav.highlights') },
    { id: 'tracks', label: t('nav.tracks') },
    { id: 'timeline', label: t('nav.timeline') },
    { id: 'advisors', label: t('nav.advisors') },
    { id: 'awards', label: t('nav.awards') },
    { id: 'organization', label: t('nav.organization') },
  ];



  const TRACKS_DATA = getTracksData(t);
  const activeNewsItems = (t(`news.news_data.${activeNewsCategory}`, { returnObjects: true }) as any[]) || [];
  const ANNOUNCEMENT_RAW_TEXT = `
一、赛事介绍
为深入贯彻落实党和国家关于全面实施“人工智能＋”行动的决策部署，充分释放医保数据要素赋能作用，提升人工智能在医学影像领域创新应用能力，进一步增进民生福祉，让数字医疗创新成果更好惠及群众健康，国家医疗保障局与广西壮族自治区人民政府联合举办主题为“慧眼识图 影领未来”的全国医保影像AI识图大赛。
二、组织机构
主办单位：国家医疗保障局、广西壮族自治区人民政府。
承办单位：国家医疗保障局大数据中心，中国—东盟国家人工智能应用合作中心，广西壮族自治区医疗保障局、广西壮族自治区科技厅、广西壮族自治区卫生健康委员会、广西壮族自治区大数据发展局。
三、参赛主体
（一）大赛安排
赛程分为初赛和决赛。
（二）参赛对象
本次大赛以团队为主体申请参赛。团队成员须来自国内外注册登记的企业、医疗卫生机构、高等院校、科研院所以及其他事业单位等。
（三）参赛条件
参赛以团队形式进行，每支参赛团队应明确一名团队负责人，负责团队报名、赛事联络和成果提交等相关事项。每个参赛团队成员（含团队负责人）不少于2人，不多于5人，同一团队成员可来自于不同机构，同一人只能参加一个团队，同一机构可派出多人组建多个团队，同一团队仅可选择一个赛道参赛。
团队成员所属机构如被“信用中国”网站（www.creditchina.gov.cn）列为失信惩戒对象，或被中国政府采购网（www.ccgp.gov.cn）列入政府采购严重违法失信名单，该团队不得报名参加大赛。
四、赛道设置
大赛共设置8个赛道，均基于真实世界临床诊断路径设计，由主办方统一提供训练数据集及独立测试集：
赛道一：基于CT的肺癌检测
赛道二：基于胸部X光的多种疾病智能检测
赛道三：基于CTA的颅内动脉瘤精准检测
赛道四：基于CT的肾癌智能检测
赛道五：基于MRI的脑胶质瘤识别检测
赛道六：基于乳腺钼靶的乳腺癌智能检测
赛道七：基于MRI的前列腺病变智能检测
赛道八：基于超声的甲状腺癌智能检测
五、报名方式
大赛采用网络报名方式。参赛团队请于2026年6月30日前，通过大赛官方网站报名，填报提交团队信息，上传参赛承诺书、知识产权与合规声明、参赛技术意向书及相关证明材料扫描件。大赛相关信息详见大赛官方网站（https://ybystds.ybj.gxzf.gov.cn/）。
主办方在收到报名信息后5个工作日内通过大赛官网站内信、手机短信和电子邮箱反馈审核结果。如通过审核，参赛团队即可参加初赛；如未通过审核，参赛团队可登录用户页面查看反馈信息，在大赛报名截止时间前进行修改后重新提交。
请参赛团队务必注意：修改报名信息请于2026年6月30日前完成，逾期主办方将不再接受修改。
六、赛程赛制
（一）初赛
1.时间：2026年8月1日至9月30日；
2.比赛地点：线上；
3.参赛对象：各赛道所有通过报名审核的团队；
4.材料提交：各参赛团队将封装参赛模型的镜像提交到大赛平台进行模型训练及推理测试，并提交与模型相关的技术报告等参赛材料；
5.评审和公示：初赛评审采取线上模型推理测试自动化评分结合专家评审的形式。其中自动化评分主要考核参赛模型的推理性能及效率，专家评审主要评估算法思路的创新性、模型质量、技术方案的合理性及独特性，并着重关注模型设计是否考虑医保应用场景中的数据异质性、真实世界复杂性及后续落地可扩展性。各参赛团队报名成功后可从大赛官网下载初赛评分细则。主办方根据初赛综合成绩，确定晋级团队名单并予以公示。
（二）决赛
1.时间：2026年10月中旬；
2.比赛地点：广西南宁；
3.参赛对象：各赛道初赛综合成绩排名前五的团队；
4.材料提交：决赛演示文稿、系统部署方案、临床与工程验证资料（如有）等材料；
5.评审和公示：决赛评审采取线下集中答辩与专家综合打分的形式逐一对各赛道的参赛团队开展评审（主要评审模型性能效率、创新与鲁棒性、临床价值与可解释性以及工程化与推广潜力），主办方将在规定时间内对决赛获奖团队进行公示。
七、奖项设置
大赛设置若干奖项，对初赛、决赛各阶段表现优异的参赛团队予以表彰奖励，初赛阶段针对每个赛道设置一等奖、二等奖、三等奖及若干单项奖，决赛阶段针对每个赛道设置冠亚季军奖。主办方将为每个获奖团队颁发获奖证书，提供成果展示、合作对接及转化孵化等配套支持。
八、大赛数据
本次大赛所用数据均由主办方统一提供，覆盖多类临床典型病例，所有数据均完成标准化脱敏与隐私保护处理，严格遵守《中华人民共和国个人信息保护法》《中华人民共和国数据安全法》等相关法律法规，全程在安全可控的专属环境中使用。同时，数据集经专业医疗专家团队审核标注，有效支撑医学影像AI模型的训练、测试与能力验证。
主办方将在指定时间于大赛官网发布数据相关目录，参赛团队仅可在大赛专属环境中使用数据开展模型训练及推理，不得进行截图、拍照、录像等任何形式的传播操作。
九、大赛激励
1.成果转化
优秀获奖项目优先在广西区内三级定点医疗机构推广；优先纳入后续开发的应用场景对接名单，推动在真实场景中验证应用。
2.政策对接
优秀获奖项目可享受场地、资金、人才等政策支持。
3.生态培育
优秀获奖团队将获邀参加医学影像产业对接会，深化与广西医疗机构合作。
十、其他事项
（一）知识产权
1.主办方对在本次竞赛中所提供的所有数据、信息、软件、logo、商标等均享有合法权益。
2.除双方另有约定外，参赛团队在比赛过程中独立开发的成果（包括但不限于模型、算法、代码、技术报告、演示文稿、Docker镜像等），其完整知识产权（含著作权、专利申请权等）归团队单独所有。
3.参赛团队应保证参赛行为和参赛过程不得侵犯或非法使用第三方的知识产权等，如发生第三方向主办方提出索赔、诉讼等事项，参赛团队应独立负责解决、承担主办方由此产生的全部损失并消除因此造成的不利影响。
（二）参赛费用
大赛报名、评审、宣传报道等不收取任何费用。参赛团队需自行承担参赛过程中产生的交通、食宿、视频制作、场景搭建、展品制作等费用。
（三）参赛语言
大赛官方语言为中文，参赛团队亦可选择全程使用英文参赛，参赛期间语言一经选定不得变更。
（四）赛事信息查阅
参赛团队可在大赛官方网站查阅参赛手册、评分标准及赛事相关安排。
（五）问题咨询
大赛咨询邮箱：contact@ybystds.com
大赛联系电话：1.（报名咨询） 2.（报名咨询） 3.（赛道专业技术咨询）
工作日：8:00-12:00，15:00-18:00
此外，参赛团队可登录用户页面，使用站内信向主办方咨询。
为保证赛事质量，主办方保留进一步调整大赛规程以及奖项设置的权利。有关大赛事宜的最终解释权归大赛主办方所有。
全国医保影像AI识图大赛组委会
`.trim();

  const ANNOUNCEMENT_LINES = ANNOUNCEMENT_RAW_TEXT
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  const renderAnnouncementBody = (isModal = false) => (
    <div className={isModal ? 'space-y-4' : 'space-y-3.5'}>
      {ANNOUNCEMENT_LINES.map((line, idx) => {
        const isMainHeading = /^[一二三四五六七八九十]、/.test(line);
        const isSubHeading = /^（[一二三四五六七八九十]）/.test(line);
        const isNumberLine = /^[0-9]+\./.test(line);
        const isSignoff = line === '全国医保影像AI识图大赛组委会';

        if (isMainHeading) {
          return (
            <h3 key={`line-${idx}`} className={`${isModal ? 'text-2xl pt-2' : 'text-xl pt-1'} font-harmony-black text-slate-900`}>
              {line}
            </h3>
          );
        }

        if (isSubHeading) {
          return (
            <h4 key={`line-${idx}`} className={`${isModal ? 'text-[19px]' : 'text-[17px]'} font-semibold text-slate-800 pt-1`}>
              {line}
            </h4>
          );
        }

        if (isSignoff) {
          return (
            <p key={`line-${idx}`} className={`${isModal ? 'text-xl' : 'text-lg'} font-harmony-black text-slate-800 text-right pt-4`}>
              {line}
            </p>
          );
        }

        return (
          <p
            key={`line-${idx}`}
            className={`${isModal ? 'text-[17px]' : 'text-base'} text-slate-700 leading-relaxed ${isNumberLine ? 'pl-4' : ''}`}
          >
            {line}
          </p>
        );
      })}
    </div>
  );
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
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handlePageChange = (pageId: string) => {
    const pages = ['home', 'news-page', 'results-page', 'guide-page'];
    const currentIndex = pages.indexOf(currentPage);
    const nextIndex = pages.indexOf(pageId);
    setDirection(nextIndex > currentIndex ? 1 : -1);
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const checkAnnouncementOverflow = () => {
      const previewElement = announcementPreviewRef.current;
      if (!previewElement) return;
      setIsAnnouncementOverflow(previewElement.scrollHeight > previewElement.clientHeight + 8);
    };

    const timer = window.setTimeout(checkAnnouncementOverflow, 80);
    checkAnnouncementOverflow();
    window.addEventListener('resize', checkAnnouncementOverflow);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', checkAnnouncementOverflow);
    };
  }, [currentPage, i18n.language]);

  useEffect(() => {
    if (!showAnnouncementModal) return;

    const handleEscClose = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowAnnouncementModal(false);
      }
    };

    window.addEventListener('keydown', handleEscClose);
    return () => window.removeEventListener('keydown', handleEscClose);
  }, [showAnnouncementModal]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-[#3599CC] selection:text-white relative">
      {/* Global Glassmorphism Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#3599CC]/20 blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#43A6D8]/20 blur-[120px]"></div>
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-sky-300/20 blur-[80px]"></div>
      </div>

      <div className="relative z-10">
        {/* Navbar - Dynamic Island Glassmorphism */}
        <nav className={`fixed top-0 w-full z-50 border-b border-white/10 bg-[#3599CC]/80 backdrop-blur-xl shadow-lg shadow-blue-900/20 transition-all duration-300 ${showTopIsland ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
          <div className="max-w-[1600px] mx-auto px-8 h-30 flex items-center justify-between">
            <div className="flex items-center gap-16">

              {/* Logo 区域：完全保留你的图片、自适应字体大小和多语言逻辑 */}
              <div className="flex items-center gap-3 cursor-pointer" onClick={() => handlePageChange('home')}>
                <img
                  src="/logo.png"
                  alt={t('nav.home')}
                  className="h-30 w-auto"
                />
                <span className={`font-bold text-white tracking-wider transition-all duration-300 ${i18n.language === 'en'
                  ? 'text-xs md:text-sm lg:text-base max-w-[300px] md:max-w-[450px]'
                  : 'text-lg md:text-3xl'
                  }`}>
                  {t('nav.home')}
                </span>
              </div>

              {/* 导航菜单：保留你的 text-xl 字体大小，并应用目标代码的纯白/半透明颜色及下划线动画 */}
              <div className="hidden lg:flex space-x-12 text-xl font-medium tracking-wide">
                {mainNavItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handlePageChange(item.id)}
                    className={`relative py-2 transition-all duration-300 hover:text-white ${currentPage === item.id ? 'text-white font-bold' : 'text-white/80'}`}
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

            <div className="flex items-center space-x-8 text-white">
              <button
                onClick={() => setShowAuthModal(true)}
                className="hidden xl:flex items-center gap-2 px-6 py-2.5 bg-blue-600/20 hover:bg-blue-600/40 backdrop-blur-md border border-white/20 rounded-full font-bold transition-all duration-300 active:scale-95 text-lg"
              >
                <User size={20} className="text-blue-300" />
                <span>{t('nav.login')}</span>
              </button>

              <Search className="w-8 h-8 cursor-pointer hover:text-blue-300 transition" />

              {/* 语言选择下拉菜单 */}
              <div className="relative" ref={langMenuRef}>
                <div
                  className="flex items-center gap-1 cursor-pointer hover:text-blue-300 transition"
                  onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                >
                  <Globe className="w-7 h-7" />
                  <span className="text-xl font-bold font-mono min-w-[28px]">
                    {i18n.language === 'zh' ? 'ZH' : i18n.language === 'en' ? 'EN' : 'VI'}
                  </span>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isLangMenuOpen ? 'rotate-180' : ''}`} />
                </div>

                <AnimatePresence>
                  {isLangMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 15, scale: 0.95 }}
                      style={{ originY: 0 }}
                      className="absolute right-0 mt-6 w-40 overflow-hidden bg-blue-400/30 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-[0_20px_40px_rgba(30,64,175,0.4)] z-[100]"
                    >
                      <div className="p-1.5 space-y-1">
                        <button
                          onClick={() => {
                            i18n.changeLanguage('zh');
                            setIsLangMenuOpen(false);
                          }}
                          className={`w-full px-5 py-3 text-left text-sm font-bold flex items-center justify-between rounded-xl transition-all duration-300 ${i18n.language === 'zh'
                            ? 'bg-blue-600/40 text-white shadow-inner'
                            : 'text-white/80 hover:bg-white/10 hover:text-white'}`}
                        >
                          简体中文
                          {i18n.language === 'zh' && <div className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,1)]"></div>}
                        </button>
                        <button
                          onClick={() => {
                            i18n.changeLanguage('en');
                            setIsLangMenuOpen(false);
                          }}
                          className={`w-full px-5 py-3 text-left text-sm font-bold flex items-center justify-between rounded-xl transition-all duration-300 ${i18n.language === 'en'
                            ? 'bg-blue-600/40 text-white shadow-inner'
                            : 'text-white/80 hover:bg-white/10 hover:text-white'}`}
                        >
                          English
                          {i18n.language === 'en' && <div className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,1)]"></div>}
                        </button>
                        <button
                          onClick={() => {
                            i18n.changeLanguage('vi');
                            setIsLangMenuOpen(false);
                          }}
                          className={`w-full px-5 py-3 text-left text-sm font-bold flex items-center justify-between rounded-xl transition-all duration-300 ${i18n.language === 'vi'
                            ? 'bg-blue-600/40 text-white shadow-inner'
                            : 'text-white/80 hover:bg-white/10 hover:text-white'}`}
                        >
                          Tiếng Việt
                          {i18n.language === 'vi' && <div className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,1)]"></div>}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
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
              <div
                className={`fixed right-4 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-6 bg-white/60 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-2xl transition-all duration-500 ${showScrollSpyMenu ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
                  }`}
              >
                {homeNavItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="flex items-center gap-4 cursor-pointer group"
                  >
                    <div className="relative flex items-center justify-center w-2">
                      {activeSection === item.id ? (
                        <div className="absolute w-1 h-6 bg-[#3599CC] rounded-full shadow-[0_0_8px_rgba(53,153,204,0.8)]"></div>
                      ) : (
                        <div className="absolute w-1.5 h-1.5 bg-slate-400/60 rounded-full group-hover:bg-[#3599CC] transition-colors"></div>
                      )}
                    </div>
                    <span className={`text-[18px] font-medium transition-all duration-300 ${activeSection === item.id ? 'text-[#3599CC] font-bold drop-shadow-sm' : 'text-slate-600 group-hover:text-[#3599CC]'}`}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Hero */}
              <section id="hero" className="relative h-screen flex items-center overflow-hidden">
                {/* 1. 鑳屾櫙瑙嗛 (璇峰湪姝ゅ鏇挎崲涓烘偍鑷繁鐨勮棰?URL) */}
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                >
                  <source src="/home6.mp4" type="video/mp4" />
                </video>
                {/* <img
                  src="/home.png"
                  alt="Home"
                  className="absolute inset-0 w-full h-full object-cover"
                /> */}
                {/* 鍩虹鏆楄壊閬僵锛屼繚璇佹枃瀛楀彲璇绘€?*/}
                <div className="absolute inset-0 bg-blue-950/20"></div>

                {/* 2. 鍗婇€忔槑鐧借壊灞?+ 妯＄硦婊ら暅 (鍏ㄥ睆瑕嗙洊) */}
                <div className="absolute inset-0 bg-white/10 backdrop-blur-[5px]"></div>

                {/* 3. 鍐呴槾褰卞眰 */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    boxShadow: 'inset 0 0 120px rgba(0, 0, 0, 0.2)'
                  }}
                ></div>

                {/* Bottom blend: melt video into the page background */}
                <div className="absolute inset-x-0 bottom-0 h-52 pointer-events-none bg-gradient-to-b from-transparent via-slate-50/40 to-slate-50"></div>

                <div className="relative z-10 max-w-[1600px] mx-auto px-16 w-full pt-44 flex flex-col items-center text-center">
                  <h1 className={`text-white text-5xl mb-0 leading-[1.1] tracking-tight drop-shadow-lg font-douyu ${i18n.language === 'en' ? 'md:text-[68px]' : 'md:text-[88px]'
                    }`}>
                    {t('nav.home')}
                  </h1>

                  <div className="mb-30">
                    {i18n.language !== 'en' && (
                      <p className="text-2xl md:text-3xl text-white mb-3 tracking-widest uppercase drop-shadow-md font-harmony-black">
                        {t('hero.subtitle')}
                      </p>
                    )}

                    {/* 涓嬪垝绾?*/}
                    <div className="w-305 h-0.5 bg-white/40 rounded-full"></div>
                  </div>
                  <div className="mb-4">
                    <TrueFocus
                      sentence={`${t('hero.title1')} ${t('hero.title2')}`}
                      manualMode={false}
                      blurAmount={3}
                      borderColor="#3599CC"
                      glowColor="rgba(53, 153, 204, 0.6)"
                      animationDuration={0.8}
                      pauseBetweenAnimations={1}
                      fontFamily="'HarmonyOS Sans SC Black', 'HarmonyOS Sans SC', sans-serif"
                    />
                  </div>
                  <p className="text-white/90 text-lg md:text-2xl tracking-[0.2em] mb-2 font-harmony-black">
                    {t('hero.location')}
                  </p>
                  <p className="text-white/90 text-lg md:text-2xl tracking-[0.2em] mb-5 font-harmony-black">
                    {t('hero.competitionTime')}
                  </p>
                  <p className="text-xl text-white/90 mb-12 max-w-2xl drop-shadow-md font-medium">
                    {t('hero.description')}
                  </p>
                  <div className="flex space-x-4 text-white">
                    <button
                      onClick={() => setShowAuthModal(true)}
                      className="px-16 py-4 text-white text-2xl md:text-[28px] font-douyu tracking-[0.2em] rounded-full shadow-lg bg-[#3599CC] hover:bg-[#43A6D8] hover:shadow-[#3599CC]/50 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer relative overflow-hidden group brightness-115"
                    >
                      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300"></div>

                      <span className="relative z-10">{t('nav.registerNow')}</span>
                    </button>
                  </div>
                </div>
              </section>

              {/* Announcements (Split) */}
              <section id="announcement" className={`max-w-[1600px] mx-auto -mt-32 relative z-20 px-8 scroll-mt-24 transition-all duration-700 ${showAnnouncementSection ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
                <div className="absolute -top-8 -left-8 w-52 h-52 rounded-full bg-[#3599CC]/18 blur-3xl pointer-events-none"></div>
                <div className="absolute -bottom-10 -right-10 w-56 h-56 rounded-full bg-cyan-300/20 blur-3xl pointer-events-none"></div>

                <div className="relative flex flex-col md:flex-row rounded-3xl overflow-hidden border border-white/45 bg-white/18 backdrop-blur-2xl shadow-[0_22px_60px_rgba(15,23,42,0.22),inset_0_1px_0_rgba(255,255,255,0.45)]">
                  <div className="w-full md:w-[34%] relative p-8 md:p-10 flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#3599CC]/28 via-[#3599CC]/14 to-white/10 border-r border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
                    <div className="relative z-10">
                      <h2 className="font-harmony-black text-4xl md:text-5xl text-slate-900 mb-4">大赛公告</h2>
                      <div className="w-14 h-1.5 bg-[#3599CC] mb-5 rounded-full"></div>
                      <p className="text-slate-700/95 leading-relaxed font-medium text-base md:text-lg">
                        了解大赛的参赛要求、核心原则与合规标准，开启您的大赛之旅。
                      </p>
                    </div>
                  </div>

                  <div className="w-full md:w-[66%] p-6 md:p-8 bg-white/20 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
                    <div className="relative">
                      <div ref={announcementPreviewRef} className="max-h-[320px] overflow-hidden pr-1 md:pr-3">
                        {renderAnnouncementBody()}
                      </div>
                      <div className="pointer-events-none absolute left-0 right-0 bottom-0 h-16 bg-gradient-to-t from-slate-50/95 to-transparent"></div>
                    </div>

                    <div className="mt-5 flex justify-center md:justify-end">
                      <button
                        type="button"
                        onClick={() => setShowAnnouncementModal(true)}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3599CC] text-white text-base md:text-lg font-medium shadow-[0_10px_24px_rgba(53,153,204,0.32)] hover:bg-[#43A6D8] transition"
                      >
                        查看更多
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              <AnimatePresence>
                {showAnnouncementModal && (
                  <motion.div
                    className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <button
                      type="button"
                      aria-label="关闭大赛公告弹窗"
                      className="absolute inset-0 bg-slate-900/45 backdrop-blur-sm"
                      onClick={() => setShowAnnouncementModal(false)}
                    />

                    <motion.div
                      initial={{ y: 26, scale: 0.98, opacity: 0 }}
                      animate={{ y: 0, scale: 1, opacity: 1 }}
                      exit={{ y: 18, scale: 0.98, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="relative w-full max-w-5xl max-h-[88vh] rounded-3xl border border-white/60 bg-white/80 backdrop-blur-2xl shadow-[0_30px_80px_rgba(15,23,42,0.35)] overflow-hidden"
                    >
                      <div className="flex items-center justify-between px-8 py-6 border-b border-slate-200/70">
                        <h3 className="font-harmony-black text-3xl text-slate-900">大赛公告</h3>
                        <button
                          type="button"
                          onClick={() => setShowAnnouncementModal(false)}
                          className="px-4 py-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition"
                        >
                          关闭
                        </button>
                      </div>

                      <div className="px-8 py-8 md:px-10 md:py-10 overflow-y-auto max-h-[calc(88vh-96px)]">
                        {renderAnnouncementBody(true)}
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* News */}
              <section id="news" className="max-w-[1600px] mx-auto py-24 px-8 relative z-20 scroll-mt-24">
                {/* Center Title */}
                <div className="mb-16 text-center relative">
                  <div className="flex justify-center items-center gap-4 mb-4">
                    <TitleDecoration className="hidden md:block" />
                    <h2 className="font-harmony-black text-4xl font-bold text-slate-900">{t('news.title')}</h2>
                    <TitleDecoration flip className="hidden md:block" />
                  </div>
                  <div className="flex items-center justify-center relative max-w-4xl mx-auto">
                    <div className="w-12 h-1.5 bg-[#3599CC] rounded-full"></div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                  {/* Left Column: Big Featured Slider (3/5 width roughly, using 7/12) */}
                  <div className="lg:col-span-7 relative group lg:h-[570px]">
                    <div className="relative h-full min-h-[400px] rounded-3xl overflow-hidden shadow-2xl border border-[#3599CC]/10">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${activeNewsCategory}-${featuredNewsIndex}`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.5 }}
                          className="absolute inset-0 cursor-pointer"
                          onClick={() => { setCurrentPage('news-page'); window.scrollTo(0, 0); }}
                        >
                          <img
                            src={activeNewsItems[featuredNewsIndex]?.img || '/news1.png'}
                            alt={activeNewsItems[featuredNewsIndex]?.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                          <div className="absolute bottom-0 left-0 right-0 p-10 flex flex-col md:flex-row justify-between items-end gap-6">
                            <h3 className="text-white text-2xl md:text-3xl font-bold max-w-2xl leading-tight drop-shadow-lg">
                              {activeNewsItems[featuredNewsIndex]?.title}
                            </h3>
                            <div className="flex gap-2.5 pb-2">
                              {activeNewsItems.slice(0, 4).map((_, idx) => (
                                <button
                                  key={idx}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setFeaturedNewsIndex(idx);
                                  }}
                                  className={`h-2 rounded-full transition-all duration-300 ${featuredNewsIndex === idx ? 'w-8 bg-[#3599CC]' : 'w-2 bg-white/40 hover:bg-white/60'}`}
                                />
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Right Column: List and Tabs (2/5 width roughly, using 5/12) */}
                  <div className="lg:col-span-5 flex flex-col h-full">
                    {/* Horizontal Tabs & More Button */}
                    <div className="flex items-end justify-between mb-8 border-b border-slate-100 pb-0 relative">
                      <div className="flex gap-10">
                        {[
                          { id: 'news', label: t('news.categories.news') },
                          { id: 'policy', label: t('news.categories.policy') },
                          { id: 'interpretation', label: t('news.categories.interpretation') }
                        ].map((cat) => (
                          <button
                            key={cat.id}
                            onClick={() => {
                              setActiveNewsCategory(cat.id);
                              setFeaturedNewsIndex(0);
                            }}
                            className={`pb-4 text-lg font-bold transition-all duration-300 relative ${activeNewsCategory === cat.id ? 'text-[#3599CC]' : 'text-slate-400 hover:text-slate-600'}`}
                          >
                            {cat.label}
                            {activeNewsCategory === cat.id && (
                              <motion.div
                                layoutId="newsTabUnderline"
                                className="absolute bottom-0 left-0 right-0 h-1 bg-[#3599CC] rounded-full"
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                              />
                            )}
                          </button>
                        ))}
                      </div>

                      <button
                        onClick={() => { setCurrentPage('news-page'); window.scrollTo(0, 0); }}
                        className="pb-4 flex items-center gap-1 text-slate-500 hover:text-[#3599CC] transition-colors group text-sm md:text-base font-medium"
                      >
                        更多 <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>

                    {/* List */}
                    <div className="flex flex-col flex-grow">
                      {activeNewsItems.length > 0 ? (
                        <div className="flex flex-col divide-y divide-slate-100">
                          {activeNewsItems.slice(0, 4).map((item, idx) => (
                            <div
                              key={idx}
                              className="py-3 first:pt-0 group cursor-pointer hover:bg-slate-50/50 transition-colors px-2 -mx-2 rounded-xl"
                              onClick={() => setFeaturedNewsIndex(idx)}
                            >
                              <div className="flex gap-5">
                                <div className="w-28 h-20 md:w-36 md:h-24 shrink-0 rounded-2xl overflow-hidden shadow-sm border border-slate-100">
                                  <img
                                    src={item.img}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    alt={item.title}
                                  />
                                </div>
                                <div className="flex flex-col justify-between py-1 flex-grow">
                                  <h4 className="text-slate-900 font-bold line-clamp-2 text-base md:text-[17px] group-hover:text-[#3599CC] transition-colors leading-snug mb-2">
                                    {item.title}
                                  </h4>
                                  <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-400 flex items-center gap-1.5 font-medium">
                                      <Calendar className="w-3.5 h-3.5" />
                                      {item.date?.replace('.', '-')}-{item.day}
                                    </span>
                                    <span className="text-[#3599CC] opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0 font-bold flex items-center gap-1">
                                      查看详情 <ChevronRight className="w-4 h-4" />
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="flex-grow flex flex-col items-center justify-center text-slate-300 border-2 border-dashed border-slate-100 rounded-3xl p-10 mt-4">
                          <AlertCircle className="w-12 h-12 mb-4 opacity-50" />
                          <p className="text-lg font-medium tracking-widest">{t('news.noContent')}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              {/* Highlights */}
              <section id="highlights" className="max-w-[1600px] mx-auto py-24 px-8 relative z-20 scroll-mt-24">
                <div className="mb-16 text-center relative">
                  <div className="flex justify-center items-center gap-4 mb-4">
                    <TitleDecoration className="hidden md:block" />
                    <h2 className="font-harmony-black text-4xl font-bold text-slate-900">{t('highlights.title')}</h2>
                    <TitleDecoration flip className="hidden md:block" />
                  </div>
                  <p className="text-[#3599CC] font-medium tracking-widest uppercase text-sm">{t('highlights.subtitle')}</p>
                  <div className="w-12 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 mt-6 rounded-full mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Card 1 */}
                  <div className="group relative h-[300px] rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                    {/* Background Image Placeholder */}
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                      style={{ backgroundImage: 'url(/highlight1.png)' }}
                    ></div>
                    {/* Glassmorphism Overlay */}
                    <div className="absolute inset-0 bg-slate-900/00 backdrop-blur-[0px] group-hover:bg-slate-900/50 transition-colors duration-500"></div>

                    {/* Content */}
                    <div className="absolute inset-0 p-10 flex flex-col justify-end z-10">
                      <h3 className="text-3xl font-bold text-white mb-2 drop-shadow-md transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{t('highlights.card1Title')}</h3>
                      <div className="min-h-[60px] md:min-h-[72px]">
                        <p className="text-white/90 leading-relaxed font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">{t('highlights.card1Desc')}</p>
                      </div>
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
                    <div className="absolute inset-0 bg-slate-900/00 backdrop-blur-[0px] group-hover:bg-slate-900/50 transition-colors duration-500"></div>

                    {/* Content */}
                    <div className="absolute inset-0 p-10 flex flex-col justify-end z-10">
                      <h3 className="text-3xl font-bold text-white mb-2 drop-shadow-md transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{t('highlights.card2Title')}</h3>
                      <div className="min-h-[60px] md:min-h-[72px]">
                        <p className="text-white/90 leading-relaxed font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">{t('highlights.card2Desc')}</p>
                      </div>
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
                    <div className="absolute inset-0 bg-slate-900/00 backdrop-blur-[0px] group-hover:bg-slate-900/50 transition-colors duration-500"></div>

                    {/* Content */}
                    <div className="absolute inset-0 p-10 flex flex-col justify-end z-10">
                      <h3 className="text-3xl font-bold text-white mb-2 drop-shadow-md transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{t('highlights.card3Title')}</h3>
                      <div className="min-h-[60px] md:min-h-[72px]">
                        <p className="text-white/90 leading-relaxed font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">{t('highlights.card3Desc')}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Tracks */}
              <Tracks />

              {/* Execution Nodes (Scanning Slider) */}
              <section id="timeline" ref={timelineRef} className="relative h-[400vh] bg-slate-50/50 scroll-mt-24">
                <div className="sticky top-24 h-[calc(100vh-6rem)] flex flex-col items-center justify-center overflow-hidden">
                  {/* Title */}
                  <div className="absolute top-12 left-0 w-full text-center z-10">
                    <div className="flex justify-center items-center gap-4 mb-4">
                      <TitleDecoration className="hidden md:block" />
                      <h2 className="font-harmony-black text-4xl font-bold text-slate-900">{t('timeline.title')}</h2>
                      <TitleDecoration flip className="hidden md:block" />
                    </div>
                    <p className="text-[#3599CC] font-medium tracking-widest uppercase text-sm">{t('timeline.subtitle')}</p>
                    <div className="w-12 h-1.5 bg-[#3599CC] mt-6 rounded-full mx-auto"></div>
                  </div>

                  {/* Moving Track */}
                  <motion.div
                    style={{ x }}
                    className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center mt-20"
                  >
                    {/* Sine Wave SVG */}
                    <svg className="absolute top-1/2 -translate-y-1/2 left-[15vw] w-[2800px] h-[300px] overflow-visible pointer-events-none z-0" viewBox="0 0 2800 300" preserveAspectRatio="none">
                      <path
                        d="M 0 150 Q 250 50, 500 150 T 1000 150 T 1500 150 T 2000 150 T 2500 150 Q 2750 250, 2750 250"
                        fill="none"
                        stroke="url(#wave-gradient)"
                        strokeWidth="2"
                        strokeDasharray="8 8"
                      />
                      <path
                        d="M 0 150 Q 250 50, 500 150 T 1000 150 T 1500 150 T 2000 150 T 2500 150 Q 2750 250, 2750 250"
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
                          <stop offset="0%" stopColor="rgba(53, 153, 204, 0)" />
                          <stop offset="50%" stopColor="rgba(53, 153, 204, 1)" />
                          <stop offset="100%" stopColor="rgba(53, 153, 204, 0)" />
                        </linearGradient>
                      </defs>
                    </svg>

                    {/* Padding left */}
                    <div className="w-[15vw] shrink-0"></div>

                    {[
                      { date: '3月上旬', month: 3, title: '专家研讨会', location: '广西·南宁', desc: '组织专家分组研讨，完善大赛赛道评审规则与标准体系。' },
                      { date: '3月中下旬', month: 3, title: '新闻发布会', location: '广西·南宁', desc: '正式发布大赛主题、赛道设置、组织架构及报名入口。' },
                      { date: '7月31日', month: 7, title: '报名截止', location: '大赛官网', desc: '截止提交参赛报名信息，逾期系统将不再受理新团队注册。' },
                      { date: '8月1日-9月30日', month: 8, title: '初赛', location: '线上评测 + 线下评审', desc: '自动化评分与专家评审结合，各赛道优选前5名进入决赛。' },
                      { date: '10月中旬', month: 10, title: '决赛', location: '广西·南宁', desc: '线下集中答辩与演示，多维度综合评估临床价值与创新性。' },
                      { date: '决赛后7天', month: 11, title: '颁奖仪式', location: '广西·南宁', desc: '展示大赛成果，表彰先进团队，推动优秀技术转化应用。' }
                    ].map((node, i) => (
                      <TimelineNode key={i} node={node} index={i} activeIndex={activeTimelineIndex} />
                    ))}

                    {/* Padding right */}
                    <div className="w-[30vw] shrink-0"></div>
                  </motion.div>
                </div>
              </section>



              {/* Advisors Section */}
              <section id="advisors" className="w-full mt-20 scroll-mt-24">
                <div className="bg-blue-50/80 backdrop-blur-xl border-y border-blue-100 overflow-hidden shadow-sm relative w-full">
                  <div className="flex flex-col lg:flex-row h-auto lg:h-[500px] max-w-[1600px] mx-auto">
                    {/* Left Content */}
                    <div className="w-full lg:w-1/4 p-16 flex flex-col justify-center border-r border-blue-100 relative z-10">
                      <div className="flex items-center gap-6 mb-2 group">
                        <ZhuangBrocadeBookmark className="h-14 w-10 flex-shrink-0" />
                        <div>
                          <h2 className="font-harmony-black text-4xl font-bold text-slate-900 mb-1">{t('advisors.title')}</h2>
                          <p className="text-blue-600/80 font-medium tracking-widest uppercase text-sm">{t('advisors.subtitle')}</p>
                        </div>
                      </div>

                      <div className="mt-12 flex items-center justify-between text-blue-900 border-t border-blue-900/20 pt-6">
                        <span className="font-medium cursor-pointer hover:text-blue-600 transition">{t('advisors.learnMore')}</span>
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
                          <div
                            key={i}
                            className={`min-w-[calc(25%-1.125rem)] ${advisor.heightClass} ${advisor.mtClass} animate-advisor-float`}
                            style={{ animationDelay: `${i * 0.35}s` }}
                          >
                            <div className="relative h-full group cursor-pointer transform -skew-x-6 overflow-hidden border-2 border-white/60 hover:border-[#3599CC] transition-colors duration-300 bg-white/40 shadow-lg">

                              {/* Individual Slanted lines background pattern */}
                              <div className="absolute inset-0 opacity-50" style={{ backgroundImage: advisor.pattern }}></div>

                              <div className="absolute inset-0 bg-gradient-to-t from-[#3599CC]/90 via-transparent to-transparent z-10"></div>

                              {/* Inner content needs to be un-skewed */}
                              <div className="w-[130%] h-full transform skew-x-6 -ml-[15%] relative">
                                <img src={advisor.img} alt={advisor.name} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" referrerPolicy="no-referrer" />
                              </div>

                              {/* Slide-up Description Overlay */}
                              <div className="absolute bottom-0 left-0 w-[130%] h-1/2 bg-[#3599CC]/80 backdrop-blur-sm transform skew-x-6 -ml-[15%] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-20 flex items-center justify-center p-6">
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
                      <h2 className="font-harmony-black text-4xl font-bold text-slate-900 mb-4">{t('awards.title')}</h2>
                      <TitleDecoration flip className="hidden md:block" />
                    </div>
                    <p className="text-[#3599CC] font-medium tracking-widest uppercase text-sm">{t('awards.subtitle')}</p>
                    <div className="w-12 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 mt-6 rounded-full mx-auto"></div>
                  </div>

                  {/* Cards Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Card 1: 缁煎悎鎺掑悕濂?*/}
                    <div className="group relative bg-white/20 backdrop-blur-md border border-white/30 p-10 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                      <div className="flex flex-col items-center text-center mb-6">
                        <div className="inline-block border-b-2 border-[#3599CC] pb-2">
                          <h3 className="text-3xl font-bold text-slate-800">{t('awards.compRank')}</h3>
                          <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">{t('awards.compRankSub')}</p>
                        </div>
                      </div>
                      <p className="text-slate-600 text-[14px] mb-8 leading-relaxed text-center">{t('awards.compRankDesc')}</p>
                      <div className="space-y-4">
                        {/* 鍐犲啗 */}
                        <div className="bg-gradient-to-r from-amber-50 to-transparent p-4 rounded-xl border border-amber-100/50">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[20px] font-bold text-amber-700 flex items-center gap-2"><Crown className="w-4 h-4" /> {t('awards.champion')}</span>
                            <span className="text-[20px] font-bold text-amber-600">{t('awards.winnerCount')}</span>
                          </div>
                          <p className="text-xs text-amber-900/60">{t('awards.championNote')}</p>
                        </div>
                        {/* 浜氬啗 */}
                        <div className="bg-gradient-to-r from-slate-100 to-transparent p-4 rounded-xl border border-slate-200/50">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[20px] font-bold text-slate-700 flex items-center gap-2"><Medal className="w-4 h-4" /> {t('awards.runnerUp')}</span>
                            <span className="text-[20px] font-bold text-slate-600">{t('awards.winnerCount')}</span>
                          </div>
                          <p className="text-xs text-slate-500">{t('awards.runnerUpNote')}</p>
                        </div>
                        {/* 瀛ｅ啗 */}
                        <div className="bg-gradient-to-r from-orange-50 to-transparent p-4 rounded-xl border border-orange-200/50">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[20px] font-bold text-orange-800 flex items-center gap-2"><Medal className="w-4 h-4" /> {t('awards.secondRunnerUp')}</span>
                            <span className="text-[20px] font-bold text-orange-700">{t('awards.winnerCount')}</span>
                          </div>
                          <p className="text-xs text-orange-900/60">{t('awards.secondRunnerUpNote')}</p>
                        </div>
                      </div>
                    </div>

                    {/* Card 2: 鍗曢」濂?*/}
                    <div className="group relative bg-white/20 backdrop-blur-md border border-white/30 p-10 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                      <div className="flex flex-col items-center text-center mb-6">
                        <div className="inline-block border-b-2 border-[#3599CC] pb-2">
                          <h3 className="text-3xl font-bold text-slate-800">{t('awards.individualRank')}</h3>
                          <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">{t('awards.individualRankSub')}</p>
                        </div>
                      </div>
                      <p className="text-slate-600 text-sm mb-8 leading-relaxed text-center">{t('awards.individualRankDesc')}</p>
                      <div className="space-y-3">
                        {[
                          t('awards.techInnovation'),
                          t('awards.clinicalValue'),
                          t('awards.explainability'),
                          t('awards.localPotential'),
                          t('awards.aseanPotential')
                        ].map((award, idx) => (
                          <div key={idx} className="flex justify-between items-center p-3 bg-white/40 rounded-lg border border-white/60 hover:bg-white/80 transition-colors">
                            <span className="text-slate-700 font-medium text-[18px] flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                              {award}
                            </span>
                            <span className="text-[#3599CC] font-bold text-[18px]">{t('awards.singleWinnerCount')}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Card 3: 瀹氬悜浠峰€煎 */}
                    <div className="group relative bg-white/20 backdrop-blur-md border border-white/30 p-10 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                      <div className="flex flex-col items-center text-center mb-6">
                        <div className="inline-block border-b-2 border-[#3599CC] pb-2">
                          <h3 className="text-3xl font-bold text-slate-800">{t('awards.directionalRank')}</h3>
                          <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">{t('awards.directionalRankSub')}</p>
                        </div>
                      </div>
                      <p className="text-slate-600 text-sm mb-8 leading-relaxed text-center">{t('awards.directionalRankDesc')}</p>
                      <div className="space-y-4">
                        <div className="p-5 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 rounded-xl border border-indigo-100/50 relative overflow-hidden group-hover:border-indigo-200 transition-colors">
                          <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-400/10 rounded-full blur-xl -mr-4 -mt-4"></div>
                          <h4 className="text-[20px] font-bold text-indigo-900 mb-1">{t('awards.smartAudit')}</h4>
                          <p className="text-indigo-600 text-[20px] font-medium">{t('awards.potentialAward')}</p>
                        </div>
                        <div className="p-5 bg-gradient-to-br from-purple-50/50 to-pink-50/50 rounded-xl border border-purple-100/50 relative overflow-hidden group-hover:border-purple-200 transition-colors">
                          <div className="absolute top-0 right-0 w-16 h-16 bg-purple-400/10 rounded-full blur-xl -mr-4 -mt-4"></div>
                          <h4 className="text-[20px] font-bold text-purple-900 mb-1">{t('awards.localDiagnosis')}</h4>
                          <p className="text-purple-600 text-[20px] font-medium">{t('awards.demoAward')}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Footer Note */}
                  <div className="mt-12 bg-white/40 backdrop-blur-md border border-white/60 rounded-2xl p-6 text-center shadow-sm">
                    <p className="text-slate-700 text-[20px] font-medium">
                      <span className="text-blue-600 mr-2">✓</span>
                      {t('awards.footerNotePrefix')}
                      <span className="font-bold text-slate-900 mx-1">{t('awards.standardAwards')}</span>
                      {t('awards.footerNoteSuffix')}
                      <span className="text-blue-600 ml-2">✓</span>
                    </p>
                  </div>
                </div>
              </section>

              {/* Footer */}
              <footer id="organization" className="bg-[#3599CC]/10 backdrop-blur-1xl border-t border-[#3599CC]/20 text-slate-800 py-0 relative overflow-hidden">
                <img
                  src="/footer3.png"
                  alt="Footer Background"
                  /* 修改重点如下： */
                  className="absolute bottom-0 left-0 w-full h-[60%] object-cover object-bottom opacity-10 pointer-events-none z-0"
                  /* ---------------- */
                  referrerPolicy="no-referrer"
                />
                <div className="max-w-[1600px] mx-auto px-16 relative z-10">
                  <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-18">
                    {/* Left Column: Logo, Organization and Quick Links */}
                    <div className="flex flex-col md:w-[75%]">
                      {/* Logo and Title (Moved back to Left) */}
                      <div className="flex items-center gap-4 cursor-pointer mb-10 pt-10" onClick={() => scrollToSection('hero')}>
                        <img
                          src="/logo.png"
                          alt={t('nav.home')}
                          className="h-20 w-auto"
                          style={{ filter: 'brightness(0) saturate(100%) invert(53%) sepia(58%) saturate(605%) hue-rotate(157deg) brightness(91%) contrast(90%)' }}
                        />
                        <span className={`font-bold text-[#3599CC] tracking-wider leading-tight ${i18n.language === 'en' ? 'text-xl md:text-2xl' : 'text-3xl'
                          }`}>
                          {t('nav.home')}
                        </span>
                      </div>

                      <div className="flex flex-col md:flex-row gap-10">
                        <div className="flex flex-col md:flex-row gap-16">
                          <div>
                            <h4 className="text-[#3599CC] font-bold mb-6 text-3xl">{t('nav.organization')}</h4>
                            <div>
                              <span className="font-harmony-black text-[#3599CC] font-semibold block mb-2 text-[24px]">{t('footer.organizer')}</span>
                              <ul className="space-y-1 text-slate-700 text-[20px]">
                                <li>{t('footer.org1')}</li>
                                <li>{t('footer.org2')}</li>
                              </ul>
                            </div>
                          </div>
                          <div className="md:pt-14">
                            <span className="font-harmony-black text-[#3599CC] font-semibold block mb-2 text-[24px]">{t('footer.coOrganizer')}</span>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-1 text-slate-700 text-[20px]">
                              <li>{t('footer.org3')}</li>
                              <li>{t('footer.org4')}</li>
                              <li>{t('footer.org5')}</li>
                              <li>{t('footer.org6')}</li>
                              <li>{t('footer.org7')}</li>
                              <li className="leading-relaxed">{t('footer.org8')}</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="mt-8 text-slate-600 text-base md:text-lg border-t border-[#3599CC]/20 pt-6 w-full">
                        <p>Copyright © 2026 {t('nav.home')}. All rights reserved.</p>
                      </div>
                    </div>

                    {/* Right Column: QQ Groups, Email */}
                    <div className="md:w-[30%] flex flex-col items-start md:pt-[125px]">
                      {/* 提示：如果对齐不准，可以微调上面的 md:pt-[125px] 数值 */}

                      <div className="text-left w-full">
                        {/* 标题：字号 text-3xl 与左侧对齐 */}
                        <h4 className="text-[#3599CC] font-bold mb-6 text-3xl">
                          大赛官方咨询QQ群
                        </h4>

                        {/* QQ群列表：使用 grid-cols-2 分两列 */}
                        <div className="grid grid-cols-2 gap-x-4 gap-y-4 text-slate-700 text-base md:text-[20px] justify-items-start">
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
                            <div
                              key={group.id}
                              className="relative group cursor-pointer flex items-center gap-2 hover:text-[#3599CC] transition-colors whitespace-nowrap"
                            >
                              {/* 蓝色小圆点 */}
                              <span className="w-1.5 h-1.5 flex-shrink-0 rounded-full bg-[#3599CC]/30 group-hover:bg-[#3599CC]"></span>

                              {/* 赛道名称与号码：确保在一行 */}
                              <span className="inline-flex items-center gap-1">
                                {t('footer.track')} {group.id}: <span>{group.num}</span>
                              </span>

                              {/* QR Code Tooltip (悬浮显示的二维码) */}
                              <div className="absolute bottom-full left-0 mb-3 z-50 opacity-0 translate-y-2 scale-95 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-500 ease-out pointer-events-none group-hover:pointer-events-auto">
                                <div className="bg-white p-2 rounded-lg shadow-2xl border border-slate-200">
                                  <img
                                    src={group.img}
                                    alt={`QQ Group ${group.id} QR Code`}
                                    className="w-44 h-44 object-contain"
                                  />
                                  {/* <div className="text-center text-sm text-slate-700 mt-2 font-medium">
                                    {t('footer.scanToJoin')} {group.id}
                                  </div> */}
                                </div>
                                {/* 气泡下方的小三角 */}
                                <div className="absolute -bottom-2 left-4 w-4 h-4 bg-white border-b border-r border-slate-200 transform rotate-45"></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 底部邮箱区域：带分割线，高度与左侧 Copyright 对齐 */}
                      <div className="mt-8 text-slate-700 text-base md:text-[20px] border-t border-[#3599CC]/20 pt-6 w-full flex justify-start">
                        <p className="flex items-center gap-2 whitespace-nowrap">
                          <span className="w-6 h-6 flex items-center justify-center rounded-full bg-[#3599CC]/10 text-[#3599CC]">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                          </span>
                          <span className="font-medium">{t('footer.emailLabel')}</span>
                          <span className="text-slate-600">contact@ybystds.com</span>
                        </p>
                      </div>
                    </div>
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
              className="pt-42 pb-20 px-8 max-w-[1400px] mx-auto min-h-screen"
            >
              <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-slate-100 pb-12">
                <div>
                  <h1 className="text-5xl font-bold text-slate-900 mb-4">{t('news.title')}</h1>
                  <p className="text-[#3599CC] font-medium tracking-widest uppercase">{t('news.subtitle')}</p>
                </div>

                {/* Horizontal Category Tabs */}
                <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200 shadow-inner">
                  {[
                    { id: 'news', label: t('news.categories.news') },
                    { id: 'policy', label: t('news.categories.policy') },
                    { id: 'interpretation', label: t('news.categories.interpretation') }
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveNewsCategory(cat.id)}
                      className={`px-6 py-2.5 rounded-xl font-bold transition-all duration-300 relative
                        ${activeNewsCategory === cat.id
                          ? 'bg-white text-[#3599CC] shadow-md transform scale-105'
                          : 'text-slate-500 hover:text-slate-700'
                        }`}
                    >
                      {cat.label}
                      {activeNewsCategory === cat.id && (
                        <motion.div layoutId="activeDetailTab" className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#3599CC] rounded-full" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8">
                <AnimatePresence mode="popLayout">
                  {((t(`news.news_data.${activeNewsCategory}`, { returnObjects: true }) as any[]) || []).length > 0 ? (
                    (t(`news.news_data.${activeNewsCategory}`, { returnObjects: true }) as any[]).map((news, i) => (
                      <motion.div
                        key={`${activeNewsCategory}-${i}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 flex flex-col md:flex-row group cursor-pointer"
                      >
                        <div className="md:w-1/3 h-64 md:h-auto overflow-hidden">
                          <img src={news.img} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" referrerPolicy="no-referrer" />
                        </div>
                        <div className="md:w-2/3 p-10 flex flex-col justify-center">
                          <div className="flex items-center gap-2 mb-4">
                            <div className="text-[#3599CC] font-bold">{news.date}.{news.day}</div>
                            <span className="px-2 py-0.5 bg-[#3599CC]/10 text-[#3599CC] text-[10px] font-bold rounded-md border border-[#3599CC]/20 uppercase">
                              {news.category}
                            </span>
                          </div>
                          <h2 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-[#3599CC] transition">{news.title}</h2>
                          <p className="text-slate-600 leading-relaxed mb-6">
                            {news.desc || t('news.learnMore')}...
                          </p>
                          <div className="flex items-center text-[#3599CC] font-bold">
                            阅读全文 <ArrowRight className="ml-1.5 w-4 h-4" />
                          </div>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <div className="col-span-1 py-24 text-center">
                      <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-slate-400">{t('news.noContent')}</h3>
                    </div>
                  )}
                </AnimatePresence>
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
              className="pt-42 pb-20 px-8 max-w-[1400px] mx-auto min-h-screen"
            >
              <div className="mb-12">
                <h1 className="text-5xl font-bold text-slate-900 mb-4">赛果展示</h1>
                <p className="text-[#3599CC] font-medium tracking-widest uppercase">Competition Results</p>
                <div className="w-20 h-1.5 bg-[#3599CC] rounded-full mt-6"></div>
              </div>

              <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
                {/* Tabs */}
                <div className="flex border-b border-slate-100">
                  <button
                    onClick={() => setResultsTab('preliminary')}
                    className={`flex-1 py-8 text-2xl font-bold transition-all relative ${resultsTab === 'preliminary' ? 'text-[#3599CC]' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    初赛结果
                    {resultsTab === 'preliminary' && (
                      <motion.div layoutId="results-tab-bar" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-[#3599CC] rounded-full" />
                    )}
                  </button>
                  <button
                    onClick={() => setResultsTab('final')}
                    className={`flex-1 py-8 text-2xl font-bold transition-all relative ${resultsTab === 'final' ? 'text-[#3599CC]' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    决赛结果
                    {resultsTab === 'final' && (
                      <motion.div layoutId="results-tab-bar" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-[#3599CC] rounded-full" />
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
                          大赛组委会将对初赛评选出的参赛项目名单进行公示。初赛晋级名单如下：
                        </p>

                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-12 gap-y-16">
                          {TRACKS_DATA.map((track, idx) => (
                            <div key={track.id} className="space-y-6">
                              <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                                <span className="text-[#3599CC]">赛道{idx + 1}：</span>
                                {track.title}
                              </h3>
                              <div className="overflow-hidden rounded-xl border border-slate-100 shadow-sm">
                                <table className="w-full text-left border-collapse">
                                  <thead>
                                    <tr className="bg-[#3599CC]/8">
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
                        <div className="w-20 h-20 bg-[#3599CC]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                          <Trophy className="w-10 h-10 text-[#3599CC]" />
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
              className="pt-42 pb-20 px-8 max-w-[1400px] mx-auto min-h-screen"
            >
              <div className="mb-16">
                <h1 className="text-5xl font-bold text-slate-900 mb-4">报名指引</h1>
                <p className="text-[#3599CC] font-medium tracking-widest uppercase">Registration Guide</p>
                <div className="w-20 h-1.5 bg-[#3599CC] rounded-full mt-6"></div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                  <div className="bg-white rounded-3xl p-10 shadow-xl border border-slate-100">
                    <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center">
                      <FileText className="mr-3 text-[#3599CC]" /> 报名流程
                    </h2>
                    <div className="space-y-12">
                      {[
                        { step: '01', title: '在线注册', desc: '访问大赛官网，点击“参赛报名”按钮，使用手机号或邮箱完成账号注册。' },
                        { step: '02', title: '完善信息', desc: '登录后进入个人中心，填写参赛团队基本信息，包括团队名称、所属机构、联系方式等。' },
                        { step: '03', title: '选择赛道', desc: '在赛道列表中选择您感兴趣的一个赛道，点击“立即报名”。' },
                        { step: '04', title: '提交审核', desc: '确认信息无误后提交报名申请。组委会将在3个工作日内完成审核。' },
                      ].map((item, i) => (
                        <div key={i} className="flex gap-6">
                          <div className="text-4xl font-black text-[#3599CC]/25">{item.step}</div>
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
                      <CheckCircle2 className="mr-3 text-[#3599CC]" /> 参赛要求
                    </h2>
                    <div className="space-y-8">
                      <div>
                        <h3 className="text-lg font-bold text-[#3599CC] mb-3">（一）参赛对象</h3>
                        <p className="text-slate-700 leading-relaxed">
                          本次大赛以团队为主体申请参赛。团队成员可来自国内外注册登记的企业、医疗卫生机构、高等院校、科研院所以及其他事业单位等。鼓励跨机构、跨区域协同组队参赛。
                        </p>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#3599CC] mb-3">（二）参赛条件</h3>
                        <ul className="space-y-4">
                          <li className="flex items-start gap-3 text-slate-700">
                            <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#3599CC] shrink-0"></div>
                            <span><strong>原创性：</strong>参赛作品应自主开发，禁止抄袭，违反将取消参赛资格。</span>
                          </li>
                          <li className="flex items-start gap-3 text-slate-700">
                            <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#3599CC] shrink-0"></div>
                            <span><strong>实用性：</strong>具备医学影像AI相关研发能力，强化对目标场景现状及前景分析。</span>
                          </li>
                          <li className="flex items-start gap-3 text-slate-700">
                            <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#3599CC] shrink-0"></div>
                            <span><strong>合规性：</strong>严格遵守相关法律法规。数据仅限竞赛使用，成果禁止直接用于临床诊疗或医保支付决策。</span>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#3599CC] mb-3">（三）团队规则</h3>
                        <ul className="space-y-2 text-slate-700">
                          <li>每支团队成员不少于2人，原则上不多于5人。</li>
                          <li>需明确一名负责人，负责报名、联络及成果提交。</li>
                          <li>同一人只能参加一个团队，同一团队仅可参加一个赛道。</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="bg-[#3599CC] rounded-3xl p-10 text-white shadow-xl shadow-[0_16px_36px_rgba(53,153,204,0.35)]">
                    <h3 className="text-2xl font-bold mb-6">立即报名</h3>
                    <p className="text-white/85 mb-8 leading-relaxed">
                      准备好展示您的 AI 实力了吗？点击下方按钮开启参赛之旅。
                    </p>
                    <button
                      onClick={() => setShowAuthModal(true)}
                      className="w-full py-4 bg-white text-[#3599CC] rounded-xl font-bold hover:bg-slate-50 transition shadow-lg"
                    >
                      前往报名系统
                    </button>
                  </div>

                  <div className="bg-white rounded-3xl p-10 shadow-xl border border-slate-100">
                    <h3 className="text-xl font-bold text-slate-900 mb-6">常见问题</h3>
                    <div className="space-y-6">
                      {[
                        { q: '可以同时参加多个赛道吗？', a: '同一团队仅可选择一个赛道参赛。' },
                        { q: '报名截止日期是什么时候？', a: '报名截止日期为2026年6月30日。' },
                      ].map((faq, i) => (
                        <div key={i}>
                          <div className="font-bold text-slate-900 mb-2 flex items-center">
                            <AlertCircle className="w-4 h-4 mr-2 text-[#3599CC]" /> {faq.q}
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
        <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      </div>
    </div>
  );
}


