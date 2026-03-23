import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar, ChevronRight } from 'lucide-react';

const responsibilities = [
  'Accounting Data Entry',
  'Business Software Operations',
  'Financial Record Management',
  'Microsoft Office Reporting',
];

const expertise = [
  'Accounting Data Entry',
  'Business Software',
  'Microsoft Office',
  'Business Administration',
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            <span className="text-gradient">Experience</span>
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-card p-8 md:p-10 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Briefcase className="text-primary" size={20} />
                  <h3 className="text-2xl font-bold font-heading">Accounts Officer</h3>
                </div>
                <p className="text-xl text-primary font-medium mb-3">Noor Aowsaf Pvt Ltd</p>
                <div className="flex flex-wrap items-center gap-4 text-muted text-sm">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-primary/70" />
                    Sagorika, Chattogram
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-primary/70" />
                    January 11, 2022 – Present
                  </span>
                </div>
              </div>

              <div className="flex-shrink-0">
                <div className="glass px-5 py-3 rounded-2xl text-center border border-primary/20 backdrop-blur-xl">
                  <p className="text-primary font-bold text-2xl font-heading">4.8+</p>
                  <p className="text-muted text-xs font-medium mt-1">Years Experience</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Responsibilities */}
              <div>
                <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2 font-heading">
                  <span className="w-1 h-5 rounded-full bg-primary inline-block" />
                  Responsibilities
                </h4>
                <ul className="space-y-3">
                  {responsibilities.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 text-muted"
                    >
                      <ChevronRight size={16} className="text-primary flex-shrink-0" />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Expertise */}
              <div>
                <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2 font-heading">
                  <span className="w-1 h-5 rounded-full bg-primary inline-block" />
                  Expertise
                </h4>
                <div className="flex flex-wrap gap-2">
                  {expertise.map((item, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="px-3 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors cursor-default"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
