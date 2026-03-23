import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';

const educationData = [
  {
    degree: 'Bachelor of Business Administration (BBA)',
    major: 'Management',
    institution: 'Omargani M. E. S. College',
    status: 'Enrolled',
    year: 'Expected Graduation: 2027',
  },
  {
    degree: 'HSC',
    major: 'Business Studies',
    institution: 'Omargani M. E. S. College',
    result: 'GPA 4.58',
    year: '2022',
  },
  {
    degree: 'SSC',
    major: 'Business Studies',
    institution: 'Saraipara City Corporation School And College',
    result: 'GPA 4.61',
    year: '2020',
  }
];

const Education = () => {
  return (
    <section id="education" className="py-24 relative bg-surface-hover/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            <span className="text-gradient">Education</span>
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

          {educationData.map((edu, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`relative flex flex-col md:flex-row items-start mb-12 last:mb-0 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-[28px] md:left-1/2 w-14 h-14 rounded-full bg-background border-4 border-surface shadow-[0_0_0_4px_rgba(var(--primary-color-rgb),0.2)] flex items-center justify-center transform -translate-x-1/2 z-10 transition-transform duration-300 hover:scale-110 hover:border-primary/50">
                <GraduationCap className="text-primary" size={24} />
              </div>

              {/* Content Card */}
              <div className={`w-full md:w-1/2 pl-20 md:pl-0 pt-2 ${
                index % 2 === 0 ? 'md:pl-16 text-left' : 'md:pr-16 md:text-right'
              }`}>
                <div className="glass-card p-6 relative group overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -z-10 group-hover:bg-primary/10 transition-colors" />
                  
                  <h3 className="text-xl font-bold text-foreground font-heading mb-1">{edu.degree}</h3>
                  <h4 className="text-lg font-medium text-primary mb-3">{edu.major}</h4>
                  
                  <p className="text-muted font-medium mb-4">{edu.institution}</p>
                  
                  <div className={`flex flex-wrap items-center gap-4 text-sm text-muted ${
                    index % 2 === 0 ? 'justify-start' : 'md:justify-end justify-start'
                  }`}>
                    {edu.result && (
                      <span className="px-3 py-1 rounded-full bg-surface border border-border">
                        Result: <span className="text-foreground font-medium">{edu.result}</span>
                      </span>
                    )}
                    {edu.status && (
                      <span className="px-3 py-1 rounded-full bg-surface border border-border">
                        Status: <span className="text-foreground font-medium">{edu.status}</span>
                      </span>
                    )}
                    <span className="flex items-center text-primary/80 font-medium">
                      <Calendar size={14} className="mr-1" />
                      {edu.year}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
