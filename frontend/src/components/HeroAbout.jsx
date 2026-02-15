import React from 'react';
import { ArrowDown, MapPin, Mail } from 'lucide-react';
import { personalInfo } from '../data/mock';

const HeroSection = () => {
  return (
    <section className="min-h-screen bg-white flex items-center relative overflow-hidden">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.035]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(#e0e0e0 1px, transparent 1px), linear-gradient(90deg, #e0e0e0 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="max-w-[87.5rem] mx-auto px-6 md:px-10 w-full relative z-10" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <div className="max-w-4xl">
          <p
            className="text-[#0f62fe] text-sm uppercase tracking-[0.2em] mb-8 font-semibold"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Freelance Content Writer
          </p>

          <h1
            className="text-[#161616] font-black leading-[0.92] mb-8"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: 'clamp(2.8rem, 4vw + 1rem, 5.5rem)',
            }}
          >
            Words That{' '}
            <span className="text-[#0f62fe]">Move</span>
            <br />
            Markets &
            <br />
            Minds
          </h1>

          <p
            className="text-[#525252] text-lg md:text-xl max-w-xl mb-12 leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {personalInfo.tagline}
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-[#0f62fe] text-white px-8 py-4 rounded-full text-sm font-semibold hover:bg-[#0043ce] hover:scale-[1.02] active:scale-[0.98] transition-transform duration-300 inline-flex items-center gap-2"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              View My Work
              <ArrowDown size={16} />
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="border-2 border-[#0f62fe] text-[#0f62fe] px-8 py-4 rounded-full text-sm font-semibold hover:bg-[#0f62fe] hover:text-white transition-colors duration-300 inline-flex items-center gap-2"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown size={20} className="text-[#8d8d8d]" />
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="scroll-mt-20 bg-[#f4f4f4] py-24 md:py-32">
      <div className="max-w-[87.5rem] mx-auto px-6 md:px-10">
        <p
          className="text-[#0f62fe] text-sm uppercase tracking-[0.2em] mb-4 font-semibold"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          About Me
        </p>

        <div className="grid md:grid-cols-2 gap-12 md:gap-24 mt-8">
          <div>
            <h2
              className="text-[#161616] font-black text-3xl md:text-4xl leading-tight mb-8"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Turning Research Into
              <br />
              <span className="text-[#0f62fe]">Readable Stories</span>
            </h2>
            <p
              className="text-[#525252] text-base md:text-lg leading-relaxed mb-6"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {personalInfo.bio}
            </p>
            <div
              className="flex flex-wrap gap-4 text-sm text-[#525252]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-[#0f62fe]" />
                {personalInfo.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail size={14} className="text-[#0f62fe]" />
                {personalInfo.email}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {personalInfo.stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white border border-[#e0e0e0] p-6 md:p-8 flex flex-col justify-between group hover:border-[#0f62fe]/40 hover:shadow-md transition-shadow duration-300"
              >
                <span
                  className="text-[#0f62fe] text-3xl md:text-4xl font-black block mb-3"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  {stat.value}
                </span>
                <span
                  className="text-[#525252] text-xs uppercase tracking-[0.15em] font-medium"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const HeroAbout = () => {
  return (
    <>
      <HeroSection />
      <AboutSection />
    </>
  );
};

export default HeroAbout;
