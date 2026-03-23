import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { Link } from 'react-scroll';
import { SiFacebook } from 'react-icons/si';

const socials = [
  { icon: Github, href: 'https://github.com/Tanvir-Alamin', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/md-alamin-019b791b8/', label: 'LinkedIn' },
  { icon: SiFacebook, href: 'https://www.facebook.com/emptymind221/', label: 'Facebook' },
  { icon: Mail, href: 'mailto:tanviralamin221@gmail.com', label: 'Email' },
];

const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];

const Footer = () => {
  return (
    <footer className="border-t border-border pt-12 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-surface/30 backdrop-blur-sm -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">

          {/* Brand */}
          <div className="text-center md:text-left">
            <Link to="home" smooth duration={500} className="cursor-pointer text-2xl font-bold font-heading">
              Tanvir<span style={{ color: 'var(--primary-color)' }}>.dev</span>
            </Link>
            <p className="text-muted text-sm mt-1 max-w-xs">
              Frontend Developer & MERN Stack Learner based in Chattogram, Bangladesh.
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map(name => (
              <Link
                key={name}
                to={name.toLowerCase()}
                smooth
                duration={500}
                className="cursor-pointer text-sm text-muted hover:text-foreground transition-colors"
              >
                {name}
              </Link>
            ))}
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-full flex items-center justify-center border border-border text-muted hover:text-foreground hover:border-primary/50 hover:-translate-y-1 transition-all duration-200"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted">
          <p className="flex items-center gap-1.5">
            Designed & Built with <Heart size={12} className="animate-pulse" style={{ color: 'var(--primary-color)' }} /> by Tanvir Alamin
          </p>
          <p>&copy; {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
