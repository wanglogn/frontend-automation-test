import { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";

export default function CiCdPipeline() {
  const { isDark } = useTheme();
  const [activePlatform, setActivePlatform] = useState("github");
  
  // CI/CD平台选项
  const platforms = [
    { id: "github", name: "GitHub Actions" },
    { id: "gitlab", name: "GitLab CI/CD" },
    { id: "jenkins", name: "Jenkins" },
    { id: "circleci", name: "CircleCI" }
  ];
  
  // CI/CD流水线阶段
  const pipelineStages = [
    {
      name: "代码提交",
      description: "开发者将代码提交到版本控制系统",
      icon: "fa-code-commit",
      color: "blue"
    },
    {
      name: "代码分析",
      description: "运行代码质量检查、静态分析和安全扫描",
      icon: "fa-code-branch",
      color: "purple"
    },
    {
      name: "构建",
      description: "安装依赖、编译代码和构建应用",
      icon: "fa-wrench",
      color: "yellow"
    },
    {
      name: "测试",
      description: "运行单元测试、组件测试和集成测试",
      icon: "fa-vial",
      color: "green"
    },
    {
      name: "部署",
      description: "将通过测试的应用部署到目标环境",
      icon: "fa-rocket",
      color: "red"
    },
    {
      name: "监控",
      description: "监控应用性能和收集用户反馈",
      icon: "fa-chart-line",
      color: "indigo"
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
      red: "bg-red-500 dark:bg-red-600"
    };
    
    return colorMap[color as keyof typeof colorMap] || "bg-blue-500 dark:bg-blue-600";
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
        <h1 className="text-4xl md:text-5xl font-bold">CI/CD流水线与自动化测试</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          实现持续集成和持续部署，自动化运行测试，提高开发效率和代码质量
        </p>
      </motion.div>
      
      {/* CI/CD平台选择器 */}
      <div className="flex justify-center mb-8">
        <div className="inline-flex rounded-full p-1 shadow-md">
          {platforms.map((platform) => (
            <button
              key={platform.id}
              onClick={() => setActivePlatform(platform.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activePlatform === platform.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : isDark
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {platform.name}
            </button>
          ))}
        </div>
      </div>
      
      {/* 平台配置内容 */}
      <motion.div
        key={activePlatform}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`p-6 rounded-xl ${
          isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
        } shadow-lg`}
      >
        {/* GitHub Actions 配置 */}
        {activePlatform === "github" && (
          <div className="space-y-6">
            <div className="flex items-center">
              <div className={`w-12 h-12 rounded-lg bg-gray-900 text-white flex items-center justify-center mr-4`}>
                <i className="fa-brands fa-github text-2xl"></i>
              </div>
              <h2 className="text-3xl font-bold">GitHub Actions 配置</h2>
            </div>
            
            <p className="text-gray-600 dark:text-gray-300">
              GitHub Actions 是 GitHub 提供的 CI/CD 服务，允许你在代码仓库中直接定义和运行自动化工作流。
              以下是如何配置 GitHub Actions 来运行前端自动化测试。
            </p>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">基础测试工作流</h3>
                <div className={`p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
                }`}>
                  <pre><code>{`# .github/workflows/test.yml
name: Run Tests

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    name: Test on Node.js
    runs-on: ubuntu-latest
    
    strategy:
      matrix:
        node-version: [16.x, 18.x]
        
    steps:
      - name: Checkout repository
        uses: actions/checkout@v3
        
      - name: Use Node.js \${{ matrix.node-version }}
        uses: actions/setup-node@v3
        with:
          node-version: \${{ matrix.node-version }}
          cache: 'npm'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run tests
        run: npm test`}</code></pre>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-3">包含测试覆盖率的工作流</h3>
                <div className={`p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
                }`}>
                  <pre><code>{`# .github/workflows/coverage.yml
name: Test with Coverage

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    name: Test with Coverage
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
        
      - name: Run tests with coverage
        run: npm test -- --coverage
        
      - name: Upload coverage to Codecov
        uses: codecov/codecov-action@v3
        with:
          token: \${{ secrets.CODECOV_TOKEN }}`}</code></pre>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-3">完整的CI/CD工作流</h3>
                <div className={`p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
                }`}>
                  <pre><code>{`# .github/workflows/ci-cd.yml
name: CI/CD Pipeline

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build-and-test:
    name: Build and Test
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
        
      - name: Build project
        run: npm run build
        
      - name: Upload build artifact
        uses: actions/upload-artifact@v3
        with:
          name: build
          path: dist
          
  deploy:
    name: Deploy to Production
    runs-on: ubuntu-latest
    needs: build-and-test
    if: github.ref == 'refs/heads/main'
    
    steps:
      - name: Download build artifact
        uses: actions/download-artifact@v3
        with:
          name: build
          path: dist
          
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: \${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist`}</code></pre>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* GitLab CI/CD 配置 */}
        {activePlatform === "gitlab" && (
          <div className="space-y-6">
            <div className="flex items-center">
              <div className={`w-12 h-12 rounded-lg bg-gray-900 text-white flex items-center justify-center mr-4`}>
                <i className="fa-brands fa-gitlab text-2xl"></i>
              </div>
              <h2 className="text-3xl font-bold">GitLab CI/CD 配置</h2>
            </div>
            
            <p className="text-gray-600 dark:text-gray-300">
              GitLab CI/CD 是 GitLab 集成的持续集成和持续部署服务，通过在仓库根目录创建 .gitlab-ci.yml 文件来定义自动化流水线。
            </p>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">基础测试配置</h3>
                <div className={`p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
                }`}>
                  <pre><code>{`# .gitlab-ci.yml
image: node:18

stages:
  - test

test:
  stage: test
  script:
    - npm ci
    - npm test
  artifacts:
    reports:
      junit: junit.xml`}</code></pre>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-3">完整的CI/CD配置</h3>
                <div className={`p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
                }`}>
                  <pre><code>{`# .gitlab-ci.yml
image: node:18

stages:
  - test
  - build
  - deploy

cache:
  paths:
    - node_modules/
    - .npm/

test:
  stage: test
  script:
    - npm ci
    - npm run lint
    - npm test -- --coverage
  coverage: /All files[^|]*\|[^|]*\s+([\d\.]+)/
  artifacts:
    reports:
      junit: junit.xml
      coverage_report:
        coverage_format: cobertura
        path: coverage/cobertura-coverage.xml

build:
  stage: build
  script:
    - npm ci
    - npm run build
  artifacts:
    paths:
      - dist/
  only:
    - main

deploy_staging:
  stage: deploy
  script:
    - echo "Deploying to staging environment"
    - rsync -av --delete dist/ user@staging-server:/var/www/html/
  environment:
    name: staging
  only:
    - main
  except:
    - tags

deploy_production:
  stage: deploy
  script:
    - echo "Deploying to production environment"
    - rsync -av --delete dist/ user@production-server:/var/www/html/
  environment:
    name: production
  only:
    - tags
  when: manual`}</code></pre>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Jenkins 配置 */}
        {activePlatform === "jenkins" && (
          <div className="space-y-6">
            <div className="flex items-center">
              <div className={`w-12 h-12 rounded-lg bg-gray-900 text-white flex items-center justify-center mr-4`}>
                <i className="fa-brands fa-jenkins text-2xl"></i>
              </div>
              <h2 className="text-3xl font-bold">Jenkins 配置</h2>
            </div>
            
            <p className="text-gray-600 dark:text-gray-300">
              Jenkins 是一个开源的自动化服务器，可以用来设置和运行持续集成和持续部署流水线。
              以下是如何配置 Jenkins 来运行前端自动化测试。
            </p>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Jenkinsfile 示例</h3>
                <div className={`p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
                }`}>
                  <pre><code>{`// Jenkinsfile
pipeline {
    agent any
    
    tools {
        nodejs 'NodeJS 18'
    }
    
    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }
        
        stage('Lint') {
            steps {
                sh 'npm run lint'
            }
        }
        
        stage('Test') {
            steps {
                sh 'npm test -- --coverage'
            }
            post {
                always {
                    junit '**/junit.xml'
                    jacoco(
                        execPattern: '**/coverage/jacoco.exec',
                        classPattern: '**/classes',
                        sourcePattern: '**/src',
                        exclusionPattern: '**/test/**'
                    )
                }
            }
        }
        
        stage('Build') {
            steps {
                sh 'npm run build'
            }
            post {
                success {
                    archiveArtifacts artifacts: 'dist/**', fingerprint: true
                }
            }
        }
        
        stage('Deploy to Staging') {
            when {
                branch 'main'
            }
            steps {
                sh 'echo "Deploying to staging environment"'
                // 添加部署到测试环境的命令
            }
        }
        
        stage('Deploy to Production') {
            when {
                tag 'v*'
            }
            steps {
                input message: 'Deploy to production?', ok: 'Deploy'
                sh 'echo "Deploying to production environment"'
                // 添加部署到生产环境的命令
            }
        }
    }
    
    post {
        always {
            cleanWs(cleanWhenNotBuilt: false,
                   deleteDirs: true,
                   disableDeferredWipeout: true,
                   notFailBuild: true,
                   patterns: [[pattern: 'node_modules/', type: 'EXCLUDE']])
        }
        success {
            slackSend channel: '#deployments',
                      color: 'good',
                      message: "Pipeline success: \${currentBuild.fullDisplayName}"
        }
        failure {
            slackSend channel: '#deployments',
                      color: 'danger',
                      message: "Pipeline failed: \${currentBuild.fullDisplayName}"
        }
    }
}`}</code></pre>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* CircleCI 配置 */}
        {activePlatform === "circleci" && (
          <div className="space-y-6">
            <div className="flex items-center">
              <div className={`w-12 h-12 rounded-lg bg-gray-900 text-white flex items-center justify-center mr-4`}>
                <i className="fa-solid fa-circle text-2xl"></i>
              </div>
              <h2 className="text-3xl font-bold">CircleCI 配置</h2>
            </div>
            
            <p className="text-gray-600 dark:text-gray-300">
              CircleCI 是一个云端的持续集成和持续部署平台，通过在仓库根目录创建 .circleci/config.yml 文件来定义流水线。
            </p>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">基础测试配置</h3>
                <div className={`p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
                }`}>
                  <pre><code>{`# .circleci/config.yml
version: 2.1

jobs:
  test:
    docker:
      - image: cimg/node:18.12
    steps:
      - checkout
      - restore_cache:
          keys:
            - v1-dependencies-{{ checksum "package-lock.json" }}
            - v1-dependencies-
      - run: npm ci
      - save_cache:
          paths:
            - node_modules
          key: v1-dependencies-{{ checksum "package-lock.json" }}
      - run: npm test

workflows:
  test:
    jobs:
      - test`}</code></pre>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-3">完整的CI/CD配置</h3>
                <div className={`p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
                }`}>
                  <pre><code>{`# .circleci/config.yml
version: 2.1

orbs:
  node: circleci/node@5.0.2
  codecov: codecov/codecov@3.2.4
  aws-s3: circleci/aws-s3@3.0.0

jobs:
  test:
    docker:
      - image: cimg/node:18.12
    steps:
      - checkout
      - node/install-packages:
          pkg-manager: npm
          cache-path: ~/.npm
          override-ci-command: npm ci
      - run: npm run lint
      - run: npm test -- --coverage
      - codecov/upload:
          file: ./coverage/lcov.info
      - persist_to_workspace:
          root: .
          paths:
            - .

  build:
    docker:
      - image: cimg/node:18.12
    steps:
      - attach_workspace:
          at: .
      - run: npm run build
      - persist_to_workspace:
          root: .
          paths:
            - dist

  deploy-staging:
    docker:
      - image: cimg/base:stable
    steps:
      - attach_workspace:
          at: .
      - aws-s3/sync:
          from: dist
          to: 's3://staging-bucket-name'
          aws-access-key-id: \${AWS_ACCESS_KEY_ID}
          aws-secret-access-key: \${AWS_SECRET_ACCESS_KEY}
          aws-region: 'us-east-1'
          arguments: |
            --acl public-read
            --follow-symlinks

  deploy-production:
    docker:
      - image: cimg/base:stable
    steps:
      - attach_workspace:
          at: .
      - aws-s3/sync:
          from: dist
          to: 's3://production-bucket-name'
          aws-access-key-id: \${AWS_ACCESS_KEY_ID}
          aws-secret-access-key: \${AWS_SECRET_ACCESS_KEY}
          aws-region: 'us-east-1'
          arguments: |
            --acl public-read
            --follow-symlinks

workflows:
  build-and-deploy:
    jobs:
      - test
      - build:
          requires:
            - test
      - deploy-staging:
          requires:
            - build
          filters:
            branches:
              only: main
      - hold:
          type: approval
          requires:
            - deploy-staging
          filters:
            branches:
              only: main
      - deploy-production:
          requires:
            - hold
          filters:
            branches:
              only: main`}</code></pre>
                </div>
              </div>
            </div>
          </div>
        )}
      </motion.div>
      
      {/* CI/CD流水线流程 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className={`p-6 rounded-xl mt-8 ${
          isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-50'
        }`}
      >
        <h2 className="text-2xl font-bold text-center mb-8">CI/CD流水线流程</h2>
        
        <div className="relative">
          {/* 连接线 */}
          <div className="hidden md:block absolute top-1/2 left-8 right-8 h-1 bg-gray-300 dark:bg-gray-700 -translate-y-1/2 z-0"></div>
          
          {/* 流程阶段 */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4 relative z-10">
            {pipelineStages.map((stage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
                className="flex flex-col items-center"
              >
                <div className={`w-16 h-16 rounded-full ${getColorClass(stage.color)} flex items-center justify-center text-white mb-4 shadow-lg`}>
                  <i className={`fa-solid ${stage.icon} text-2xl`}></i>
                </div>
                <p className="text-center font-medium mb-1">{stage.name}</p>
                <p className="text-center text-sm text-gray-600 dark:text-gray-300">{stage.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
      
      {/* 最佳实践 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="space-y-6"
      >
        <h2 className="text-3xl font-bold text-center">CI/CD 最佳实践</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "自动化一切",
              description: "尽可能自动化所有可以自动化的流程，包括测试、构建、部署和监控。",
              icon: "fa-magic"
            },
            {
              title: "快速反馈",
              description: "确保CI/CD流水线能够快速提供反馈，让开发人员能够及时修复问题。",
              icon: "fa-bell"
            },
            {
              title: "小而频繁的变更",
              description: "鼓励开发者提交小而频繁的变更，而不是大型的一次性变更。",
              icon: "fa-code-commit"
            },
            {
              title: "测试驱动开发",
              description: "在编写代码之前先编写测试，确保代码从一开始就有良好的测试覆盖。",
              icon: "fa-vial"
            },
            {
              title: "版本控制配置",
              description: "将CI/CD配置文件放在版本控制系统中，确保配置的可追踪性和一致性。",
              icon: "fa-git"
            },
            {
              title: "环境一致性",
              description: "确保所有环境（开发、测试、生产）尽可能一致，减少环境差异导致的问题。",
              icon: "fa-server"
            },
            {
              title: "安全性集成",
              description: "在CI/CD流水线中集成安全扫描和检查，确保代码的安全性。",
              icon: "fa-shield-halved"
            },
            {
              title: "渐进式部署",
              description: "采用渐进式部署策略（如金丝雀发布、A/B测试）降低部署风险。",
              icon: "fa-rocket"
            },
            {
              title: "监控与可观测性",
              description: "在部署后持续监控应用性能和用户体验，及时发现和解决问题。",
              icon: "fa-eye"
            }
          ].map((practice, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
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
      </motion.div>
    </div>
  );
}