import React, { useState, useEffect } from 'react';
import {
  Code2, Rocket, Brain, Database, Globe, Mail, Github,
  Linkedin, Download, ArrowRight, Sparkles, Terminal, Cloud
} from 'lucide-react';

export default function Portfolio() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    const handleScroll = () => setScrollY(window.scrollY);
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const projects = [
    {
      title: "CPL Automation Chatbot",
      subtitle: "IBM Watsonx.ai • RAG Pipeline",
      description: "Intelligent document processing system for course waiver eligibility. Built with advanced NLP and context-aware retrieval.",
      tags: ["AI/ML", "RAG", "Watson", "NLP"],
      metrics: "Capstone Project",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Production GenAI System",
      subtitle: "Enterprise Scale • Cloud Native",
      description: "High-performance GenAI solution serving 10K+ requests daily with 99.9% uptime. Implemented advanced caching and load balancing.",
      tags: ["GenAI", "Python", "Cloud", "DevOps"],
      metrics: "10K+ API Calls/Day",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "Paramount Business Suite",
      subtitle: "LTIMindtree • Enterprise Systems",
      description: "Tax withholding portals and employee management systems serving thousands of users. Full-stack development with C# and ASP.NET.",
      tags: ["C#", "ASP.NET", "SQL", "Enterprise"],
      metrics: "3+ Years Production",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  const skills = [
    { name: "Cloud & DevOps", items: ["AWS", "Oracle Cloud", "Docker", "Kubernetes", "CI/CD"], icon: Cloud, color: "from-blue-400 to-blue-600" },
    { name: "AI/ML Engineering", items: ["GenAI", "RAG", "Watsonx", "LangChain", "PyTorch"], icon: Brain, color: "from-purple-400 to-purple-600" },
    { name: "Backend Development", items: ["Python", "C#", "Node.js", "ASP.NET", "FastAPI"], icon: Code2, color: "from-green-400 to-green-600" },
    { name: "Data & Analytics", items: ["Oracle DB", "PostgreSQL", "Tableau", "Power BI"], icon: Database, color: "from-orange-400 to-orange-600" }
  ];

  const experience = [
    {
      role: "AI Engineer Intern",
      company: "Aosenuma",
      period: "2024 - Present",
      highlights: ["Built GenAI solutions with RAG pipelines", "Production systems: 10K+ requests, 99.9% uptime", "Implemented MLOps best practices"]
    },
    {
      role: "Software Engineer",
      company: "LTIMindtree",
      period: "2021 - 2023",
      highlights: ["Paramount Pictures internal systems", "Tax & employee management portals", "Full-stack development at scale"]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-900 to-black"></div>
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.15), transparent 25%)`
          }}
        ></div>
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-black/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Terminal className="text-blue-400" size={24} />
            <span className="text-xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
              satyam.dev
            </span>
          </div>
          <div className="flex gap-8 text-sm">
            {['Home', 'Projects', 'Skills', 'Contact'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative group hover:text-blue-400 transition"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div className="relative z-10">
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
          <div className="max-w-6xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 mb-8 animate-pulse">
              <div className="h-2 w-2 rounded-full bg-green-400"></div>
              <span className="text-sm text-green-400">Available for Full-Time • Starting Jan 2026</span>
            </div>
            
            <h1 className="text-7xl md:text-8xl font-black mb-6 tracking-tight">
              <span className="bg-gradient-to-r from-white via-blue-200 to-cyan-400 bg-clip-text text-transparent animate-gradient">
                Satyam Singh
              </span>
            </h1>
            
            <div className="flex items-center justify-center gap-3 mb-8">
              <Sparkles className="text-yellow-400" size={24} />
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                Cloud & AI Engineer
              </h2>
              <Sparkles className="text-yellow-400" size={24} />
            </div>
            
            <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed">
              Building production-scale GenAI solutions • 3+ years experience • MS in Cloud Computing @ Northeastern • 
              <span className="text-cyan-400"> Oracle Certified</span> • Shipping code that matters
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-16">
              <button className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 flex items-center gap-2">
                View Projects
                <ArrowRight className="group-hover:translate-x-1 transition" size={20} />
              </button>
              <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-semibold hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur flex items-center gap-2">
                <Download size={20} />
                Resume
              </button>
            </div>

            {/* Tech Stack Badges */}
            <div className="flex flex-wrap justify-center gap-3">
              {['AWS', 'Python', 'GenAI', 'RAG', 'Docker', 'C#', 'Oracle', 'React'].map((tech) => (
                <span key={tech} className="px-4 py-2 bg-gradient-to-r from-white/5 to-white/10 rounded-lg text-sm font-medium border border-white/10 hover:border-blue-400/50 transition backdrop-blur">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <Rocket className="text-blue-400" size={32} />
              <h2 className="text-5xl font-black">Featured Work</h2>
            </div>
            <p className="text-slate-400 text-lg mb-16">Production systems, AI solutions, and enterprise applications</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, idx) => (
                <div 
                  key={idx}
                  className="group relative bg-gradient-to-br from-white/5 to-white/0 rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-500 hover:scale-[1.02] backdrop-blur"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-all duration-500`}></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 bg-gradient-to-br ${project.gradient} rounded-xl`}>
                        <Code2 size={24} />
                      </div>
                      <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-semibold">
                        {project.metrics}
                      </span>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-400 group-hover:bg-clip-text transition-all duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-blue-400 mb-3">{project.subtitle}</p>
                    <p className="text-slate-400 mb-4 leading-relaxed">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-white/5 rounded-lg text-xs border border-white/10">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32 px-6 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 to-transparent"></div>
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <Brain className="text-purple-400" size={32} />
              <h2 className="text-5xl font-black">Technical Arsenal</h2>
            </div>
            <p className="text-slate-400 text-lg mb-16">Full-stack expertise across cloud, AI, and enterprise systems</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {skills.map((skillGroup, idx) => {
                const Icon = skillGroup.icon;
                return (
                  <div key={idx} className="group bg-gradient-to-br from-white/5 to-white/0 rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-500 hover:scale-[1.05] backdrop-blur">
                    <div className={`p-4 bg-gradient-to-br ${skillGroup.color} rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon size={28} />
                    </div>
                    <h3 className="text-xl font-bold mb-4">{skillGroup.name}</h3>
                    <div className="space-y-2">
                      {skillGroup.items.map((item) => (
                        <div key={item} className="flex items-center gap-2 text-slate-400">
                          <div className="h-1.5 w-1.5 rounded-full bg-blue-400"></div>
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Experience Timeline */}
        <section className="py-32 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-16">
              <Globe className="text-cyan-400" size={32} />
              <h2 className="text-5xl font-black">Experience</h2>
            </div>
            
            <div className="space-y-8">
              {experience.map((exp, idx) => (
                <div key={idx} className="relative pl-8 border-l-2 border-blue-500/30">
                  <div className="absolute -left-2 top-0 h-4 w-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 border-4 border-black"></div>
                  <div className="bg-gradient-to-br from-white/5 to-white/0 rounded-2xl p-8 border border-white/10 hover:border-blue-400/50 transition-all duration-300 backdrop-blur">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                        <p className="text-blue-400 font-semibold">{exp.company}</p>
                      </div>
                      <span className="px-4 py-2 bg-white/10 rounded-lg text-sm font-semibold">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-400">
                          <ArrowRight className="text-cyan-400 mt-1 flex-shrink-0" size={16} />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-6xl font-black mb-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
              Let's Build Something
            </h2>
            <p className="text-2xl text-slate-400 mb-16">
              Open to Software Engineer III roles • Starting January 2026
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <button className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 flex items-center gap-2">
                <Linkedin size={20} />
                LinkedIn
                <ArrowRight className="group-hover:translate-x-1 transition" size={16} />
              </button>
              <button className="group px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-semibold hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur flex items-center gap-2">
                <Github size={20} />
                GitHub
                <ArrowRight className="group-hover:translate-x-1 transition" size={16} />
              </button>
              <button className="group px-8 py-4 bg-gradient-to-r from-cyan-600 to-teal-600 rounded-xl font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 flex items-center gap-2">
                <Mail size={20} />
                Email
                <ArrowRight className="group-hover:translate-x-1 transition" size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 border-t border-white/10">
          <div className="max-w-7xl mx-auto flex justify-between items-center text-slate-500">
            <p>© 2025 Satyam Singh</p>
            <p className="text-sm">Built with React • Tailwind • Passion 🚀</p>
          </div>
        </footer>
      </div>
    </div>
  );
}