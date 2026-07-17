import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/SocialIcons";
import AnimatedSection from "../ui/AnimatedSection";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import { personalInfo } from "../../data/portfolio";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${personalInfo.contact.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const contactLinks = [
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.contact.email,
      href: `mailto:${personalInfo.contact.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: personalInfo.contact.phone,
      href: `tel:${personalInfo.contact.phone.replace(/\s/g, "")}`,
    },
    {
      icon: LinkedinIcon,
      label: "LinkedIn",
      value: "megha-singh-05b30122b",
      href: personalInfo.contact.linkedin,
    },
    {
      icon: MapPin,
      label: "Location",
      value: personalInfo.contact.location,
      href: null,
    },
  ];

  return (
    <AnimatedSection id="contact" className="section-padding bg-slate-100/50 dark:bg-slate-900/30">
      <div className="section-container">
        <SectionHeading
          label="Contact"
          title="Let's Connect"
          subtitle="Open to frontend developer roles, freelance projects, and collaboration opportunities."
        />

        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          <div className="lg:col-span-2 space-y-4">
            {contactLinks.map((link) => (
              <motion.div
                key={link.label}
                whileHover={{ x: 4 }}
                className="glass rounded-xl p-4 flex items-center gap-4"
              >
                <div className="p-2.5 rounded-lg bg-primary-500/10">
                  <link.icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">{link.label}</p>
                  {link.href ? (
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-sm font-medium text-slate-800 dark:text-slate-200 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    >
                      {link.value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                      {link.value}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}

            {personalInfo.contact.github ? (
              <motion.a
                href={personalInfo.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 4 }}
                className="glass rounded-xl p-4 flex items-center gap-4 block"
              >
                <div className="p-2.5 rounded-lg bg-primary-500/10">
                  <GithubIcon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">GitHub</p>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    View Profile
                  </p>
                </div>
              </motion.a>
            ) : (
              <div className="glass rounded-xl p-4 flex items-center gap-4 opacity-60 border border-dashed border-amber-500/40">
                <div className="p-2.5 rounded-lg bg-amber-500/10">
                  <GithubIcon className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs text-amber-600 uppercase tracking-wider">GitHub</p>
                  <p className="text-sm text-slate-500">PLACEHOLDER: Add GitHub URL</p>
                </div>
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 glass rounded-2xl p-6 md:p-8 space-y-5"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-shadow text-slate-900 dark:text-white"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-shadow text-slate-900 dark:text-white"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-shadow resize-none text-slate-900 dark:text-white"
                placeholder="Tell me about the opportunity..."
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              icon={
                submitted ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <Send className="w-4 h-4" />
                )
              }
            >
              {submitted ? "Opening email client..." : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </AnimatedSection>
  );
}
