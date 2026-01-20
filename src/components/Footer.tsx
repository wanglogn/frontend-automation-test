import { Link } from "react-router-dom";

interface FooterProps {
  isDark: boolean;
}

export const Footer: React.FC<FooterProps> = ({ isDark }) => {
  return (
    <footer className={`py-8 ${isDark ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-600'} transition-colors duration-300`}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDark ? 'bg-blue-600' : 'bg-blue-500'}`}>
                <i className="fa-solid fa-vial text-white"></i>
              </div>
              <span className="text-xl font-bold">前端自动化测试</span>
            </div>
            <p className="mb-4">
              提供全面的前端自动化测试知识、实践指南和最佳实践，帮助开发者构建高质量的前端应用。
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-500 transition-colors">
                <i className="fa-brands fa-github"></i>
              </a>
              <a href="#" className="hover:text-blue-500 transition-colors">
                <i className="fa-brands fa-twitter"></i>
              </a>
              <a href="#" className="hover:text-blue-500 transition-colors">
                <i className="fa-brands fa-linkedin"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">快速导航</h3>
      <ul className="space-y-2">
        <li><Link to="/" className="hover:text-blue-500 transition-colors">首页</Link></li>
        <li><Link to="/knowledge-base" className="hover:text-blue-500 transition-colors">技术知识库</Link></li>
        <li><Link to="/implementation-guide" className="hover:text-blue-500 transition-colors">实现指南</Link></li>
        <li><Link to="/workflow-guide" className="hover:text-blue-500 transition-colors">工作流程</Link></li>
        <li><Link to="/testing-types" className="hover:text-blue-500 transition-colors">测试类型</Link></li>
        <li><Link to="/ci-cd-pipeline" className="hover:text-blue-500 transition-colors">CI/CD</Link></li><li><Link to="/case-studies" className="hover:text-blue-500 transition-colors">真实案例</Link></li>
      </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">联系我们</h3>
            <p className="mb-2">有任何问题或建议？请随时联系我们。</p>
            <div className="space-y-2">
              <a href="mailto:contact@frontend-testing.com" className="flex items-center space-x-2 hover:text-blue-500 transition-colors">
                <i className="fa-solid fa-envelope"></i>
                <span>contact@frontend-testing.com</span>
              </a>
              <a href="tel:+8612345678901" className="flex items-center space-x-2 hover:text-blue-500 transition-colors">
                <i className="fa-solid fa-phone"></i>
                <span>+86 123 4567 8901</span>
              </a>
            </div>
          </div>
        </div>
        
        <div className={`mt-8 pt-6 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'} text-center text-sm`}>
          <p>© {new Date().getFullYear()} 前端自动化测试指南. 保留所有权利.</p>
        </div>
      </div>
    </footer>
  );
};