import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  // 特性数据
  const features = [
    {
      icon: "fa-book",
      title: "全面的技术知识库",
      description: "包含前端自动化测试的所有关键技术知识点和详细解释",
      link: "/knowledge-base"
    },
    {
      icon: "fa-code",
      title: "实践实现指南",
      description: "提供详细的代码示例和实现方法，帮助你快速上手",
      link: "/implementation-guide"
    },
    {
      icon: "fa-sitemap",
      title: "工作流程解析",
      description: "详解前端自动化测试的完整流程和最佳实践",
      link: "/workflow-guide"
    },
    {
      icon: "fa-check-square",
      title: "多样化测试类型",
      description: "覆盖单元测试、组件测试、E2E测试等各种测试类型",
      link: "/testing-types"
    },
    {
      icon: "fa-cogs",
      title: "CI/CD 集成",
      description: "自动化测试与持续集成/持续部署的无缝集成方案",
      link: "/ci-cd-pipeline"
    },
    {
      icon: "fa-file-code",
      title: "真实案例",
      description: "完整的项目测试案例，包含可运行代码和详细解释",
      link: "/case-studies"
    }
  ];

  // 最新文章数据（模拟）
  const latestArticles = [
    {
      title: "React 测试库入门教程",
      date: "2026-01-05",
      excerpt: "学习如何使用 React Testing Library 进行组件测试，从基础到高级技巧",
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=React%20Testing%20Library%20tutorial%20code%20snippets&sign=0db93f0a81ea665fab9a670b1fe2bc96"
    },
    {
      title: "Cypress E2E 测试最佳实践",
      date: "2026-01-01",
      excerpt: "探索如何使用 Cypress 编写高效、稳定的端到端测试",
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Cypress%20E2E%20testing%20dashboard&sign=65b8ca899dae3cfa9cf0859681719ebd"
    },
    {
      title: "Jest 性能优化技巧",
      date: "2025-12-28",
      excerpt: "提升你的 Jest 测试运行速度的实用技巧和策略",
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Jest%20test%20performance%20metrics&sign=a4cb2972f62590355af3704412ada283"
    }
  ];

  return (
    <div>
      {/* 英雄区域 */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl overflow-hidden mb-16"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <motion.h1 
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                前端自动化测试<br />
                <span className="text-blue-600 dark:text-blue-400">完整指南</span>
              </motion.h1>
              
              <motion.p 
                className="text-xl text-gray-600 dark:text-gray-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                从入门到精通，全面掌握现代前端自动化测试技术，提升代码质量，加速开发流程。
              </motion.p>
              
              <motion.div 
                className="flex flex-wrap gap-4 pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <Link 
                  to="/knowledge-base" 
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  开始学习
                </Link>
                <Link 
                  to="/workflow-guide" 
                  className="px-6 py-3 bg-white hover:bg-gray-50 text-blue-600 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-blue-400 font-medium rounded-lg transition-all shadow-md hover:shadow-lg border border-gray-200 dark:border-gray-600"
                >
                  了解流程
                </Link>
              </motion.div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-blue-400 dark:bg-blue-600 opacity-20 rounded-full blur-3xl"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                <img 
                  src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Frontend%20automated%20testing%20dashboard%20with%20code%20snippets%20and%20test%20results&sign=381b405abaf9025401f09090522051c4" 
                  alt="前端自动化测试" 
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* 特性区域 */}
      <section className="mb-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">为什么选择我们的指南</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            我们提供全面、实用的前端自动化测试知识，帮助你构建高质量的前端应用
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700"
            >
              <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400">
                <i className={`fa-solid ${feature.icon} text-xl`}></i>
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{feature.description}</p>
              <Link 
                to={feature.link} 
                className="text-blue-600 dark:text-blue-400 font-medium flex items-center hover:underline"
              >
                了解更多 <i className="fa-solid fa-arrow-right ml-2 text-sm"></i>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 最新文章区域 */}
      <section className="mb-20">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-2">最新文章</h2>
            <p className="text-gray-600 dark:text-gray-300">探索前沿的前端自动化测试技术和实践</p>
          </div>
          <Link 
            to="/knowledge-base" 
            className="mt-4 md:mt-0 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            查看所有文章
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestArticles.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <span className="text-sm text-gray-500 dark:text-gray-400">{article.date}</span>
                <h3 className="text-xl font-semibold mt-2 mb-3">{article.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{article.excerpt}</p>
                <Link 
                  to="/knowledge-base" 
                  className="text-blue-600 dark:text-blue-400 font-medium flex items-center hover:underline"
                >
                  阅读文章 <i className="fa-solid fa-arrow-right ml-2 text-sm"></i>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 流程展示区域 */}
      <section className="py-16 bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl mb-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">前端自动化测试流程</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              了解从代码提交到自动部署的完整自动化测试流程
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: 1, title: "代码提交", icon: "fa-code-commit", desc: "开发者提交代码到版本控制系统" },
              { step: 2, title: "单元测试", icon: "fa-vial", desc: "运行单元测试验证代码逻辑正确性" },
              { step: 3, title: "组件测试", icon: "fa-puzzle-piece", desc: "测试UI组件的渲染和交互" },
              { step: 4, title: "E2E测试", icon: "fa-globe", desc: "模拟用户操作进行端到端测试" },
              { step: 5, title: "CI/CD", icon: "fa-cogs", desc: "持续集成和持续部署自动运行" },
              { step: 6, title: "质量报告", icon: "fa-chart-line", desc: "生成测试覆盖率和质量报告" },
              { step: 7, title: "自动化部署", icon: "fa-rocket", desc: "测试通过后自动部署到环境" },
              { step: 8, title: "监控与反馈", icon: "fa-eye", desc: "监控应用性能并收集用户反馈" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md hover:shadow-lg transition-all border border-gray-100 dark:border-gray-700 flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400">
                  <i className={`fa-solid ${item.icon} text-xl`}></i>
                </div>
                <div className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2">步骤 {item.step}</div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link 
              to="/workflow-guide" 
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all shadow-lg hover:shadow-xl inline-flex items-center"
            >
              详细了解工作流程 <i className="fa-solid fa-arrow-right ml-2"></i>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}