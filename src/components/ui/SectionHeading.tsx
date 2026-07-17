interface SectionHeadingProps {
  label: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ label, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="text-center mb-14 md:mb-16">
      <span className="inline-block text-sm font-semibold tracking-widest uppercase text-primary-600 dark:text-primary-400 mb-3">
        {label}
      </span>
      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="mt-6 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-primary-500 to-violet-500" />
    </div>
  );
}
