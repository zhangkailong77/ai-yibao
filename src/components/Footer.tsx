import { Activity } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg">
                <Activity size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                全国医保影像AI识图大赛
              </span>
            </div>
            <p className="text-sm leading-6 text-slate-400 max-w-xs">
              慧眼识图 · 影领未来。集中检验人工智能技术在医学影像分析领域的实际能力，培育面向医保应用场景的人工智能技术生态。
            </p>
            <div className="flex space-x-6">
              {/* Social links placeholder */}
            </div>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white uppercase tracking-wider">
                  关于大赛
                </h3>
                <ul role="list" className="mt-6 space-y-4">
                  {['大赛简介', '组织机构', '赛程安排', '奖项设置'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-sm leading-6 text-slate-400 hover:text-blue-400 transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-white uppercase tracking-wider">
                  参赛指南
                </h3>
                <ul role="list" className="mt-6 space-y-4">
                  {['报名条件', '参赛流程', '评审规则', '常见问题'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-sm leading-6 text-slate-400 hover:text-blue-400 transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white uppercase tracking-wider">
                  新闻动态
                </h3>
                <ul role="list" className="mt-6 space-y-4">
                  {['大赛公告', '医保动态', '媒体报道', '精彩回顾'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-sm leading-6 text-slate-400 hover:text-blue-400 transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-white uppercase tracking-wider">
                  联系我们
                </h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li className="text-sm leading-6 text-slate-400">
                    邮箱：contact@ai-imaging.cn
                  </li>
                  <li className="text-sm leading-6 text-slate-400">
                    电话：0771-12345678
                  </li>
                  <li className="text-sm leading-6 text-slate-400">
                    地址：广西壮族自治区南宁市
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-slate-800 pt-8 sm:mt-20 lg:mt-24">
          <p className="text-xs leading-5 text-slate-400 text-center">
            &copy; 2025 全国医保影像AI识图大赛组委会 保留所有权利.
          </p>
        </div>
      </div>
    </footer>
  );
}
