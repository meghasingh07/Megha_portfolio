import { motion } from "framer-motion";
import {
  TrendingUp,
  GraduationCap,
  Zap,
  Heart,
  Trophy,
  Award,
  type LucideIcon,
} from "lucide-react";
import AnimatedSection from "../ui/AnimatedSection";
import SectionHeading from "../ui/SectionHeading";
import { achievements } from "../../data/portfolio";

const iconMap: Record<string, LucideIcon> = {
  TrendingUp,
  GraduationCap,
  Zap,
  Heart,
  Trophy,
  Award,
};

export default function Achievements() {
  return (
    <AnimatedSection id="achievements" className="section-padding bg-slate-100/50 dark:bg-slate-900/30">
      <div className="section-container">
        <SectionHeading
          label="Achievements"
          title="Recognition & Milestones"
          subtitle="Highlights from my professional journey, certifications, and contributions."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, index) => {
            const IconComponent = iconMap[item.icon];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className={`glass rounded-2xl p-6 hover:shadow-lg transition-all duration-300 ${
                  item.isPlaceholder ? "border border-dashed border-amber-500/40" : ""
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-xl shrink-0 ${
                      item.isPlaceholder
                        ? "bg-amber-500/10"
                        : "bg-gradient-to-br from-primary-500 to-violet-500"
                    }`}
                  >
                    {IconComponent && (
                      <IconComponent
                        className={`w-6 h-6 ${
                          item.isPlaceholder ? "text-amber-600" : "text-white"
                        }`}
                      />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      {item.isPlaceholder && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-600">
                          PLACEHOLDER
                        </span>
                      )}
                    </div>
                    {item.date && (
                      <p className="text-xs text-slate-500 mb-2">{item.date}</p>
                    )}
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
