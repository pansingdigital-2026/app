import React from 'react';
import { ArrowDown, MapPin, Mail } from 'lucide-react';
import { personalInfo } from '../data/mock';

const HeroSection = () => {
  return (
    <section className="min-h-screen bg-[#1a1c1b] flex items-center relative overflow-hidden">
      {/* Subtle dot pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #d9fb06 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="max-w-[87.5rem] mx-auto px-6 md:px-10 w-full relative z-10" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <div className="max-w-4xl">
          <p
            className="text-[#888680] text-sm uppercase tracking-[0.2em] mb-8 font-medium"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Freelance Content Writer
          </p>

          <h1
            className="text-[#dfddd6] font-bold leading-[0.85] mb-8 uppercase"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(3rem, 4vw + 1rem, 7rem)',
            }}
          >
            Words That{' '}
            <span className="text-[#d9fb06]">Move</span>
            <br />
            Markets &
            <br />
            Minds
          </h1>

          <p
            className="text-[#888680] text-lg md:text-xl max-w-xl mb-12 leading-relaxed"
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
              className="bg-[#d9fb06] text-[#1a1c1b] px-8 py-4 rounded-full text-sm font-semibold uppercase tracking-wide hover:scale-[1.02] active:scale-[0.98] transition-transform duration-300 inline-flex items-center gap-2"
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
              className="border border-[#d9fb06] text-[#d9fb06] px-8 py-4 rounded-full text-sm font-semibold uppercase tracking-wide hover:bg-[#d9fb06] hover:text-[#1a1c1b] transition-colors duration-300 inline-flex items-center gap-2"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown size={20} className="text-[#888680]" />
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="scroll-mt-24 bg-[#1a1c1b] py-24 md:py-32 border-t border-[#3f4816]/30">
      <div className="max-w-[87.5rem] mx-auto px-6 md:px-10">
        <p
          className="text-[#d9fb06] text-sm uppercase tracking-[0.2em] mb-4 font-medium"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          About Me
        </p>

        <div className="grid md:grid-cols-2 gap-12 md:gap-24 mt-8">
          <div>
            <h2
              className="text-[#dfddd6] font-bold text-3xl md:text-4xl leading-tight mb-8 uppercase"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Turning Research Into
              <br />
              <span className="text-[#d9fb06]">Readable Stories</span>
            </h2>
            <p
              className="text-[#888680] text-base md:text-lg leading-relaxed mb-6"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {personalInfo.bio}
            </p>
            <div
              className="flex flex-wrap gap-4 text-sm text-[#888680]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-[#d9fb06]" />
                {personalInfo.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail size={14} className="text-[#d9fb06]" />
                {personalInfo.email}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {personalInfo.stats.map((stat, index) => (
              <div
                key={index}
                className="border border-[#3f4816]/50 p-6 md:p-8 flex flex-col justify-between group hover:border-[#d9fb06]/30 hover:bg-[#302f2c]/30 transition-colors duration-300"
              >
                <span
                  className="text-[#d9fb06] text-3xl md:text-4xl font-bold block mb-3"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {stat.value}
                </span>
                <span
                  className="text-[#888680] text-xs uppercase tracking-[0.15em] font-medium"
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
