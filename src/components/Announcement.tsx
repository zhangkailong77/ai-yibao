import { motion } from 'motion/react';
import { FileText, ArrowRight } from 'lucide-react';

export default function Announcement() {
  const announcements = [
    {
      id: 1,
      title: '关于举办全国医保影像AI识图大赛的通知',
      date: '2025-05-10',
      isNew: true,
    },
    {
      id: 2,
      title: '全国医保影像AI识图大赛报名操作指南',
      date: '2025-05-12',
      isNew: false,
    },
    {
      id: 3,
      title: '大赛评审规则及评分标准公示',
      date: '2025-05-15',
      isNew: false,
    },
  ];

  return (
    <section id="news" className="relative z-20 -mt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.7 }}
        className="rounded-3xl border border-white/40 bg-white/70 p-8 shadow-2xl shadow-blue-900/10 backdrop-blur-xl md:p-12"
      >
        <div className="flex flex-col items-center justify-center mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl flex items-center gap-4">
            <span className="h-1 w-8 bg-blue-600 rounded-full"></span>
            大赛意义
            <span className="h-1 w-8 bg-blue-600 rounded-full"></span>
          </h2>
          <p className="mt-2 text-sm font-medium tracking-widest text-slate-500 uppercase">Significance</p>
        </div>

        <div className="mb-10 text-center text-slate-600 max-w-4xl mx-auto leading-relaxed">
          为深入贯彻落实党中央、国务院关于发展新质生产力、推进“人工智能＋”行动的决策部署，充分发挥医保数据要素在医疗保障和医药健康产业中的赋能作用。本次大赛围绕医学影像这一关键数据，集中检验人工智能技术在医学影像分析领域的实际能力，推动人工智能技术在辅助诊疗、健康管理和医保服务等场景中的探索应用，促进技术创新与产业发展良性互动，培育面向医保应用场景的人工智能技术生态，助力数字中国、健康中国建设。
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {announcements.map((item, index) => (
            <motion.a
              href="#"
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white/50 p-6 transition-all hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-xl hover:shadow-blue-500/10"
            >
              <div className="absolute right-0 top-0 h-32 w-32 -translate-y-16 translate-x-16 rounded-full bg-blue-50 transition-transform group-hover:scale-150" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-100 text-blue-600">
                    <FileText size={20} />
                  </div>
                  {item.isNew && (
                    <span className="inline-flex items-center rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-600 border border-red-200">
                      NEW
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
              </div>
              
              <div className="relative z-10 mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-sm text-slate-500">{item.date}</span>
                <ArrowRight className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-600" />
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-transparent px-6 py-2.5 text-sm font-medium text-slate-700 transition-all hover:border-blue-600 hover:bg-blue-50 hover:text-blue-700">
            查看更多公告
          </button>
        </div>
      </motion.div>
    </section>
  );
}
