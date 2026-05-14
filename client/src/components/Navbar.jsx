import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

function Navbar({ user, logout }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050B14]/85 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 h-[70px] flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-1.5 font-bold text-xl">
          <span className="gradient-text text-2xl">◆</span>
          <span className="text-slate-100">MaVi</span>
          <span className="text-slate-400 font-normal text-sm">Solution</span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex gap-8">
          <a href="/#services" className="text-slate-400 text-sm font-medium hover:text-slate-100 transition-colors">Services</a>
          <a href="/#about" className="text-slate-400 text-sm font-medium hover:text-slate-100 transition-colors">About</a>
          <a href="/#contact" className="text-slate-400 text-sm font-medium hover:text-slate-100 transition-colors">Contact</a>
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <Link to="/profile" className="flex items-center gap-2 text-slate-100 font-medium">
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2E7CF6] to-[#42E695] flex items-center justify-center text-white font-bold text-sm">
                  {user.name[0].toUpperCase()}
                </span>
                <span>{user.name}</span>
              </Link>
              <button onClick={handleLogout} className="px-5 py-2 text-sm font-medium border border-white/10 rounded-lg text-slate-100 hover:border-[#2E7CF6] hover:text-[#2E7CF6] transition-all cursor-pointer">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-5 py-2 text-sm font-medium border border-white/10 rounded-lg text-slate-100 hover:border-[#2E7CF6] hover:text-[#2E7CF6] transition-all">
                Login
              </Link>
              <Link to="/signup" className="px-5 py-2 text-sm font-semibold bg-gradient-to-br from-[#2E7CF6] to-[#42E695] text-white rounded-lg hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30 transition-all">
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-slate-100 text-2xl bg-transparent border-none cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-3 px-6 py-5 bg-[#050B14]/95 border-b border-white/5">
          <a href="/#services" onClick={() => setMenuOpen(false)} className="text-slate-400 py-2">Services</a>
          <a href="/#about" onClick={() => setMenuOpen(false)} className="text-slate-400 py-2">About</a>
          <a href="/#contact" onClick={() => setMenuOpen(false)} className="text-slate-400 py-2">Contact</a>
          {user ? (
            <>
              <Link to="/profile" onClick={() => setMenuOpen(false)} className="text-slate-400 py-2">Profile</Link>
              <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="text-slate-400 py-2 text-left bg-transparent border-none cursor-pointer">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)} className="text-slate-400 py-2">Login</Link>
              <Link to="/signup" onClick={() => setMenuOpen(false)} className="text-slate-400 py-2">Sign Up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
