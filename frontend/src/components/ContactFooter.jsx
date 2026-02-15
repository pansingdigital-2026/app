import React, { useState } from 'react';
import { Send, Mail, MapPin } from 'lucide-react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';
import { personalInfo } from '../data/mock';

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock submission \u2014 saves to localStorage
    setTimeout(() => {
      const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
      submissions.push({ ...formData, timestamp: new Date().toISOString() });
      localStorage.setItem('contactSubmissions', JSON.stringify(submissions));

      toast({
        title: 'Message sent!',
        description: "Thank you for reaching out. I'll get back to you within 24 hours.",
      });

      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-white py-24 md:py-32">
      <div className="max-w-[87.5rem] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-12 md:gap-24">
          <div>
            <p
              className="text-[#0f62fe] text-sm uppercase tracking-[0.2em] mb-4 font-semibold"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Get In Touch
            </p>
            <h2
              className="text-[#161616] font-black text-3xl md:text-4xl leading-tight mb-8"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Let's Create
              <br />
              <span className="text-[#0f62fe]">Something Great</span>
            </h2>
            <p
              className="text-[#525252] text-base md:text-lg leading-relaxed mb-8"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Have a project in mind? I'd love to hear about it. Whether you need blog posts, market research reports, or a complete content strategy \u2014 let's talk.
            </p>
            <div className="flex flex-col gap-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-3 text-[#161616] hover:text-[#0f62fe] transition-colors duration-300"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <Mail size={18} className="text-[#0f62fe]" />
                {personalInfo.email}
              </a>
              <span
                className="inline-flex items-center gap-3 text-[#525252]"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <MapPin size={18} className="text-[#0f62fe]" />
                {personalInfo.location}
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <Input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="bg-[#f4f4f4] border-[#e0e0e0] text-[#161616] placeholder:text-[#8d8d8d] focus:border-[#0f62fe] focus:ring-[#0f62fe]/20 rounded-none h-12 px-5"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
            <Input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="bg-[#f4f4f4] border-[#e0e0e0] text-[#161616] placeholder:text-[#8d8d8d] focus:border-[#0f62fe] focus:ring-[#0f62fe]/20 rounded-none h-12 px-5"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
            <Input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="bg-[#f4f4f4] border-[#e0e0e0] text-[#161616] placeholder:text-[#8d8d8d] focus:border-[#0f62fe] focus:ring-[#0f62fe]/20 rounded-none h-12 px-5"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
            <Textarea
              name="message"
              placeholder="Tell me about your project..."
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className="bg-[#f4f4f4] border-[#e0e0e0] text-[#161616] placeholder:text-[#8d8d8d] focus:border-[#0f62fe] focus:ring-[#0f62fe]/20 rounded-none px-5 py-4 resize-none"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#0f62fe] text-white px-8 py-4 rounded-full text-sm font-semibold hover:bg-[#0043ce] hover:scale-[1.02] active:scale-[0.98] transition-transform duration-300 inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const footerLinks = [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#161616] py-12">
      <div className="max-w-[87.5rem] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span
              className="text-white font-bold text-lg tracking-tight"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Pankaj Singh
            </span>
            <span
              className="text-[#8d8d8d] text-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Freelance Content Writer
            </span>
          </div>

          <nav className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-[#8d8d8d] hover:text-white text-sm font-medium transition-colors duration-300"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p
            className="text-[#8d8d8d]/60 text-xs"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            &copy; {currentYear} Pankaj Singh. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

const ContactFooter = () => {
  return (
    <>
      <ContactSection />
      <Footer />
    </>
  );
};

export default ContactFooter;
