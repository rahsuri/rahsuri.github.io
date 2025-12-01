import { useState, useEffect } from 'react';
import { Briefcase, GraduationCap, Code2, Mail, Github, Linkedin, ExternalLink } from 'lucide-react';

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm' : 'bg-transparent'
      }`}>
        <div className="max-w-5xl mx-auto px-6 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-serif tracking-tight">Your Name</h1>
          <div className="flex gap-6 items-center">
            <a href="#about" className="text-sm hover:text-zinc-600 transition-colors">About</a>
            <a href="#skills" className="text-sm hover:text-zinc-600 transition-colors">Skills</a>
            <a href="#experience" className="text-sm hover:text-zinc-600 transition-colors">Experience</a>
            <a href="#contact" className="text-sm hover:text-zinc-600 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="space-y-6 animate-fade-in">
            <div className="inline-block px-4 py-1.5 bg-zinc-900 text-white text-xs tracking-widest uppercase rounded-full">
              Available for opportunities
            </div>
            <h2 className="text-7xl font-serif leading-tight max-w-3xl animate-slide-up">
              Building the future,
              <br />
              <span className="text-zinc-400">one line at a time.</span>
            </h2>
            <p className="text-xl text-zinc-600 max-w-2xl leading-relaxed animate-slide-up-delay">
              Software engineer and computer science student passionate about creating innovative solutions 
              that make a real-world impact.
            </p>
            <div className="flex gap-4 pt-4 animate-slide-up-delay-2">
              <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" 
                 className="p-3 bg-zinc-900 text-white rounded-full hover:bg-zinc-700 transition-all hover:scale-110">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer"
                 className="p-3 bg-zinc-900 text-white rounded-full hover:bg-zinc-700 transition-all hover:scale-110">
                <Linkedin size={20} />
              </a>
              <a href="mailto:your.email@example.com"
                 className="p-3 bg-zinc-900 text-white rounded-full hover:bg-zinc-700 transition-all hover:scale-110">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-5xl font-serif">About Me</h3>
              <div className="w-16 h-1 bg-zinc-900"></div>
              <p className="text-lg text-zinc-600 leading-relaxed">
                I'm a computer science student with a passion for building elegant solutions to complex problems. 
                My work spans full-stack development, machine learning, and systems design.
              </p>
              <p className="text-lg text-zinc-600 leading-relaxed">
                I believe in writing clean, maintainable code and creating user experiences that delight. 
                When I'm not coding, you'll find me exploring new technologies or contributing to open source.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-zinc-900 to-zinc-600 rounded-2xl shadow-2xl"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-amber-400 rounded-full opacity-80"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-5xl font-serif mb-16">Technical Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Languages', skills: ['Python', 'JavaScript/TypeScript', 'Java', 'C++', 'Go', 'SQL'] },
              { title: 'Frameworks & Tools', skills: ['React', 'Node.js', 'Django', 'TensorFlow', 'Docker', 'AWS'] },
              { title: 'Focus Areas', skills: ['Full-Stack Dev', 'Machine Learning', 'Cloud Architecture', 'Database Design', 'DevOps', 'System Design'] }
            ].map((category, idx) => (
              <div key={idx} className="group p-8 bg-white rounded-2xl hover:shadow-xl transition-all duration-300 border border-zinc-200">
                <div className="flex items-center gap-3 mb-6">
                  <Code2 className="text-zinc-900" size={24} />
                  <h4 className="text-xl font-semibold">{category.title}</h4>
                </div>
                <ul className="space-y-3">
                  {category.skills.map((skill, i) => (
                    <li key={i} className="text-zinc-600 flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                      <span className="w-1.5 h-1.5 bg-zinc-900 rounded-full"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-5xl font-serif mb-16">Education</h3>
          <div className="flex items-start gap-8 p-8 bg-zinc-50 rounded-2xl border-l-4 border-zinc-900">
            <div className="flex-shrink-0 w-16 h-16 bg-zinc-900 rounded-xl flex items-center justify-center">
              <GraduationCap className="text-white" size={32} />
            </div>
            <div className="flex-1">
              <h4 className="text-2xl font-semibold mb-2">Your University</h4>
              <p className="text-lg text-zinc-600 mb-2">Bachelor of Science in Computer Science</p>
              <p className="text-sm text-zinc-500">Expected Graduation: May 2026</p>
              <ul className="mt-4 space-y-2 text-zinc-600">
                <li className="flex items-start gap-2">
                  <span className="mt-2 w-1 h-1 bg-zinc-400 rounded-full flex-shrink-0"></span>
                  <span>GPA: 3.8/4.0</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-2 w-1 h-1 bg-zinc-400 rounded-full flex-shrink-0"></span>
                  <span>Relevant Coursework: Data Structures, Algorithms, Machine Learning, Database Systems</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-5xl font-serif mb-16">Experience</h3>
          <div className="space-y-8">
            {[
              {
                title: 'Software Engineering Intern',
                company: 'Tech Company',
                period: 'Summer 2024',
                location: 'San Francisco, CA',
                description: 'Developed scalable backend services and improved system performance.',
                achievements: [
                  'Built RESTful APIs serving 100K+ daily requests',
                  'Reduced query latency by 40% through database optimization',
                  'Implemented CI/CD pipeline reducing deployment time by 60%'
                ],
                technologies: ['Python', 'PostgreSQL', 'Docker', 'AWS']
              },
              {
                title: 'Research Assistant',
                company: 'University Lab',
                period: 'Jan 2024 - Present',
                location: 'Campus',
                description: 'Conducting research in machine learning applications.',
                achievements: [
                  'Published paper on neural network optimization techniques',
                  'Developed novel algorithms improving model accuracy by 15%',
                  'Mentored 3 undergraduate students on research projects'
                ],
                technologies: ['Python', 'TensorFlow', 'PyTorch', 'CUDA']
              }
            ].map((job, idx) => (
              <div key={idx} className="group relative p-8 bg-white rounded-2xl border border-zinc-200 hover:shadow-xl transition-all duration-300">
                <div className="absolute top-8 -left-4 w-8 h-8 bg-zinc-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-2xl font-semibold mb-1">{job.title}</h4>
                    <p className="text-lg text-zinc-600">{job.company}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-zinc-500">{job.period}</p>
                    <p className="text-sm text-zinc-500">{job.location}</p>
                  </div>
                </div>
                <p className="text-zinc-600 mb-4">{job.description}</p>
                <ul className="space-y-2 mb-4">
                  {job.achievements.map((achievement, i) => (
                    <li key={i} className="text-zinc-600 flex items-start gap-3">
                      <span className="mt-2 w-1.5 h-1.5 bg-zinc-900 rounded-full flex-shrink-0"></span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {job.technologies.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-zinc-100 text-zinc-700 text-xs rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-zinc-900 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-5xl font-serif mb-6">Let's Work Together</h3>
          <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
            I'm always interested in hearing about new opportunities and exciting projects.
          </p>
          <a href="mailto:your.email@example.com" 
             className="inline-flex items-center gap-3 px-8 py-4 bg-white text-zinc-900 rounded-full text-lg font-semibold hover:bg-zinc-200 transition-all hover:scale-105">
            <Mail size={20} />
            Get In Touch
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-zinc-950 text-zinc-500 text-center text-sm">
        <p>© 2024 Your Name. Built with React and Tailwind CSS.</p>
      </footer>
    </div>
  );
}
