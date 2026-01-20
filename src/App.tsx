import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import KnowledgeBase from "@/pages/KnowledgeBase";
import ImplementationGuide from "@/pages/ImplementationGuide";
import WorkflowGuide from "@/pages/WorkflowGuide";
import TestingTypes from "@/pages/TestingTypes";
import CiCdPipeline from "@/pages/CiCdPipeline";
import CaseStudies from "@/pages/CaseStudies";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useTheme } from "@/hooks/useTheme";
import { useState } from "react";

export default function App() {
  const { theme, toggleTheme, isDark } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      <Header 
        isDark={isDark} 
        toggleTheme={toggleTheme}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      
      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/knowledge-base" element={<KnowledgeBase />} />
          <Route path="/implementation-guide" element={<ImplementationGuide />} />
          <Route path="/workflow-guide" element={<WorkflowGuide />} />
          <Route path="/testing-types" element={<TestingTypes />} />
          <Route path="/ci-cd-pipeline" element={<CiCdPipeline />} />
          <Route path="/case-studies" element={<CaseStudies />} />
        </Routes>
      </main>
      
      <Footer isDark={isDark} />
    </div>
  );
}
