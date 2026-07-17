import { Briefcase, Target, GraduationCap, Lightbulb } from "lucide-react";
import AnimatedSection from "../ui/AnimatedSection";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import { personalInfo } from "../../data/portfolio";

const highlights = [
  {
    icon: Briefcase,
    title: "Current Role",
    content: personalInfo.currentRole,
    color: "text-primary-600 dark:text-primary-400 bg-primary-500/10",
  },
  {
    icon: Target,
    title: "Career Goals",
    content: personalInfo.careerGoals,
    color: "text-violet-600 dark:text-violet-400 bg-violet-500/10",
  },
  {
    icon: GraduationCap,
    title: "Education",
    content: "MCA at Chandigarh University (2024–2026) · BCA completed 2024",
    color: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10",
  },
];

export default function About() {
  return (
    <AnimatedSection id="about" className="section-padding">
      <div className="section-container">
        <SectionHeading
          label="About Me"
          title="Crafting Digital Experiences"
          subtitle="Frontend engineer with a passion for clean code, beautiful interfaces, and shipping products that users love."
        />

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          <div className="lg:col-span-3 space-y-6">
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              {personalInfo.about}
            </p>
            <div className="glass rounded-2xl p-6 border-l-4 border-primary-500">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-primary-500" />
                My Journey
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {personalInfo.careerJourney}
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            {highlights.map((item) => (
              <Card key={item.title} className="!p-5">
                <div className="flex gap-4">
                  <div className={`p-3 rounded-xl shrink-0 ${item.color}`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.content}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
