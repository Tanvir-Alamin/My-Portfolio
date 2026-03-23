import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Briefcase, GraduationCap, Award, MapPin, Calendar } from 'lucide-react';

// ── Data ────────────────────────────────────────────────────

const EXPERIENCE_DATA = [
  {
    period: 'Jan 2022 – Present',
    title: 'Accounts Officer',
    subtitle: 'Noor Aowsaf Pvt Ltd',
    location: 'Sagorika, Chattogram, Bangladesh',
    description:
      'Managing financial records, business software systems, and operational data while ensuring accuracy in reporting and documentation. My role strengthened my ability to analyze complex information, maintain structured systems, and solve real-world business problems efficiently.',
    tags: ['Financial Data Management', 'Business Software Operations', 'Process Optimization', 'Microsoft Office & Digital Tools'],
  },
];

const EDUCATION_DATA = [
  {
    period: '2023 – Present',
    title: 'Bachelor of Business Administration (BBA)',
    subtitle: 'Management · Omargani M. E. S. College',
    location: 'Chattogram, Bangladesh',
    description:
      'Currently pursuing my undergraduate degree while simultaneously developing technical skills in modern web development and software engineering. Expected Graduation: 2027.',
    tags: ['Management', 'BBA', 'Enrolled'],
  },
  {
    period: '2020 – 2022',
    title: 'Higher Secondary Certificate (HSC)',
    subtitle: 'Business Studies · Omargani M. E. S. College',
    location: 'Chattogram, Bangladesh',
    description:
      'Completed HSC in the Business Studies group, developing a strong foundation in accounting, economics, and business management. Result: GPA 4.58.',
    tags: ['Business Studies', 'GPA 4.58', '2022'],
  },
  {
    period: '2018 – 2020',
    title: 'Secondary School Certificate (SSC)',
    subtitle: 'Business Studies · Saraipara City Corporation School and College',
    location: 'Chattogram, Bangladesh',
    description:
      'Completed SSC in the Business Studies group with excellent academic performance, building core skills in accounting and commerce. Result: GPA 4.61.',
    tags: ['Business Studies', 'GPA 4.61', '2020'],
  },
];

const CERTIFICATE_DATA = [
  {
    period: '2024',
    title: 'Certificate of Completion with Excellence',
    subtitle: 'Programming Hero · Complete Web Development Course',
    location: 'Online',
    description:
      'Awarded to Md Al Amin for the successful completion of the Complete Web Development Course with a rigorous amount of JavaScript, HTML, CSS, React and applied these skills to build several projects. "We found the student hard working, dedicated and quick learner, who finished the assigned tasks on time. You did it, and we are proud of you!"',
    tags: ['JavaScript', 'HTML', 'CSS', 'React', 'Batch-12', 'WEB12-3028'],
  },
];

const TABS = [
  { id: 'experience',   label: 'Experience',   icon: Briefcase,      data: EXPERIENCE_DATA },
  { id: 'education',    label: 'Education',     icon: GraduationCap,  data: EDUCATION_DATA },
  { id: 'certificates', label: 'Certificates',  icon: Award,          data: CERTIFICATE_DATA },
];

// ── Timeline Card ────────────────────────────────────────────

const TimelineCard = ({ item, index, side }) => {
  const isLeft = side === 'left';

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: 'easeOut' }}
      className={`relative flex w-full md:w-[calc(50%-28px)] group
        ${isLeft ? 'md:self-start md:mr-auto md:pr-6' : 'md:self-end md:ml-auto md:pl-6'}
      `}
    >
      <div className="glass-card p-5 w-full transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_12px_32px_rgba(var(--primary-color-rgb),0.15)]">
        
        {/* Period badge */}
        <div className="flex items-center gap-1.5 mb-3">
          <Calendar size={11} className="text-primary flex-shrink-0" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{item.period}</span>
        </div>

        {/* Title */}
        <h3 className="text-base font-bold font-heading text-foreground leading-snug mb-1">
          {item.title}
        </h3>

        {/* Subtitle */}
        <p className="text-sm font-medium text-primary/80 mb-1">{item.subtitle}</p>

        {/* Location */}
        <div className="flex items-center gap-1 text-muted text-[11px] mb-3">
          <MapPin size={10} className="flex-shrink-0" />
          {item.location}
        </div>

        {/* Description */}
        <p className="text-muted text-xs leading-relaxed mb-4">{item.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map(tag => (
            <span
              key={tag}
              className="text-[10px] font-semibold px-2 py-0.5 rounded-full border"
              style={{
                backgroundColor: 'rgba(var(--primary-color-rgb), 0.08)',
                borderColor: 'rgba(var(--primary-color-rgb), 0.2)',
                color: 'var(--primary-color)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// ── Timeline ─────────────────────────────────────────────────

const Timeline = ({ items }) => {
  return (
    <div className="relative">
      {/* Center vertical line */}
      <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent md:-translate-x-1/2" />

      <div className="relative flex flex-col gap-8">
        {items.map((item, index) => {
          const side = index % 2 === 0 ? 'left' : 'right';
          return (
            <div key={index} className="relative flex items-start md:items-center gap-6 md:gap-0">

              {/* Mobile: left column node | Desktop: center node */}
              <div className="flex-shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2 z-10 flex items-center justify-center
                              w-9 h-9 rounded-full bg-background border-2 shadow-[0_0_0_4px_rgba(var(--primary-color-rgb),0.12)]
                              transition-all duration-500 hover:shadow-[0_0_0_6px_rgba(var(--primary-color-rgb),0.2)] group-hover:rotate-[360deg]"
                style={{ borderColor: 'var(--primary-color)' }}
              >
                <CheckCircle2 size={14} style={{ color: 'var(--primary-color)' }} />
              </div>

              {/* Desktop: alternating card sides */}
              <div className="hidden md:flex w-full">
                {side === 'left' ? (
                  <>
                    <TimelineCard item={item} index={index} side="left" />
                    <div className="w-14 flex-shrink-0" />
                    <div className="flex-1" />
                  </>
                ) : (
                  <>
                    <div className="flex-1" />
                    <div className="w-14 flex-shrink-0" />
                    <TimelineCard item={item} index={index} side="right" />
                  </>
                )}
              </div>

              {/* Mobile: stacked single column */}
              <div className="md:hidden flex-1">
                <TimelineCard item={item} index={index} side="right" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ── Main Section ─────────────────────────────────────────────

const Journey = () => {
  const [activeTab, setActiveTab] = useState('education');

  const currentTab = TABS.find(t => t.id === activeTab);

  return (
    <section id="journey" className="py-24 relative">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            <span className="text-gradient">Technical Journey</span>
          </h2>
          <div className="h-1 w-20 rounded-full mx-auto" style={{ backgroundColor: 'var(--primary-color)' }} />
          <p className="text-muted mt-4 max-w-lg mx-auto text-sm">
            A timeline of my academic background, professional experience, and certifications.
          </p>
        </motion.div>

        {/* Tabs pill container */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex justify-center mb-14"
        >
          <div className="glass flex p-1.5 rounded-full shadow-lg gap-1 border border-border backdrop-blur-xl">
            {TABS.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                    isActive ? 'text-white' : 'text-muted hover:text-foreground'
                  }`}
                >
                  {/* Active pill background */}
                  {isActive && (
                    <motion.span
                      layoutId="tab-active-bg"
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: `linear-gradient(135deg, var(--primary-color), color-mix(in oklab, var(--primary-color) 70%, #a855f7))`,
                        boxShadow: '0 4px 15px rgba(var(--primary-color-rgb), 0.4)',
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 35 }}
                    />
                  )}
                  <Icon size={15} className="relative z-10" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Timeline content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
          >
            <Timeline items={currentTab.data} />
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Journey;
