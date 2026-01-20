import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";
import { toast } from "sonner";
import { Link } from "react-router-dom";

export default function ImplementationGuide() {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState("setup");
  const codeRefs = useRef<{ [key: string]: HTMLPreElement | null }>({});
  
  // 实现指南的主要章节
  const tabs = [
    { id: "setup", label: "环境搭建" },
    { id: "unit", label: "单元测试实现" },
    { id: "component", label: "组件测试实现" },
    { id: "e2e", label: "E2E测试实现" },
    { id: "ci", label: "CI集成" }
  ];
  
  // 复制代码到剪贴板
  const copyToClipboard = (codeId: string) => {
    const codeElement = codeRefs.current[codeId];
    if (codeElement) {
      navigator.clipboard.writeText(codeElement.textContent || "");
      toast("代码已复制到剪贴板！");
    }
  };
  
  return (
    <div className="space-y-8">
      {/* 页面标题 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl md:text-5xl font-bold">前端自动化测试实现指南</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          通过详细的代码示例和实现方法，学习如何在实际项目中应用自动化测试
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
        {/* 环境搭建 */}
        {activeTab === "setup" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center">
                <i className="fa-solid fa-laptop-code text-blue-600 dark:text-blue-400 mr-2"></i>
                项目初始化与依赖安装
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                首先，我们需要在项目中安装必要的测试工具和依赖。以React项目为例，我们通常会使用Jest作为测试框架，
                配合React Testing Library进行组件测试。
              </p>
              
              <div className="relative">
                <pre 
                  ref={el => codeRefs.current["setup-npm"] = el}
                  className={`p-4 rounded-lg overflow-x-auto ${
                    isDark ? 'bg-gray-800 text-gray-100' : 'bg-gray-50 text-gray-800'
                  }`}
                >
                  <code>{`# 使用npm安装
npm install --save-dev jest @testing-library/react @testing-library/jest-dom @types/jest babel-jest

# 或者使用yarn
yarn add --dev jest @testing-library/react @testing-library/jest-dom @types/jest babel-jest`}</code>
                </pre>
                <button
                  onClick={() => copyToClipboard("setup-npm")}
                  className="absolute top-2 right-2 p-2 rounded-md bg-gray-700/50 hover:bg-gray-700 text-white opacity-70 hover:opacity-100 transition-opacity"
                  aria-label="复制代码"
                >
                  <i className="fa-regular fa-copy"></i>
                </button>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300">
                接下来，我们需要在项目根目录创建Jest的配置文件：
              </p>
              
              <div className="relative">
                <pre 
                  ref={el => codeRefs.current["setup-jest-config"] = el}
                  className={`p-4 rounded-lg overflow-x-auto ${
                    isDark ? 'bg-gray-800 text-gray-100' : 'bg-gray-50 text-gray-800'
                  }`}
                >
                  <code>{`// jest.config.js
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['@testing-library/jest-dom/extend-expect'],
  moduleNameMapping: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
    '^.+\\.(js|jsx)$': 'babel-jest',
  },
  collectCoverageFrom: [
    'src/**/*.{ts,tsx,js,jsx}',
    '!src/**/*.d.ts',
    '!src/index.tsx',
  ],
};`}</code>
                </pre>
                <button
                  onClick={() => copyToClipboard("setup-jest-config")}
                  className="absolute top-2 right-2 p-2 rounded-md bg-gray-700/50 hover:bg-gray-700 text-white opacity-70 hover:opacity-100 transition-opacity"
                  aria-label="复制代码"
                >
                  <i className="fa-regular fa-copy"></i>
                </button>
              </div>
            </div>
            
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center">
                <i className="fa-solid fa-file-code text-blue-600 dark:text-blue-400 mr-2"></i>
                配置Babel（如需要）
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                如果你的项目使用了现代JavaScript特性或TypeScript，可能需要配置Babel以确保Jest能够正确转换代码：
              </p>
              
              <div className="relative">
                <pre 
                  ref={el => codeRefs.current["setup-babel"] = el}
                  className={`p-4 rounded-lg overflow-x-auto ${
                    isDark ? 'bg-gray-800 text-gray-100' : 'bg-gray-50 text-gray-800'
                  }`}
                >
                  <code>{`// babel.config.js
module.exports = {
  presets: [
    '@babel/preset-env',
    '@babel/preset-react',
    '@babel/preset-typescript'
  ],
  plugins: [
    '@babel/plugin-transform-runtime',
    '@babel/plugin-proposal-class-properties',
    '@babel/plugin-proposal-object-rest-spread'
  ]
};`}</code>
                </pre>
                <button
                  onClick={() => copyToClipboard("setup-babel")}
                  className="absolute top-2 right-2 p-2 rounded-md bg-gray-700/50 hover:bg-gray-700 text-white opacity-70 hover:opacity-100 transition-opacity"
                  aria-label="复制代码"
                >
                  <i className="fa-regular fa-copy"></i>
                </button>
              </div>
            </div>
            
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center">
                <i className="fa-solid fa-check-square text-blue-600 dark:text-blue-400 mr-2"></i>
                创建第一个测试文件
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                现在，让我们创建一个简单的测试文件来验证我们的测试环境是否配置正确：
              </p>
              
              <div className="relative">
                <pre 
                  ref={el => codeRefs.current["setup-first-test"] = el}
                  className={`p-4 rounded-lg overflow-x-auto ${
                    isDark ? 'bg-gray-800 text-gray-100' : 'bg-gray-50 text-gray-800'
                  }`}
                >
                  <code>{`// src/tests/example.test.ts
test('should pass basic test', () => {
  expect(1 + 1).toBe(2);
});`}</code>
                </pre>
                <button
                  onClick={() => copyToClipboard("setup-first-test")}
                  className="absolute top-2 right-2 p-2 rounded-md bg-gray-700/50 hover:bg-gray-700 text-white opacity-70 hover:opacity-100 transition-opacity"
                  aria-label="复制代码"
                >
                  <i className="fa-regular fa-copy"></i>
                </button>
              </div>
              
              <div className="relative">
                <pre 
                  ref={el => codeRefs.current["setup-scripts"] = el}
                  className={`p-4 rounded-lg overflow-x-auto ${
                    isDark ? 'bg-gray-800 text-gray-100' : 'bg-gray-50 text-gray-800'
                  }`}
                >
                  <code>{`// package.json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  }
}`}</code>
                </pre>
                <button
                  onClick={() => copyToClipboard("setup-scripts")}
                  className="absolute top-2 right-2 p-2 rounded-md bg-gray-700/50 hover:bg-gray-700 text-white opacity-70 hover:opacity-100 transition-opacity"
                  aria-label="复制代码"
                >
                  <i className="fa-regular fa-copy"></i>
                </button>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300">
                运行 <code className="px-2 py-1 rounded bg-gray-200 dark:bg-gray-700">npm test</code> 或 
                <code className="px-2 py-1 rounded bg-gray-200 dark:bg-gray-700"> yarn test</code> 来执行测试。
              </p>
            </div>
          </motion.div>
        )}
        
        {/* 单元测试实现 */}
        {activeTab === "unit" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center">
                <i className="fa-solid fa-code text-blue-600 dark:text-blue-400 mr-2"></i>
                函数单元测试
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                单元测试的主要目标是测试独立的函数或方法，确保它们在各种情况下都能按预期工作。
                以下是一些常见的函数单元测试示例：
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold">被测试函数</h3>
                  <div className="relative">
                    <pre 
                      ref={el => codeRefs.current["unit-function"] = el}
                      className={`p-4 rounded-lg overflow-x-auto ${
                        isDark ? 'bg-gray-800 text-gray-100' : 'bg-gray-50 text-gray-800'
                      }`}
                    >
                      <code>{`// src/utils/math.ts
export const add = (a: number, b: number): number => {
  return a + b;
};

export const subtract = (a: number, b: number): number => {
  return a - b;
};

export const multiply = (a: number, b: number): number => {
  return a * b;
};

export const divide = (a: number, b: number): number => {
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
};`}</code>
                    </pre>
                    <button
                      onClick={() => copyToClipboard("unit-function")}
                      className="absolute top-2 right-2 p-2 rounded-md bg-gray-700/50 hover:bg-gray-700 text-white opacity-70 hover:opacity-100 transition-opacity"
                      aria-label="复制代码"
                    >
                      <i className="fa-regular fa-copy"></i>
                    </button>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold">单元测试用例</h3>
                  <div className="relative">
                    <pre 
                      ref={el => codeRefs.current["unit-test"] = el}
                      className={`p-4 rounded-lg overflow-x-auto ${
                        isDark ? 'bg-gray-800 text-gray-100' : 'bg-gray-50 text-gray-800'
                      }`}
                    >
                      <code>{`// src/utils/math.test.ts
import { add, subtract, multiply, divide } from './math';

describe('math functions', () => {
  describe('add', () => {
    test('should add two positive numbers', () => {
      expect(add(1, 2)).toBe(3);
    });
    
    test('should add positive and negative numbers', () => {
      expect(add(5, -3)).toBe(2);
    });
    
    test('should add zero', () => {
      expect(add(10, 0)).toBe(10);
    });
  });
  
  describe('subtract', () => {
    test('should subtract two positive numbers', () => {
      expect(subtract(5, 2)).toBe(3);
    });
  });
  
  describe('multiply', () => {
    test('should multiply two positive numbers', () => {
      expect(multiply(3, 4)).toBe(12);
    });
  });
  
  describe('divide', () => {
    test('should divide two positive numbers', () => {
      expect(divide(10, 2)).toBe(5);
    });
    
    test('should throw error when dividing by zero', () => {
      expect(() => divide(10, 0)).toThrow('Cannot divide by zero');
    });
  });
});`}</code>
                    </pre>
                    <button
                      onClick={() => copyToClipboard("unit-test")}
                      className="absolute top-2 right-2 p-2 rounded-md bg-gray-700/50 hover:bg-gray-700 text-white opacity-70 hover:opacity-100 transition-opacity"
                      aria-label="复制代码"
                    >
                      <i className="fa-regular fa-copy"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center">
                <i className="fa-solid fa-microchip text-blue-600 dark:text-blue-400 mr-2"></i>
                Mock 函数与依赖
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                当测试依赖外部资源或复杂逻辑时，我们可以使用 Mock 来模拟这些依赖，使测试更加可控和高效。
              </p>
              
              <div className="relative">
                <pre 
                  ref={el => codeRefs.current["unit-mock"] = el}
                  className={`p-4 rounded-lg overflow-x-auto ${
                    isDark ? 'bg-gray-800 text-gray-100' : 'bg-gray-50 text-gray-800'
                  }`}
                >
                  <code>{`// src/services/userService.ts
export const fetchUser = async (userId: string) => {
  const response = await fetch(\`https://api.example.com/users/\${userId}\`);
  if (!response.ok) {
    throw new Error('User not found');
  }
  return response.json();
};

// src/services/userService.test.ts
import { fetchUser } from './userService';

// Mock fetch API
global.fetch = jest.fn();

const mockFetch = global.fetch as jest.MockedFunction<typeof fetch>;

describe('userService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  
  describe('fetchUser', () => {
    test('should return user data when fetch is successful', async () => {
      const mockUser = { id: '1', name: 'John Doe', email: 'john@example.com' };
      
      mockFetch.mockResolvedValue({
        ok: true,
        json: jest.fn().mockResolvedValue(mockUser)
      } as Response);
      
      const user = await fetchUser('1');
      
      expect(user).toEqual(mockUser);
      expect(mockFetch).toHaveBeenCalledWith('https://api.example.com/users/1');
      expect(mockFetch).toHaveBeenCalledTimes(1);
    });
    
    test('should throw error when fetch fails', async () => {
      mockFetch.mockResolvedValue({
        ok: false
      } as Response);
      
      await expect(fetchUser('1')).rejects.toThrow('User not found');
    });
    
    test('should throw error when fetch throws', async () => {
      mockFetch.mockRejectedValue(new Error('Network error'));
      
      await expect(fetchUser('1')).rejects.toThrow('Network error');
    });
  });
});`}</code>
                </pre>
                <button
                  onClick={() => copyToClipboard("unit-mock")}
                  className="absolute top-2 right-2 p-2 rounded-md bg-gray-700/50 hover:bg-gray-700 text-white opacity-70 hover:opacity-100 transition-opacity"
                  aria-label="复制代码"
                >
                  <i className="fa-regular fa-copy"></i>
                </button>
              </div>
            </div>
          </motion.div>
        )}
        
         {/* 查看真实案例，了解完整的测试实现 */}
         <div className={`p-4 rounded-lg ${isDark ? 'bg-blue-900/20' : 'bg-blue-50'} mt-6 border border-blue-200 dark:border-blue-800`}>
           <p className="flex items-center text-gray-700 dark:text-gray-300">
             <i className="fa-solid fa-lightbulb text-blue-500 mr-2"></i>
             想要了解更完整的测试实现？请查看我们的 
             <Link to="/case-studies" className="text-blue-600 dark:text-blue-400 font-medium mx-1 hover:underline">真实案例</Link>
             页面，那里有完整的可运行代码和详细解释。
           </p>
         </div>
        
        {/* 组件测试实现 */}
        {activeTab === "component" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center">
                <i className="fa-solid fa-square-plus text-blue-600 dark:text-blue-400 mr-2"></i>
                React 组件测试基础
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                使用 React Testing Library 测试 React 组件时，我们应该关注组件的行为和输出，而不是内部实现细节。
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold">被测试组件</h3>
                  <div className="relative">
                    <pre 
                      ref={el => codeRefs.current["component-simple"] = el}
                      className={`p-4 rounded-lg overflow-x-auto ${
                        isDark ? 'bg-gray-800 text-gray-100' : 'bg-gray-50 text-gray-800'
                      }`}
                    >
                      <code>{`// src/components/Greeting.tsx
import React from 'react';

interface GreetingProps {
  name: string;
  onGreet?: () => void;
}

export const Greeting: React.FC<GreetingProps> = ({ name, onGreet }) => {
  return (
    <div className="greeting">
      <h1>Hello, {name}!</h1>
      <p>Welcome to our website.</p>
      {onGreet && (
        <button onClick={onGreet}>Say Hello</button>
      )}
    </div>
  );
};`}</code>
                    </pre>
                    <button
                      onClick={() => copyToClipboard("component-simple")}
                      className="absolute top-2 right-2 p-2 rounded-md bg-gray-700/50 hover:bg-gray-700 text-white opacity-70 hover:opacity-100 transition-opacity"
                      aria-label="复制代码"
                    >
                      <i className="fa-regular fa-copy"></i>
                    </button>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold">组件测试用例</h3>
                  <div className="relative">
                    <pre 
                      ref={el => codeRefs.current["component-test"] = el}
                      className={`p-4 rounded-lg overflow-x-auto ${
                        isDark ? 'bg-gray-800 text-gray-100' : 'bg-gray-50 text-gray-800'
                      }`}
                    >
                      <code>{`// src/components/Greeting.test.tsx
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Greeting } from './Greeting';

describe('Greeting component', () => {
  test('should render greeting message with provided name', () => {
    render(<Greeting name="John" />);
    
    // 使用 screen.getByText 查询文本内容
    expect(screen.getByText('Hello, John!')).toBeInTheDocument();
    expect(screen.getByText('Welcome to our website.')).toBeInTheDocument();
  });
  
  test('should call onGreet callback when button is clicked', () => {
    const onGreetMock = jest.fn();render(<Greeting name="John" onGreet={onGreetMock} />);
    
    // 触发按钮点击事件
    fireEvent.click(screen.getByText('Say Hello'));
    
    // 验证回调函数被调用
    expect(onGreetMock).toHaveBeenCalledTimes(1);
  });
  
  test('should not render button when onGreet is not provided', () => {
    render(<Greeting name="John" />);
    
    // 验证按钮不存在
    expect(screen.queryByText('Say Hello')).not.toBeInTheDocument();
  });
});`}</code>
                    </pre>
                    <button
                      onClick={() => copyToClipboard("component-test")}
                      className="absolute top-2 right-2 p-2 rounded-md bg-gray-700/50 hover:bg-gray-700 text-white opacity-70 hover:opacity-100 transition-opacity"
                      aria-label="复制代码"
                    >
                      <i className="fa-regular fa-copy"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
        
        {/* E2E测试实现 */}
        {activeTab === "e2e" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center">
                <i className="fa-solid fa-globe text-blue-600 dark:text-blue-400 mr-2"></i>
                Cypress E2E 测试基础
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                Cypress 是一个现代化的 E2E 测试框架，可以直接在浏览器中运行测试，并提供了强大的自动化测试能力。
              </p>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">安装 Cypress</h3>
                <div className="relative">
                  <pre 
                    ref={el => codeRefs.current["e2e-install"] = el}
                    className={`p-4 rounded-lg overflow-x-auto ${
                      isDark ? 'bg-gray-800 text-gray-100' : 'bg-gray-50 text-gray-800'
                    }`}
                  >
                    <code>{`# 使用npm安装
npm install --save-dev cypress

# 或者使用yarn
yarn add --dev cypress

# 初始化Cypress（创建配置文件和示例测试）
npx cypress open`}</code>
                  </pre>
                  <button
                    onClick={() => copyToClipboard("e2e-install")}
                    className="absolute top-2 right-2 p-2 rounded-md bg-gray-700/50 hover:bg-gray-700 text-white opacity-70 hover:opacity-100 transition-opacity"
                    aria-label="复制代码"
                  >
                    <i className="fa-regular fa-copy"></i>
                  </button>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">编写第一个 Cypress 测试</h3>
                <div className="relative">
                  <pre 
                    ref={el => codeRefs.current["e2e-test"] = el}
                    className={`p-4 rounded-lg overflow-x-auto ${
                      isDark ? 'bg-gray-800 text-gray-100' : 'bg-gray-50 text-gray-800'
                    }`}
                  >
                    <code>{`// cypress/e2e/login.cy.ts
describe('Login Page', () => {
  beforeEach(() => {
    // 访问登录页面
    cy.visit('/login');
  });
  
  it('should display login form', () => {
    // 验证登录表单元素是否存在
    cy.get('input[name="username"]').should('exist');
    cy.get('input[name="password"]').should('exist');
    cy.get('button[type="submit"]').should('exist');
  });
  
  it('should allow user to login with valid credentials', () => {
    // 输入用户名和密码
    cy.get('input[name="username"]').type('testuser');
    cy.get('input[name="password"]').type('password123');
    
    // 提交表单
    cy.get('button[type="submit"]').click();
    
    // 验证登录成功后的跳转
    cy.url().should('include', '/dashboard');
    
    // 验证登录成功后的元素
    cy.contains('Welcome, testuser').should('exist');
  });
  
  it('should display error message with invalid credentials', () => {
    // 输入无效的用户名和密码
    cy.get('input[name="username"]').type('invaliduser');
    cy.get('input[name="password"]').type('wrongpassword');
    
    // 提交表单
    cy.get('button[type="submit"]').click();
    
    // 验证错误消息
    cy.contains('Invalid username or password').should('exist');
  });
});`}</code>
                  </pre>
                  <button
                    onClick={() => copyToClipboard("e2e-test")}
                    className="absolute top-2 right-2 p-2 rounded-md bg-gray-700/50 hover:bg-gray-700 text-white opacity-70 hover:opacity-100 transition-opacity"
                    aria-label="复制代码"
                  >
                    <i className="fa-regular fa-copy"></i>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
        
        {/* CI集成 */}
        {activeTab === "ci" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center">
                <i className="fa-solid fa-cogs text-blue-600 dark:text-blue-400 mr-2"></i>
                GitHub Actions 集成
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                GitHub Actions 是一个 CI/CD 平台，可以自动化构建、测试和部署流程。
                以下是如何配置 GitHub Actions 来运行前端自动化测试。
              </p>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">创建 GitHub Actions 工作流</h3>
                <div className="relative">
                  <pre 
                    ref={el => codeRefs.current["ci-github-actions"] = el}
                    className={`p-4 rounded-lg overflow-x-auto ${
                      isDark ? 'bg-gray-800 text-gray-100' : 'bg-gray-50 text-gray-800'
                    }`}
                  >
                    <code>{`# .github/workflows/ci.yml
name: CI Pipeline

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout repository
        uses: actions/checkout@v3
        
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run lint
        run: npm run lint
        
      - name: Run tests with coverage
        run: npm test -- --coverage
        
      - name: Upload coverage reports to Codecov
        uses: codecov/codecov-action@v3
        with:
          token: \${{ secrets.CODECOV_TOKEN }}`}</code>
                  </pre>
                  <button
                    onClick={() => copyToClipboard("ci-github-actions")}
                    className="absolute top-2 right-2 p-2 rounded-md bg-gray-700/50 hover:bg-gray-700 text-white opacity-70 hover:opacity-100 transition-opacity"
                    aria-label="复制代码"
                  >
                    <i className="fa-regular fa-copy"></i>
                  </button>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">配置 package.json 脚本</h3>
                <div className="relative">
                  <pre 
                    ref={el => codeRefs.current["ci-package-scripts"] = el}
                    className={`p-4 rounded-lg overflow-x-auto ${
                      isDark ? 'bg-gray-800 text-gray-100' : 'bg-gray-50 text-gray-800'
                    }`}
                  >
                    <code>{`// package.json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "jest",
    "test:coverage": "jest --coverage",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0"
  }
}`}</code>
                  </pre>
                  <button
                    onClick={() => copyToClipboard("ci-package-scripts")}
                    className="absolute top-2 right-2 p-2 rounded-md bg-gray-700/50 hover:bg-gray-700 text-white opacity-70 hover:opacity-100 transition-opacity"
                    aria-label="复制代码"
                  >
                    <i className="fa-regular fa-copy"></i>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}