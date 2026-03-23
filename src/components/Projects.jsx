import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, X, Cpu, Layers, Server, Code } from 'lucide-react';
import { useClickOutside } from '../hooks/useClickOutside';

import battleEyeImg from '../assets/battleEye.png';
import theBookHavenImg from '../assets/theBookHaven.png';
import warmsPawsImg from '../assets/WarmsPaws.png';
import asifImg from '../assets/portfolioWebsite.png';

const projectsList = [
  {
    title: 'Battle Eye',
    shortDetail: 'Full-Stack Esports Contest Platform.',
    image: battleEyeImg,
    description: 'A modern web platform for esports contests. Users can browse tournaments, register securely, and track contest details. Demonstrates a combination of frontend interactivity and backend data handling.',
    keyCapabilities: ['Authentication (Firebase+Google)', 'Protected Routes', 'Contest Management', 'Profile Management', 'Server State Management'],
    integratedTech: ['React', 'React Query', 'Tailwind', 'Node.js', 'Express', 'MongoDB'],
    clientCore: 'React Router for navigation, React Hook Form for secure inputs, and React Query for smooth server state management.',
    serverLogic: 'Express server with MongoDB, secured via JWT. Handles tournament schedules and user profiles.',
    githubClient: 'https://github.com/Tanvir-Alamin/Battle-Eye',
    githubServer: 'https://github.com/Tanvir-Alamin/Battle-Eye-Server',
    live: 'https://battle-eye.netlify.app',
  },
  {
    title: 'The Book Haven',
    shortDetail: 'Full-Stack Digital Library.',
    image: theBookHavenImg,
    description: 'A web application where users can browse, add, update, and delete books in a secure, authenticated environment. Emphasizes role-based access and persistent user sessions.',
    keyCapabilities: ['Authentication (Firebase)', 'JWT-secured API', 'CRUD Functionality', 'Sort & Filter', 'Persistent Login'],
    integratedTech: ['React', 'Tailwind', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    clientCore: 'Dynamic UI with Dark/Light mode toggle, responsive tables, and custom alerts.',
    serverLogic: 'Node/Express handling robust CRUD operations against MongoDB with JWT verification.',
    githubClient: 'https://github.com/Tanvir-Alamin/The-Book-Haven-Client',
    githubServer: 'https://github.com/Tanvir-Alamin/The-Book-Haven-Server',
    live: 'https://the-bookhaven.netlify.app',
  },
  {
    title: 'Warm Paws',
    shortDetail: 'Full-Stack Pet Care Service Booking Platform.',
    image: warmsPawsImg,
    description: 'A web application where users can explore pet care services, view details, and securely book services. Demonstrates practical use of authentication and protected routing.',
    keyCapabilities: ['Firebase Auth', 'Protected Routes', 'Dynamic Service Details', 'Booking Form', 'Profile Updates'],
    integratedTech: ['React', 'React Router v6', 'Tailwind', 'Firebase', 'Firestore'],
    clientCore: 'Scroll restoration, dynamic rendering, and animations with AOS.',
    serverLogic: 'Serverless backend using Firebase Authentication and Firestore for booking data.',
    githubClient: 'https://github.com/Tanvir-Alamin/WarmPaws',
    githubServer: null,
    live: 'https://warm-paws-app.netlify.app',
  },
  {
    title: 'Author & Public Figure Portfolio Platform',
    shortDetail: 'Premium Personal Portfolio Website.',
    image: asifImg,
    description: 'A modern and visually stunning personal portfolio built for a fellow developer. Features smooth Framer Motion animations, a responsive layout, and a focus on premium aesthetic design.',
    keyCapabilities: ['Responsive Design', 'Framer Motion Animations', 'Modern UI/UX', 'Project Showcasing', 'Contact Integration'],
    integratedTech: ['React', 'Tailwind CSS', 'Framer Motion', 'Lucide React'],
    clientCore: 'Built with React and Vite for optimal performance and developer experience.',
    serverLogic: 'Frontend-focused portfolio with static deployment on Netlify.',
    githubClient: 'https://github.com/Tanvir-Alamin/Asif-Ahmed-Portfolio',
    githubServer: null,
    live: 'https://asif-ahmed.netlify.app/',
  },
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const modalRef = useRef(null);

  useClickOutside(modalRef, () => {
    if (selectedProject) setSelectedProject(null);
  });

  // Prevent background scrolling when modal is open
  if (selectedProject) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'unset';
  }

  return (
    <section id="projects" className="py-24 relative bg-surface-hover/10">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            <span className="text-gradient">Featured Projects</span>
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
          <p className="text-muted mt-4 max-w-lg mx-auto">
            A selection of projects I have built. Click on any card to view detailed capabilities and architecture.
          </p>
        </motion.div>

        {/* 3-Column Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projectsList.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card overflow-hidden group flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-5px_rgba(var(--primary-color-rgb),0.2)] hover:border-primary/30"
              onClick={() => setSelectedProject(project)}
            >
              {/* Image Container with Hover Zoom */}
              <div className="h-48 relative overflow-hidden bg-muted/10 border-b border-border">
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div className="p-6 flex flex-col flex-grow bg-surface/40 backdrop-blur-md">
                <h3 className="text-xl font-bold font-heading text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-6 flex-grow">
                  {project.shortDetail}
                </p>

                <div className="flex gap-3 mt-auto">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 flex justify-center items-center gap-2 py-2.5 rounded-xl font-bold text-white transition-all duration-300 hover:shadow-lg text-sm bg-primary hover:bg-primary/90"
                  >
                    <ExternalLink size={14} /> Live Preview
                  </a>
                  <a
                    href={project.githubClient}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center justify-center w-10 h-10 rounded-xl bg-background border border-border text-foreground hover:border-primary hover:text-primary transition-colors"
                  >
                    <Github size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 pb-20 sm:pb-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              ref={modalRef}
              className="relative w-full max-w-6xl max-h-[90vh] lg:h-[80vh] glass-card bg-surface/95 border border-primary/20 shadow-2xl rounded-3xl overflow-hidden flex flex-col lg:flex-row z-[101]"
            >
              {/* Modal Left Side / Image */}
              <div className="relative w-full lg:w-2/5 h-48 sm:h-64 lg:h-full flex-shrink-0 bg-muted/10 border-b lg:border-b-0 lg:border-r border-border">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-transparent lg:bg-gradient-to-r" />

                <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
                  <h3 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-2 drop-shadow-md">
                    {selectedProject.title}
                  </h3>
                  <p className="text-primary font-medium text-lg drop-shadow-md">
                    {selectedProject.shortDetail}
                  </p>
                </div>
              </div>

              {/* Modal Right Side / Info */}
              <div className="flex-1 flex flex-col overflow-hidden relative">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-background/50 hover:bg-background/80 backdrop-blur-md flex items-center justify-center text-foreground transition-colors border border-border shrink-0"
                >
                  <X size={20} />
                </button>

                <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar flex-1 mt-10 lg:mt-0">

                  <div className="mb-8">
                    <h4 className="text-sm font-bold uppercase tracking-widest text-muted mb-3">Project Overview</h4>
                    <p className="text-foreground/80 leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    {/* Key Capabilities */}
                    <div className="glass-card p-5 bg-background/50 border border-primary/10">
                      <h4 className="flex items-center gap-2 font-bold text-foreground mb-4 font-heading">
                        <Cpu size={18} className="text-primary" /> Key Capabilities
                      </h4>
                      <ul className="space-y-2">
                        {selectedProject.keyCapabilities.map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-muted">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Integrated Tech */}
                    <div className="glass-card p-5 bg-background/50 border border-primary/10">
                      <h4 className="flex items-center gap-2 font-bold text-foreground mb-4 font-heading">
                        <Layers size={18} className="text-primary" /> Integrated Tech
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.integratedTech.map((tech, i) => (
                          <span key={i} className="text-xs font-semibold px-2.5 py-1 rounded-md bg-primary/10 text-primary border border-primary/20">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Client Core */}
                    <div>
                      <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-muted mb-3">
                        <Code size={16} /> Client Core
                      </h4>
                      <p className="text-sm text-foreground/70 leading-relaxed border-l-2 border-primary/40 pl-4 py-1">
                        {selectedProject.clientCore}
                      </p>
                    </div>

                    {/* Server Logic */}
                    <div>
                      <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-muted mb-3">
                        <Server size={16} /> Server Logic
                      </h4>
                      <p className="text-sm text-foreground/70 leading-relaxed border-l-2 border-primary/40 pl-4 py-1">
                        {selectedProject.serverLogic}
                      </p>
                    </div>
                  </div>

                </div>

                {/* Modal Footer */}
                <div className="p-6 md:p-8 border-t border-border bg-surface-hover/30 flex justify-end gap-3 shrink-0 mt-auto flex-wrap">
                  {selectedProject.githubServer && (
                    <a
                      href={selectedProject.githubServer}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-foreground bg-background border border-border hover:border-primary hover:text-primary transition-all duration-300"
                    >
                      <Github size={16} /> Server Code
                    </a>
                  )}
                  <a
                    href={selectedProject.githubClient}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-foreground bg-background border border-border hover:border-primary hover:text-primary transition-all duration-300"
                  >
                    <Github size={16} /> {selectedProject.githubServer ? "Client Code" : "Source Code"}
                  </a>
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-white bg-primary hover:shadow-[0_0_20px_rgba(var(--primary-color-rgb),0.5)] transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <ExternalLink size={16} /> Live Site
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Projects;
