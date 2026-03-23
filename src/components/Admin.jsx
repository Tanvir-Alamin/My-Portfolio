import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, LogOut, Mail, MapPin, Clock, Inbox, ShieldCheck, Tag } from "lucide-react";

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Admin = () => {
  const [pass, setPass] = useState("");
  const [isAuth, setIsAuth] = useState(() => {
    // 🛡️ Check if already authenticated in this browser
    return localStorage.getItem("adminAuth") === "true";
  });
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuth) {
      setLoading(true);
      axios.get(`${API}/admin`)
        .then((res) => {
          setMessages(Array.isArray(res.data) ? res.data : []);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Axios Admin Error:", err.message);
          setLoading(false);
        });
    }
  }, [isAuth]);

  const login = (e) => {
    e.preventDefault();
    if (pass === import.meta.env.VITE_ADMIN_PASS) {
      setIsAuth(true);
      localStorage.setItem("adminAuth", "true"); // 💾 Persistent login
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Invalid Admin Password',
      });
    }
  };

  const handleLogout = () => {
    setIsAuth(false);
    localStorage.removeItem("adminAuth"); // 🚪 Clear persistence
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`${API}/admin`, { data: { id } });
        setMessages((prev) => prev.filter((m) => m._id !== id));
        Swal.fire(
          'Deleted!',
          'Your message has been deleted.',
          'success'
        );
      } catch (err) {
        console.error("Delete Error:", err.message);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to delete message.',
        });
      }
    }
  };

  if (!isAuth) {
    return (
      <div className="flex h-screen items-center justify-center bg-background text-foreground p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md p-8 bg-surface rounded-2xl border border-border shadow-2xl"
        >
          <div className="flex justify-center mb-6">
            <div className="p-3 bg-primary/10 rounded-full">
              <ShieldCheck className="text-primary" size={32} />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-center mb-2">Admin Dashboard</h1>
          <p className="text-muted text-center mb-8 text-sm">Enter password to manage messages</p>
          <form onSubmit={login} className="space-y-4">
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="w-full p-3.5 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-mono"
              placeholder="••••••"
              autoFocus
            />
            <button
              type="submit"
              className="w-full p-3.5 bg-primary text-white rounded-xl font-bold hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-primary/20"
            >
              Access Dashboard
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 bg-surface p-6 rounded-2xl border border-border">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Inbox className="text-primary" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Message Management</h1>
              <p className="text-muted text-sm">{messages.length} conversations found</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-5 py-2.5 bg-background border border-border rounded-xl hover:bg-surface-hover transition-all text-sm font-medium"
          >
            <LogOut size={16} /> Logout
          </button>
        </header>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-primary"></div>
          </div>
        ) : messages.length === 0 ? (
          <div className="text-center py-20 bg-surface rounded-3xl border border-dashed border-border">
            <Inbox size={48} className="mx-auto text-muted mb-4 opacity-20" />
            <p className="text-muted">No messages found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            <AnimatePresence mode="popLayout">
              {messages.map((msg, index) => (
                <motion.div
                  key={msg._id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative p-6 bg-surface border border-border rounded-2xl hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/5"
                >
                  <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h2 className="text-xl font-bold text-foreground">{msg.name}</h2>
                        {msg.subject && (
                          <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider rounded-md flex items-center gap-1">
                            <Tag size={10} /> {msg.subject}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-4 text-xs text-muted font-medium">
                        <span className="flex items-center gap-1.5"><Mail size={14} className="text-primary" /> {msg.email}</span>
                        <span className="flex items-center gap-1.5"><MapPin size={14} className="text-primary" /> {msg.location}</span>
                        <span className="flex items-center gap-1.5"><Clock size={14} className="text-primary" /> {msg.date}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(msg._id)}
                      className="md:opacity-0 group-hover:opacity-100 p-2.5 text-red-500 bg-red-500/10 rounded-lg hover:bg-red-500 hover:text-white transition-all self-start"
                      title="Delete entry"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  
                  <div className="bg-background/50 p-5 rounded-xl border border-border/50 relative">
                    <p className="text-foreground/90 whitespace-pre-wrap leading-relaxed text-sm">
                      {msg.message}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
