import { motion } from "framer-motion";
import {
  Code2,
  Layers,
  Server,
  Database,
  Wrench,
  Cloud,
  type LucideIcon,
} from "lucide-react";
import AnimatedSection from "../ui/AnimatedSection";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import { skillCategories } from "../../data/portfolio";

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Layers,
  Server,
  Database,
  Wrench,
  Cloud,
};

export default function Skills() {
  return (
    <AnimatedSection id="skills" className="section-padding bg-slate-100/50 dark:bg-slate-900/30">
      <div className="section-container">
        <SectionHeading
          label="Technical Skills"
          title="Tools & Technologies"
          subtitle="A comprehensive toolkit honed through production SaaS development and enterprise client work."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => {
            const IconComponent = iconMap[category.icon];

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1 }}
              >
                <Card className="h-full">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 rounded-xl bg-primary-500/10">
                      {IconComponent && (
                        <IconComponent className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                      )}
                    </div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {category.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex justify-between text-sm mb-1.5">
                          <span className="text-slate-700 dark:text-slate-300 font-medium">
                            {skill.name}
                          </span>
                          <span className="text-slate-500 dark:text-slate-500 font-mono text-xs">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                            className="h-full rounded-full bg-gradient-to-r from-primary-500 to-violet-500"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {category.note && (
                    <p className="mt-4 text-xs text-amber-600 dark:text-amber-400 bg-amber-500/10 rounded-lg px-3 py-2">
                      {category.note}
                    </p>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
