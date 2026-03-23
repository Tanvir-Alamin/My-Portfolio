import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { Mail, FileText, ExternalLink } from "lucide-react";
import Typewriter from 'typewriter-effect';
import alaminImg from '../assets/alamin bw.jpg';

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen pt-24 pb-12 flex items-center relative overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-[-100px] w-[300px] h-[300px] bg-primary/20 rounded-full blur-[80px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 text-center lg:text-left pt-10 lg:pt-0"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary font-medium text-sm backdrop-blur-sm"
            >
              Digital Architect
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 font-heading leading-tight"
            >
              I'm <br className="hidden md:block" />
              <span className="text-gradient">Tanvir Alamin</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-2xl md:text-3xl font-semibold text-muted mb-2 font-heading h-10 md:h-12"
            >
              <Typewriter
                options={{
                  strings: ['Frontend Developer', 'MERN Stack Developer', 'AI Architect'],
                  autoStart: true,
                  loop: true,
                  deleteSpeed: 50,
                  delay: 80
                }}
              />
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="text-base text-muted mb-6 font-heading"
            >
              Building modern web experiences with JavaScript and React.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="text-base text-muted mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Passionate about creating clean, user-focused web applications.
              Currently learning the MERN stack while bringing .6 year
              of professional experience in business operations and
              problem-solving.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <Link
                to="contact"
                smooth={true}
                duration={500}
                className="cursor-pointer group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-white transition-all duration-200 rounded-full hover:shadow-[0_0_20px_rgba(var(--primary-color-rgb),0.4)] hover:-translate-y-1"
                style={{ backgroundColor: "var(--primary-color)" }}
              >
                Get In Touch
                <Mail
                  className="ml-2 group-hover:scale-110 transition-transform"
                  size={18}
                />
              </Link>

              <a
                href="https://drive.google.com/file/d/1YDmKyNZl-kCx9aB3ioRGR2P_swWjYMH1/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-foreground transition-all duration-200 bg-transparent border-2 border-border hover:border-primary/50 hover:bg-surface-hover rounded-full hover:-translate-y-1 backdrop-blur-sm"
              >
                <FileText
                  className="mr-2 text-primary group-hover:scale-110 transition-transform"
                  size={18}
                />
                Resume
                <ExternalLink
                  className="ml-1.5 opacity-40 group-hover:opacity-100 transition-opacity"
                  size={12}
                />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Content - Picture Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex-1 w-full relative z-10 flex justify-center items-center mt-12 lg:mt-0"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl blur-2xl -z-10 transform -rotate-3" />

            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full p-2 bg-gradient-to-br from-primary/40 to-transparent backdrop-blur-sm shadow-2xl">
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-background/50 shadow-inner relative group">
                <img
                  src={alaminImg}
                  alt="Tanvir Alamin"
                  className="w-full h-full object-cover  transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>

              {/* Floating element 1 */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-4 -right-4 bg-surface/80 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-xl"
                style={{ background: "rgba(30, 30, 40, 0.8)" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary" style={{ backgroundColor: "rgba(var(--primary-color-rgb), 0.2)", color: "var(--primary-color)" }}>
                    <span className="font-bold text-xl">.6</span>
                  </div>
                  <div>
                    <p className="text-xs text-muted font-medium">year</p>
                    <p className="text-sm font-bold text-foreground">Experience</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating element 2 */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 -left-6 bg-surface/80 backdrop-blur-md border border-white/10 p-3 rounded-2xl shadow-xl flex items-center gap-3"
                style={{ background: "rgba(30, 30, 40, 0.8)" }}
              >
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </div>
                <p className="text-sm font-medium text-foreground pr-2">Available</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

