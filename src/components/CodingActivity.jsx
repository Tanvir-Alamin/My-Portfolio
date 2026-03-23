import { motion } from 'framer-motion';
import { GitHubCalendar } from 'react-github-calendar';
import { Github, Activity, Code2, GitCommit } from 'lucide-react';

const CodingActivity = () => {
  const explicitTheme = {
    light: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
    dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
  };

  return (
    <section id="activity" className="py-24 relative overflow-hidden bg-background">
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4 text-primary">
            <Activity size={32} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            <span className="text-gradient">Coding Activity</span>
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
          <p className="text-muted mt-4 max-w-lg mx-auto">
            Consistency is key. Here's a raw look at my daily coding habits pulling live data directly from GitHub.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="relative glass-card overflow-hidden p-6 md:p-10 border border-primary/10 shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
        >
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-surface border border-border flex items-center justify-center text-foreground shadow-sm">
                <Github size={24} />
              </div>
              <div>
                <a 
                  href="https://github.com/Tanvir-Alamin" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xl font-bold font-heading text-foreground hover:text-primary transition-colors flex items-center gap-2"
                >
                  Tanvir-Alamin
                </a>
                <p className="text-sm text-muted flex items-center gap-1.5 mt-0.5">
                  <GitCommit size={14} className="text-primary/70" /> Live Contribution Graph
                </p>
              </div>
            </div>
          </div>

          {/* GitHub Graph Wrapper */}
          <div className="w-full overflow-x-auto custom-scrollbar pb-6 relative">
            <div className="min-w-[800px] flex justify-center opacity-90 transition-opacity hover:opacity-100">
              <GitHubCalendar 
                username="Tanvir-Alamin" 
                theme={explicitTheme}
                colorScheme="dark"
                blockSize={14}
                blockMargin={4}
                fontSize={12}
              />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 text-sm text-muted p-4 bg-surface rounded-xl border border-border items-center justify-center lg:justify-start">
            <Code2 size={16} className="text-primary" /> 
            <span>Building open source projects, learning MERN, and keeping the streak alive. Data is dynamically fetched via GitHub API.</span>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default CodingActivity;
