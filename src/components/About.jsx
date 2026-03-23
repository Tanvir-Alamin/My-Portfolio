import { motion } from 'framer-motion';
import { Lightbulb, Code2, BookOpen, FileText, ExternalLink } from 'lucide-react';
import tanvirCartoonImg from '../assets/tanvir cartoon.png';

const HighlightCard = ({ icon: Icon, title, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="glass-card p-6 flex flex-col items-center text-center group"
  >
    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
      <Icon className="text-primary" size={24} />
    </div>
    <h3 className="font-semibold text-foreground font-heading">{title}</h3>
  </motion.div>
);

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            <span className="text-gradient">Who am I</span>
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left: Image with Animation and Experience Badge */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            className="flex-1 w-full max-w-sm md:max-w-md mx-auto relative"
          >
            <div className="relative aspect-square rounded-full p-2 border border-primary/20 bg-background/50 backdrop-blur-sm shadow-xl overflow-hidden transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/20">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent pointer-events-none rounded-full" />
              <img 
                src={tanvirCartoonImg} 
                alt="Tanvir Alamin" 
                className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            
            {/* Floating Experience Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -bottom-6 -right-2 md:-right-6 glass-card w-32 h-32 rounded-xl border border-primary/30 shadow-[0_8px_32px_rgba(var(--primary-color-rgb),0.2)] flex flex-col items-center justify-center gap-1"
            >
              <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary to-primary/50 font-heading">
                .6
              </span>
              <div className="flex flex-col text-center mt-1">
                <span className="text-sm font-bold text-foreground leading-tight">year</span>
                <span className="text-[10px] text-muted uppercase tracking-wider font-semibold">Experience</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.h3 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-3xl font-bold mb-6 font-heading leading-snug"
            >
              I craft digital solutions that are <span className="text-gradient">simple, functional,</span> and impactful.
            </motion.h3>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-4 text-muted leading-relaxed mb-10"
            >
              <p>
                I'm Tanvir, an aspiring MERN stack developer with a background in business and accounting. My journey into programming began with curiosity about how modern web applications work behind the scenes.
              </p>
              <p>
                Alongside my development learning path, I work professionally as an Accounts Officer. This experience strengthened my analytical thinking, attention to detail, and problem-solving ability—skills that translate directly into writing better software.
              </p>
              <p>
                Today, I focus on building modern web applications using JavaScript, React, and backend technologies while continuously expanding my full-stack development skills.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <HighlightCard icon={Lightbulb} title="Problem Solving" delay={0.2} />
              <HighlightCard icon={Code2} title="Clean Code" delay={0.3} />
              <HighlightCard icon={BookOpen} title="Continuous Learning" delay={0.4} />
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default About;
