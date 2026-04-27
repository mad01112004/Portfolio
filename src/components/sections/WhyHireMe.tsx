import { motion } from 'framer-motion';
import { CheckCircle, TrendingUp, Users, Lightbulb, BookOpen, Star } from 'lucide-react';

const reasons = [
  {
    icon: <TrendingUp size={28} className="text-primary" />,
    title: "Proven Financial Accuracy",
    desc: "Maintained 100+ daily transactions with a 10% reduction in reconciliation errors and completed audits 2 days early."
  },
  {
    icon: <Users size={28} className="text-secondary" />,
    title: "Hands-on HR Operations",
    desc: "Currently managing attendance, leave, payroll inputs, and employee records at a fast-growing IT distribution company."
  },
  {
    icon: <BookOpen size={28} className="text-emerald-500" />,
    title: "Strong Accounting Foundation",
    desc: "Proficient in Tally ERP, SAP FICO, Journal, Ledger, BRS, Balance Sheet, and GST compliance workflows."
  },
  {
    icon: <CheckCircle size={28} className="text-pink-500" />,
    title: "Detail-Oriented & Reliable",
    desc: "Consistently delivers accurate reports, spreadsheets, and documentation with minimal errors under tight deadlines."
  },
  {
    icon: <Lightbulb size={28} className="text-orange-500" />,
    title: "Fast Learner & Adaptable",
    desc: "Quickly adapts to new tools and environments. Comfortable working across finance, HR, and admin functions."
  },
  {
    icon: <Star size={28} className="text-yellow-500" />,
    title: "Leadership & Team Spirit",
    desc: "College Treasurer, ED Cell Member, and Class Volunteer — proven ability to lead and collaborate effectively."
  }
];

export const WhyHireMe = () => {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why <span className="text-gradient">Hire Me?</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 glass rounded-2xl hover-neon flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(0,0,0,0.1)] dark:shadow-[0_0_15px_rgba(255,255,255,0.05)] border border-slate-200 dark:border-slate-700">
                {reason.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2">{reason.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{reason.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <a href="#contact" className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold hover:shadow-[0_0_20px_rgba(147,51,234,0.6)] transition-all transform hover:-translate-y-1">
            <span className="text-xl">👉</span> Let's work together!
          </a>
        </motion.div>
      </div>
    </section>
  );
};
