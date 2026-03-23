import { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Send, Mail, Github, Linkedin, MessageSquare, MapPin, Phone, Copy, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SiWhatsapp, SiFacebook } from 'react-icons/si';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleManualSubmit = async (data) => {
    try {
      // 🚀 Sends the data using Axios to the URL from your .env
      const response = await axios.post(`${API}/contact`, data);
      
      if (response.status === 200 || response.status === 201) {
        console.log('✅ Successfully posted with Axios!');
      }
    } catch (err) {
      console.error('❌ Axios Error:', err.response?.data || err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Gathers all data including current date into a single variable
    const fullData = {
      ...form,
      date: new Date().toLocaleString()
    };

    // Triggers the manual sending to the backend URL from .env
    await handleManualSubmit(fullData);

    // Simulate frontend success feedback
    setTimeout(() => {
      setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setLoading(false);
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

  const inputClass = `w-full bg-background/50 border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted focus:outline-none transition-all duration-200`;
  const inputStyle = {
    '--tw-ring-color': 'var(--primary-color)',
  };

  return (
    <section id="contact" className="py-24 relative bg-surface-hover/20">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            <span className="text-gradient">Get In Touch</span>
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 max-w-5xl mx-auto">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 flex flex-col justify-center text-center lg:text-left"
          >
            <h3 className="text-3xl md:text-4xl font-bold font-heading mb-5 leading-tight">
              Let's build something{' '}
              <span className="text-gradient">meaningful together.</span>
            </h3>
            <p className="text-muted text-base leading-relaxed mb-8">
              Whether you're looking for a developer, have a project in mind, or simply want to connect, feel free to reach out.
            </p>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-4">
              {/* Email */}
              <div className="flex items-center justify-between glass-card px-5 py-3 hover:border-primary/40 group relative">
                <a href="mailto:tanviralamin221@gmail.com" className="flex items-center gap-3 w-full">
                  <Mail className="text-primary group-hover:scale-110 transition-transform" size={20} />
                  <span className="text-muted group-hover:text-foreground transition-colors text-sm">tanviralamin221@gmail.com</span>
                </a>
                <button
                  onClick={() => handleCopy('tanviralamin221@gmail.com', 'email')}
                  className="p-2 text-muted hover:text-primary transition-colors hover:bg-primary/10 rounded-lg absolute right-2"
                  title="Copy Email"
                >
                  {copiedField === 'email' ? <CheckCircle2 size={16} className="text-green-500" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between glass-card px-5 py-3 hover:border-primary/40 group relative">
                <a href="tel:+8801748299281" className="flex items-center gap-3 w-full">
                  <Phone className="text-primary group-hover:scale-110 transition-transform" size={20} />
                  <span className="text-muted group-hover:text-foreground transition-colors text-sm">+880 1748-299281</span>
                </a>
                <button
                  onClick={() => handleCopy('+8801748299281', 'phone')}
                  className="p-2 text-muted hover:text-primary transition-colors hover:bg-primary/10 rounded-lg absolute right-2"
                  title="Copy Phone Number"
                >
                  {copiedField === 'phone' ? <CheckCircle2 size={16} className="text-green-500" /> : <Copy size={16} />}
                </button>
              </div>

              {/* WhatsApp */}
              <div className="flex items-center justify-between glass-card px-5 py-3 hover:border-primary/40 group relative">
                <a href="https://wa.me/8801748299281" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 w-full">
                  <SiWhatsapp className="text-primary group-hover:scale-110 transition-transform" size={20} />
                  <span className="text-muted group-hover:text-foreground transition-colors text-sm">Chat on WhatsApp</span>
                </a>
              </div>

              {/* Address */}
              <div className="flex items-center gap-3 glass-card px-5 py-3 hover:border-primary/40 group">
                <MapPin className="text-primary group-hover:scale-110 transition-transform" size={20} />
                <span className="text-muted group-hover:text-foreground transition-colors text-sm">Chattogram, Bangladesh</span>
              </div>

              {/* Social Links */}
              <div className="grid grid-cols-3 gap-3 mt-2">
                <a
                  href="https://github.com/Tanvir-Alamin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 glass-card px-4 py-3 hover:border-primary/40 hover:bg-primary/5 transition-all group"
                >
                  <Github className="text-primary group-hover:scale-110 transition-transform" size={18} />
                  <span className="text-sm font-medium">GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/md-alamin-019b791b8/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 glass-card px-4 py-3 hover:border-primary/40 hover:bg-primary/5 transition-all group"
                >
                  <Linkedin className="text-primary group-hover:scale-110 transition-transform" size={18} />
                  <span className="text-sm font-medium">LinkedIn</span>
                </a>
                <a
                  href="https://www.facebook.com/emptymind221/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 glass-card px-4 py-3 hover:border-primary/40 hover:bg-primary/5 transition-all group"
                >
                  <SiFacebook className="text-primary group-hover:scale-110 transition-transform" size={18} />
                  <span className="text-sm font-medium">Facebook</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex-1"
          >
            <div className="glass-card p-8">
              <div className="flex items-center gap-2 mb-6">
                <MessageSquare className="text-primary" size={20} />
                <h4 className="font-semibold font-heading text-foreground">Send a Message</h4>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-64 text-center gap-4"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Send className="text-primary" size={28} />
                  </div>
                  <h4 className="text-xl font-bold font-heading">Message Sent!</h4>
                  <p className="text-muted">Thank you for reaching out. I'll get back to you soon.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium text-muted uppercase tracking-wider mb-1.5">Name</label>
                      <input
                        type="text" id="name" required
                        value={form.name} onChange={handleChange}
                        placeholder="Tanvir Alamin"
                        className={inputClass}
                        style={inputStyle}
                        onFocus={e => e.target.style.borderColor = 'var(--primary-color)'}
                        onBlur={e => e.target.style.borderColor = ''}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-muted uppercase tracking-wider mb-1.5">Email</label>
                      <input
                        type="email" id="email" required
                        value={form.email} onChange={handleChange}
                        placeholder="hello@example.com"
                        className={inputClass}
                        onFocus={e => e.target.style.borderColor = 'var(--primary-color)'}
                        onBlur={e => e.target.style.borderColor = ''}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-medium text-muted uppercase tracking-wider mb-1.5">Subject</label>
                    <input
                      type="text" id="subject"
                      value={form.subject} onChange={handleChange}
                      placeholder="Project collaboration"
                      className={inputClass}
                      onFocus={e => e.target.style.borderColor = 'var(--primary-color)'}
                      onBlur={e => e.target.style.borderColor = ''}
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-medium text-muted uppercase tracking-wider mb-1.5">Message</label>
                    <textarea
                      id="message" rows={5} required
                      value={form.message} onChange={handleChange}
                      placeholder="Tell me about your project..."
                      className={`${inputClass} resize-none`}
                      onFocus={e => e.target.style.borderColor = 'var(--primary-color)'}
                      onBlur={e => e.target.style.borderColor = ''}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    style={{
                      backgroundColor: 'var(--primary-color)',
                      boxShadow: 'none',
                    }}
                    onMouseEnter={e => !loading && (e.currentTarget.style.boxShadow = '0 8px 25px rgba(var(--primary-color-rgb), 0.4)')}
                    onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>Send Message <Send size={16} /></>
                    )}
                  </button>

                  {error && (
                    <p className="text-red-500 text-sm text-center pt-1">{error}</p>
                  )}

                  {/* Confidentiality Disclaimer */}
                  <div className="flex items-center justify-center gap-2 pt-2 text-muted/80 text-xs">
                    <ShieldCheck size={14} className="text-primary/70" />
                    <span>Your information is kept confidential. No spam, ever.</span>
                  </div>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
