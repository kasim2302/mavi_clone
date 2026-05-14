import { Link } from 'react-router-dom';

function Home({ user }) {
  return (
    <div className="bg-[#050B14] text-slate-100 font-[Inter]">

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center text-center relative overflow-hidden px-6 pt-28 pb-16">
        {/* Background Glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute w-[500px] h-[500px] bg-[#2E7CF6] rounded-full blur-[120px] opacity-15 top-[10%] left-[20%] animate-glow"></div>
          <div className="absolute w-[400px] h-[400px] bg-[#42E695] rounded-full blur-[120px] opacity-15 bottom-[20%] right-[15%] animate-glow-delay"></div>
        </div>

        <div className="max-w-3xl relative z-10">
          <p className="text-[#42E695] font-mono text-sm mb-5 tracking-wider">▸ Engineering High-Performance Platforms</p>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5">
            We Build <span className="gradient-text">Scalable</span> Digital Solutions
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto mb-9 leading-relaxed">
            MaVi Solution delivers cutting-edge web applications, cloud infrastructure, 
            and DevOps automation to help businesses grow faster and smarter.
          </p>
          <div className="flex gap-4 justify-center mb-16">
            {user ? (
              <Link to="/profile" className="px-8 py-3.5 text-base font-semibold bg-gradient-to-br from-[#2E7CF6] to-[#42E695] text-white rounded-lg hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30 transition-all">
                My Profile
              </Link>
            ) : (
              <Link to="/signup" className="px-8 py-3.5 text-base font-semibold bg-gradient-to-br from-[#2E7CF6] to-[#42E695] text-white rounded-lg hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30 transition-all">
                Get Started
              </Link>
            )}
            <a href="#services" className="px-8 py-3.5 text-base font-medium border border-white/10 text-slate-100 rounded-lg hover:border-[#2E7CF6] hover:text-[#2E7CF6] transition-all">
              Our Services
            </a>
          </div>
          <div className="flex justify-center gap-16">
            <div className="flex flex-col">
              <span className="text-3xl font-extrabold gradient-text">50+</span>
              <span className="text-slate-400 text-sm mt-1">Projects Delivered</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-extrabold gradient-text">99.9%</span>
              <span className="text-slate-400 text-sm mt-1">Uptime SLA</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-extrabold gradient-text">24/7</span>
              <span className="text-slate-400 text-sm mt-1">Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-[#0a1628]">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <p className="text-[#42E695] font-mono text-xs uppercase tracking-[3px] mb-3">What We Do</p>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-12">Our <span className="gradient-text">Services</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '⚡', title: 'Web Development', desc: 'Full-stack web applications built with React, Node.js, and modern frameworks for optimal performance.' },
              { icon: '☁️', title: 'Cloud Infrastructure', desc: 'Scalable cloud solutions on AWS, Azure, and GCP with automated deployment pipelines.' },
              { icon: '🔧', title: 'DevOps Automation', desc: 'CI/CD pipelines, container orchestration, and infrastructure as code for seamless delivery.' },
              { icon: '🛡️', title: 'Site Reliability', desc: '24/7 monitoring, incident response, and performance optimization to keep systems running.' },
              { icon: '📱', title: 'Mobile Apps', desc: 'Cross-platform mobile applications using React Native for iOS and Android platforms.' },
              { icon: '🔒', title: 'Cyber Security', desc: 'Comprehensive security audits, penetration testing, and compliance management solutions.' },
            ].map((service, i) => (
              <div key={i} className="bg-white/[0.03] border border-white/5 rounded-2xl p-9 hover:border-blue-500/30 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/30 transition-all duration-400">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#42E695] font-mono text-xs uppercase tracking-[3px] mb-3">About Us</p>
              <h2 className="text-3xl md:text-4xl font-extrabold mb-12">Why Choose <span className="gradient-text">MaVi Solution</span></h2>
              <p className="text-slate-400 text-base leading-loose mb-8">
                We are a team of passionate engineers dedicated to building high-performance 
                digital platforms. With expertise in modern technologies and best practices, 
                we deliver solutions that scale.
              </p>
              <div className="flex flex-col gap-3.5">
                {['Modern Tech Stack (MERN, Cloud, DevOps)', 'Agile Development Process', 'Dedicated Support Team', 'Scalable Architecture Design'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <span className="text-[#42E695] font-bold text-lg">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-[#0a1628] border border-white/5 rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                <span className="text-slate-400 font-mono text-xs ml-2">mavi.config.js</span>
              </div>
              <pre className="p-5 font-mono text-sm text-[#42E695] leading-loose overflow-x-auto">
{`const maviConfig = {
  team: "passionate engineers",
  stack: ["React", "Node.js", 
          "MongoDB", "AWS"],
  uptime: "99.9%",
  support: "24/7",
  mission: "Build. Scale. Deliver."
};`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-[#0a1628] text-center">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <p className="text-[#42E695] font-mono text-xs uppercase tracking-[3px] mb-3">Get In Touch</p>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-5">Start Your <span className="gradient-text">Project</span></h2>
          <p className="text-slate-400 text-lg mb-10">Ready to build something amazing? Let's talk about your project.</p>
          <div className="flex justify-center gap-10">
            <div className="flex items-center gap-2.5 text-slate-400">
              <span className="text-xl">📧</span>
              <span>contact@mavisolution.com</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-400">
              <span className="text-xl">📍</span>
              <span>Tamil Nadu, India</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 font-bold text-lg">
            <span className="gradient-text text-xl">◆</span>
            <span className="text-slate-100">MaVi</span>
            <span className="text-slate-400 font-normal text-sm">Solution</span>
          </div>
          <p className="text-slate-400 text-sm">© 2026 MaVi Solution. Engineering High-Performance Platforms.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
