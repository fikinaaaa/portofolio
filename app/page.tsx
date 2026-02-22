"use client";

import { useState } from "react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0">
              <span className="text-xl font-bold text-white">Fiki.dev</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <button
                  onClick={() => scrollToSection("home")}
                  className="hover:text-green-400 transition-colors duration-200 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="hover:text-green-400 transition-colors duration-200 px-3 py-2 rounded-md text-sm font-medium"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("services")}
                  className="hover:text-green-400 transition-colors duration-200 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection("skills")}
                  className="hover:text-green-400 transition-colors duration-200 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Skills
                </button>
                <button
                  onClick={() => scrollToSection("projects")}
                  className="hover:text-green-400 transition-colors duration-200 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Projects
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="hover:text-green-400 transition-colors duration-200 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Contact
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-green-400 focus:outline-none"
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
          <div className="md:hidden bg-zinc-900 border-b border-zinc-800">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <button
                onClick={() => scrollToSection("home")}
                className="block w-full text-left hover:text-green-400 transition-colors duration-200 px-3 py-2 rounded-md text-base font-medium"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="block w-full text-left hover:text-green-400 transition-colors duration-200 px-3 py-2 rounded-md text-base font-medium"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="block w-full text-left hover:text-green-400 transition-colors duration-200 px-3 py-2 rounded-md text-base font-medium"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("skills")}
                className="block w-full text-left hover:text-green-400 transition-colors duration-200 px-3 py-2 rounded-md text-base font-medium"
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className="block w-full text-left hover:text-green-400 transition-colors duration-200 px-3 py-2 rounded-md text-base font-medium"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left hover:text-green-400 transition-colors duration-200 px-3 py-2 rounded-md text-base font-medium"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex flex-col md:flex-row items-center gap-12">
            {/* Profile Photo */}
            <div className="flex-shrink-0">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-zinc-800 hover:border-green-500 transition-all duration-300 transform hover:scale-105">
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Fiki&backgroundColor=b6e3f4"
                  alt="Fiki Anwar Safii"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Hero Content */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
                Hi, I'm <span className="text-green-400">Fiki Anwar Safii</span>
              </h1>
              <p className="text-xl sm:text-2xl text-zinc-400 mb-4">
                Web Developer
              </p>
              <p className="text-zinc-400 text-lg mb-8 max-w-xl">
                Mahasiswa yang passionate dalam pengembangan web. Terbiasa 
                mengerjakan project berbasis web dengan pendekatan modern. 
                Teliti, bertanggung jawab, dan komunikatif dalam setiap proyek.
              </p>

              {/* Promo Text */}
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-4 mb-8">
                <p className="text-green-400 font-medium">
                  Open Joki Tugas Harian & Skripsi
                </p>
                <p className="text-zinc-400 text-sm mt-1">
                  Melayani pengerjaan tugas, laporan, makalah, proposal, dan kebutuhan akademik lainnya.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a
                  href="#projects"
                  className="px-8 py-3 bg-green-500 hover:bg-green-600 text-black font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 hover:shadow-lg hover:shadow-green-500/25"
                >
                  Lihat Project
                </a>
                <a
                  href="https://wa.me/6282134815066"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 border-2 border-zinc-700 hover:border-green-500 text-white hover:text-green-400 font-semibold rounded-lg transition-all duration-200 transform hover:scale-105"
                >
                  Hubungi Saya
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-zinc-900/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            About <span className="text-green-400">Me</span>
          </h2>
          <div className="max-w-3xl mx-auto">
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8">
              <p className="text-zinc-300 leading-relaxed mb-4">
                Saya adalah <span className="text-white font-medium">Fiki Anwar Safii</span>, seorang mahasiswa yang 
                berfokus dalam pengembangan web. Dengan pengalaman dalam berbagai project berbasis web, 
                saya berkomitmen untuk memberikan hasil terbaik dalam setiap pekerjaan.
              </p>
              <p className="text-zinc-300 leading-relaxed mb-6">
                Keunggulan saya terletak pada ketelitian dalam menulis kode, tanggung jawab 
                terhadap deadline, dan kemampuan komunikasi yang baik untuk memahami kebutuhan klien.
              </p>
              
              {/* Promo di bawah foto profile */}
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mt-6">
                <p className="text-green-400 font-semibold text-center">
                  Open Joki Tugas Harian & Skripsi
                </p>
                <p className="text-zinc-400 text-sm text-center mt-1">
                  Melayani pengerjaan tugas, laporan, makalah, proposal, dan kebutuhan akademik lainnya.
                </p>
                <a
                  href="https://wa.me/6282134815066"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center mt-3 text-green-400 hover:text-green-300 font-medium transition-colors"
                >
                  Hubungi: 082134815066
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
            My <span className="text-green-400">Services</span>
          </h2>
          <p className="text-zinc-400 text-center mb-12 max-w-2xl mx-auto">
            Layanan akademik dan pengembangan web yang saya tawarkan
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-green-500 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-lg hover:shadow-green-500/10 group"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-green-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-zinc-400 mb-4">{service.description}</p>
                <a
                  href="https://wa.me/6282134815066?text=Halo%20Fiki,%20saya%20ingin%20memesan%20jasa%20"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 font-medium transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Hubungi via WhatsApp
                </a>
              </div>
            ))}
          </div>

          {/* Promo Box */}
          <div className="mt-12 bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center">
            <p className="text-zinc-400 mb-2">Punya kebutuhan lain?</p>
            <a
              href="https://wa.me/6282134815066"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 hover:text-green-300 font-medium text-lg transition-colors"
            >
              Hubungi: 082134815066
            </a>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-zinc-900/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            My <span className="text-green-400">Skills</span>
          </h2>

          <div className="max-w-2xl mx-auto space-y-6">
            {skills.map((skill, index) => (
              <div key={index} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
                <div className="flex justify-between mb-2">
                  <span className="font-medium">{skill.name}</span>
                  <span className="text-zinc-400">{skill.level}%</span>
                </div>
                <div className="w-full bg-zinc-800 rounded-full h-2.5">
                  <div
                    className="bg-green-500 h-2.5 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {["React", "TypeScript", "Node.js", "Tailwind CSS", "Git", "Figma"].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-300 hover:border-green-500 hover:text-green-400 transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
            My <span className="text-green-400">Projects</span>
          </h2>
          <p className="text-zinc-400 text-center mb-12 max-w-2xl mx-auto">
            Beberapa project yang telah saya kerjakan
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-green-500 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-lg hover:shadow-green-500/10 group"
              >
                <div className="h-40 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                  <svg className="w-16 h-16 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-green-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-zinc-800 text-zinc-300 text-xs rounded-full"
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
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-zinc-900/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
            Contact <span className="text-green-400">Me</span>
          </h2>
          <p className="text-zinc-400 text-center mb-12 max-w-2xl mx-auto">
            Tertarik bekerja sama? Silakan hubungi saya melalui salah satu渠道 di bawah ini
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {/* WhatsApp */}
            <a
              href="https://wa.me/6282134815066"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center hover:border-green-500 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-lg group"
            >
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-500/30 transition-colors">
                <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <h3 className="font-semibold mb-1 group-hover:text-green-400 transition-colors">WhatsApp</h3>
              <p className="text-zinc-400 text-sm">082134815066</p>
            </a>

            {/* Email */}
            <a
              href="mailto:fiki@example.com"
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center hover:border-blue-500 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-lg group"
            >
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/30 transition-colors">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-1 group-hover:text-blue-400 transition-colors">Email</h3>
              <p className="text-zinc-400 text-sm">fiki@example.com</p>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/fiki"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center hover:border-purple-500 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-lg group"
            >
              <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-500/30 transition-colors">
                <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="font-semibold mb-1 group-hover:text-purple-400 transition-colors">GitHub</h3>
              <p className="text-zinc-400 text-sm">github.com/fiki</p>
            </a>
          </div>

          {/* Promo Final */}
          <div className="mt-12 bg-green-500/10 border border-green-500/30 rounded-xl p-8 text-center max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold mb-2 text-green-400">
              Open Joki Tugas Harian & Skripsi
            </h3>
            <p className="text-zinc-400 mb-4">
              Melayani pengerjaan tugas, laporan, makalah, proposal, dan kebutuhan akademik lainnya.
            </p>
            <a
              href="https://wa.me/6282134815066"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-green-500 hover:bg-green-600 text-black font-semibold rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              Hubungi: 082134815066
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-400 text-sm">
              © 2024 Fiki Anwar Safii. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a
                href="https://wa.me/6282134815066"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-green-400 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              <a
                href="mailto:fiki@example.com"
                className="text-zinc-400 hover:text-blue-400 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
              <a
                href="https://github.com/fiki"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-purple-400 transition-colors"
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
