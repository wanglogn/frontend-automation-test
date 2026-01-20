import { motion } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";

export default function WorkflowGuide() {
  const { isDark } = useTheme();
  
  // 工作流程步骤
  const workflowSteps = [
    {
      id: 1,
      title: "开发新功能",
      description: "开发者在本地开发环境中实现新功能或修复bug",
      details: "在这个阶段，开发者根据需求文档编写代码。建议采用测试驱动开发(TDD)的方式，先编写测试用例，再实现功能代码。",
      icon: "fa-code",
      color: "blue"
    },
    {
      id: 2,
      title: "运行本地测试",
      description: "在提交代码前，开发者在本地运行单元测试和组件测试",
      details: "运行 npm test 或 yarn test 执行测试套件，确保新编写的代码通过所有测试。这可以在早期发现并修复问题，避免将错误引入到代码库中。",
      icon: "fa-vial",
      color: "green"
    },
    {
      id: 3,
      title: "代码提交与推送",
      description: "将通过本地测试的代码提交到版本控制系统并推送到远程仓库",
      details: "使用 git commit -m '描述性提交信息' 提交代码，然后使用 git push 推送到远程仓库。建议使用语义化提交信息，如 feat: 添加新功能，fix: 修复bug等。",
      icon: "fa-code-commit",
      color: "purple"
    },
    {
      id: 4,
      title: "CI 流水线触发",
      description: "代码推送后，CI 系统自动触发预定义的流水线作业",
      details: "GitHub Actions、GitLab CI/CD 或 Jenkins 等 CI 系统会检测到代码变更并自动启动构建和测试流程。这个过程是完全自动化的，不需要人工干预。",
      icon: "fa-cogs",
      color: "yellow"
    },
    {
      id: 5,
      title: "安装依赖与构建",
      description: "CI 系统安装项目依赖并构建项目",
      details: "CI 流水线首先会安装项目所需的依赖包（如 npm ci 或 yarn install），然后执行构建命令（如 npm run build 或 yarn build）确保项目能够正常构建。",
      icon: "fa-box",
      color: "indigo"
    },
    {
      id: 6,
      title: "执行自动化测试",
      description: "CI 系统在隔离的环境中运行所有自动化测试",
      details: "CI 流水线会执行项目的所有测试，包括单元测试、组件测试和集成测试。测试结果会被记录并生成测试报告，包括测试通过率和代码覆盖率等信息。",
      icon: "fa-check-square",
      color: "green"
    },
    {
      id: 7,
      title: "代码质量检查",
      description: "执行代码风格检查和静态分析",
      details: "CI 流水线会运行代码风格检查工具（如 ESLint）和静态代码分析工具（如 TypeScript 编译器），确保代码符合团队的编码规范和质量要求。",
      icon: "fa-code-branch",
      color: "red"
    },
    {
      id: 8,
      title: "构建部署包",
      description: "测试通过后，CI 系统构建用于部署的应用包",
      details: "如果所有测试都通过并且代码质量检查也符合要求，CI 流水线会构建可部署的应用包，并可能将其发布到包管理系统或存储库中。",
      icon: "fa-package",
      color: "orange"
    },
    {
      id: 9,
      title: "自动化部署",
      description: "将构建好的应用包部署到测试或生产环境",
      details: "根据流水线配置，通过测试的代码可能会自动部署到测试环境、预发布环境甚至生产环境。这一步通常需要额外的审批流程或触发器，特别是对于生产环境的部署。",
      icon: "fa-rocket",
      color: "blue"
    },
    {
      id: 10,
      title: "监控与反馈",
      description: "持续监控应用性能和用户反馈",
      details: "部署后，使用监控工具（如 Sentry、Datadog 等）持续监控应用的性能和错误率。收集用户反馈并分析应用日志，以便发现和解决潜在问题。",
      icon: "fa-chart-line",
      color: "purple"
    }
  ];
  
  // 最佳实践
  const bestPractices = [
    {
      title: "测试驱动开发 (TDD)",
      description: "先编写测试用例，然后实现满足测试的代码。这种方法有助于确保代码质量和需求符合度。",
      icon: "fa-arrow-trend-up"
    },
    {
      title: "小而频繁的提交",
      description: "将功能拆分为小的、可管理的任务，并频繁提交代码。这有助于减少合并冲突和更容易追踪问题。",
      icon: "fa-git-commit"
    },
    {
      title: "代码审查",
      description: "在合并代码前进行代码审查，确保代码质量和团队知识共享。结合自动化测试，这可以显著提高代码质量。",
      icon: "fa-users-line"
    },
    {
      title: "测试覆盖率目标",
      description: "设定合理的测试覆盖率目标（如 80% 以上），并使用工具监控覆盖率。但记住，高覆盖率不代表测试质量高。",
      icon: "fa-chart-pie"
    },
    {
      title: "并行测试",
      description: "在 CI 流水线中并行执行测试，以减少测试运行时间。这对于大型项目特别重要。",
      icon: "fa-code-fork"
    },
    {
      title: "自动化部署",
      description: "实现从代码提交到生产的自动化部署流程，但保留适当的手动干预机制，特别是对于关键环境。",
      icon: "fa-server"
    }
  ];
  
  // 获取颜色类名
  const getColorClass = (color: string) => {
    const colorMap = {
      blue: "bg-blue-500 dark:bg-blue-600",
      green: "bg-green-500 dark:bg-green-600",
      purple: "bg-purple-500 dark:bg-purple-600",
      yellow: "bg-yellow-500 dark:bg-yellow-600",
      indigo: "bg-indigo-500 dark:bg-indigo-600",
      red: "bg-red-500 dark:bg-red-600",
      orange: "bg-orange-500 dark:bg-orange-600"
    };
    
    return colorMap[color as keyof typeof colorMap] || "bg-blue-500 dark:bg-blue-600";
  };
  
  return (
    <div className="space-y-12">
      {/* 页面标题 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl md:text-5xl font-bold">前端自动化测试工作流程</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          了解从代码开发到部署的完整自动化测试流程，提升开发效率和代码质量
        </p>
      </motion.div>
      
      {/* 流程概览图 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className={`p-8 rounded-2xl ${
          isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
        } shadow-lg mb-12`}
      >
        <h2 className="text-2xl font-bold mb-6 text-center">前端自动化测试流程概览</h2>
        <div className="relative">
          {/* 连接线 - 桌面版 */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gray-300 dark:bg-gray-700 -translate-y-1/2 z-0"></div>
          
          {/* 流程步骤 */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-0 relative z-10">
            {["开发", "本地测试", "代码提交", "CI运行", "部署反馈"].map((step, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full ${getColorClass(workflowSteps[index * 2].color)} flex items-center justify-center text-white mb-4`}>
                  <i className={`fa-solid ${workflowSteps[index * 2].icon}`}></i>
                </div>
                <p className="text-center font-medium">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
      
      {/* 详细流程步骤 */}
      <div className="space-y-12">
        <h2 className="text-3xl font-bold text-center">详细工作流程步骤</h2>
        
        <div className="space-y-8">
          {workflowSteps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`flex flex-col md:flex-row gap-6 items-start md:items-center p-6 rounded-xl ${
                isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
              } shadow-md hover:shadow-lg transition-all`}
            >
              <div className="flex-shrink-0">
                <div className={`w-16 h-16 rounded-full ${getColorClass(step.color)} flex items-center justify-center text-white`}>
                  <i className={`fa-solid ${step.icon} text-2xl`}></i>
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-lg font-bold ${getColorClass(step.color).replace('bg-', 'text-')}`}>步骤 {step.id}:</span>
                  <h3 className="text-xl font-bold">{step.title}</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-3">{step.description}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{step.details}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* 最佳实践 */}
      <div className={`py-12 px-8 rounded-2xl ${
        isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-50'
      }`}>
        <h2 className="text-3xl font-bold text-center mb-10">最佳实践</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bestPractices.map((practice, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`p-6 rounded-xl ${
                isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
              } shadow-lg hover:shadow-xl transition-all`}
            >
              <div className={`w-12 h-12 rounded-lg ${
                isDark ? 'bg-blue-900/40 text-blue-400' : 'bg-blue-100 text-blue-600'
              } flex items-center justify-center mb-4`}>
                <i className={`fa-solid ${practice.icon} text-xl`}></i>
              </div>
              <h3 className="text-xl font-semibold mb-3">{practice.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{practice.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* 流程图解 */}
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-center">完整流程图解</h2>
        
        <div className={`p-6 rounded-xl ${
          isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
        } shadow-lg`}>
          <div className="overflow-x-auto">
            <img 
              src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Frontend%20development%20automated%20testing%20workflow%20diagram&sign=9824967880c044593b6bfa5f219c8e8d" 
              alt="前端自动化测试流程图" 
              className="w-full max-w-5xl mx-auto rounded-lg shadow-md"
            />
          </div>
          
          <div className="mt-6 text-gray-600 dark:text-gray-300 text-center">
            <p>前端自动化测试完整工作流程图，展示从开发到部署的全过程</p>
          </div>
        </div>
      </div>
    </div>
  );
}