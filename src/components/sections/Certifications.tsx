import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import AnimatedSection from "../ui/AnimatedSection";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import { certifications } from "../../data/portfolio";

export default function Certifications() {
  return (
    <AnimatedSection id="certifications" className="section-padding">
      <div className="section-container">
        <SectionHeading
          label="Certifications"
          title="Credentials & Learning"
          subtitle="Continuously expanding expertise in cloud, AI, and modern development practices."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-6 text-center hover:shadow-lg hover:shadow-primary-500/10 transition-all duration-300"
            >
              <div
                className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${cert.badgeColor} flex items-center justify-center shadow-lg`}
              >
                <Award className="w-8 h-8 text-white" />
              </div>

              <h3 className="font-semibold text-slate-900 dark:text-white text-sm leading-snug mb-2 min-h-[2.5rem]">
                {cert.name}
              </h3>
              <p className="text-primary-600 dark:text-primary-400 text-sm font-medium mb-1">
                {cert.organization}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-500 mb-4">{cert.date}</p>

              {cert.credentialUrl ? (
                <Button
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="sm"
                  icon={<ExternalLink className="w-3.5 h-3.5" />}
                  className="w-full"
                >
                  View Certificate
                </Button>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  disabled
                  className="w-full opacity-50 cursor-not-allowed"
                >
                  View — PLACEHOLDER
                </Button>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
