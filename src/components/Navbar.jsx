import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Code2, Menu, X, LogOut } from 'lucide-react';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Error signing in with Google:", error);
      alert("Error signing in: " + error.message);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out", error);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Events', path: '/events' },
    { name: 'Projects', path: '/projects' },
    { name: 'Resources', path: '/resources' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-blue-600 p-2 rounded-lg group-hover:bg-blue-500 transition-colors">
            <Code2 className="text-white" size={24} />
          </div>
          <span className="font-bold text-xl tracking-tight text-white group-hover:text-blue-400 transition-colors">TechBridge</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 bg-slate-900/50 px-8 py-2.5 rounded-full border border-slate-800/50 backdrop-blur-sm">
          {navLinks.map(link => {
            const isActive = location.pathname === link.path;
            return (
              <Link 
                key={link.name} 
                to={link.path}
                className={`text-sm font-medium transition-colors ${isActive ? 'text-blue-400' : 'text-slate-300 hover:text-white'}`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <img src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} alt="Profile" className="w-9 h-9 rounded-full border border-slate-700" />
              <button onClick={handleSignOut} className="text-slate-400 hover:text-rose-400 transition-colors" title="Sign Out">
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <button onClick={handleSignIn} className="bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors border border-slate-700 flex items-center gap-2">
              Sign in with Google
            </button>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button 
          className="md:hidden text-slate-300 hover:text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-slate-950 border-b border-slate-800 py-4 px-6 flex flex-col gap-4">
          {navLinks.map(link => (
            <Link 
              key={link.name} 
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-lg font-medium p-2 rounded-lg ${location.pathname === link.path ? 'bg-slate-900 text-blue-400' : 'text-slate-300 hover:text-white hover:bg-slate-900'}`}
            >
              {link.name}
            </Link>
          ))}
          {user ? (
            <div className="flex items-center justify-between border-t border-slate-800 pt-4 mt-2">
              <div className="flex items-center gap-3">
                <img src={user.photoURL} alt="Profile" className="w-10 h-10 rounded-full" />
                <span className="text-slate-200 font-medium">{user.displayName}</span>
              </div>
              <button onClick={handleSignOut} className="text-rose-400 p-2">
                <LogOut size={24} />
              </button>
            </div>
          ) : (
            <button onClick={handleSignIn} className="w-full bg-slate-800 hover:bg-slate-700 text-white font-semibold py-3 rounded-xl mt-4 border border-slate-700">
              Sign in with Google
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
