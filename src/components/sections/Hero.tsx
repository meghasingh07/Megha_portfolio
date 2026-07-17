import { motion } from "framer-motion";
import { Download, Mail, MapPin, ChevronDown } from "lucide-react";
import { personalInfo } from "../../data/portfolio";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center section-padding overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-500/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-primary-600 dark:text-primary-400 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Available for opportunities
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg text-slate-600 dark:text-slate-400 mb-2"
            >
              Hi, I'm
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4"
            >
              <span className="gradient-text">{personalInfo.name}</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-xl sm:text-2xl font-semibold text-slate-800 dark:text-slate-200 mb-2"
            >
              {personalInfo.title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="text-primary-600 dark:text-primary-400 font-mono text-sm sm:text-base mb-6"
            >
              {personalInfo.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8"
            >
              {personalInfo.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6"
            >
              <Button
                href={personalInfo.resumePath}
                download="Megha_Singh_Resume.pdf"
                icon={<Download className="w-4 h-4" />}
              >
                Download Resume
              </Button>
              <Button
                href="#contact"
                variant="outline"
                icon={<Mail className="w-4 h-4" />}
              >
                Contact Me
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex items-center gap-2 justify-center lg:justify-start text-sm text-slate-500 dark:text-slate-500"
            >
              <MapPin className="w-4 h-4" />
              {personalInfo.contact.location}
            </motion.div>
          </div>

          {/* Hero illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative hidden lg:flex justify-center"
          >
            <div className="relative w-80 h-80 xl:w-96 xl:h-96">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary-500 via-violet-500 to-indigo-600 opacity-20 blur-2xl animate-pulse" />
              <div className="relative glass rounded-3xl p-8 h-full flex flex-col justify-center">
                <div className="font-mono text-sm space-y-3">
                  <div className="flex gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <p>
                    <span className="text-violet-500">const</span>{" "}
                    <span className="text-primary-600 dark:text-primary-400">developer</span>{" "}
                    <span className="text-slate-500">=</span> {"{"}
                  </p>
                  <p className="pl-4">
                    <span className="text-emerald-500">name</span>:{" "}
                    <span className="text-amber-600 dark:text-amber-400">'Megha Singh'</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-emerald-500">role</span>:{" "}
                    <span className="text-amber-600 dark:text-amber-400">'Software Developer'</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-emerald-500">skills</span>: [
                  </p>
                  <p className="pl-8">
                    <span className="text-amber-600 dark:text-amber-400">'React'</span>,{" "}
                    <span className="text-amber-600 dark:text-amber-400">'TypeScript'</span>,{" "}
                    <span className="text-amber-600 dark:text-amber-400">'Redux'</span>
                  </p>
                  <p className="pl-4">],</p>
                  <p className="pl-4">
                    <span className="text-emerald-500">passion</span>:{" "}
                    <span className="text-amber-600 dark:text-amber-400">'Building great UIs'</span>
                  </p>
                  <p>{"};"}</p>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 glass rounded-xl px-4 py-2 text-sm font-semibold shadow-lg"
              >
                React.js
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 glass rounded-xl px-4 py-2 text-sm font-semibold shadow-lg"
              >
                TypeScript
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="flex justify-center mt-16"
        >
          <a
            href="#about"
            aria-label="Scroll to about section"
            className="animate-bounce text-slate-400 hover:text-primary-500 transition-colors"
          >
            <ChevronDown className="w-6 h-6" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
