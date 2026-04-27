import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const certifications = [
  {
    title: "Financial Planning",
    issuer: "Professional Certification",
    icon: "💰",
    color: "from-purple-500 to-primary"
  },
  {
    title: "Concepts of GST",
    issuer: "Tax Compliance Certification",
    icon: "📋",
    color: "from-blue-500 to-secondary"
  },
  {
    title: "NPTEL – HR Management",
    issuer: "NPTEL / IIT",
    icon: "👥",
    color: "from-emerald-500 to-teal-400"
  },
  {
    title: "NPTEL – Business Modules",
    issuer: "NPTEL / IIT",
    icon: "📊",
    color: "from-orange-500 to-yellow-400"
  },
];

export const Certifications = () => {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/20 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Licenses & <span className="text-gradient">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-6 rounded-2xl hover-neon text-center flex flex-col items-center justify-center min-h-[180px] group relative overflow-hidden"
            >
              {/* Gradient accent line */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.color} opacity-60 group-hover:opacity-100 transition-opacity`}></div>

              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {cert.icon}
              </div>
              <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3">
                <Award size={18} />
              </div>
              <p className="font-bold text-slate-800 dark:text-slate-200 text-base mb-1">
                {cert.title}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{cert.issuer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
