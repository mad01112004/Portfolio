import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const skillsData = [
  {
    category: "Accounting Software",
    color: "from-purple-500 to-primary",
    items: [
      { name: "Tally ERP", desc: "Day-to-day bookkeeping, ledger management, and financial reporting" },
      { name: "SAP FICO", desc: "Financial Accounting & Controlling module for enterprise finance" },
    ]
  },
  {
    category: "MS Office Suite",
    color: "from-blue-500 to-secondary",
    items: [
      { name: "MS Excel", desc: "Advanced spreadsheets, pivot tables, and financial data analysis" },
      { name: "MS Word", desc: "Professional documentation, reports, and correspondence" },
      { name: "MS PowerPoint", desc: "Business presentations and visual reporting" },
    ]
  },
  {
    category: "Finance & Accounting",
    color: "from-emerald-500 to-teal-400",
    items: [
      { name: "Journal & Ledger", desc: "Recording and maintaining accurate daily financial transactions" },
      { name: "Balance Sheet", desc: "Preparation and analysis of balance sheets and financial statements" },
      { name: "BRS", desc: "Bank Reconciliation Statements to ensure financial accuracy" },
      { name: "GST Compliance", desc: "Observed GST filing procedures and compliance workflows" },
      { name: "Petty Cash", desc: "Handling and monitoring petty cash and expense tracking" },
    ]
  },
  {
    category: "HR & Soft Skills",
    color: "from-pink-500 to-rose-400",
    items: [
      { name: "Attendance & Leave Mgmt", desc: "Managing employee attendance, leaves, and HR documentation" },
      { name: "Payroll Support", desc: "Assisting payroll inputs and onboarding documentation" },
      { name: "Leadership", desc: "College Treasurer and ED Cell Member with strong team leadership" },
      { name: "Communication", desc: "Clear communicator across departments, clients, and management" },
      { name: "Adaptability", desc: "Quickly adapts to dynamic work environments and new tools" },
    ]
  }
];

const SkillTag = ({ name, desc }: { name: string; desc: string }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="relative" onMouseEnter={() => setShowTooltip(true)} onMouseLeave={() => setShowTooltip(false)}>
      <motion.span
        animate={{ y: [0, -4, 0] }}
        transition={{ repeat: Infinity, duration: 2.5 + Math.random() * 1.5, ease: "easeInOut" }}
        className="block px-4 py-2 rounded-full text-sm font-medium bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:border-primary dark:hover:border-primary hover:text-primary hover:bg-primary/5 transition-colors cursor-default select-none"
      >
        {name}
      </motion.span>

      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.9 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 w-52 text-center"
          >
            <div className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-medium px-3 py-2 rounded-lg shadow-xl">
              {desc}
            </div>
            <div className="w-2 h-2 bg-slate-900 dark:bg-white rotate-45 mx-auto -mt-1 rounded-sm"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-slate-50 dark:bg-slate-900/20 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Professional <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">Hover over any skill to learn more</p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-4"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsData.map((skillGroup, index) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-6 rounded-2xl hover-neon"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-1 h-6 rounded-full bg-gradient-to-b ${skillGroup.color}`}></div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                  {skillGroup.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((skill) => (
                  <SkillTag key={skill.name} name={skill.name} desc={skill.desc} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Languages spoken */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 glass p-6 rounded-2xl hover-neon"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-6 rounded-full bg-gradient-to-b from-orange-500 to-yellow-400"></div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">Languages</h3>
          </div>
          <div className="flex flex-wrap gap-6">
            {[
              { lang: "Tamil", level: "Native", icon: "🌟" },
              { lang: "English", level: "Fluent", icon: "🌟" },
              { lang: "Malayalam", level: "Conversational", icon: "✨" },
            ].map((l) => (
              <div key={l.lang} className="flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-400/20 text-slate-700 dark:text-slate-300 text-sm font-medium">
                <span>{l.icon}</span>
                <span>{l.lang}</span>
                <span className="text-orange-500 text-xs">— {l.level}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
