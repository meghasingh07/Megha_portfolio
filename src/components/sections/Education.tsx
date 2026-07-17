import { motion } from "framer-motion";
import { GraduationCap, BookOpen } from "lucide-react";
import AnimatedSection from "../ui/AnimatedSection";
import SectionHeading from "../ui/SectionHeading";
import { education } from "../../data/portfolio";

export default function EducationSection() {
  return (
    <AnimatedSection id="education" className="section-padding">
      <div className="section-container">
        <SectionHeading
          label="Education"
          title="Academic Background"
          subtitle="Building a strong computer science foundation while gaining real-world industry experience."
        />

        <div className="max-w-3xl mx-auto relative">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-violet-500" />

          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative pl-16 pb-10 last:pb-0"
            >
              <div className="absolute left-4 w-5 h-5 rounded-full bg-primary-500 border-4 border-slate-50 dark:border-slate-950 flex items-center justify-center">
                <GraduationCap className="w-3 h-3 text-white absolute" />
              </div>

              <div className="glass rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      edu.status === "in-progress"
                        ? "bg-primary-500/10 text-primary-600 dark:text-primary-400"
                        : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    }`}
                  >
                    {edu.status === "in-progress" ? "In Progress" : "Completed"}
                  </span>
                  <span className="text-sm font-mono text-slate-500">{edu.duration}</span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                  {edu.degree}
                </h3>
                <p className="text-primary-600 dark:text-primary-400 font-medium mb-1">
                  {edu.institution}
                </p>
                <p className="text-sm text-slate-500 mb-3">{edu.location}</p>

                {edu.highlights && (
                  <ul className="space-y-1">
                    {edu.highlights.map((highlight, i) => (
                      <li
                        key={i}
                        className="text-sm text-slate-600 dark:text-slate-400 flex gap-2"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-primary-500 shrink-0 mt-0.5" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
