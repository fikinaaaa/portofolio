"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  const services = [
    {
      title: "Joki Tugas Harian",
      description: "Mengerjakan berbagai tugas harian mahasiswa dengan tepat waktu dan kualitas terjamin.",
      icon: "📚",
    },
    {
      title: "Joki Skripsi",
      description: "Bantuan penyusunan skripsi dari awal hingga selesai, termasuk bimbingan dan revisi.",
      icon: "🎓",
    },
    {
      title: "Pembuatan Laporan & Makalah",
      description: "Penyusunan laporan PKL, makalah, dan dokumen akademik lainnya dengan format yang rapi.",
      icon: "📝",
    },
  ];

  const skills = [
    { name: "HTML", level: 90 },
    { name: "CSS", level: 85 },
    { name: "JavaScript", level: 80 },
    { name: "Next.js", level: 75 },
  ];

  const projects = [
    {
      title: "E-Commerce Website",
      description: "Platform toko online modern dengan fitur keranjang belanja dan pembayaran.",
      tech: ["Next.js", "Tailwind", "Node.js"],
    },
    {
      title: "Portfolio Website",
      description: "Website portfolio responsif dengan desain modern dan animasi menarik.",
      tech: ["Next.js", "Tailwind CSS"],
    },
    {
      title: "Task Management App",
      description: "Aplikasi manajemen tugas dengan fitur drag & drop dan notifikasi.",
      tech: ["React", "TypeScript", "Firebase"],
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-grid pointer-events-none"></div>
      <div className="fixed inset-0 bg-dots pointer-events-none"></div>
      
      {/* Floating Orbs */}
      <div className="fixed top-20 left-10 w-72 h-72 orb orb-green animate-float pointer-events-none"></div>
      <div className="fixed top-40 right-20 w-96 h-96 orb orb-cyan animate-float-delayed pointer-events-none"></div>
      <div className="fixed bottom-20 left-1/3 w-64 h-64 orb orb-green animate-float pointer-events-none" style={{ animationDelay: '1s' }}></div>

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-xl shadow-lg shadow-green-500/5' : 'bg-transparent'
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0">
              <span className="text-xl font-bold gradient-text">Portofolio</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-2">
                {["Home", "About", "Services", "Skills", "Projects", "Contact"].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="relative px-4 py-2 text-sm font-medium text-zinc-300 hover:text-white transition-all duration-200 rounded-lg group"
                  >
                    {item}
                    <span className="absolute inset-0 bg-green-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-green-500 group-hover:w-full transition-all duration-200"></span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-lg text-white hover:text-green-400 hover:bg-zinc-800/50 focus:outline-none transition-all duration-200"
              >
                <svg
                  className="h-6 w-6"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  {isMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden glass-strong border-b border-zinc-800">
            <div className="px-4 py-4 space-y-2">
              {["Home", "About", "Services", "Skills", "Projects", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-4 py-3 text-zinc-300 hover:text-green-400 hover:bg-green-500/10 rounded-lg transition-all duration-200 font-medium"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-green-500/5 via-transparent to-transparent pointer-events-none"></div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            {/* Profile Photo with Glow */}
            <div className="flex-shrink-0 relative">
              <div className="absolute inset-0 bg-green-500/20 rounded-full blur-2xl animate-pulse-glow"></div>
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-2 border-zinc-700 hover:border-green-500 transition-all duration-500 transform hover:scale-105 hover:rotate-3 group">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Fiki&backgroundColor=b6e3f4"
                  alt="Fiki Anwar Safii"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Hero Content */}
            <div className="flex-1 text-center md:text-left">
              <div className="inline-block px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full mb-6 animate-fadeInUp">
                <span className="text-green-400 text-sm font-medium">👋 Welcome to my portfolio</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 animate-fadeInUp animation-delay-100">
                Hi, I'm <span className="gradient-text">Fiki Anwar Safii</span>
              </h1>
              <p className="text-xl sm:text-2xl text-zinc-300 mb-4 font-light animate-fadeInUp animation-delay-200">
                <span className="text-green-400 font-medium">Web Developer</span> & Student
              </p>
              <p className="text-zinc-400 text-lg mb-8 max-w-xl leading-relaxed animate-fadeInUp animation-delay-300">
                Mahasiswa yang passionate dalam pengembangan web. Terbiasa
                mengerjakan project berbasis web dengan pendekatan modern.
                Teliti, bertanggung jawab, dan komunikatif dalam setiap proyek.
              </p>

              {/* Promo Text */}
              <div className="glass-strong rounded-xl p-5 mb-8 animate-fadeInUp animation-delay-400 border border-green-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <p className="text-green-400 font-semibold">
                    Open Joki Tugas Harian & Skripsi
                  </p>
                </div>
                <p className="text-zinc-400 text-sm">
                  Melayani pengerjaan tugas, laporan, makalah, proposal, dan kebutuhan akademik lainnya.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-fadeInUp animation-delay-500">
                <button
                  onClick={() => scrollToSection("projects")}
                  className="group px-8 py-3.5 bg-green-500 hover:bg-green-600 text-black font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-green-500/25 btn-shine"
                >
                  <span className="relative z-10">Lihat Project</span>
                </button>
                <a
                  href="https://wa.me/6282134815066"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-8 py-3.5 border-2 border-zinc-700 hover:border-green-500 text-white hover:text-green-400 font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5 group-hover:animate-bounce" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Hubungi Saya
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-zinc-700 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-500/3 to-transparent pointer-events-none"></div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-green-500/10 border border-green-500/30 rounded-full text-green-400 text-sm font-medium mb-4">
              About Me
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold">
              About <span className="gradient-text">Me</span>
            </h2>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <div className="glass-strong rounded-2xl p-8 card-hover border border-zinc-800/50">
              <div className="flex items-start gap-6">
                <div className="hidden sm:block w-1 h-24 bg-gradient-to-b from-green-500 to-transparent rounded-full"></div>
                <div className="flex-1">
                  <p className="text-zinc-300 leading-relaxed mb-4">
                    Saya adalah <span className="text-white font-semibold">Fiki Anwar Safii</span>, seorang mahasiswa yang
                    berfokus dalam pengembangan web. Dengan pengalaman dalam berbagai project berbasis web,
                    saya berkomitmen untuk memberikan hasil terbaik dalam setiap pekerjaan.
                  </p>
                  <p className="text-zinc-300 leading-relaxed mb-6">
                    Keunggulan saya terletak pada ketelitian dalam menulis kode, tanggung jawab
                    terhadap deadline, dan kemampuan komunikasi yang baik untuk memahami kebutuhan klien.
                  </p>
                </div>
              </div>

              {/* Promo Card */}
              <div className="mt-8 p-6 bg-gradient-to-r from-green-500/10 via-green-500/5 to-transparent rounded-xl border border-green-500/20">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                  <p className="text-green-400 font-bold text-lg">
                    Open Joki Tugas Harian & Skripsi
                  </p>
                </div>
                <p className="text-zinc-400 text-center text-sm mb-4">
                  Melayani pengerjaan tugas, laporan, makalah, proposal, dan kebutuhan akademik lainnya.
                </p>
                <div className="text-center">
                  <a
                    href="https://wa.me/6282134815066"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-green-500 hover:bg-green-600 text-black font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 hover:shadow-lg hover:shadow-green-500/25"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Hubungi: 082134815066
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="section-divider max-w-2xl mx-auto mt-16"></div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-green-500/10 border border-green-500/30 rounded-full text-green-400 text-sm font-medium mb-4">
              What I Offer
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold">
              My <span className="gradient-text">Services</span>
            </h2>
            <p className="text-zinc-400 mt-4 max-w-2xl mx-auto">
              Layanan akademik dan pengembangan web yang saya tawarkan
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-zinc-900/50 rounded-2xl p-6 hover:bg-zinc-900 transition-all duration-500 card-hover border border-zinc-800 hover:border-green-500/50"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500/20 to-green-600/10 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl">{service.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-green-400 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-zinc-400 mb-5 leading-relaxed">{service.description}</p>
                  <a
                    href="https://wa.me/6282134815066?text=Halo%20Fiki,%20saya%20ingin%20memesan%20jasa%20"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 font-medium transition-colors group/btn"
                  >
                    Hubungi via WhatsApp
                    <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Promo Box */}
          <div className="mt-12 glass-strong rounded-xl p-6 text-center border border-zinc-800">
            <p className="text-zinc-400 mb-3">Punya kebutuhan lain yang tidak tercantum di atas?</p>
            <a
              href="https://wa.me/6282134815066"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 font-medium text-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Hubungi: 082134815066
            </a>
          </div>
        </div>
        
        <div className="section-divider max-w-2xl mx-auto mt-16"></div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-500/3 to-transparent pointer-events-none"></div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-green-500/10 border border-green-500/30 rounded-full text-green-400 text-sm font-medium mb-4">
              My Expertise
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold">
              My <span className="gradient-text">Skills</span>
            </h2>
          </div>

          <div className="max-w-2xl mx-auto space-y-5">
            {skills.map((skill, index) => (
              <div key={index} className="glass rounded-lg p-4 border border-zinc-800/50">
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-white">{skill.name}</span>
                  <span className="text-green-400 font-medium">{skill.level}%</span>
                </div>
                <div className="w-full bg-zinc-800/50 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-green-500 via-green-400 to-green-500 animate-gradient"
                    style={{ width: `${skill.level}%` }}
                  >
                    <div className="h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tech Stack Tags */}
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {["React", "TypeScript", "Node.js", "Tailwind CSS", "Git", "Figma", "Next.js", "Firebase", "MongoDB"].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-zinc-900/50 border border-zinc-800 rounded-full text-zinc-300 hover:border-green-500 hover:text-green-400 hover:glow-green transition-all duration-300 cursor-default text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
        
        <div className="section-divider max-w-2xl mx-auto mt-16"></div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-green-500/10 border border-green-500/30 rounded-full text-green-400 text-sm font-medium mb-4">
              My Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold">
              My <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-zinc-400 mt-4 max-w-2xl mx-auto">
              Beberapa project yang telah saya kerjakan dengan teknologi modern
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-zinc-900/50 rounded-2xl overflow-hidden border border-zinc-800 hover:border-green-500/50 transition-all duration-500 card-hover"
              >
                {/* Project Image */}
                <div className="relative h-44 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black flex items-center justify-center overflow-hidden project-overlay">
                  {/* Decorative elements */}
                  <div className="absolute inset-0 bg-grid opacity-30"></div>
                  <div className="absolute top-4 right-4 w-20 h-20 bg-green-500/10 rounded-full blur-xl group-hover:bg-green-500/20 transition-all duration-500"></div>
                  
                  <div className="relative z-10 text-center">
                    <div className="w-16 h-16 mx-auto bg-zinc-800/80 rounded-2xl flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-8 h-8 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-zinc-500 text-sm">Project Preview</p>
                  </div>
                </div>
                
                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-green-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 mb-4 text-sm leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-green-500/10 text-green-400 text-xs rounded-full border border-green-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="section-divider max-w-2xl mx-auto mt-16"></div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-500/5 to-transparent pointer-events-none"></div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-green-500/10 border border-green-500/30 rounded-full text-green-400 text-sm font-medium mb-4">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Contact <span className="gradient-text">Me</span>
            </h2>
            <p className="text-zinc-400 mt-4 max-w-2xl mx-auto">
              Tertarik bekerja sama? Silakan hubungi saya melalui salah satu渠道 di bawah ini
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-3xl mx-auto">
            {/* WhatsApp */}
            <a
              href="https://wa.me/6282134815066"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 text-center hover:border-green-500 transition-all duration-300 card-hover"
            >
              <div className="relative w-14 h-14 bg-green-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-green-500/30 transition-colors">
                <div className="absolute inset-0 bg-green-500/10 rounded-2xl animate-pulse opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <svg className="w-7 h-7 text-green-400 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <h3 className="font-bold mb-1 group-hover:text-green-400 transition-colors">WhatsApp</h3>
              <p className="text-zinc-400 text-sm">082134815066</p>
            </a>

            {/* Email */}
            <a
              href="mailto:fiki@example.com"
              className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 text-center hover:border-blue-500 transition-all duration-300 card-hover"
            >
              <div className="relative w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/30 transition-colors">
                <div className="absolute inset-0 bg-blue-500/10 rounded-2xl animate-pulse opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <svg className="w-7 h-7 text-blue-400 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-bold mb-1 group-hover:text-blue-400 transition-colors">Email</h3>
              <p className="text-zinc-400 text-sm">fiki@example.com</p>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/fiki"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 text-center hover:border-purple-500 transition-all duration-300 card-hover"
            >
              <div className="relative w-14 h-14 bg-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-500/30 transition-colors">
                <div className="absolute inset-0 bg-purple-500/10 rounded-2xl animate-pulse opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <svg className="w-7 h-7 text-purple-400 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="font-bold mb-1 group-hover:text-purple-400 transition-colors">GitHub</h3>
              <p className="text-zinc-400 text-sm">github.com/fiki</p>
            </a>
          </div>

          {/* Promo Final */}
          <div className="mt-12 p-8 bg-gradient-to-r from-green-500/10 via-green-500/5 to-green-500/10 rounded-2xl border border-green-500/20 text-center max-w-2xl mx-auto relative overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-20"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-2 mb-3">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <h3 className="text-xl font-bold text-green-400">
                  Open Joki Tugas Harian & Skripsi
                </h3>
              </div>
              <p className="text-zinc-400 mb-5">
                Melayani pengerjaan tugas, laporan, makalah, proposal, dan kebutuhan akademik lainnya.
              </p>
              <a
                href="https://wa.me/6282134815066"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-green-500 hover:bg-green-600 text-black font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-green-500/25 btn-shine"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Hubungi: 082134815066
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-zinc-800/50 bg-black/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-400 text-sm">
              © 2024 <span className="text-white font-medium">Fiki Anwar Safii</span>. All rights reserved.
            </p>
            <div className="flex gap-3">
              <a
                href="https://wa.me/6282134815066"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-zinc-400 hover:text-green-400 hover:border-green-500/50 transition-all duration-200"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
              <a
                href="mailto:fiki@example.com"
                className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-zinc-400 hover:text-blue-400 hover:border-blue-500/50 transition-all duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
              <a
                href="https://github.com/fiki"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-zinc-400 hover:text-purple-400 hover:border-purple-500/50 transition-all duration-200"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
