import React, { useState } from 'react';
import { ArrowUpRight, FileText, FileCode, PenTool, BarChart3, Feather, TrendingUp } from 'lucide-react';
import { publishedWorks, services, categories } from '../data/mock';

const iconMap = {
  FileText,
  FileCode,
  PenTool,
  BarChart3,
  Feather,
  TrendingUp,
};

const PublishedWorkSection = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredWorks =
    activeCategory === 'All'
      ? publishedWorks
      : publishedWorks.filter((work) => work.category === activeCategory);

  return (
    <section id="work" className="scroll-mt-20 bg-white py-24 md:py-32">
      <div className="max-w-[87.5rem] mx-auto px-6 md:px-10">
        <p
          className="text-[#0f62fe] text-sm uppercase tracking-[0.2em] mb-4 font-semibold"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Published Work
        </p>
        <h2
          className="text-[#161616] font-black text-3xl md:text-4xl leading-tight mb-12"
          style={{ fontFamily: "'Lato', sans-serif" }}
        >
          Featured <span className="text-[#0f62fe]">Articles</span>
        </h2>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-300 ${
                activeCategory === cat
                  ? 'bg-[#0f62fe] text-white'
                  : 'border border-[#e0e0e0] text-[#525252] hover:border-[#0f62fe]/50 hover:text-[#0f62fe]'
              }`}
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredWorks.map((work) => (
            <article
              key={work.id}
              className="group bg-[#f4f4f4] border border-transparent p-5 md:p-6 hover:border-[#0f62fe]/20 hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="text-[#0f62fe] text-[10px] uppercase tracking-[0.15em] font-semibold px-2.5 py-1 bg-[#0f62fe]/8 rounded-full"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {work.category}
                  </span>
                  <span
                    className="text-[#8d8d8d] text-[10px] font-medium"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {work.date}
                  </span>
                </div>

                <h3
                  className="text-[#161616] font-bold text-base mb-2 leading-snug group-hover:text-[#0f62fe] transition-colors duration-300"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  {work.title}
                </h3>

                <p
                  className="text-[#0f62fe] text-xs font-semibold mb-3"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {work.platform}
                </p>

                <p
                  className="text-[#525252] text-xs leading-relaxed mb-5 line-clamp-3"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {work.excerpt}
                </p>
              </div>

              <a
                href={work.url}
                className="inline-flex items-center gap-1.5 text-[#161616] text-xs font-semibold hover:text-[#0f62fe] transition-colors duration-300 group/link"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Read Article
                <ArrowUpRight
                  size={14}
                  className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-300"
                />
              </a>
            </article>
          ))}
        </div>

        {filteredWorks.length === 0 && (
          <p
            className="text-[#8d8d8d] text-center py-16 text-lg"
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
    <section id="services" className="scroll-mt-20 bg-[#f4f4f4] py-24 md:py-32">
      <div className="max-w-[87.5rem] mx-auto px-6 md:px-10">
        <p
          className="text-[#0f62fe] text-sm uppercase tracking-[0.2em] mb-4 font-semibold"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Services
        </p>
        <h2
          className="text-[#161616] font-black text-3xl md:text-4xl leading-tight mb-12"
          style={{ fontFamily: "'Lato', sans-serif" }}
        >
          What I <span className="text-[#0f62fe]">Offer</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const IconComponent = iconMap[service.icon];
            return (
              <div
                key={service.id}
                className="bg-white border border-[#e0e0e0] p-7 md:p-8 group hover:border-[#0f62fe]/30 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-[#0f62fe]/8 flex items-center justify-center mb-6 group-hover:bg-[#0f62fe]/15 transition-colors duration-300">
                  {IconComponent && <IconComponent size={22} className="text-[#0f62fe]" />}
                </div>
                <h3
                  className="text-[#161616] font-bold text-lg mb-3"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-[#525252] text-sm leading-relaxed"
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
