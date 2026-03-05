import { motion } from 'motion/react';
import { CheckCircle2, Circle } from 'lucide-react';

export default function Schedule() {
  const scheduleItems = [
    {
      date: '2025年8月',
      title: '大赛启动与报名',
      description: '发布大赛通知，开放线上报名系统，接受参赛团队提交报名材料。',
      status: 'upcoming', // past, current, upcoming
    },
    {
      date: '2025年9月',
      title: '初赛评审',
      description: '组织专家对参赛项目进行线上初评，选拔优秀项目进入复赛。',
      status: 'upcoming',
    },
    {
      date: '2025年10月',
      title: '复赛答辩',
      description: '入围团队进行线上/线下答辩，评委现场打分，确定决赛名单。',
      status: 'upcoming',
    },
    {
      date: '2025年11月',
      title: '总决赛及颁奖典礼',
      description: '在上海举行全国总决赛，现场路演展示，并举办颁奖典礼及高峰论坛。',
      status: 'upcoming',
    },
  ];

  return (
    <section id="schedule" className="relative py-24 sm:py-32 bg-white overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 opacity-20 blur-3xl mix-blend-multiply pointer-events-none">
        <div className="h-[400px] w-[400px] rounded-full bg-blue-300" />
      </div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 opacity-20 blur-3xl mix-blend-multiply pointer-events-none">
        <div className="h-[500px] w-[500px] rounded-full bg-cyan-200" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl flex items-center justify-center gap-4"
          >
            <span className="h-1 w-8 bg-blue-600 rounded-full"></span>
            赛程安排
            <span className="h-1 w-8 bg-blue-600 rounded-full"></span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-lg text-slate-600"
          >
            四个阶段，见证智慧医保创新力量的崛起
          </motion.p>
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="relative border-l-2 border-blue-100 ml-4 md:ml-1/2 md:border-l-0">
            {/* Center line for desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-blue-100 -translate-x-1/2"></div>

            {scheduleItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative mb-12 flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-[-9px] md:left-1/2 md:-translate-x-1/2 flex h-4 w-4 items-center justify-center rounded-full bg-white shadow-[0_0_0_4px_rgba(255,255,255,1)]">
                  {item.status === 'past' ? (
                    <CheckCircle2 className="h-5 w-5 text-blue-600 bg-white" />
                  ) : item.status === 'current' ? (
                    <div className="h-3 w-3 rounded-full bg-blue-600 animate-pulse" />
                  ) : (
                    <Circle className="h-4 w-4 text-blue-300 fill-white" />
                  )}
                </div>

                {/* Content Card */}
                <div className={`ml-8 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>
                  <div className="group relative rounded-2xl border border-slate-100 bg-white/60 p-6 shadow-lg shadow-slate-200/40 backdrop-blur-md transition-all hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-xl hover:shadow-blue-500/10">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-50/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                    <div className="relative z-10">
                      <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-600 mb-4">
                        {item.date}
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
