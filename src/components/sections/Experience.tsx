import { motion } from 'framer-motion';
import { GraduationCap, Briefcase } from 'lucide-react';

export const Experience = () => {
  const timeline = [
    {
      id: 1,
      type: 'experience',
      title: 'HR & Finance Executive',
      organization: 'Cyberdisti Pvt. Ltd., Kochi',
      period: 'Sep 2025 – Present',
      details: [
        'Managing HR operations including attendance tracking, leave management, employee communication, and documentation.',
        'Supporting finance activities such as invoice tracking, expense monitoring, petty cash handling, and reconciliations.',
        'Assisting payroll inputs, onboarding documentation, and maintaining employee records.',
        'Coordinating with departments to ensure smooth workflow across HR and finance functions.',
        'Preparing reports, maintaining spreadsheets, and ensuring accurate data entry.',
      ],
      icon: <Briefcase size={20} />
    },
    {
      id: 2,
      type: 'experience',
      title: 'Accounting Assistant',
      organization: 'Sri Lakshmi Narayana Finance',
      period: 'Dec 2023 – Dec 2024',
      details: [
        'Recorded and maintained 100+ daily transactions ensuring accurate financial records.',
        'Assisted in preparing ledgers and balance sheets reducing reconciliation errors by 10%.',
        'Supported audit preparation by organizing and verifying documents completing audits 2 days early.',
      ],
      icon: <Briefcase size={20} />
    },
    {
      id: 3,
      type: 'experience',
      title: 'Intern Assistant',
      organization: 'M. Damodar and Associates LLP',
      period: 'March 2024',
      details: [
        'Performed file organization, data entry, and Excel reporting improving retrieval by 15%.',
        'Observed GST filing procedures and compliance workflows contributing to accurate returns.',
        'Gained exposure to accounting, bookkeeping, and taxation processes.',
      ],
      icon: <Briefcase size={20} />
    },
    {
      id: 4,
      type: 'education',
      title: 'Bachelor of Commerce (General)',
      organization: 'University of Madras, Chennai',
      period: '2022 – 2025',
      details: ['CGPA: 8.1 / 10'],
      icon: <GraduationCap size={20} />
    },
    {
      id: 5,
      type: 'education',
      title: 'HSC – Commerce with Business Mathematics',
      organization: 'Sri Ram Vidhya Mandir HSS, Chennai',
      period: '2021 – 2022',
      details: ['Score: 90%'],
      icon: <GraduationCap size={20} />
    },
  ];

  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Experience & <span className="text-gradient">Education</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary/20 -translate-x-1/2 hidden md:block"></div>
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary/20 -translate-x-1/2 md:hidden"></div>

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`flex flex-col md:flex-row gap-8 items-start relative ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className={`absolute left-8 md:left-1/2 w-12 h-12 rounded-full glass border-2 flex items-center justify-center z-10 -translate-x-1/2 shadow-lg bg-white dark:bg-slate-900 ${
                  item.type === 'education'
                    ? 'border-secondary text-secondary shadow-[0_0_15px_rgba(59,130,246,0.3)]'
                    : 'border-primary text-primary shadow-[0_0_15px_rgba(79,70,229,0.3)]'
                }`}>
                  {item.icon}
                </div>

                {/* Content Box */}
                <div className={`w-full md:w-1/2 pl-20 md:pl-0 ${index % 2 === 0 ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                  <div className="glass p-6 rounded-2xl hover-neon transition-all relative group">
                    {/* Arrow pointer */}
                    <div className={`hidden md:block absolute top-6 w-4 h-4 bg-white dark:bg-slate-900 border-t border-r border-slate-200 dark:border-slate-800 rotate-45 transform transition-colors group-hover:border-primary/50 ${
                      index % 2 === 0 ? '-right-2 border-t-primary/0 border-r-primary/0' : '-left-2 border-l-primary/0 border-b-primary/0'
                    }`}></div>
                    
                    <span className={`inline-block px-3 py-1 mb-4 text-xs font-semibold rounded-full ${
                      item.type === 'education'
                        ? 'bg-secondary/10 text-secondary'
                        : 'bg-primary/10 text-primary'
                    }`}>
                      {item.period}
                    </span>
                    <h3 className="text-xl font-bold mb-1 text-slate-800 dark:text-slate-200">
                      {item.title}
                    </h3>
                    <h4 className="text-md font-medium text-slate-600 dark:text-slate-400 mb-3">
                      {item.organization}
                    </h4>
                    <ul className={`space-y-1 ${index % 2 === 0 ? 'md:text-right' : 'text-left'}`}>
                      {item.details.map((d, i) => (
                        <li key={i} className="text-slate-500 dark:text-slate-500 text-sm flex items-start gap-2">
                          <span className="text-primary mt-1 shrink-0">•</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
