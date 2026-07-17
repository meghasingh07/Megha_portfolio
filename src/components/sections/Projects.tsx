import { motion } from "framer-motion";
import { ExternalLink, AlertCircle } from "lucide-react";
import { GithubIcon } from "../ui/SocialIcons";
import AnimatedSection from "../ui/AnimatedSection";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import { projects } from "../../data/portfolio";

export default function Projects() {
  return (
    <AnimatedSection id="projects" className="section-padding bg-slate-100/50 dark:bg-slate-900/30">
      <div className="section-container">
        <SectionHeading
          label="Projects"
          title="Featured Work"
          subtitle="Production-ready applications showcasing frontend architecture, API integration, and user-centered design."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-2xl overflow-hidden group hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300"
            >
              {/* Project image */}
              <div
                className={`relative h-48 bg-gradient-to-br ${project.imageGradient} flex items-center justify-center overflow-hidden`}
              >
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                <div className="relative text-white text-center px-6">
                  <h3 className="text-2xl font-bold mb-1 drop-shadow-lg">{project.title}</h3>
                  <div className="flex flex-wrap justify-center gap-2 mt-3">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2 py-1 rounded-full bg-white/20 backdrop-blur-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                {project.isPlaceholder && (
                  <span className="absolute top-3 right-3 text-xs font-semibold px-2 py-1 rounded-full bg-amber-500/90 text-white">
                    PLACEHOLDER
                  </span>
                )}
              </div>

              <div className="p-6">
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                <div className="mb-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Features
                  </h4>
                  <ul className="space-y-1">
                    {project.features.slice(0, 3).map((feature, i) => (
                      <li
                        key={i}
                        className="text-sm text-slate-600 dark:text-slate-400 flex gap-2"
                      >
                        <span className="text-primary-500">→</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Challenges
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 flex gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    {project.challenges[0]}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.liveUrl ? (
                    <Button
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="sm"
                      icon={<ExternalLink className="w-3.5 h-3.5" />}
                    >
                      Live Demo
                    </Button>
                  ) : (
                    <Button size="sm" variant="ghost" disabled className="opacity-50 cursor-not-allowed">
                      Live Demo — PLACEHOLDER
                    </Button>
                  )}
                  {project.githubUrl ? (
                    <Button
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="sm"
                      variant="outline"
                      icon={<GithubIcon className="w-3.5 h-3.5" />}
                    >
                      GitHub
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline" disabled className="opacity-50 cursor-not-allowed">
                      GitHub — PLACEHOLDER
                    </Button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
