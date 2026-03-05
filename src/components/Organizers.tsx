import { motion } from 'motion/react';

export default function Organizers() {
  return (
    <section className="py-16 bg-white border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">组织机构</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-6">主办单位</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center justify-center h-16 px-6 rounded-xl bg-slate-50 border border-slate-100 text-base font-bold text-slate-800 shadow-sm hover:shadow-md transition-shadow">
                国家医疗保障局
              </div>
              <div className="flex items-center justify-center h-16 px-6 rounded-xl bg-slate-50 border border-slate-100 text-base font-bold text-slate-800 shadow-sm hover:shadow-md transition-shadow">
                广西壮族自治区人民政府
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-6">承办单位</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center justify-center h-16 px-6 rounded-xl bg-slate-50 border border-slate-100 text-sm font-bold text-slate-800 shadow-sm hover:shadow-md transition-shadow">
                国家医疗保障局大数据中心
              </div>
              <div className="flex items-center justify-center h-16 px-6 rounded-xl bg-slate-50 border border-slate-100 text-sm font-bold text-slate-800 shadow-sm hover:shadow-md transition-shadow">
                中国—东盟国家人工智能应用合作中心
              </div>
              <div className="flex items-center justify-center h-16 px-6 rounded-xl bg-slate-50 border border-slate-100 text-sm font-bold text-slate-800 shadow-sm hover:shadow-md transition-shadow">
                广西壮族自治区医疗保障局
              </div>
              <div className="flex items-center justify-center h-16 px-6 rounded-xl bg-slate-50 border border-slate-100 text-sm font-bold text-slate-800 shadow-sm hover:shadow-md transition-shadow">
                广西壮族自治区科技厅
              </div>
              <div className="flex items-center justify-center h-16 px-6 rounded-xl bg-slate-50 border border-slate-100 text-sm font-bold text-slate-800 shadow-sm hover:shadow-md transition-shadow">
                广西壮族自治区卫生健康委员会
              </div>
              <div className="flex items-center justify-center h-16 px-6 rounded-xl bg-slate-50 border border-slate-100 text-sm font-bold text-slate-800 shadow-sm hover:shadow-md transition-shadow">
                广西壮族自治区大数据发展局
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
