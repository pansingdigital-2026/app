import React, { useState } from 'react';
import { ArrowUpRight, FileText, FileCode, PenTool, BarChart3, Feather, CheckCircle } from 'lucide-react';
import { publishedWorks, services, categories } from '../data/mock';

const iconMap = {
  FileText,
  FileCode,
  PenTool,
  BarChart3,
  Feather,
  CheckCircle,
};

const PublishedWorkSection = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredWorks =
    activeCategory === 'All'
      ? publishedWorks
      : publishedWorks.filter((work) => work.category === activeCategory);

  return (
    <section id="work" className="scroll-mt-24 bg-[#1a1c1b] py-24 md:py-32 border-t border-[#3f4816]/30">
      <div className="max-w-[87.5rem] mx-auto px-6 md:px-10">
        <p
          className="text-[#d9fb06] text-sm uppercase tracking-[0.2em] mb-4 font-medium"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Published Work
        </p>
        <h2
          className="text-[#dfddd6] font-bold text-3xl md:text-4xl leading-tight mb-12 uppercase"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Featured <span className="text-[#d9fb06]">Articles</span>
        </h2>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium uppercase tracking-wide transition-colors duration-300 ${
                activeCategory === cat
                  ? 'bg-[#d9fb06] text-[#1a1c1b]'
                  : 'border border-[#3f4816] text-[#888680] hover:border-[#d9fb06]/50 hover:text-[#dfddd6]'
              }`}
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredWorks.map((work) => (
            <article
              key={work.id}
              className="group border border-[#3f4816]/50 p-7 md:p-8 hover:border-[#d9fb06]/30 hover:bg-[#302f2c]/20 transition-colors duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="text-[#d9fb06] text-xs uppercase tracking-[0.15em] font-medium px-3 py-1.5 bg-[#d9fb06]/10 rounded-full"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {work.category}
                  </span>
                  <span
                    className="text-[#888680] text-xs font-medium"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {work.date}
                  </span>
                </div>

                <h3
                  className="text-[#dfddd6] font-bold text-xl md:text-2xl mb-3 leading-tight group-hover:text-[#d9fb06] transition-colors duration-300"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {work.title}
                </h3>

                <p
                  className="text-[#d9fb06]/70 text-sm font-medium mb-4 uppercase tracking-wide"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {work.platform}
                </p>

                <p
                  className="text-[#888680] text-sm leading-relaxed mb-6"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {work.excerpt}
                </p>
              </div>

              <a
                href={work.url}
                className="inline-flex items-center gap-2 text-[#dfddd6] text-sm font-medium uppercase tracking-wide hover:text-[#d9fb06] transition-colors duration-300 group/link"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Read Article
                <ArrowUpRight
                  size={16}
                  className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-300"
                />
              </a>
            </article>
          ))}
        </div>

        {filteredWorks.length === 0 && (
          <p
            className="text-[#888680] text-center py-16 text-lg"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            No articles found in this category.
          </p>
        )}
      </div>
    </section>
  );
};

const ServicesSection = () => {
  return (
    <section id="services" className="scroll-mt-24 bg-[#1a1c1b] py-24 md:py-32 border-t border-[#3f4816]/30">
      <div className="max-w-[87.5rem] mx-auto px-6 md:px-10">
        <p
          className="text-[#d9fb06] text-sm uppercase tracking-[0.2em] mb-4 font-medium"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Services
        </p>
        <h2
          className="text-[#dfddd6] font-bold text-3xl md:text-4xl leading-tight mb-12 uppercase"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          What I <span className="text-[#d9fb06]">Offer</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const IconComponent = iconMap[service.icon];
            return (
              <div
                key={service.id}
                className="border border-[#3f4816]/50 p-7 md:p-8 group hover:border-[#d9fb06]/30 hover:bg-[#302f2c]/20 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-[#d9fb06]/10 flex items-center justify-center mb-6 group-hover:bg-[#d9fb06]/20 transition-colors duration-300">
                  {IconComponent && <IconComponent size={22} className="text-[#d9fb06]" />}
                </div>
                <h3
                  className="text-[#dfddd6] font-bold text-lg mb-3"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-[#888680] text-sm leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const WorkServices = () => {
  return (
    <>
      <PublishedWorkSection />
      <ServicesSection />
    </>
  );
};

export default WorkServices;
