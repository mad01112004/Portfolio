import { motion } from 'framer-motion';
import { ParticlesBackground } from '../ui/ParticlesBackground';
import { ThreeDModel } from '../ui/ThreeDModel';

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <ParticlesBackground />
      <ThreeDModel />
      
      <div className="container mx-auto px-6 md:px-12 z-10 flex flex-col md:flex-row items-center max-w-7xl">
        <div className="w-full flex flex-col items-start text-left">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-1.5 rounded-full glass border-primary/30 text-primary font-medium tracking-wider text-sm"
            >
              Welcome to Mridhula's Portfolio
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-sm font-medium"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              Open to Opportunities
            </motion.div>
          </div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold mb-4"
          >
            Mridhula <span className="text-gradient">PM</span>
          </motion.h1>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-3xl font-semibold text-slate-600 dark:text-slate-400 mb-6"
          >
            HR & Finance Executive <br className="hidden md:block" />
            @ Cyberdisti Pvt. Ltd., Kochi
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mb-10 leading-relaxed"
          >
            "Detail-oriented B.Com graduate with strong foundations in accounting, finance, HR operations, and administrative support — skilled in Tally, SAP FICO, and MS Office."
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <a 
              href="/resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-8 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-all shadow-[0_0_15px_rgba(79,70,229,0.5)] hover:shadow-[0_0_25px_rgba(79,70,229,0.7)]"
            >
              View Resume
            </a>
            <a 
              href="/resume.pdf" 
              download
              className="px-8 py-3 rounded-full glass font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border-primary/30"
            >
              Download CV
            </a>
            <a 
              href="#contact" 
              className="px-8 py-3 rounded-full glass font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Contact Me
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
