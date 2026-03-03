import React, { useState } from 'react';
import { Monitor, Palette, Database, Phone, Mail, MapPin, Instagram, X, Sun, Moon, Facebook, Linkedin } from 'lucide-react';

function App() {
  const [activeSkillCategory, setActiveSkillCategory] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = document.body.getBoundingClientRect();
    setMousePosition({
      x: e.clientX,
      y: e.clientY
    });
  };

  const skillCategories = [
    {
      id: 'programming',
      title: 'Programming & Development',
      icon: Monitor,
      description: 'Building robust applications with modern technologies and best practices for scalable solutions.',
      skills: ['HTML', 'CSS', 'Python', 'C', 'C++']
    },
    {
      id: 'design',
      title: 'Design & UI/UX',
      icon: Palette,
      description: 'Creating beautiful, user-centered designs that enhance user experience and engagement.',
      skills: ['Figma', 'Canva', 'Spline']
    },
    {
      id: 'database',
      title: 'Databases',
      icon: Database,
      description: 'Managing and optimizing data storage solutions for efficient application performance.',
      skills: ['MySQL']
    }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    const subject = `Portfolio Contact from ${name}`;
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
    
    window.location.href = `mailto:barigedisaisantoshkumar@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div 
      className={`min-h-screen relative overflow-hidden transition-all duration-500 ${
        isDarkMode 
          ? 'bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white' 
          : 'bg-gradient-to-br from-yellow-50 via-yellow-100 to-yellow-200 text-gray-900'
      }`}
      onMouseMove={handleMouseMove}
    >
      {/* Global Interactive Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Main cursor follower */}
        <div 
          className={`absolute w-96 h-96 rounded-full blur-3xl transition-all duration-300 ease-out ${
            isDarkMode ? 'bg-orange-500/8' : 'bg-orange-500/12'
          }`}
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
          }}
        />
        <div 
          className={`absolute w-64 h-64 rounded-full blur-2xl transition-all duration-500 ease-out ${
            isDarkMode ? 'bg-orange-400/4' : 'bg-orange-400/8'
          }`}
          style={{
            left: mousePosition.x - 128,
            top: mousePosition.y - 128,
          }}
        />
        <div 
          className={`absolute w-32 h-32 rounded-full blur-xl transition-all duration-700 ease-out ${
            isDarkMode ? 'bg-orange-600/6' : 'bg-orange-600/10'
          }`}
          style={{
            left: mousePosition.x - 64,
            top: mousePosition.y - 64,
          }}
        />
        
        {/* Static ambient elements */}
        <div className={`absolute top-20 left-20 w-40 h-40 rounded-full blur-2xl animate-pulse ${
          isDarkMode ? 'bg-orange-500/3' : 'bg-orange-500/6'
        }`} />
        <div className={`absolute bottom-32 right-32 w-56 h-56 rounded-full blur-3xl animate-pulse ${
          isDarkMode ? 'bg-orange-400/2' : 'bg-orange-400/4'
        }`} style={{ animationDelay: '1s' }} />
        <div className={`absolute top-1/2 left-1/4 w-28 h-28 rounded-full blur-lg animate-pulse ${
          isDarkMode ? 'bg-orange-600/4' : 'bg-orange-600/8'
        }`} style={{ animationDelay: '2s' }} />
        <div className={`absolute top-1/4 right-1/4 w-36 h-36 rounded-full blur-xl animate-pulse ${
          isDarkMode ? 'bg-orange-500/3' : 'bg-orange-500/6'
        }`} style={{ animationDelay: '3s' }} />
        <div className={`absolute bottom-1/4 left-1/3 w-44 h-44 rounded-full blur-2xl animate-pulse ${
          isDarkMode ? 'bg-orange-400/2' : 'bg-orange-400/4'
        }`} style={{ animationDelay: '4s' }} />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b relative transition-all duration-500 ${
        isDarkMode 
          ? 'bg-black/20 border-white/10' 
          : 'bg-yellow-100/30 border-gray-900/10'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className={`text-xl font-bold transition-colors ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>Santosh Barigedi</div>
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('home')} className={`hover:text-orange-500 transition-colors ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Home
              </button>
              <button onClick={() => scrollToSection('about')} className={`hover:text-orange-500 transition-colors ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>
                About
              </button>
              <button onClick={() => scrollToSection('skills')} className={`hover:text-orange-500 transition-colors ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Skills
              </button>
              <button onClick={() => scrollToSection('contact')} className={`hover:text-orange-500 transition-colors ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Contact
              </button>
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`backdrop-blur-md border rounded-full p-2 transition-all duration-300 group ml-4 ${
                  isDarkMode 
                    ? 'bg-white/10 border-white/20 hover:bg-white/20' 
                    : 'bg-yellow-200/50 border-gray-900/20 hover:bg-yellow-300/50'
                }`}
              >
                {isDarkMode ? (
                  <Sun className="w-5 h-5 text-orange-500 group-hover:text-orange-400" />
                ) : (
                  <Moon className="w-5 h-5 text-orange-500 group-hover:text-orange-400" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-lg text-white/80">Hello I am</p>
                <h1 className={`text-5xl md:text-7xl font-bold transition-colors ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Santosh Barigedi
                </h1>
                <h2 className="text-3xl md:text-4xl font-semibold">
                  <span className="text-orange-500">UI &</span>
                  <span className={`transition-colors ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>UX designer</span>
                </h2>
              </div>
              
              <div className={`backdrop-blur-md rounded-2xl p-6 border transition-all duration-500 ${
                isDarkMode 
                  ? 'bg-white/10 border-white/20' 
                  : 'bg-yellow-200/30 border-gray-900/20'
              }`}>
                <p className={`text-lg leading-relaxed transition-colors ${
                  isDarkMode ? 'text-white/90' : 'text-gray-800'
                }`}>
                  It's all about creating smooth, user-friendly applications with a focus on great design and performance.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => scrollToSection('skills')}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold transition-colors"
                >
                  View My Skills
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className={`border-2 px-8 py-3 rounded-full font-semibold transition-colors ${
                    isDarkMode 
                      ? 'border-white text-white hover:bg-white hover:text-black' 
                      : 'border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white'
                  }`}
                >
                  Get In Touch
                </button>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center p-4 shadow-2xl">
                  <div className="w-72 h-72 rounded-full overflow-hidden border-4 border-white/20 shadow-inner">
                    <img 
                      src="/WhatsApp Image 2025-08-11 at 15.20.23_65f1dea6.jpg"
                      alt="Santosh Barigedi - Personal Photo"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>
                {/* Decorative elements around the image */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-orange-500 rounded-full animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/4 -left-6 w-4 h-4 bg-orange-400 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-4xl font-bold mb-16 text-center transition-colors ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>About Me</h2>
          <div className="max-w-4xl mx-auto space-y-8">
              <div className={`backdrop-blur-md rounded-3xl p-8 border transition-all duration-500 ${
                isDarkMode 
                  ? 'bg-white/10 border-white/20' 
                  : 'bg-yellow-200/30 border-gray-900/20'
              }`}>
                <h3 className={`text-2xl font-bold mb-4 transition-colors ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>About</h3>
                <p className={`text-lg leading-relaxed mb-6 transition-colors ${
                  isDarkMode ? 'text-white/90' : 'text-gray-800'
                }`}>
                  Hi, I'm Santosh — a Cyber Security undergraduate at MVGR College of Engineering with a passion for building secure and user-focused digital experiences. I'm deeply interested in creating tech that is both functional and meaningful.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm border border-orange-500/30">
                    Cyber Security
                  </span>
                  <span className="bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm border border-orange-500/30">
                    Web Development
                  </span>
                  <span className="bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm border border-orange-500/30">
                    Innovation
                  </span>
                </div>
              </div>
            
              <div className={`backdrop-blur-md rounded-3xl p-8 border transition-all duration-500 ${
                isDarkMode 
                  ? 'bg-white/10 border-white/20' 
                  : 'bg-yellow-200/30 border-gray-900/20'
              }`}>
                <h3 className={`text-2xl font-bold mb-4 transition-colors ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>Experience</h3>
                <p className={`text-lg leading-relaxed transition-colors ${
                  isDarkMode ? 'text-white/90' : 'text-gray-800'
                }`}>
                  Currently working at NetMaxin, where I contribute to real-world projects that strengthen my development skills. I enjoy collaborating with teams, learning from hands-on challenges, and continuously growing as a developer committed to impactful solutions.
                </p>
              </div>
        </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-4xl font-bold mb-16 text-center transition-colors ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>Skills</h2>
          
          {activeSkillCategory ? (
            <div className={`backdrop-blur-md rounded-3xl p-8 border max-w-4xl mx-auto transition-all duration-500 ${
              isDarkMode 
                ? 'bg-white/10 border-white/20' 
                : 'bg-yellow-200/30 border-gray-900/20'
            }`}>
              <div className="flex justify-between items-center mb-6">
                <h3 className={`text-2xl font-bold transition-colors ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {skillCategories.find(cat => cat.id === activeSkillCategory)?.title}
                </h3>
                <button
                  onClick={() => setActiveSkillCategory(null)}
                  className={`hover:text-orange-500 transition-colors ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  <X size={24} />
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {skillCategories.find(cat => cat.id === activeSkillCategory)?.skills.map((skill, index) => (
                  <div key={index} className="bg-orange-500/20 text-orange-400 px-4 py-3 rounded-lg text-center border border-orange-500/30">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {skillCategories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <div
                    key={category.id}
                    onClick={() => setActiveSkillCategory(category.id)}
                    className={`backdrop-blur-md rounded-3xl p-8 border cursor-pointer transition-all duration-300 group ${
                      isDarkMode 
                        ? 'bg-white/10 border-white/20 hover:bg-white/20' 
                        : 'bg-yellow-200/30 border-gray-900/20 hover:bg-yellow-300/40'
                    }`}
                  >
                    <div className="flex justify-center mb-6">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center group-hover:bg-orange-500 transition-colors ${
                        isDarkMode ? 'bg-white' : 'bg-gray-900'
                      }`}>
                        <IconComponent className={`w-8 h-8 group-hover:text-white transition-colors ${
                          isDarkMode ? 'text-gray-800' : 'text-white'
                        }`} />
                      </div>
                    </div>
                    <h3 className={`text-xl font-bold text-center mb-4 transition-colors ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {category.title}
                    </h3>
                    <p className={`text-center leading-relaxed transition-colors ${
                      isDarkMode ? 'text-white/70' : 'text-gray-600'
                    }`}>
                      {category.description}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section 
        id="contact" 
        className="relative py-20 px-4 sm:px-6 lg:px-8 z-10"
      >
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-4xl font-bold mb-16 text-center transition-colors ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>Get In Touch</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className={`text-2xl font-bold mb-6 transition-colors ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>Let's work together</h3>
                <p className={`text-lg leading-relaxed transition-colors ${
                  isDarkMode ? 'text-white/90' : 'text-gray-800'
                }`}>
                  I'm always interested in new opportunities and collaborations. 
                  Feel free to reach out if you'd like to discuss a project or just say hello!
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                    isDarkMode ? 'bg-white/20' : 'bg-gray-900/20'
                  }`}>
                    <Mail className={`w-6 h-6 transition-colors ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`} />
                  </div>
                  <div>
                    <p className={`font-semibold transition-colors ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}>Email</p>
                    <p className={`transition-colors ${
                      isDarkMode ? 'text-white/80' : 'text-gray-600'
                    }`}>barigedisaisantoshkumar@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                    isDarkMode ? 'bg-white/20' : 'bg-gray-900/20'
                  }`}>
                    <Phone className={`w-6 h-6 transition-colors ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`} />
                  </div>
                  <div>
                    <p className={`font-semibold transition-colors ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}>Phone</p>
                    <p className={`transition-colors ${
                      isDarkMode ? 'text-white/80' : 'text-gray-600'
                    }`}>+91 8919357113</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                    isDarkMode ? 'bg-white/20' : 'bg-gray-900/20'
                  }`}>
                    <Instagram className={`w-6 h-6 transition-colors ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`} />
                  </div>
                  <div>
                    <p className={`font-semibold transition-colors ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}>Instagram</p>
                    <p className={`transition-colors ${
                      isDarkMode ? 'text-white/80' : 'text-gray-600'
                    }`}>sai_santosh_13</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className={`backdrop-blur-md rounded-3xl p-8 border transition-all duration-500 ${
              isDarkMode 
                ? 'bg-white/10 border-white/20' 
                : 'bg-yellow-200/30 border-gray-900/20'
            }`}>
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className={`block font-semibold mb-2 transition-colors ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all ${
                      isDarkMode 
                        ? 'bg-white/10 border-white/20 text-white placeholder-white/60' 
                        : 'bg-yellow-100/50 border-gray-900/20 text-gray-900 placeholder-gray-600'
                    }`}
                    placeholder="Your name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className={`block font-semibold mb-2 transition-colors ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all ${
                      isDarkMode 
                        ? 'bg-white/10 border-white/20 text-white placeholder-white/60' 
                        : 'bg-yellow-100/50 border-gray-900/20 text-gray-900 placeholder-gray-600'
                    }`}
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className={`block font-semibold mb-2 transition-colors ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 resize-none transition-all ${
                      isDarkMode 
                        ? 'bg-white/10 border-white/20 text-white placeholder-white/60' 
                        : 'bg-yellow-100/50 border-gray-900/20 text-gray-900 placeholder-gray-600'
                    }`}
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-orange-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-orange-600 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className={`py-16 px-4 sm:px-6 lg:px-8 relative z-10 border-t transition-all duration-500 ${
        isDarkMode 
          ? 'border-white/20' 
          : 'border-gray-900/20'
      }`}>
        <div className="max-w-7xl mx-auto text-center">
          <p className={`text-lg mb-8 transition-colors ${
            isDarkMode ? 'text-white/90' : 'text-gray-800'
          }`}>
            You may also find me on these platforms!
          </p>
          
          <div className="flex justify-center space-x-8">
            <a
              href="https://www.instagram.com/sai_santosh_13"
              target="_blank"
              rel="noopener noreferrer"
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 group ${
                isDarkMode 
                  ? 'bg-white/10 border border-white/20 hover:bg-white/20' 
                  : 'bg-yellow-200/30 border border-gray-900/20 hover:bg-yellow-300/40'
              }`}
            >
              <Instagram className={`w-8 h-8 group-hover:text-orange-500 transition-colors ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`} />
            </a>
            
            <a
              href="https://www.facebook.com/profile.php?id=61571665239788&mibextid=kFxxJD"
              target="_blank"
              rel="noopener noreferrer"
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 group ${
                isDarkMode 
                  ? 'bg-white/10 border border-white/20 hover:bg-white/20' 
                  : 'bg-yellow-200/30 border border-gray-900/20 hover:bg-yellow-300/40'
              }`}
            >
              <Facebook className={`w-8 h-8 group-hover:text-orange-500 transition-colors ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`} />
            </a>
            
            <a
              href="https://www.linkedin.com/in/sai-santosh-kumar-barigedi-1b216929a"
              target="_blank"
              rel="noopener noreferrer"
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 group ${
                isDarkMode 
                  ? 'bg-white/10 border border-white/20 hover:bg-white/20' 
                  : 'bg-yellow-200/30 border border-gray-900/20 hover:bg-yellow-300/40'
              }`}
            >
              <Linkedin className={`w-8 h-8 group-hover:text-orange-500 transition-colors ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`} />
            </a>
          </div>
          
          <div className={`mt-12 pt-8 border-t transition-all duration-500 ${
            isDarkMode 
              ? 'border-white/20' 
              : 'border-gray-900/20'
          }`}>
            <p className={`transition-colors ${
              isDarkMode ? 'text-white/60' : 'text-gray-600'
            }`}>
              © 2025 Santosh Barigedi. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;