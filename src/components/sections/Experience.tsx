import { motion } from "framer-motion";
import { Building2, MapPin, Star } from "lucide-react";
import AnimatedSection from "../ui/AnimatedSection";
import SectionHeading from "../ui/SectionHeading";
import { experiences } from "../../data/portfolio";

const typeColors: Record<string, string> = {
  "full-time": "bg-primary-500/10 text-primary-600 dark:text-primary-400",
  internship: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  contract: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  "open-source": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
};

export default function Experience() {
  return (
    <AnimatedSection id="experience" className="section-padding">
      <div className="section-container">
        <SectionHeading
          label="Experience"
          title="Professional Journey"
          subtitle="From startup SaaS development to enterprise client delivery — building production software at every step."
        />

        <div className="relative max-w-6xl mx-auto">

          {/* Timeline */}
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary-500 via-violet-500 to-indigo-500 md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{
                opacity: 0,
                x: index % 2 === 0 ? -50 : 50,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative grid md:grid-cols-2 gap-10 mb-16"
            >
              {/* LEFT CARD */}
              {index % 2 === 0 ? (
                <>
                  <div className="md:pr-12">
                    <ExperienceCard exp={exp} />
                  </div>

                  <div />

                  <div className="absolute left-5 md:left-1/2 top-8 w-4 h-4 rounded-full bg-primary-500 border-4 border-white dark:border-slate-950 md:-translate-x-1/2" />
                </>
              ) : (
                <>
                  <div />

                  <div className="md:pl-12">
                    <ExperienceCard exp={exp} />
                  </div>

                  <div className="absolute left-5 md:left-1/2 top-8 w-4 h-4 rounded-full bg-primary-500 border-4 border-white dark:border-slate-950 md:-translate-x-1/2" />
                </>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

function ExperienceCard({ exp }: any) {
  return (
    <div className="glass rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200/20">

      {/* Badge */}
      <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${typeColors[exp.type]}`}
        >
          {exp.type.replace("-", " ")}
        </span>

        <span className="text-sm font-mono text-slate-500">
          {exp.duration}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
        {exp.role}
      </h3>

      {/* Company */}
      <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400 font-medium mb-2">
        <Building2 className="w-4 h-4" />
        {exp.company}
      </div>

      {/* Location */}
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-5">
        <MapPin className="w-4 h-4" />
        {exp.location}
      </div>

      {/* Responsibilities */}
      <div className="mb-5">
        <h4 className="font-semibold mb-3 text-slate-900 dark:text-white">
          Responsibilities
        </h4>

        <ul className="space-y-2">
          {exp.responsibilities.map((item: string, i: number) => (
            <li
              key={i}
              className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400"
            >
              <span className="mt-2 h-2 w-2 rounded-full bg-primary-500 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Achievements */}
      <div className="mb-5">
        <h4 className="font-semibold flex items-center gap-2 mb-3 text-slate-900 dark:text-white">
          <Star className="w-4 h-4 text-yellow-500" />
          Key Achievements
        </h4>

        <ul className="space-y-2">
          {exp.achievements.map((item: string, i: number) => (
            <li
              key={i}
              className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400"
            >
              <span className="text-yellow-500">★</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Technologies */}
      <div className="flex flex-wrap gap-2">
        {exp.technologies.map((tech: string) => (
          <span
            key={tech}
            className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}