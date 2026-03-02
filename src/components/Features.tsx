import { motion } from 'motion/react';
import { Shield, Zap, Target, Users } from 'lucide-react';

export default function Features() {
  const features = [
    {
      name: '原创性',
      description: '参赛作品应自主开发，禁止抄袭，违反取消参赛资格。',
      icon: Zap,
    },
    {
      name: '实用性',
      description: '具备医学影像人工智能相关的技术研发和模型训练能力，强化对目标市场现状及前景分析。',
      icon: Target,
    },
    {
      name: '合规性',
      description: '按规定使用竞赛数据和技术平台，符合个人信息、数据安全等法律法规要求。',
      icon: Shield,
    },
    {
      name: '团队要求',
      description: '每支参赛团队不少于2人，原则上不多于5人，同一人只能参加一个团队，同一参赛团队仅可参加一个赛道。',
      icon: Users,
    },
  ];

  return (
    <section id="guide" className="relative overflow-hidden bg-slate-50 py-24 sm:py-32">
      {/* Decorative background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100/50 via-slate-50 to-slate-50" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            参赛条件
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 text-lg leading-8 text-slate-600"
          >
            本次大赛以团队为主体申请参赛，鼓励国内与东盟国家在校学生联合组队参赛。
          </motion.p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col items-center text-center rounded-3xl bg-white p-8 shadow-lg shadow-slate-200/50 transition-all hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 border border-slate-100"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <feature.icon className="h-8 w-8" aria-hidden="true" />
                </div>
                <dt className="text-xl font-semibold leading-7 text-slate-900">
                  {feature.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
