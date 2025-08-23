import React, { useState, useEffect } from 'react';
import {
  ChevronDown,
  Code,
  Database,
  BarChart3,
  Globe,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  GraduationCap,
  Briefcase,
  Send,
  Brain,
  Coffee,
  Bot
} from 'lucide-react';

// Import your profile picture
import ProfilePic from './generated-image.png';

const Portfolio = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: 'Coffee Sales Dashboard',
      description:
        'Interactive Power BI dashboard analyzing coffee sales trends with advanced data modeling and KPI visualization.',
      tech: ['Power BI', 'SQL', 'Data Analytics'],
      icon: <Coffee className="w-6 h-6" />,
      color: 'from-amber-400 to-orange-600',
      link: 'https://github.com/A-strangeman/Coffee-Sales-Dashboard', // TODO: replace with live project link if available
    },
    {
      title: 'Billing System',
      description:
        'Developed a full-stack billing solution with MySQL integration, supporting product management, automated invoice generation, real-time calculations, and secure payment tracking. Designed with a responsive interface for practical business use.',
      tech: ['MERN Stack', 'MySQL', 'Node.js'],
      icon: <Database className="w-6 h-6" />,
      color: 'from-green-400 to-blue-600',
      link: 'https://sulavtrader.netlify.app/make_bill', // TODO: replace with your live project link if different
    },
    {
      title: 'Jarvis: AI Assistant',
      description:
        'Python-based voice assistant to automate tasks like web browsing, playing music, sending emails, and fetching information using speech recognition and text-to-speech.',
      tech: ['Python', 'SpeechRecognition', 'os & subprocess'],
      icon: <Bot className="w-6 h-6" />,
      color: 'from-cyan-400 to-blue-600',
      link: 'https://github.com/A-strangeman/JARVIS-AI-Assistant',
    },
  ];

  const skills = [
    { name: 'Python', level: 90, icon: <Code className="w-5 h-5" /> },
    { name: 'SQL', level: 85, icon: <Database className="w-5 h-5" /> },
    { name: 'Power BI', level: 88, icon: <BarChart3 className="w-5 h-5" /> },
    { name: 'React.js', level: 82, icon: <Globe className="w-5 h-5" /> },
    { name: 'Node.js', level: 80, icon: <Code className="w-5 h-5" /> },
    { name: 'MongoDB', level: 78, icon: <Database className="w-5 h-5" /> },
    { name: 'MySQL', level: 85, icon: <BarChart3 className="w-5 h-5" /> },
    { name: 'Data Modeling', level: 87, icon: <Brain className="w-5 h-5" /> },
    { name: 'C++', level: 87, icon: <Code className="w-5 h-5" /> },
  ];

  const FloatingCard = ({ children, className = '', delay = 0 }) => (
    <div
      className={`transform transition-all duration-1000 ease-out ${
        isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );

  const GlassCard = ({ children, className = '' }) => (
    <div
      className={`backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl shadow-2xl hover:bg-white/10 transition-all duration-300 ${className}`}
    >
      {children}
    </div>
  );

  const AnimatedBackground = () => (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-cyan-400/20 to-purple-400/20 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 1}px`,
              height: `${Math.random() * 4 + 1}px`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${Math.random() * 3 + 2}s`,
            }}
          />
        ))}
      </div>
      <div
        className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-transparent to-purple-900/20"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      />
    </div>
  );

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-x-hidden">
      <AnimatedBackground />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-black/20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              RG
            </div>
            <div className="hidden md:flex space-x-8">
              {['About', 'Projects', 'Skills', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="hover:text-cyan-400 transition-colors duration-300"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative">
        <div className="text-center z-10 max-w-4xl mx-auto px-6">
          <FloatingCard delay={200}>
            <div className="mb-6">
              <div className="w-32 h-32 mx-auto mb-8 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full animate-spin opacity-75" />
                <div className="absolute inset-2 bg-gradient-to-r from-slate-900 to-slate-800 rounded-full flex items-center justify-center overflow-hidden">
                  <img src={ProfilePic} alt="Roshan Gupta" className="w-32 h-32 object-cover rounded-full" />
                </div>
              </div>
            </div>
          </FloatingCard>

          <FloatingCard delay={400}>
            <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
              Roshan Gupta
            </h1>
          </FloatingCard>

          <FloatingCard delay={600}>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">Aspiring Data Analyst & Full Stack Developer</p>
          </FloatingCard>

          <FloatingCard delay={800}>
            <div className="flex flex-wrap gap-4 justify-center mb-12">
              {['Data Analytics', 'MERN Stack', 'Power BI'].map((skill) => (
                <span
                  key={skill}
                  className="px-6 py-3 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 backdrop-blur-xl border border-cyan-500/30 rounded-full text-cyan-300 hover:scale-105 transition-transform duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </FloatingCard>

          <FloatingCard delay={1000}>
            <button
              onClick={scrollToProjects}
              className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full font-semibold text-white overflow-hidden hover:scale-105 transition-all duration-300"
            >
              <span className="relative z-10">Explore My Work</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </FloatingCard>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-cyan-400" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6">
          <FloatingCard>
            <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              About Me
            </h2>
          </FloatingCard>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <FloatingCard delay={200}>
              <GlassCard className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-cyan-400">Who I Am</h3>
                <p className="text-gray-300 leading-relaxed mb-6">
                  I'm a passionate final-year Computer Science student with a deep fascination for data analytics and full-stack development.
                  My journey combines the analytical power of data science with the creative aspects of web development.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  I specialize in transforming raw data into meaningful insights using Power BI and Tableau, while building robust
                  web applications with the MERN stack. My goal is to bridge the gap between data-driven decisions and user-centric solutions.
                </p>
              </GlassCard>
            </FloatingCard>

            <FloatingCard delay={400}>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: <BarChart3 className="w-8 h-8" />, title: 'Data Analytics', desc: 'Power BI, Tableau, SQL' },
                  { icon: <Code className="w-8 h-8" />, title: 'Full Stack Dev', desc: 'MERN, Python, Node.js' },
                  { icon: <Database className="w-8 h-8" />, title: 'Data Modeling', desc: 'MySQL, MongoDB, ETL' },
                  { icon: <Brain className="w-8 h-8" />, title: 'Problem Solving', desc: 'Algorithms, ML, AI' },
                ].map((item, i) => (
                  <GlassCard key={i} className="p-6 text-center hover:scale-105 transition-transform duration-300">
                    <div className="text-cyan-400 mb-4 flex justify-center">{item.icon}</div>
                    <h4 className="font-bold mb-2">{item.title}</h4>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </GlassCard>
                ))}
              </div>
            </FloatingCard>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 relative scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6">
          <FloatingCard>
            <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>
          </FloatingCard>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <FloatingCard key={i} delay={i * 200}>
                <GlassCard className="p-6 h-full hover:scale-105 transition-all duration-300 group cursor-pointer">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${project.color} p-4 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <div className="text-white">{project.icon}</div>
                  </div>

                  <h3 className="text-xl font-bold mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 mb-6 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, j) => (
                      <span
                        key={j}
                        className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm border border-cyan-500/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300 flex items-center gap-2"
                    >
                      View Project <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </GlassCard>
              </FloatingCard>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 relative scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6">
          <FloatingCard>
            <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Technical Skills
            </h2>
          </FloatingCard>

          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, i) => (
              <FloatingCard key={i} delay={i * 100}>
                <GlassCard className="p-6 hover:scale-105 transition-transform duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="text-cyan-400">{skill.icon}</div>
                      <span className="font-semibold">{skill.name}</span>
                    </div>
                    <span className="text-cyan-400 font-bold">{skill.level}%</span>
                  </div>

                  <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: isLoaded ? `${skill.level}%` : '0%' }}
                    />
                  </div>
                </GlassCard>
              </FloatingCard>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Education (Journey) */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <FloatingCard>
            <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Journey
            </h2>
          </FloatingCard>

          <div className="grid md:grid-cols-2 gap-12">
            <FloatingCard delay={200}>
              <GlassCard className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full flex items-center justify-center">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-cyan-400">Education</h3>
                </div>

                <div className="space-y-6">
                  <div className="border-l-2 border-cyan-400/30 pl-6 pb-6">
                    <div className="text-lg font-semibold mb-2">Bachelor of Computer Science</div>
                    <div className="text-cyan-400 mb-2">Final Year - Current</div>
                    <div className="text-gray-400">Specializing in Data Analytics and Full Stack Development</div>
                  </div>
                </div>
              </GlassCard>
            </FloatingCard>

            <FloatingCard delay={400}>
              <GlassCard className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-cyan-600 rounded-full flex items-center justify-center">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-purple-400">Experience</h3>
                </div>

                <div className="space-y-6">
                  <div className="border-l-2 border-purple-400/30 pl-6 pb-6">
                    <div className="text-lg font-semibold mb-2">Personal Projects</div>
                    <div className="text-purple-400 mb-2">2023 - Present</div>
                    <div className="text-gray-400">Building data dashboards, web applications, and research projects</div>
                  </div>
                </div>
              </GlassCard>
            </FloatingCard>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative scroll-mt-24">
        <div className="max-w-4xl mx-auto px-6">
          <FloatingCard>
            <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Let's Connect
            </h2>
          </FloatingCard>

          <FloatingCard delay={200}>
            <GlassCard className="p-8">
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-2xl font-bold mb-6 text-cyan-400">Get In Touch</h3>
                  <p className="text-gray-300 mb-8">
                    I'm always open to discussing new opportunities, collaborating on projects, or just having a chat about data and technology.
                  </p>

                  <div className="space-y-4">
                    {[
                      {
                        icon: <Mail className="w-5 h-5" />,
                        label: 'Email',
                        value: 'roshangupta2k58@gmail.com',
                        link: 'mailto:roshangupta2k58@gmail.com',
                      },
                      {
                        icon: <Github className="w-5 h-5" />,
                        label: 'GitHub',
                        value: 'github.com/A-strangeman',
                        link: 'https://github.com/A-strangeman',
                      },
                      {
                        icon: <Linkedin className="w-5 h-5" />,
                        label: 'LinkedIn',
                        value: 'https://www.linkedin.com/in/roshan-gupta2001/',
                        link: 'https://www.linkedin.com/in/roshan-gupta2001/',
                      },
                    ].map((contact, i) => (
                      <a
                        key={i}
                        href={contact.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors duration-300 cursor-pointer"
                      >
                        <div className="text-cyan-400">{contact.icon}</div>
                        <div>
                          <div className="font-semibold">{contact.label}</div>
                          <div className="text-gray-400 text-sm">{contact.value}</div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Contact Form (Formspree) */}
                <div>
                  {/* Replace YOUR_FORM_ID with your actual Formspree form ID from the dashboard */}
                  <form
                    action="https://formspree.io/f/xkgzdywe" // TODO: put your real Formspree ID here
                    method="POST"
                    className="space-y-6"
                  >
                    {/* Honeypot field to prevent bots */}
                    <input type="text" name="_gotcha" className="hidden" aria-hidden="true" tabIndex={-1} />

                    {/* Optional custom subject for the email you receive */}
                    <input type="hidden" name="_subject" value="New message from portfolio contact form" />

                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors duration-300"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors duration-300"
                    />
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="Your Message"
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors duration-300 resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg font-semibold hover:scale-105 transition-transform duration-300 flex items-center justify-center gap-2"
                    >
                      Send Message <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </div>
            </GlassCard>
          </FloatingCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-gray-400 mb-4">© 2025 Roshan Gupta. Crafted with passion and code.</div>
          <div className="flex justify-center gap-6">
            <a href="https://github.com/A-strangeman" target="_blank" rel="noopener noreferrer">
              <Github className="w-6 h-6 text-gray-400 hover:text-cyan-400 cursor-pointer transition-colors duration-300" />
            </a>
            <a href="https://www.linkedin.com/in/roshan-gupta2001/" target="_blank" rel="noopener noreferrer">
              <Linkedin className="w-6 h-6 text-gray-400 hover:text-cyan-400 cursor-pointer transition-colors duration-300" />
            </a>
            <a href="mailto:roshangupta2k58@gmail.com">
              <Mail className="w-6 h-6 text-gray-400 hover:text-cyan-400 cursor-pointer transition-colors duration-300" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
