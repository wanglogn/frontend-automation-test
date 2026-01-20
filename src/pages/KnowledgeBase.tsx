import { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";

export default function KnowledgeBase() {
  const { isDark } = useTheme();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  
  // 技术知识分类
  const categories = [
    { id: "all", name: "全部知识" },
    { id: "basics", name: "测试基础" },
    { id: "unit", name: "单元测试" },
    { id: "component", name: "组件测试" },
    { id: "e2e", name: "E2E测试" },
    { id: "ci-cd", name: "CI/CD" },
    { id: "tools", name: "测试工具" }
  ];
  
  // 技术知识点数据
  const knowledgeItems = [
    {
      id: 1,
      title: "什么是前端自动化测试？",
      category: "basics",
      description: "前端自动化测试是使用工具和脚本自动执行测试用例的过程，用于验证前端应用的功能、性能和用户体验是否符合预期。",
      content: "前端自动化测试是现代前端开发工作流中的重要组成部分，它可以帮助开发团队提高代码质量、减少回归错误、加速开发流程，并确保用户体验的一致性。通过自动化测试，开发人员可以快速发现并修复问题，而不必依赖手动测试，从而提高开发效率和产品质量。",
      icon: "fa-question-circle",
      level: "初级"
    },
    {
      id: 2,
      title: "测试金字塔与前端测试策略",
      category: "basics",
      description: "测试金字塔理论指导我们如何构建合理的测试组合，以实现最高效的测试覆盖和投资回报。",
      content: "测试金字塔由三层组成：底层是单元测试，中间层是集成测试和组件测试，顶层是端到端(E2E)测试。在前端开发中，我们应该遵循这一原则，编写大量的单元测试，适量的组件测试，以及少量的E2E测试。这样可以在保证测试覆盖率的同时，保持测试的执行效率和维护成本的平衡。",
      icon: "fa-chart-simple",
      level: "中级"
    },
    {
      id: 3,
      title: "Jest 基础入门",
      category: "unit",
      description: "Jest是一个流行的JavaScript测试框架，提供了断言、模拟和测试覆盖率等功能。",
      content: "Jest是由Facebook开发的测试框架，它内置了断言库、测试运行器、mock功能和代码覆盖率工具，使测试变得简单而强大。Jest的特点包括零配置、快照测试、并行测试执行和友好的错误提示。通过Jest，开发人员可以快速编写和运行单元测试，确保代码的正确性。",
      icon: "fa-code",
      level: "初级"
    },
    {
      id: 4,
      title: "React Testing Library 使用指南",
      category: "component",
      description: "React Testing Library是一个专注于测试组件行为而非实现细节的测试工具。",
      content: "React Testing Library鼓励开发人员从用户的角度测试组件，而不是关注组件的内部实现细节。它提供了一系列查询方法，如getByText、getByRole等，用于查找和交互组件中的元素。这种方法可以使测试更加健壮，减少因组件重构而导致的测试失败。",
      icon: "fa-square-plus",
      level: "中级"
    },
    {
      id: 5,
      title: "Cypress E2E 测试实践",
      category: "e2e",
      description: "Cypress是一个现代化的E2E测试框架，提供了强大的自动化测试能力。",
      content: "Cypress是一个基于JavaScript的E2E测试框架，它可以直接在浏览器中运行测试，并提供了实时重新加载、自动等待、网络请求拦截等功能。Cypress的测试可以模拟真实用户的操作，如点击、输入、导航等，从而全面测试应用的功能和用户体验。",
      icon: "fa-globe",
      level: "高级"
    },
    {
      id: 6,
      title: "持续集成与GitHub Actions",
      category: "ci-cd",
      description: "GitHub Actions是一个CI/CD平台，可以自动化构建、测试和部署流程。",
      content: "GitHub Actions允许你创建工作流来自动化你的软件开发流程。你可以配置工作流在代码提交、PR创建等事件触发时运行测试、构建项目或部署应用。通过GitHub Actions，你可以确保每次代码更改都经过自动化测试，从而提高代码质量并加速发布流程。",
      icon: "fa-cogs",
      level: "中级"
    },
    {
      id: 7,
      title: "测试覆盖率分析",
      category: "tools",
      description: "测试覆盖率是衡量测试完整性的重要指标，帮助我们了解测试的效果。",
      content: "测试覆盖率衡量了代码被测试覆盖的比例，包括语句覆盖率、分支覆盖率、函数覆盖率和行覆盖率等指标。通过分析测试覆盖率，我们可以发现哪些代码尚未被测试覆盖，从而有针对性地补充测试用例。Jest等测试框架内置了测试覆盖率工具，可以生成详细的覆盖率报告。",
      icon: "fa-chart-pie",
      level: "中级"
    },
    {
      id: 8,
      title: "Mock 数据与服务模拟",
      category: "tools",
      description: "在测试过程中，我们经常需要模拟外部依赖，如API调用和服务。",
      content: "Mock是测试中的一种常用技术，用于模拟外部依赖，使测试可以独立运行。通过Mock，我们可以控制外部依赖的行为，模拟各种场景，如成功响应、错误响应、网络延迟等。Jest提供了强大的Mock功能，可以轻松地模拟函数、模块和API调用。",
      icon: "fa-microchip",
      level: "中级"
    }
  ];
  
  // 过滤知识项
  const filteredItems = activeCategory === "all" 
    ? knowledgeItems 
    : knowledgeItems.filter(item => item.category === activeCategory);
  
  return (
    <div className="space-y-12">
      {/* 页面标题 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl md:text-5xl font-bold">前端自动化测试技术知识库</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          全面掌握前端自动化测试的核心概念、技术和最佳实践
        </p>
      </motion.div>
      
      {/* 分类筛选 */}
      <div className="overflow-x-auto pb-4">
        <div className="flex space-x-2 min-w-max">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                activeCategory === category.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : isDark
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
      
      {/* 知识卡片网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className={`rounded-xl p-6 shadow-lg hover:shadow-xl transition-all ${
              isDark 
                ? 'bg-gray-800 border border-gray-700' 
                : 'bg-white border border-gray-100'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                isDark ? 'bg-blue-900/40 text-blue-400' : 'bg-blue-100 text-blue-600'
              }`}>
                <i className={`fa-solid ${item.icon}`}></i>
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded ${
                item.level === "初级" 
                  ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                  : item.level === "中级"
                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                    : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
              }`}>
                {item.level}
              </span>
            </div>
            <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{item.description}</p>
            <div className={`text-sm text-gray-500 dark:text-gray-400 border-t ${
              isDark ? 'border-gray-700' : 'border-gray-100'
            } pt-4`}>
              {item.content}
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* 学习路径提示 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className={`p-6 rounded-xl ${
          isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
        } shadow-lg`}
      >
        <h3 className="text-xl font-semibold mb-4 flex items-center">
          <i className="fa-solid fa-road text-blue-600 dark:text-blue-400 mr-2"></i>
          推荐学习路径
        </h3>
        <div className="space-y-2">
          <p className="flex items-center">
            <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center mr-2 text-sm">1</span>
            从基础概念开始，了解测试金字塔和不同类型的测试
          </p>
          <p className="flex items-center">
            <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center mr-2 text-sm">2</span>
            学习 Jest 单元测试框架，掌握断言、Mock 和测试覆盖率
          </p>
          <p className="flex items-center">
            <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center mr-2 text-sm">3</span>
            深入学习组件测试，使用 React Testing Library 测试 UI 组件
          </p>
          <p className="flex items-center">
            <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center mr-2 text-sm">4</span>
            探索 E2E 测试，使用 Cypress 模拟用户操作
          </p>
          <p className="flex items-center">
            <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center mr-2 text-sm">5</span>
            配置 CI/CD 流水线，实现测试的自动化运行
          </p>
        </div>
      </motion.div>
    </div>
  );
}