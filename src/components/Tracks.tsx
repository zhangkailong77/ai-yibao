import { motion } from 'motion/react';
import { Scan, Activity, Brain, Stethoscope, Dna, Eye, HeartPulse, Microscope } from 'lucide-react';

export default function Tracks() {
  const tracks = [
    {
      id: 1,
      name: '基于CT的肺癌检测',
      description: '以胸部CT影像为数据基础，围绕明确的肺部疾病案例，开展影像异常识别与分析。',
      icon: Scan,
      color: 'text-blue-500',
      bg: 'bg-blue-50',
    },
    {
      id: 2,
      name: '基于胸部X光的多种疾病智能检测',
      description: '以胸部X光影像为数据基础，围绕胸部多种常见疾病案例，开展多目标影像异常的检测与分类。',
      icon: Activity,
      color: 'text-indigo-500',
      bg: 'bg-indigo-50',
    },
    {
      id: 3,
      name: '基于CTA的颅内动脉瘤精准检测',
      description: '以头颈部CTA影像为数据基础，围绕明确的颅内血管疾病案例，开展影像异常识别、定位及分析。',
      icon: Brain,
      color: 'text-purple-500',
      bg: 'bg-purple-50',
    },
    {
      id: 4,
      name: '基于CT的肾癌智能检测',
      description: '以腹部CT影像为数据基础，围绕明确的肾脏相关疾病案例，开展疾病相关影像异常的检测与定性分析。',
      icon: Stethoscope,
      color: 'text-teal-500',
      bg: 'bg-teal-50',
    },
    {
      id: 5,
      name: '基于MRI的脑胶质瘤识别检测',
      description: '以脑部MRI影像为数据基础，围绕明确的脑部肿瘤案例，开展结构性影像异常的识别、分割与分析。',
      icon: Dna,
      color: 'text-cyan-500',
      bg: 'bg-cyan-50',
    },
    {
      id: 6,
      name: '基于乳腺钼靶的乳腺癌智能检测',
      description: '以乳腺钼靶影像为数据基础，围绕明确的乳腺相关疾病案例，开展影像异常识别与分类。',
      icon: Eye,
      color: 'text-pink-500',
      bg: 'bg-pink-50',
    },
    {
      id: 7,
      name: '基于MRI的前列腺病变智能检测',
      description: '以前列腺MRI影像为数据基础，围绕明确的前列腺相关疾病案例，开展病变区域影像异常的识别与分析。',
      icon: HeartPulse,
      color: 'text-rose-500',
      bg: 'bg-rose-50',
    },
    {
      id: 8,
      name: '基于超声的甲状腺癌智能检测',
      description: '以甲状腺超声影像为数据基础，围绕明确的甲状腺相关疾病案例，开展影像特征异常的识别与诊断分析。',
      icon: Microscope,
      color: 'text-emerald-500',
      bg: 'bg-emerald-50',
    },
  ];

  return (
    <section id="tracks" className="relative py-24 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl flex items-center justify-center gap-4"
          >
            <span className="h-1 w-8 bg-blue-600 rounded-full"></span>
            赛道设置
            <span className="h-1 w-8 bg-blue-600 rounded-full"></span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto"
          >
            本届大赛共设置8个赛道，均基于真实世界临床诊断路径设计，旨在推动人工智能技术在医学影像领域的创新与应用。
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tracks.map((track, index) => (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative flex flex-col p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`mb-4 inline-flex p-3 rounded-xl ${track.bg} ${track.color} transition-transform group-hover:scale-110`}>
                <track.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight">
                {track.name}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed flex-grow">
                {track.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
