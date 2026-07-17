import { Mail, ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/SocialIcons";
import { navLinks, personalInfo } from "../../data/portfolio";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/50">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <h3 className="text-xl font-bold gradient-text mb-3">
              {personalInfo.name}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              {personalInfo.title} · {personalInfo.tagline}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-4">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-4">
              Connect
            </h4>
            <div className="flex gap-3">
              <a
                href={personalInfo.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl glass hover:bg-primary-500/10 transition-colors"
              >
                <LinkedinIcon className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              </a>
              {personalInfo.contact.github ? (
                <a
                  href={personalInfo.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-xl glass hover:bg-primary-500/10 transition-colors"
                >
                  <GithubIcon className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                </a>
              ) : (
                <span
                  title="PLACEHOLDER: Add GitHub URL"
                  className="p-2.5 rounded-xl glass opacity-40 cursor-not-allowed"
                >
                  <GithubIcon className="w-5 h-5 text-slate-600" />
                </span>
              )}
              <a
                href={`mailto:${personalInfo.contact.email}`}
                aria-label="Email"
                className="p-2.5 rounded-xl glass hover:bg-primary-500/10 transition-colors"
              >
                <Mail className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-slate-200 dark:border-slate-800">
          <p className="text-sm text-slate-500 dark:text-slate-500">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            Back to top
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
