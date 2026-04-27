import { motion } from 'framer-motion';
import { BookOpen, Target, Users } from 'lucide-react';

export const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col md:flex-row gap-12 items-center"
        >
          {/* About Text */}
          <div className="w-full md:w-1/2">
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold mb-6">
              About <span className="text-gradient">Me</span>
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-lg text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
              I am a detail-oriented and motivated <strong>B.Com graduate</strong> from the University of Madras with strong foundational knowledge in accounting, finance, customer service, HR operations, and administrative support.
            </motion.p>

            <motion.p variants={itemVariants} className="text-lg text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              Currently working as an <strong>HR & Finance Executive</strong> at Cyberdisti Pvt. Ltd., Kochi, I bring hands-on experience in auditing, payroll support, invoice tracking, and employee management — backed by proficiency in <strong>Tally, SAP FICO, and MS Office</strong>.
            </motion.p>
            
            <motion.div variants={itemVariants} className="p-6 rounded-2xl glass hover-neon mt-4 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-secondary"></div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Target className="text-primary" size={24} />
                What I'm Looking For
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Seeking growth-oriented roles in finance, HR, or accounting where I can apply my skills and contribute meaningfully:
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  HR & Payroll Operations
                </li>
                <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <div className="w-2 h-2 rounded-full bg-secondary"></div>
                  Finance & Accounting
                </li>
                <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  Audit & Compliance Support
                </li>
              </ul>
            </motion.div>
          </div>
          
          {/* Highlights Grid */}
          <div className="w-full md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div variants={itemVariants} className="p-6 rounded-2xl glass hover-neon group transition-all">
              <BookOpen className="text-primary mb-4 group-hover:scale-110 transition-transform" size={32} />
              <h3 className="text-lg font-bold mb-2">Core Expertise</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">Tally, SAP FICO, MS Office Suite, Financial Reconciliation, Ledger Preparation</p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="p-6 rounded-2xl glass hover-neon group transition-all">
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">🏆</div>
              <h3 className="text-lg font-bold mb-2">Key Achievements</h3>
              <ul className="text-slate-600 dark:text-slate-400 text-sm space-y-1">
                <li>100+ daily transactions managed</li>
                <li>Audit completed 2 days early</li>
                <li>10% reduction in reconciliation errors</li>
              </ul>
            </motion.div>
            
            <motion.div variants={itemVariants} className="p-6 rounded-2xl glass hover-neon group transition-all">
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">🎓</div>
              <h3 className="text-lg font-bold mb-2">Education</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">B.Com (General), University of Madras</p>
              <p className="text-primary font-bold mt-1">CGPA: 8.1 / 10</p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="p-6 rounded-2xl glass hover-neon group transition-all">
              <Users className="text-secondary mb-4 group-hover:scale-110 transition-transform" size={32} />
              <h3 className="text-lg font-bold mb-2">Leadership</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">College Treasurer, ED Cell Member, Class Volunteer & Committee Member</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
