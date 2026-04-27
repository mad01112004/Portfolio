import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, TrendingUp, BarChart2, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "Monthly Finance Reconciliation Dashboard",
    shortDesc: "Managed and reconciled 100+ daily transactions ensuring error-free financial records and streamlined reporting at Sri Lakshmi Narayana Finance.",
    tech: ["MS Excel", "Tally ERP", "BRS", "Ledger Preparation"],
    category: "Finance",
    problem: "High volume of daily transactions led to frequent reconciliation errors and delays in financial reporting.",
    solution: "Systematically maintained ledgers and balance sheets while implementing organized reconciliation workflows.",
    features: [
      "Maintained 100+ daily transaction records",
      "Prepared detailed ledger and balance sheets",
      "Reduced reconciliation errors by 10%",
      "Supported audit preparation with verified documents",
    ],
    impact: [
      "Audit completed 2 days ahead of schedule",
      "10% reduction in reconciliation discrepancies",
      "Improved financial accuracy and reporting efficiency",
    ],
    workflow: ["Transaction Entry", "Ledger Update", "BRS Preparation", "Audit Verification", "Report Generation"],
    icon: "TrendingUp"
  },
  {
    id: 2,
    title: "HR Operations Management System",
    shortDesc: "Managed comprehensive HR operations at Cyberdisti Pvt. Ltd. including attendance, leaves, payroll inputs, and employee documentation.",
    tech: ["MS Excel", "MS Word", "SAP FICO", "Documentation"],
    category: "HR",
    problem: "Inconsistent HR data management and manual tracking of employee attendance, leaves, and payroll inputs.",
    solution: "Implemented structured HR workflows covering attendance, leave management, onboarding documentation, and cross-departmental coordination.",
    features: [
      "Attendance and leave tracking system",
      "Payroll input preparation and verification",
      "Employee onboarding documentation",
      "Cross-department workflow coordination",
    ],
    impact: [
      "Streamlined HR processes across departments",
      "Accurate payroll inputs and employee records",
      "Efficient onboarding documentation workflow",
    ],
    workflow: ["Attendance Tracking", "Leave Management", "Payroll Inputs", "Documentation", "Reporting"],
    icon: "BarChart2"
  },
  {
    id: 3,
    title: "GST Filing & Audit Compliance Support",
    shortDesc: "Supported GST filing procedures, compliance workflows, and audit documentation at M. Damodar and Associates LLP with precision.",
    tech: ["MS Excel", "Tally ERP", "GST Compliance", "Data Entry"],
    category: "Audit",
    problem: "Manual file organization and data inconsistencies created delays and retrieval issues during GST compliance and audit processes.",
    solution: "Organized and standardized filing systems, performed accurate data entry, and observed GST compliance workflows under professional guidance.",
    features: [
      "Organized file management improving retrieval by 15%",
      "Data entry and Excel reporting",
      "GST filing procedure observation and support",
      "Exposure to bookkeeping and taxation",
    ],
    impact: [
      "15% improvement in file retrieval efficiency",
      "Accurate GST returns contribution",
      "Strong foundation in accounting and compliance",
    ],
    workflow: ["File Organization", "Data Entry", "GST Procedures", "Compliance Check", "Reporting"],
    icon: "FileText"
  },
];

const categories = ["All", "Finance", "HR", "Audit"];

const ProjectIcon = ({ iconName, size = 64 }: { iconName: string; size?: number }) => {
  switch (iconName) {
    case 'TrendingUp':
      return (
        <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
          <TrendingUp size={size} className="text-primary drop-shadow-[0_0_15px_rgba(79,70,229,0.5)]" />
        </motion.div>
      );
    case 'BarChart2':
      return (
        <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}>
          <BarChart2 size={size} className="text-secondary drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
        </motion.div>
      );
    case 'FileText':
      return (
        <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}>
          <FileText size={size} className="text-emerald-500 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
        </motion.div>
      );
    default:
      return <div className="text-6xl">📁</div>;
  }
};

export const Projects = () => {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter(p => p.category === activeFilter);

  const selectedProject = projects.find(p => p.id === selectedId);

  useEffect(() => {
    if (selectedId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedId]);

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="text-gradient">Work</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm mb-6">
            Real-world professional projects showcasing financial acumen, HR expertise, and operational excellence.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-8"></div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === cat
                    ? 'bg-primary text-white shadow-[0_0_15px_rgba(79,70,229,0.4)]'
                    : 'glass hover:border-primary/50 text-slate-600 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass rounded-2xl overflow-hidden flex flex-col h-full hover-neon"
              >
                <div className="h-48 bg-slate-200 dark:bg-slate-800 relative overflow-hidden group flex items-center justify-center">
                  <div className="z-10 group-hover:scale-110 transition-transform duration-500">
                    <ProjectIcon iconName={project.icon} size={80} />
                  </div>
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay"></div>
                  <span className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-bold bg-primary/20 text-primary border border-primary/30">
                    {project.category}
                  </span>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold mb-2 text-slate-800 dark:text-slate-200">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 flex-grow">
                    {project.shortDesc}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map(tech => (
                      <span key={tech} className="text-xs font-medium px-2.5 py-1 rounded-md bg-primary/10 text-primary">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex justify-end items-center mt-auto">
                    <button
                      onClick={() => setSelectedId(project.id)}
                      className="text-sm font-medium text-white bg-primary hover:bg-primary/90 px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedId && selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 z-10"
            >
              <button
                onClick={() => setSelectedId(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors z-20"
              >
                <X size={20} />
              </button>
              
              <div className="h-56 bg-slate-200 dark:bg-slate-800 relative flex items-center justify-center overflow-hidden">
                <div className="z-10">
                  <ProjectIcon iconName={selectedProject.icon} size={100} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <h2 className="absolute bottom-6 left-6 right-6 text-2xl md:text-3xl font-bold text-white drop-shadow-md">
                  {selectedProject.title}
                </h2>
              </div>
              
              <div className="p-6 md:p-8 space-y-8">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map(tech => (
                    <span key={tech} className="text-sm font-medium px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-bold mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-red-500"></span> Challenge
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400">{selectedProject.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-500"></span> Approach
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400">{selectedProject.solution}</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-bold mb-3 border-b border-slate-200 dark:border-slate-800 pb-2">Key Responsibilities</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedProject.features.map(feature => (
                      <li key={feature} className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                        <span className="text-primary mt-1">•</span> {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-lg font-bold mb-3 border-b border-slate-200 dark:border-slate-800 pb-2">Impact & Results</h4>
                  <ul className="space-y-2">
                    {selectedProject.impact.map(impact => (
                      <li key={impact} className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                        <span className="text-secondary mt-1">✓</span> {impact}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-lg font-bold mb-3 border-b border-slate-200 dark:border-slate-800 pb-2">Workflow</h4>
                  <div className="flex flex-wrap items-center gap-2 md:gap-3 p-4 glass rounded-xl border border-primary/20">
                    {selectedProject.workflow.map((step, idx) => (
                      <div key={step} className="flex items-center gap-2 md:gap-3">
                        <div className="px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm font-semibold text-slate-800 dark:text-slate-200 shadow-sm border border-slate-200 dark:border-slate-700">
                          {step}
                        </div>
                        {idx < selectedProject.workflow.length - 1 && (
                          <ArrowRight className="text-primary animate-pulse" size={14} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
