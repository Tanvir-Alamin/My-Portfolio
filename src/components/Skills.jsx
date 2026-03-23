import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  SiJavascript, 
  SiHtml5, 
  SiCss, 
  SiReact, 
  SiNextdotjs, 
  SiTailwindcss, 
  SiDaisyui, 
  SiNodedotjs, 
  SiExpress, 
  SiMongodb, 
  SiGit, 
  SiGithub, 
  SiReactrouter, 
  SiNetlify, 
  SiVercel, 
  SiFirebase, 
  SiStripe, 
  SiNotion, 
  SiFigma, 
  SiFramer 
} from 'react-icons/si';

// Map icons statically to ensure they are correctly resolved by the bundler
const ICONS = {
  SiJavascript, SiHtml5, SiCss, SiReact, SiNextdotjs, 
  SiTailwindcss, SiDaisyui, SiNodedotjs, SiExpress, SiMongodb, 
  SiGit, SiGithub, SiReactrouter, SiNetlify, SiVercel, 
  SiFirebase, SiStripe, SiNotion, SiFigma, SiFramer
};

const SKILLS_DATA = [
  // Languages
  { name: 'JavaScript', iconKey: 'SiJavascript', color: '#f7df1e', category: 'Languages', level: 'Pro', progress: 90 },
  
  // Frontend
  { name: 'HTML', iconKey: 'SiHtml5', color: '#e34f26', category: 'Frontend', level: 'Pro', progress: 95 },
  { name: 'CSS', iconKey: 'SiCss', color: '#1572b6', category: 'Frontend', level: 'Pro', progress: 95 },
  { name: 'React', iconKey: 'SiReact', color: '#61dafb', category: 'Frontend', level: 'Pro', progress: 90 },
  { name: 'Next.js', iconKey: 'SiNextdotjs', color: '#ffffff', category: 'Frontend', level: 'Learning', progress: 40 },
  { name: 'Tailwind CSS', iconKey: 'SiTailwindcss', color: '#06b6d4', category: 'Frontend', level: 'Pro', progress: 90 },
  { name: 'DaisyUI', iconKey: 'SiDaisyui', color: '#79d1c3', category: 'Frontend', level: 'Pro', progress: 90 },
  
  // Backend
  { name: 'Node.js', iconKey: 'SiNodedotjs', color: '#339933', category: 'Backend', level: 'Pro', progress: 85 },
  { name: 'Express.js', iconKey: 'SiExpress', color: '#ffffff', category: 'Backend', level: 'Pro', progress: 88 },
  
  // Database
  { name: 'MongoDB', iconKey: 'SiMongodb', color: '#47a248', category: 'Database', level: 'Pro', progress: 87 },
  
  // Tools & Others
  { name: 'Git', iconKey: 'SiGit', color: '#f05032', category: 'Tools & Others', level: 'Pro', progress: 85 },
  { name: 'GitHub', iconKey: 'SiGithub', color: '#ffffff', category: 'Tools & Others', level: 'Pro', progress: 90 },
  { name: 'React Router', iconKey: 'SiReactrouter', color: '#ca4245', category: 'Tools & Others', level: 'Pro', progress: 85 },
  { name: 'Netlify', iconKey: 'SiNetlify', color: '#00c7b7', category: 'Tools & Others', level: 'Pro', progress: 85 },
  { name: 'Vercel', iconKey: 'SiVercel', color: '#ffffff', category: 'Tools & Others', level: 'Pro', progress: 80 },
  { name: 'Firebase', iconKey: 'SiFirebase', color: '#ffca28', category: 'Tools & Others', level: 'Pro', progress: 88 },
  { name: 'Stripe', iconKey: 'SiStripe', color: '#008cdd', category: 'Tools & Others', level: 'Learning', progress: 30 },
  { name: 'Notion', iconKey: 'SiNotion', color: '#ffffff', category: 'Tools & Others', level: 'Pro', progress: 95 },
  { name: 'Figma', iconKey: 'SiFigma', color: '#f24e1e', category: 'Tools & Others', level: 'Pro', progress: 75 },
];

const CATEGORIES = [
  'Languages',
  'Frontend',
  'Backend',
  'Database',
  'Tools & Others'
];

const SkillCard = ({ skill }) => {
  const Icon = ICONS[skill.iconKey];
  const { name, level, color } = skill;
  
  // Check if color is white/light and adjust if needed for better contrast on light themes
  const isLightColor = color.toLowerCase() === '#ffffff' || color.toLowerCase() === '#fff';
  const iconColor = isLightColor ? 'currentColor' : color;
  const isLearning = level === 'Learning';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -8, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative overflow-hidden bg-background/50 backdrop-blur-md rounded-[32px] p-6 flex flex-col justify-between group cursor-default transition-shadow duration-300 aspect-square w-full max-w-[280px] mx-auto"
      style={{
        boxShadow: `
          0 4px 6px -1px rgba(0, 0, 0, 0.05), 
          0 2px 4px -1px rgba(0, 0, 0, 0.03),
          inset 0 0 0 1px rgba(255, 255, 255, 0.1)
        `,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `
          0 20px 25px -5px rgba(0, 0, 0, 0.1), 
          0 10px 10px -5px rgba(0, 0, 0, 0.04),
          inset 0 0 0 1px ${color}40,
          0 0 20px 0 ${color}15
        `;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = `
          0 4px 6px -1px rgba(0, 0, 0, 0.05), 
          0 2px 4px -1px rgba(0, 0, 0, 0.03),
          inset 0 0 0 1px rgba(255, 255, 255, 0.1)
        `;
      }}
    >
      {/* Background Gradient (Neumorphism soft base) */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
        style={{ 
          background: `radial-gradient(circle at 50% 120%, ${color}, transparent 70%)` 
        }}
      />

      {/* Large Watermark Icon/Text (Goes further back on hover) */}
      <div className="absolute -bottom-10 -right-10 text-[180px] opacity-[0.03] group-hover:opacity-[0.08] transition-all duration-700 pointer-events-none group-hover:scale-90 group-hover:-translate-x-4 group-hover:-translate-y-4">
        {Icon && <Icon style={{ color: iconColor }} />}
      </div>

      {/* Top Section */}
      <div className="flex justify-between items-start relative z-10 w-full mb-8">
        {/* Icon Container (Enlarged) */}
        <div 
          className="w-16 h-16 rounded-[18px] flex items-center justify-center bg-background border transition-colors duration-300 shadow-sm"
          style={{ borderColor: `${color}30` }}
        >
          <div className="text-4xl transition-transform duration-500 group-hover:scale-110">
            {Icon ? (
              <Icon style={{ color: iconColor }} />
            ) : (
              <div className="w-8 h-8 rounded-full border-2 border-dashed border-muted/30" />
            )}
          </div>
        </div>

        {/* Level Box (Smaller, subtle) */}
        <div className="flex flex-col items-end gap-1.5">
          <span 
            className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border opacity-70 group-hover:opacity-100 transition-opacity duration-300"
            style={{ 
              backgroundColor: `${color}10`,
              color: isLightColor ? 'var(--foreground)' : color,
              borderColor: `${color}20`
            }}
          >
            {isLearning && (
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="text-yellow-500 text-[10px]"
              >
                ⚡
              </motion.span>
            )}
            {level || 'Pro'}
          </span>
          <span 
            className="text-base font-mono font-black tracking-wide text-foreground mt-0.5 pr-1 transition-all duration-300 group-hover:scale-105"
          >
            {skill.progress}%
          </span>
        </div>
      </div>

      {/* Bottom Section (Smaller text) */}
      <div className="relative z-10 w-full mb-1">
        <h3 className="text-base sm:text-lg font-bold font-heading tracking-tight text-foreground/80 group-hover:text-foreground transition-colors duration-300">
          {name.toUpperCase()}
        </h3>
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('Frontend');

  const filteredSkills = SKILLS_DATA.filter(s => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-background">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[80px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold font-heading mb-4 tracking-tight"
          >
            <span className="text-gradient">Technical Arsenal</span>
          </motion.h2>
          <div className="h-1.5 w-24 bg-primary mx-auto rounded-full mb-8" />
          <p className="text-muted max-w-2xl mx-auto text-base md:text-lg leading-relaxed font-medium">
            Mastering modern tools and frameworks to build scalable, high-performance web applications. Currently focused on the MERN stack ecosystem.
          </p>
        </div>

        <div className="flex justify-center mb-14">
          <div className="inline-flex flex-wrap justify-center p-2 bg-background/40 backdrop-blur-2xl rounded-2xl md:rounded-full border border-border/50 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.1)] gap-1.5 ring-1 ring-white/5">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 md:px-7 py-2.5 rounded-xl md:rounded-full text-[11px] md:text-xs font-black uppercase tracking-wider transition-all duration-300 relative ${
                  activeCategory === cat ? 'text-white' : 'text-muted hover:text-foreground'
                }`}
              >
                {activeCategory === cat && (
                  <motion.div
                    layoutId="active-cat-pill"
                    className="absolute inset-0 bg-primary rounded-xl md:rounded-full shadow-[0_8px_20px_rgba(var(--primary-color-rgb),0.4)]"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 min-h-[400px]">
          <AnimatePresence mode="wait">
            {filteredSkills.map(skill => (
              <SkillCard key={skill.name} skill={skill} />
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default Skills;
