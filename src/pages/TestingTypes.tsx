import { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";

export default function TestingTypes() {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState("overview");
  
  // 测试类型标签
  const tabs = [
    { id: "overview", label: "测试概览" },
    { id: "unit", label: "单元测试" },
    { id: "component", label: "组件测试" },
    { id: "integration", label: "集成测试" },
    { id: "e2e", label: "E2E测试" },
    { id: "performance", label: "性能测试" }
  ];
  
  // 测试金字塔数据
  const testPyramidData = [
    { name: "单元测试", value: 70, color: "#10B981" },
    { name: "集成测试", value: 20, color: "#3B82F6" },
    { name: "E2E测试", value: 10, color: "#8B5CF6" }
  ];
  
  // 测试工具对比
  const testTools = [
    {
      category: "单元测试",
      tools: [
        { name: "Jest", popularity: 90, ease: 85, features: 95, description: "Facebook开发的JavaScript测试框架，提供了完整的测试解决方案" },
        { name: "Mocha", popularity: 75, ease: 70, features: 80, description: "灵活的JavaScript测试框架，支持多种断言库和报告器" },
        { name: "Jasmine", popularity: 65, ease: 80, features: 85, description: "行为驱动开发(BDD)风格的测试框架，内置断言和Mock功能" }
      ]
    },
    {
      category: "组件测试",
      tools: [
        { name: "React Testing Library", popularity: 85, ease: 80, features: 90, description: "专注于测试组件行为而非实现细节的React测试工具" },
        { name: "Enzyme", popularity: 70, ease: 85, features: 85, description: "React组件测试工具，提供了强大的组件渲染和遍历API" },
        { name: "Vue Test Utils", popularity: 75, ease: 85, features: 85, description: "Vue.js官方测试工具库，用于测试Vue组件" }
      ]
    },
    {
      category: "E2E测试",
      tools: [
        { name: "Cypress", popularity: 80, ease: 85, features: 90, description: "现代化的E2E测试框架，提供实时重新加载和自动等待等功能" },
        { name: "Playwright", popularity: 70, ease: 75, features: 95, description: "微软开发的跨浏览器自动化测试框架，支持多种语言" },
        { name: "Puppeteer", popularity: 75, ease: 80, features: 85, description: "Chrome官方团队开发的Node.js库，用于控制Chrome浏览器" }
      ]
    }
  ];
  
  return (
    <div className="space-y-8">
      {/* 页面标题 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl md:text-5xl font-bold">前端自动化测试类型</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          了解不同类型的前端测试，选择适合项目的测试策略
        </p>
      </motion.div>
      
      {/* 导航标签 */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <div className="flex overflow-x-auto space-x-8 py-4 min-w-max">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative whitespace-nowrap pb-1 font-medium transition-colors ${
                activeTab === tab.id
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
      
      {/* 内容区域 */}
      <div className="pt-6">
        {/* 测试概览 */}
        {activeTab === "overview" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className={`p-6 rounded-xl ${
                isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
              } shadow-lg space-y-4`}>
                <h2 className="text-2xl font-bold">测试金字塔</h2>
                <p className="text-gray-600 dark:text-gray-300">
                  测试金字塔理论指导我们如何构建合理的测试组合，以实现最高效的测试覆盖和投资回报。
                </p>
                
                {/* 测试金字塔可视化 */}
                <div className="flex flex-col items-center justify-center h-80">
                  <div className="w-full max-w-xs">
                    {testPyramidData.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ delay: index * 0.3, duration: 0.8 }}
                        className="mb-2 rounded-sm overflow-hidden"
                        style={{ height: `${item.value * 0.8}px` }}
                      >
                        <div 
                          className="h-full flex items-center justify-center text-white font-bold text-sm"
                          style={{ backgroundColor: item.color }}
                        >
                          {item.name}: {item.value}%
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  测试金字塔建议我们应该有更多的底层测试（单元测试），较少的中层测试（集成测试和组件测试），
                  以及最少的顶层测试（E2E测试）。这样可以在保证测试覆盖率的同时，保持测试的执行效率和维护成本的平衡。
                </p>
              </div>
              
              <div className={`p-6 rounded-xl ${
                isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
              } shadow-lg space-y-4`}>
                <h2 className="text-2xl font-bold">测试类型对比</h2>
                <p className="text-gray-600 dark:text-gray-300">
                  不同类型的测试有不同的特点、优势和适用场景，了解这些差异有助于制定更有效的测试策略。
                </p>
                
                <div className="overflow-x-auto">
                  <table className={`w-full text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    <thead>
                      <tr className={isDark ? 'border-b border-gray-700' : 'border-b border-gray-200'}>
                        <th className="py-3 px-4 text-left">测试类型</th>
                        <th className="py-3 px-4 text-left">速度</th>
                        <th className="py-3 px-4 text-left">维护成本</th>
                        <th className="py-3 px-4 text-left">模拟真实场景</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className={isDark ? 'border-b border-gray-700' : 'border-b border-gray-200'}>
                        <td className="py-3 px-4 font-medium">单元测试</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full text-xs">非常快</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full text-xs">低</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 rounded-full text-xs">低</span>
                        </td>
                      </tr>
                      <tr className={isDark ? 'border-b border-gray-700' : 'border-b border-gray-200'}>
                        <td className="py-3 px-4 font-medium">组件测试</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full text-xs">快</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full text-xs">中</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full text-xs">中</span>
                        </td>
                      </tr>
                      <tr className={isDark ? 'border-b border-gray-700' : 'border-b border-gray-200'}>
                        <td className="py-3 px-4 font-medium">集成测试</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full text-xs">中等</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full text-xs">中</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full text-xs">中</span>
                        </td>
                      </tr>
                      <tr className={isDark ? 'border-b border-gray-700' : 'border-b border-gray-200'}>
                        <td className="py-3 px-4 font-medium">E2E测试</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 rounded-full text-xs">慢</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 rounded-full text-xs">高</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full text-xs">高</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-center">常用测试工具对比</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testTools.map((category, categoryIndex) => (
                  <div key={categoryIndex} className={`p-6 rounded-xl ${
                    isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
                  } shadow-lg`}>
                    <h3 className="text-xl font-semibold mb-4">{category.category}工具</h3>
                    
                    <div className="space-y-4">
                      {category.tools.map((tool, toolIndex) => (
                        <motion.div
                          key={toolIndex}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: categoryIndex * 0.2 + toolIndex * 0.1, duration: 0.5 }}
                          className={`p-4 rounded-lg ${
                            isDark ? 'bg-gray-700' : 'bg-gray-50'
                          }`}
                        >
                          <h4 className="font-medium mb-2">{tool.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{tool.description}</p>
                          
                          <div className="space-y-2">
                            <div>
                              <div className="flex justify-between text-xs mb-1">
                                <span>流行度</span>
                                <span>{tool.popularity}%</span>
                              </div>
                              <div className={`w-full h-2 rounded-full ${isDark ? 'bg-gray-600' : 'bg-gray-200'}`}>
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${tool.popularity}%` }}
                                  transition={{ delay: 0.5 + toolIndex * 0.1, duration: 0.8 }}
                                  className="h-full rounded-full bg-blue-500"
                                ></motion.div>
                              </div>
                            </div>
                            
                            <div>
                              <div className="flex justify-between text-xs mb-1">
                                <span>易用性</span>
                                <span>{tool.ease}%</span>
                              </div>
                              <div className={`w-full h-2 rounded-full ${isDark ? 'bg-gray-600' : 'bg-gray-200'}`}>
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${tool.ease}%` }}
                                  transition={{ delay: 0.6 + toolIndex * 0.1, duration: 0.8 }}
                                  className="h-full rounded-full bg-green-500"
                                ></motion.div>
                              </div>
                            </div>
                            
                            <div>
                              <div className="flex justify-between text-xs mb-1">
                                <span>功能丰富度</span>
                                <span>{tool.features}%</span>
                              </div>
                              <div className={`w-full h-2 rounded-full ${isDark ? 'bg-gray-600' : 'bg-gray-200'}`}>
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${tool.features}%` }}
                                  transition={{ delay: 0.7 + toolIndex * 0.1, duration: 0.8 }}
                                  className="h-full rounded-full bg-purple-500"
                                ></motion.div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
        
        {/* 单元测试 */}
        {activeTab === "unit" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className={`p-6 rounded-xl ${
              isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
            } shadow-lg space-y-4`}>
              <div className="flex items-center">
                <div className={`w-12 h-12 rounded-lg ${
                  isDark ? 'bg-green-900/40 text-green-400' : 'bg-green-100 text-green-600'
                } flex items-center justify-center mr-4`}>
                  <i className="fa-solid fa-vial text-2xl"></i>
                </div>
                <h2 className="text-3xl font-bold">单元测试</h2>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300">
                单元测试是测试最小的代码单元（如函数、方法或类）的过程，确保它们在各种情况下都能按预期工作。
                单元测试是自动化测试金字塔的基础，应该构成测试套件的大部分。
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">单元测试的特点</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>测试独立的代码单元，不依赖外部资源</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>执行速度快，可以在开发过程中频繁运行</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>维护成本低，容易定位问题</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>通常使用Mock来隔离依赖</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>有助于改善代码结构，促进良好的设计实践</span>
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">单元测试的最佳实践</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>测试应该关注行为而不是实现细节</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>为每个函数的各种场景编写测试用例</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>保持测试的独立性，不要让测试相互依赖</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>使用描述性的测试名称，明确测试的目的</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>定期运行测试，确保代码变更不会破坏现有功能</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-6 space-y-4">
                <h3 className="text-xl font-semibold">单元测试示例</h3>
                <div className={`p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
                }`}>
                  <pre><code>{`// 被测试的函数
function calculateTotal(prices) {
  if (!Array.isArray(prices)) {
    throw new Error('Input must be an array');
  }
  
  return prices.reduce((total, price) => {
    if (typeof price !== 'number' || isNaN(price)) {
      throw new Error('All prices must be numbers');
    }
    return total + price;
  }, 0);
}

// 单元测试
describe('calculateTotal', () => {
  test('should return 0 for empty array', () => {
    expect(calculateTotal([])).toBe(0);
  });
  
  test('should sum positive numbers correctly', () => {
    expect(calculateTotal([1, 2, 3, 4, 5])).toBe(15);
  });
  
  test('should handle decimal numbers', () => {
    expect(calculateTotal([1.5, 2.5, 3])).toBe(7);
  });
  
  test('should throw error for non-array input', () => {
    expect(() => calculateTotal('not an array')).toThrow('Input must be an array');
  });
  
  test('should throw error for non-number values', () => {
    expect(() => calculateTotal([1, 2, '3'])).toThrow('All prices must be numbers');
  });
});`}</code></pre>
                </div>
              </div>
              
              <div className="mt-6 space-y-4">
                <h3 className="text-xl font-semibold">推荐的单元测试工具</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className={`p-4 rounded-lg ${
                    isDark ? 'bg-gray-700' : 'bg-gray-50'
                  } text-center`}>
                    <i className="fa-brands fa-js text-yellow-400 text-4xl mb-2"></i>
                    <h4 className="font-semibold">Jest</h4>
                    <p className="text-sm mt-1 text-gray-600 dark:text-gray-300">Facebook开发的JavaScript测试框架</p>
                  </div>
                  <div className={`p-4 rounded-lg ${
                    isDark ? 'bg-gray-700' : 'bg-gray-50'
                  } text-center`}>
                    <i className="fa-solid fa-code-branch text-red-500 text-4xl mb-2"></i>
                    <h4 className="font-semibold">Mocha</h4>
                    <p className="text-sm mt-1 text-gray-600 dark:text-gray-300">灵活的JavaScript测试框架</p>
                  </div>
                  <div className={`p-4 rounded-lg ${
                    isDark ? 'bg-gray-700' : 'bg-gray-50'
                  } text-center`}>
                    <i className="fa-solid fa-equals text-purple-500 text-4xl mb-2"></i>
                    <h4 className="font-semibold">Chai</h4>
                    <p className="text-sm mt-1 text-gray-600 dark:text-gray-300">BDD/TDD风格的断言库</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
        
        {/* 其他标签页的内容类似，包括组件测试、集成测试、E2E测试和性能测试 */}
        
        {/* 组件测试 */}
        {activeTab === "component" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className={`p-6 rounded-xl ${
              isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
            } shadow-lg space-y-4`}>
              <div className="flex items-center">
                <div className={`w-12 h-12 rounded-lg ${
                  isDark ? 'bg-blue-900/40 text-blue-400' : 'bg-blue-100 text-blue-600'
                } flex items-center justify-center mr-4`}>
                  <i className="fa-solid fa-square-plus text-2xl"></i>
                </div>
                <h2 className="text-3xl font-bold">组件测试</h2>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300">
                组件测试是验证UI组件的渲染和交互行为的过程。在前端框架（如React、Vue、Angular）中，
                组件是构建用户界面的基本单位，因此组件测试是确保UI质量的重要手段。
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">组件测试的特点</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>测试UI组件的渲染和显示逻辑</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>验证组件对不同props的响应</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>测试用户交互（如点击、输入等）</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>通常在模拟的DOM环境中运行</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>比单元测试慢，但比E2E测试快</span>
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">组件测试的最佳实践</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>测试组件的行为而非实现细节</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>模拟用户交互，而不是直接调用组件方法</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>使用快照测试来捕获UI变化</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>隔离测试组件，Mock外部依赖</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>测试边缘情况，如空状态、加载状态和错误状态</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-6 space-y-4">
                <h3 className="text-xl font-semibold">React组件测试示例</h3>
                <div className={`p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
                }`}>
                  <pre><code>{`// 被测试的组件
import React, { useState } from 'react';

interface CounterProps {
  initialCount?: number;
  step?: number;
}

const Counter: React.FC<CounterProps> = ({ initialCount = 0, step = 1 }) => {
  const [count, setCount] = useState(initialCount);
  
  const increment = () => setCount(count + step);
  const decrement = () => setCount(count - step);
  
  return (
    <div className="counter">
      <h2>Count: {count}</h2>
      <button onClick={increment}>+{step}</button>
      <button onClick={decrement}>-{step}</button>
    </div>
  );
};

// 组件测试
import { render, screen, fireEvent } from '@testing-library/react';

describe('Counter component', () => {
  test('should render with initial count', () => {
    render(<Counter initialCount={5} />);
    
    expect(screen.getByText('Count: 5')).toBeInTheDocument();
    expect(screen.getByText('+1')).toBeInTheDocument();
    expect(screen.getByText('-1')).toBeInTheDocument();
  });
  
  test('should render with custom step', () => {
    render(<Counter step={5} />);
    
    expect(screen.getByText('+5')).toBeInTheDocument();
    expect(screen.getByText('-5')).toBeInTheDocument();
  });
  
  test('should increment count when increment button is clicked', () => {
    render(<Counter initialCount={10} />);
    
    fireEvent.click(screen.getByText('+1'));
    expect(screen.getByText('Count: 11')).toBeInTheDocument();
    
    fireEvent.click(screen.getByText('+1'));
    expect(screen.getByText('Count: 12')).toBeInTheDocument();
  });
  
  test('should decrement count when decrement button is clicked', () => {
    render(<Counter initialCount={10} />);
    
    fireEvent.click(screen.getByText('-1'));
    expect(screen.getByText('Count: 9')).toBeInTheDocument();
  });
  
  test('should use custom step when incrementing and decrementing', () => {
    render(<Counter initialCount={10} step={3} />);
    
    fireEvent.click(screen.getByText('+3'));
    expect(screen.getByText('Count: 13')).toBeInTheDocument();
    
    fireEvent.click(screen.getByText('-3'));
    expect(screen.getByText('Count: 10')).toBeInTheDocument();
  });
});`}</code></pre>
                </div>
              </div>
              
              <div className="mt-6 space-y-4">
                <h3 className="text-xl font-semibold">推荐的组件测试工具</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className={`p-4 rounded-lg ${
                    isDark ? 'bg-gray-700' : 'bg-gray-50'
                  } text-center`}>
                    <i className="fa-brands fa-react text-blue-500 text-4xl mb-2"></i>
                    <h4 className="font-semibold">React Testing Library</h4>
                    <p className="text-sm mt-1 text-gray-600 dark:text-gray-300">从用户角度测试React组件</p>
                  </div>
                  <div className={`p-4 rounded-lg ${
                    isDark ? 'bg-gray-700' : 'bg-gray-50'
                  } text-center`}>
                    <i className="fa-solid fa-cubes text-purple-500 text-4xl mb-2"></i>
                    <h4 className="font-semibold">Enzyme</h4>
                    <p className="text-sm mt-1 text-gray-600 dark:text-gray-300">React组件测试工具</p>
                  </div>
                  <div className={`p-4 rounded-lg ${
                    isDark ? 'bg-gray-700' : 'bg-gray-50'
                  } text-center`}>
                    <i className="fa-brands fa-vuejs text-green-500 text-4xl mb-2"></i>
                    <h4 className="font-semibold">Vue Test Utils</h4>
                    <p className="text-sm mt-1 text-gray-600 dark:text-gray-300">Vue.js官方测试工具库</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
        
        {/* 集成测试 */}
        {activeTab === "integration" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className={`p-6 rounded-xl ${
              isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
            } shadow-lg space-y-4`}>
              <div className="flex items-center">
                <div className={`w-12 h-12 rounded-lg ${
                  isDark ? 'bg-purple-900/40 text-purple-400' : 'bg-purple-100 text-purple-600'
                } flex items-center justify-center mr-4`}>
                  <i className="fa-solid fa-plug text-2xl"></i>
                </div>
                <h2 className="text-3xl font-bold">集成测试</h2>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300">
                集成测试是测试多个组件或模块之间交互的过程。它验证不同部分的代码能否正确协同工作，
                发现单元测试可能无法捕获的集成问题。
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">集成测试的特点</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>测试多个组件或模块之间的交互</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>验证数据流和状态管理</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>测试API调用和服务集成</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>比单元测试慢，但比E2E测试快</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>通常只Mock外部服务，不Mock内部组件</span>
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">集成测试的最佳实践</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>测试组件间的真实交互，而不是模拟交互</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>关注关键业务流程和用户场景</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>Mock外部依赖，如API调用和第三方服务</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>保持测试的可读性和可维护性</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>避免测试过多的实现细节</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-6 space-y-4">
                <h3 className="text-xl font-semibold">集成测试示例</h3>
                <div className={`p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
                }`}>
                  <pre><code>{`// 被测试的组件
import React, { useState, useEffect } from 'react';
import axios from 'axios';

// 用户列表组件
interface User {
  id: number;
  name: string;
  email: string;
}

const UserList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('/api/users');
        setUsers(response.data);
      } catch (err) {
        setError('Failed to fetch users');
      } finally {
        setLoading(false);
      }
    };
    
    fetchUsers();
  }, []);
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div className="error">{error}</div>;
  
  return (
    <div className="user-list">
      <h2>Users</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            <UserItem user={user} />
          </li>
        ))}
      </ul>
    </div>
  );
};

// 用户项组件
interface UserItemProps {
  user: User;
}

const UserItem: React.FC<UserItemProps> = ({ user }) => {
  return (
    <div className="user-item">
      <span className="name">{user.name}</span>
      <span className="email">{user.email}</span>
    </div>
  );
};

// 集成测试
import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';

// 创建axios mock实例
const mockAxios = new MockAdapter(axios);

describe('UserList integration', () => {
  beforeEach(() => {
    mockAxios.reset();
  });
  
  test('should render user list when data is fetched successfully', async () => {
    // Mock API响应
    const mockUsers = [
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
    ];
    
    mockAxios.onGet('/api/users').reply(200, mockUsers);
    
    render(<UserList />);
    
    // 验证加载状态
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    
    // 等待数据加载完成并验证用户列表
    await waitFor(() => {
      expect(screen.getByText('Users')).toBeInTheDocument();
      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.getByText('john@example.com')).toBeInTheDocument();
      expect(screen.getByText('Jane Smith')).toBeInTheDocument();
      expect(screen.getByText('jane@example.com')).toBeInTheDocument();
    });
  });
  
  test('should display error message when fetch fails', async () => {
    // Mock API错误响应
    mockAxios.onGet('/api/users').reply(500);
    
    render(<UserList />);
    
    // 等待错误状态
    await waitFor(() => {
      expect(screen.getByText('Failed to fetch users')).toBeInTheDocument();
    });
  });
});`}</code></pre>
                </div>
              </div>
            </div>
          </motion.div>
        )}
        
        {/* E2E测试 */}
        {activeTab === "e2e" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className={`p-6 rounded-xl ${
              isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
            } shadow-lg space-y-4`}>
              <div className="flex items-center"><div className={`w-12 h-12 rounded-lg ${
                  isDark ? 'bg-indigo-900/40 text-indigo-400' : 'bg-indigo-100 text-indigo-600'
                } flex items-center justify-center mr-4`}>
                  <i className="fa-solid fa-globe text-2xl"></i>
                </div>
                <h2 className="text-3xl font-bold">E2E测试</h2>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300">
                端到端(E2E)测试是模拟真实用户操作，测试整个应用从前端到后端的完整流程的过程。
                E2E测试关注用户体验和业务流程的完整性，确保应用在真实环境中能够正常工作。
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">E2E测试的特点</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>测试完整的用户旅程和业务流程</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>在真实浏览器中运行，模拟真实用户操作</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>验证前端与后端服务的集成</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>测试应用的整体可用性和用户体验</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>执行速度较慢，维护成本较高</span>
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">E2E测试的最佳实践</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>关注核心业务流程和用户场景</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>编写可维护和可靠的测试用例</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>避免测试太多的边缘情况和细节</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>使用数据驱动的测试方法</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>在CI/CD流水线中自动化运行E2E测试</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-6 space-y-4">
                <h3 className="text-xl font-semibold">Cypress E2E测试示例</h3>
                <div className={`p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
                }`}>
                  <pre><code>{`// Cypress E2E测试示例
describe('Login and Dashboard Flow', () => {
  beforeEach(() => {
    // 在每个测试前访问登录页面
    cy.visit('/login');
  });
  
  it('should allow a valid user to login and view dashboard', () => {
    // 输入有效的用户名和密码
    cy.get('input[name="username"]').type('validuser');
    cy.get('input[name="password"]').type('validpassword{enter}');
    
    // 验证登录成功后重定向到仪表盘
    cy.url().should('include', '/dashboard');
    
    // 验证仪表盘页面的元素
    cy.contains('Welcome, validuser').should('be.visible');
    cy.get('.dashboard-stats').should('have.length', 4);
    cy.get('.recent-activities').should('be.visible');
  });
  
  it('should display error message for invalid credentials', () => {
    // 输入无效的用户名和密码
    cy.get('input[name="username"]').type('invaliduser');
    cy.get('input[name="password"]').type('invalidpassword{enter}');
    
    // 验证错误消息显示
    cy.get('.error-message')
      .should('be.visible')
      .and('contain', 'Invalid username or password');
    
    // 验证用户仍然在登录页面
    cy.url().should('include', '/login');
  });
  
  it('should allow user to navigate to profile from dashboard', () => {
    // 首先登录
    cy.login('validuser', 'validpassword');
    
    // 导航到个人资料页面
    cy.get('.user-menu').click();
    cy.get('.profile-link').click();
    
    // 验证个人资料页面
    cy.url().should('include', '/profile');
    cy.contains('User Profile').should('be.visible');
    cy.get('input[name="fullName"]').should('have.value', 'Valid User');
  });
  
  it('should allow user to logout and redirect to login page', () => {
    // 首先登录
    cy.login('validuser', 'validpassword');
    
    // 点击注销按钮
    cy.get('.user-menu').click();
    cy.get('.logout-button').click();
    
    // 验证重定向到登录页面
    cy.url().should('include', '/login');
    cy.contains('Please login to continue').should('be.visible');
  });
});

// Cypress自定义命令
Cypress.Commands.add('login', (username, password) => {
  cy.visit('/login');
  cy.get('input[name="username"]').type(username);
  cy.get('input[name="password"]').type(password);
  cy.get('button[type="submit"]').click();
  cy.url().should('include', '/dashboard');
});`}</code></pre>
                </div>
              </div>
              
              <div className="mt-6 space-y-4">
                <h3 className="text-xl font-semibold">推荐的E2E测试工具</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className={`p-4 rounded-lg ${
                    isDark ? 'bg-gray-700' : 'bg-gray-50'
                  } text-center`}>
                    <i className="fa-solid fa-cypress text-green-500 text-4xl mb-2"></i>
                    <h4 className="font-semibold">Cypress</h4>
                    <p className="text-sm mt-1 text-gray-600 dark:text-gray-300">现代化的E2E测试框架</p>
                  </div>
                  <div className={`p-4 rounded-lg ${
                    isDark ? 'bg-gray-700' : 'bg-gray-50'
                  } text-center`}>
                    <i className="fa-solid fa-play text-blue-500 text-4xl mb-2"></i>
                    <h4 className="font-semibold">Playwright</h4>
                    <p className="text-sm mt-1 text-gray-600 dark:text-gray-300">跨浏览器自动化测试框架</p>
                  </div>
                  <div className={`p-4 rounded-lg ${
                    isDark ? 'bg-gray-700' : 'bg-gray-50'
                  } text-center`}>
                    <i className="fa-solid fa-puppy text-yellow-500 text-4xl mb-2"></i>
                    <h4 className="font-semibold">Puppeteer</h4>
                    <p className="text-sm mt-1 text-gray-600 dark:text-gray-300">Chrome自动化工具库</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
        
        {/* 性能测试 */}
        {activeTab === "performance" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className={`p-6 rounded-xl ${
              isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
            } shadow-lg space-y-4`}>
              <div className="flex items-center">
                <div className={`w-12 h-12 rounded-lg ${
                  isDark ? 'bg-orange-900/40 text-orange-400' : 'bg-orange-100 text-orange-600'
                } flex items-center justify-center mr-4`}>
                  <i className="fa-solid fa-gauge-high text-2xl"></i>
                </div>
                <h2 className="text-3xl font-bold">性能测试</h2>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300">
                性能测试是评估应用程序性能特征的过程，包括加载时间、运行时性能和资源使用情况。
                性能测试确保应用能够在各种条件下快速响应并提供良好的用户体验。
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">性能测试的指标</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>首次内容绘制(FCP)</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>最大内容绘制(LCP)</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>首次输入延迟(FID)</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>累积布局偏移(CLS)</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>交互到下一个绘制(INP)</span>
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">性能测试的最佳实践</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>设定明确的性能目标和阈值</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>在真实环境和设备上测试性能</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>定期监控和测试性能变化</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>优化关键渲染路径</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fa-solid fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                      <span>使用自动化工具持续监测性能</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-6 space-y-4">
                <h3 className="text-xl font-semibold">性能测试示例</h3>
                <div className={`p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
                }`}>
                  <pre><code>{`// 使用Lighthouse进行自动化性能测试
const { lighthouse, pa11y, prepareAudit } = require('cypress-audit');
const { percySnapshot } = require('@percy/cypress');

// 在cypress/plugins/index.js中配置
module.exports = (on, config) => {
  on('before:browser:launch', (browser, launchOptions) => {
    prepareAudit(launchOptions);
  });

  on('task', {
    lighthouse: lighthouse(),
    pa11y: pa11y(),
  });
  
  on('task', {
    percySnapshot,
  });
  
  return config;
};

// 在cypress/support/commands.js中添加自定义命令
Cypress.Commands.add('lighthouse', lighthouse);
Cypress.Commands.add('pa11y', pa11y);

// 性能测试用例
describe('Performance Tests', () => {
  it('should have good performance score on homepage', () => {
    cy.visit('/');
    
    // 等待页面加载完成
    cy.get('header').should('be.visible');
    
    // 运行Lighthouse性能测试
    cy.lighthouse(
      {
        performance: 85, // 设定性能分数目标
        accessibility: 90,
        'best-practices': 90,
        seo: 85,
        pwa: 0,
      },
      {
        formFactor: 'desktop',
        screenEmulation: {
          mobile: false,
          disable: false,
          width: 1350,
          height: 940,
          deviceScaleFactor: 1,
          disabled: false,
        },
      }
    );
  });
  
  it('should meet core web vitals thresholds on product page', () => {
    cy.visit('/products/1');
    
    // 等待页面加载完成
    cy.get('.product-details').should('be.visible');
    
    // 使用Chrome DevTools Protocol测量性能指标
    cy.window().then((win) => {
      return win.performance.getEntriesByType('paint');
    }).then((paintEntries) => {
      const firstContentfulPaint = paintEntries.find(
        (entry) => entry.name === 'first-contentful-paint'
      );
      
      const largestContentfulPaint = paintEntries.find(
        (entry) => entry.name === 'largest-contentful-paint'
      );
      
      // 验证FCP和LCP是否符合性能标准
      expect(firstContentfulPaint.startTime).to.be.lessThan(1000);
      expect(largestContentfulPaint.startTime).to.be.lessThan(2500);
    });
  });
});`}</code></pre>
                </div>
              </div>
              
              <div className="mt-6 space-y-4">
                <h3 className="text-xl font-semibold">推荐的性能测试工具</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className={`p-4 rounded-lg ${
                    isDark ? 'bg-gray-700' : 'bg-gray-50'
                  } text-center`}>
                    <i className="fa-solid fa-lightbulb text-yellow-500 text-4xl mb-2"></i>
                    <h4 className="font-semibold">Lighthouse</h4>
                    <p className="text-sm mt-1 text-gray-600 dark:text-gray-300">Google开发的网页质量评估工具</p>
                  </div>
                  <div className={`p-4 rounded-lg ${
                    isDark ? 'bg-gray-700' : 'bg-gray-50'
                  } text-center`}>
                    <i className="fa-solid fa-chart-line text-blue-500 text-4xl mb-2"></i>
                    <h4 className="font-semibold">WebPageTest</h4>
                    <p className="text-sm mt-1 text-gray-600 dark:text-gray-300">网站性能测试和分析工具</p>
                  </div>
                  <div className={`p-4 rounded-lg ${
                    isDark ? 'bg-gray-700' : 'bg-gray-50'
                  } text-center`}>
                    <i className="fa-solid fa-server text-green-500 text-4xl mb-2"></i>
                    <h4 className="font-semibold">Chrome DevTools</h4>
                    <p className="text-sm mt-1 text-gray-600 dark:text-gray-300">浏览器内置的开发和调试工具</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}